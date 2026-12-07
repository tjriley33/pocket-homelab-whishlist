package server

// Paste to add (fork addition). A person pastes a link, a few lines of text
// (a list, an email, a letter to Santa) or a picture onto a list page; this
// answers with the wishes it found so they can be checked before saving. It
// never saves: the page then posts the chosen ones to /wishes as usual.

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"
	"unicode"

	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/ai"
	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/currency"
	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/product"
)

const (
	pasteMaxItems = 40
	pasteMaxLinks = 12
	pasteMaxImage = 12 << 20 // characters of the data: URL
)

var pasteURL = regexp.MustCompile(`https?://[^\s<>"'()\[\]]+`)

// PasteItem is one wish the paste suggests.
type PasteItem struct {
	Title      string `json:"title"`
	URL        string `json:"url"`
	Price      int64  `json:"price"`
	Currency   string `json:"currency"`
	PriceGuess bool   `json:"price_guess"`
	Store      string `json:"store"`
	ImageURL   string `json:"image_url"`
	Notes      string `json:"notes"`
	From       string `json:"from"` // link | text | picture
}

type aiPasteItem struct {
	Title      string  `json:"title"`
	Price      float64 `json:"price"`
	Currency   string  `json:"currency"`
	PriceGuess bool    `json:"price_guess"`
	Store      string  `json:"store"`
	Notes      string  `json:"notes"`
}

const pasteRules = `Answer with one JSON object only: {"items":[{"title":"","price":0,"currency":"","price_guess":false,"store":"","notes":""}]}.
title: the specific product, with brand and model when known, short (under 80 characters).
price: a number in major units (19.99, not 1999). Use a price that is shown; if none is shown give a typical retail price and set price_guess true; 0 when you have no idea.
currency: ISO code (USD, EUR); empty means %s.
store: the shop, only when it is named. notes: size, colour, age range or other useful detail, else empty.
Leave out anything that is not a product someone could buy. At most 25 items. No commentary.`

func (s *Server) handlePaste(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	uid := actorID(ctx)
	if _, err := s.store.GetList(ctx, uid, idParam(r, "id")); err != nil {
		s.fail(w, err, "list")
		return
	}
	var in struct {
		Text  string `json:"text"`
		Image string `json:"image"` // data:image/...;base64,...
	}
	if err := decode(r, &in); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json")
		return
	}
	st, _ := s.store.GetSettings(ctx, uid)
	home := firstNonEmpty(st.HomeCurrency, "USD")
	items, warnings := []PasteItem{}, []string{}
	client, _, why := s.aiFor(ctx, uid, st)

	if img := strings.TrimSpace(in.Image); img != "" {
		if !strings.HasPrefix(img, "data:image/") || len(img) > pasteMaxImage {
			writeErr(w, http.StatusBadRequest, "send the picture as a data:image URL under 9 MB")
			return
		}
		if client == nil {
			writeErr(w, http.StatusBadRequest, "reading a picture needs the AI in Settings ("+firstNonEmpty(why, "not set up")+")")
			return
		}
		got, err := pasteAI(ctx, client, fmt.Sprintf(pasteRules, home), "List the products in this picture (a shop screenshot, a catalogue page, a photo of a box or toy).", img)
		if err != nil {
			writeErr(w, http.StatusBadGateway, "the AI could not read the picture: "+err.Error())
			return
		}
		items = append(items, aiItems(got, home, "picture")...)
	}

	text := strings.TrimSpace(in.Text)
	if text != "" {
		var links []string
		seen := map[string]bool{}
		var rest []string
		for _, line := range strings.Split(text, "\n") {
			found := pasteURL.FindAllString(line, -1)
			for _, u := range found {
				u = strings.TrimRight(u, ".,;:!?")
				if !seen[u] && len(links) < pasteMaxLinks {
					seen[u] = true
					links = append(links, u)
				}
			}
			if len(found) == 0 && strings.TrimSpace(line) != "" {
				rest = append(rest, line) // a line with a link is that link, not more ideas
			}
		}
		items = append(items, s.pasteLinks(ctx, links, home)...)
		if words := strings.TrimSpace(strings.Join(rest, "\n")); hasLetters(words) {
			if client != nil {
				got, err := pasteAI(ctx, client, fmt.Sprintf(pasteRules, home), "Turn this pasted text into gift ideas:\n\n"+clip(words, 6000), "")
				if err == nil {
					items = append(items, aiItems(got, home, "text")...)
				} else {
					warnings = append(warnings, "the AI could not read the text, so each line became an idea ("+err.Error()+")")
					items = append(items, lineItems(rest, home)...)
				}
			} else {
				items = append(items, lineItems(rest, home)...)
			}
		}
	}
	if len(items) > pasteMaxItems {
		items = items[:pasteMaxItems]
		warnings = append(warnings, fmt.Sprintf("only the first %d are shown", pasteMaxItems))
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": items, "warnings": warnings, "ai": client != nil})
}

