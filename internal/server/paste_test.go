package server

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
)

func pasteItems(t *testing.T, m map[string]any) []map[string]any {
	t.Helper()
	out := []map[string]any{}
	for _, v := range m["items"].([]any) {
		out = append(out, v.(map[string]any))
	}
	return out
}

// Fork: pasting suggests wishes and saves nothing; without the AI each line is an idea.
func TestPasteWithoutAI(t *testing.T) {
	shop := fakeShop(t)
	a := newApp(t, nil)
	a.ok(a.alice, "PUT", "/api/v1/settings", map[string]any{"home_currency": "USD"})
	lid := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Owen", "kind": "gifts", "recipient": "Owen"}), "id")
	got := a.ok(a.alice, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"text": "- Lego set\n2. Books about space\nthis one: " + shop + "/p/2.\n\n"})
	its := pasteItems(t, got)
	if len(its) != 3 {
		t.Fatalf("items %v", its)
	}
	if its[0]["from"] != "link" || its[0]["title"] != "Camp Stove" || num(its[0], "price") != 4990 || its[0]["currency"] != "EUR" {
		t.Fatalf("link item %v", its[0])
	}
	if its[1]["title"] != "Lego set" || its[2]["title"] != "Books about space" || its[1]["currency"] != "USD" {
		t.Fatalf("line items %v", its[1:])
	}
	if l := a.ok(a.alice, "GET", fmt.Sprintf("/api/v1/lists/%d", lid), nil); len(wishesOf(l)) != 0 {
		t.Fatalf("paste saved something: %v", l)
	}
	a.expect(400, a.alice, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"image": "data:image/png;base64,AAAA"})
	a.expect(404, a.bob, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"text": "x"})
}

func TestPasteWithAI(t *testing.T) {
	var mu sync.Mutex
	var bodies []string
	fake := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		b, _ := io.ReadAll(r.Body)
		mu.Lock()
		bodies = append(bodies, string(b))
		mu.Unlock()
		answer := `{"items":[{"title":"Magna-Tiles 100 piece set","price":119.99,"currency":"","price_guess":true,"store":"","notes":"ages 3+"},{"title":"  ","price":5}]}`
		if strings.Contains(string(b), "Turn this pasted text") {
			answer = "Sure!\n```json\n{\"items\":[{\"title\":\"Red scooter\",\"price\":45,\"currency\":\"usd\",\"store\":\"Target\"}]}\n```"
		}
		json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": answer}}}})
	}))
	t.Cleanup(fake.Close)
	a := newApp(t, nil)
	a.ok(a.alice, "PUT", "/api/v1/settings", map[string]any{"home_currency": "USD", "ai_provider": "openai", "openai_api_key": "sk-test", "openai_base_url": fake.URL, "openai_model": "m"})
	lid := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Owen", "kind": "gifts", "recipient": "Owen"}), "id")
	a.ok(a.alice, "POST", fmt.Sprintf("/api/v1/lists/%d/shares", lid), map[string]any{"kind": "collab", "email": "bob@example.com"})

	// a co-planner pastes a picture
	its := pasteItems(t, a.ok(a.bob, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"image": "data:image/jpeg;base64,/9j/AAAA"}))
	if len(its) != 1 || its[0]["title"] != "Magna-Tiles 100 piece set" || num(its[0], "price") != 11999 || its[0]["price_guess"] != true || its[0]["from"] != "picture" || its[0]["notes"] != "ages 3+" {
		t.Fatalf("picture items %v", its)
	}
	mu.Lock()
	if !strings.Contains(bodies[0], `"type":"image_url"`) || !strings.Contains(bodies[0], "data:image/jpeg;base64,/9j/AAAA") {
		t.Fatalf("no picture sent: %s", bodies[0])
	}
	mu.Unlock()
	// text through the AI, chatter and fences tolerated
	its = pasteItems(t, a.ok(a.alice, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"text": "Owen wants a red scooter from Target"}))
	if len(its) != 1 || its[0]["title"] != "Red scooter" || num(its[0], "price") != 4500 || its[0]["currency"] != "USD" || its[0]["store"] != "Target" {
		t.Fatalf("text items %v", its)
	}
	a.expect(400, a.alice, "POST", fmt.Sprintf("/api/v1/lists/%d/paste", lid), map[string]any{"image": "https://example.com/x.png"})
}
