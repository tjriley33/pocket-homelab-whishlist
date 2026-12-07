package server

// Co-planners on gift lists (fork addition; see store/collab.go).
//
// A co-planner reaches the owner's own endpoints for one list: the list page,
// its wishes (add, edit, mark bought, photos, price checks) and wish order.
// For those requests only, asCollab runs the handler as the list's owner, so
// every store query keeps its usual owner scope. Editing, archiving, deleting
// or sharing the list itself stays with the owner: those routes are not
// wrapped, so they answer 404 to anyone else as before.

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strings"

	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/store"
)

const collabKey ctxKey = 101

// collabCtx records who is really acting, and on which list.
type collabCtx struct {
	User   *store.User
	ListID int64
}

func collabFrom(ctx context.Context) *collabCtx {
	c, _ := ctx.Value(collabKey).(*collabCtx)
	return c
}

// asCollab wraps an owner route. target names the list the request is about
// (0 = unknown: the request runs as the caller, unchanged).
func (s *Server) asCollab(target func(r *http.Request) (int64, error)) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			ctx := r.Context()
			me := userFrom(ctx)
			if me == nil || linkApp(ctx) != "" {
				next.ServeHTTP(w, r)
				return
			}
			listID, err := target(r)
			if err != nil {
				writeErr(w, http.StatusBadRequest, err.Error())
				return
			}
			if listID == 0 {
				next.ServeHTTP(w, r)
				return
			}
			ownerID, err := s.store.CollabOwner(ctx, me.ID, listID)
			if err != nil {
				next.ServeHTTP(w, r) // own list, or not theirs: the handler decides as usual
				return
			}
			owner, err := s.store.GetUser(ctx, ownerID)
			if err != nil {
				s.fail(w, err, "list owner")
				return
			}
			ctx = context.WithValue(ctx, collabKey, &collabCtx{User: me, ListID: listID})
			ctx = context.WithValue(ctx, userKey, owner)
			next.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}

type collabErr string

func (e collabErr) Error() string { return string(e) }

// peekListID reads "list_id" from a JSON body and puts the body back.
func peekListID(r *http.Request) (int64, bool) {
	if r.Body == nil {
		return 0, false
	}
	b, err := io.ReadAll(r.Body)
	r.Body = io.NopCloser(bytes.NewReader(b))
	if err != nil || len(b) == 0 {
		return 0, false
	}
	var in struct {
		ListID *int64 `json:"list_id"`
	}
	if json.Unmarshal(b, &in) != nil || in.ListID == nil {
		return 0, false
	}
	return *in.ListID, true
}

// listTarget: /lists/{id}...
func listTarget(r *http.Request) (int64, error) { return idParam(r, "id"), nil }

// wishesTarget: GET /wishes?list=N (only a single-list view), POST /wishes with list_id.
func wishesTarget(r *http.Request) (int64, error) {
	if r.Method == http.MethodGet {
		return int64(queryInt(r, "list")), nil
	}
	id, _ := peekListID(r)
	return id, nil
}

// wishTarget: /wishes/{id}... is about the wish's list. A co-planner may not
// move a wish to another list (that list would be the owner's, not shared).
func (s *Server) wishTarget(r *http.Request) (int64, error) {
	listID, err := s.store.WishListID(r.Context(), idParam(r, "id"))
	if err != nil {
		return 0, nil
	}
	if r.Method == http.MethodPut {
		if to, ok := peekListID(r); ok && to != listID {
			if _, err := s.store.CollabOwner(r.Context(), actorID(r.Context()), listID); err == nil {
				return 0, collabErr("a co-planner cannot move wishes to another list")
			}
		}
	}
	return listID, nil
}

// collabRecipientMatch says whether a gift list looks like it is FOR this
// person (by recipient or list name against their name and email). Sharing it
// with them would spoil the surprise, so it is refused. Deliberately broad.
func collabRecipientMatch(l *store.List, u *store.User) bool {
	first := func(s string) string {
		f := strings.Fields(strings.ToLower(strings.TrimSpace(s)))
		if len(f) == 0 {
			return ""
		}
		w, _, _ := strings.Cut(strings.ReplaceAll(f[0], "’", "'"), "'") // "Emily's" → "emily"
		return strings.Trim(w, ".,\"")
	}
	email := strings.ToLower(strings.TrimSpace(u.Email))
	local, _, _ := strings.Cut(email, "@")
	userFirst := first(u.Name)
	for _, who := range []string{l.Recipient, l.Name} {
		w := strings.ToLower(strings.TrimSpace(who))
		if w == "" {
			continue
		}
		if w == email || w == strings.ToLower(strings.TrimSpace(u.Name)) {
			return true
		}
		t := first(who)
		if t == "" {
			continue
		}
		if userFirst != "" && t == userFirst {
			return true
		}
		if len(t) >= 3 && strings.HasPrefix(local, t) {
			return true
		}
	}
	return false
}

// collabLists returns the gift lists this person co-plans, shaped for the
// "Shared with me" sidebar: full numbers, owner photo addresses.
func (s *Server) collabLists(ctx context.Context, uid int64) []store.List {
	lists, err := s.store.CollabWithMe(ctx, uid)
	if err != nil {
		return nil
	}
	for i := range lists {
		lists[i].Role, lists[i].ShareURL, lists[i].Reserved = "collab", "", 0
		if lists[i].CoverID > 0 {
			lists[i].Cover = photoURL(ownerBase(), lists[i].CoverID, lists[i].UpdatedAt)
		}
	}
	return lists
}