// pasteLinks reads each shop page (a few at a time) like "Add from a link".
func (s *Server) pasteLinks(ctx context.Context, links []string, home string) []PasteItem {
	out := make([]PasteItem, len(links))
	var wg sync.WaitGroup
	sem := make(chan struct{}, 4)
	for i, u := range links {
		wg.Add(1)
		go func(i int, u string) {
			defer wg.Done()
			sem <- struct{}{}
			defer func() { <-sem }()
			it := PasteItem{URL: u, Currency: home, Store: product.StoreName(u), From: "link"}
			pctx, cancel := context.WithTimeout(ctx, 20*time.Second)
			defer cancel()
			if p, _ := s.fetch.Fetch(pctx, u); p != nil {
				it.Title, it.ImageURL = p.Title, p.Image
				it.Store = firstNonEmpty(p.Store, it.Store)
				if p.Currency != "" && currency.Valid(p.Currency) {
					it.Currency = p.Currency
				}
				it.Price = product.ToMinor(p.Price, currency.Decimals(it.Currency))
			}
			if it.Title == "" {
				it.Title = firstNonEmpty(it.Store, u)
			}
			out[i] = it
		}(i, u)
	}
	wg.Wait()
	return out
}

func pasteAI(ctx context.Context, c *ai.Client, system, prompt, image string) ([]aiPasteItem, error) {
	var txt string
	var err error
	if image != "" {
		txt, err = c.CompleteImage(ctx, system, prompt, image, true)
	} else {
		txt, err = c.Complete(ctx, system, prompt, true)
	}
	if err != nil {
		return nil, err
	}
	var out struct {
		Items []aiPasteItem `json:"items"`
	}
	if err := decodeLoose(txt, &out); err != nil {
		return nil, err
	}
	return out.Items, nil
}

func aiItems(got []aiPasteItem, home, from string) []PasteItem {
	out := []PasteItem{}
	for _, g := range got {
		title := strings.TrimSpace(g.Title)
		if title == "" {
			continue
		}
		cur := strings.ToUpper(strings.TrimSpace(g.Currency))
		if !currency.Valid(cur) {
			cur = home
		}
		it := PasteItem{Title: clip(title, 200), Currency: cur, Store: clip(strings.TrimSpace(g.Store), 80), Notes: clip(strings.TrimSpace(g.Notes), 500), From: from, PriceGuess: g.PriceGuess}
		if g.Price > 0 && g.Price < 1e7 {
			it.Price = product.ToMinor(strconv.FormatFloat(g.Price, 'f', -1, 64), currency.Decimals(cur))
		}
		out = append(out, it)
	}
	return out
}

// lineItems: without the AI, each line is an idea (bullets and numbers dropped).
func lineItems(lines []string, home string) []PasteItem {
	out := []PasteItem{}
	for _, l := range lines {
		t := strings.TrimLeftFunc(strings.TrimSpace(l), func(r rune) bool {
			return r == '-' || r == '*' || r == '•' || r == '·' || r == '.' || r == ')' || unicode.IsDigit(r) || unicode.IsSpace(r)
		})
		if hasLetters(t) {
			out = append(out, PasteItem{Title: clip(t, 200), Currency: home, From: "text"})
		}
	}
	return out
}

func hasLetters(s string) bool { return strings.IndexFunc(s, unicode.IsLetter) >= 0 }

func clip(s string, n int) string {
	if r := []rune(s); len(r) > n {
		return string(r[:n])
	}
	return s
}

// decodeLoose decodes one JSON object, tolerating code fences and chatter around it.
func decodeLoose(txt string, v any) error {
	if i, j := strings.Index(txt, "{"), strings.LastIndex(txt, "}"); i >= 0 && j > i {
		txt = txt[i : j+1]
	}
	if err := json.Unmarshal([]byte(txt), v); err != nil {
		return fmt.Errorf("the AI's answer was not valid JSON: %w", err)
	}
	return nil
}
