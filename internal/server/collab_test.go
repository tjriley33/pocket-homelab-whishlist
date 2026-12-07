package server

import (
	"fmt"
	"testing"

	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/store"
)

// Fork: a gift list can take a co-planner, who plans it with the owner (sees
// purchases, adds, edits, marks bought) but never owns, edits or shares it.
func TestCollabGiftList(t *testing.T) {
	a := newApp(t, nil)
	owen := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Owen", "kind": "gifts", "recipient": "Owen", "budget": 10000}), "id")
	forBob := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Bob", "kind": "gifts", "recipient": "Bob"}), "id")
	mine := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Alice's own"}), "id")
	w1 := num(a.ok(a.alice, "POST", "/api/v1/wishes", map[string]any{"list_id": owen, "title": "Lego", "price": 4000}), "id")
	secret := num(a.ok(a.alice, "POST", "/api/v1/wishes", map[string]any{"list_id": forBob, "title": "Watch", "price": 9000}), "id")
	sh := func(id int64) string { return fmt.Sprintf("/api/v1/lists/%d/shares", id) }

	// the guards
	a.expect(400, a.alice, "POST", sh(owen), map[string]any{"kind": "link"})
	a.expect(400, a.alice, "POST", sh(owen), map[string]any{"kind": "user", "email": "bob@example.com"})
	a.expect(400, a.alice, "POST", sh(forBob), map[string]any{"kind": "collab", "email": "bob@example.com"})
	a.expect(400, a.alice, "POST", sh(mine), map[string]any{"kind": "collab", "email": "bob@example.com"})
	a.expect(400, a.alice, "POST", sh(owen), map[string]any{"kind": "collab", "email": "alice@example.com"})
	a.expect(404, a.bob, "POST", sh(owen), map[string]any{"kind": "collab", "email": "carol@example.com"})
	a.ok(a.alice, "POST", sh(owen), map[string]any{"kind": "collab", "user_id": a.ids["Bob"]})

	// Bob sees Owen under Shared with me, with the numbers, as a co-planner
	_, _, shared := a.call(a.bob, "GET", "/api/v1/shared", nil)
	if len(shared) != 1 {
		t.Fatalf("bob shared = %v", shared)
	}
	if l := shared[0].(map[string]any); l["role"] != "collab" || num(l, "budget") != 10000 || num(l, "id") != owen {
		t.Fatalf("bob shared[0] = %v", l)
	}
	got := a.ok(a.bob, "GET", fmt.Sprintf("/api/v1/lists/%d", owen), nil)
	if got["list"].(map[string]any)["role"] != "collab" || len(wishesOf(got)) != 1 {
		t.Fatalf("bob list = %v", got)
	}
	// he adds, edits and marks bought; Alice sees all of it
	w2 := num(a.expect(201, a.bob, "POST", "/api/v1/wishes", map[string]any{"list_id": owen, "title": "Books", "price": 1500}), "id")
	a.ok(a.bob, "PUT", fmt.Sprintf("/api/v1/wishes/%d", w1), map[string]any{"notes": "the big set"})
	a.ok(a.bob, "POST", fmt.Sprintf("/api/v1/wishes/%d/status", w2), map[string]any{"status": "bought"})
	ws := wishesOf(a.ok(a.alice, "GET", fmt.Sprintf("/api/v1/lists/%d", owen), nil))
	if len(ws) != 2 {
		t.Fatalf("alice sees %v", ws)
	}
	l := a.ok(a.alice, "GET", fmt.Sprintf("/api/v1/lists/%d", owen), nil)["list"].(map[string]any)
	if num(l, "spent") != 1500 || num(l, "bought") != 1 || l["role"] != "owner" {
		t.Fatalf("alice list = %v", l)
	}
	if wi := a.ok(a.alice, "GET", fmt.Sprintf("/api/v1/wishes/%d", w1), nil)["wish"].(map[string]any); wi["notes"] != "the big set" {
		t.Fatalf("w1 = %v", wi)
	}
	// Bob's view of the list's wishes (filter) and his own wishes stay apart
	_, _, onOwen := a.call(a.bob, "GET", fmt.Sprintf("/api/v1/wishes?list=%d&status=all", owen), nil)
	if len(onOwen) != 2 {
		t.Fatalf("bob wishes on owen = %d", len(onOwen))
	}
	_, _, all := a.call(a.bob, "GET", "/api/v1/wishes?status=all", nil)
	if len(all) != 0 {
		t.Fatalf("bob's own wishes = %v", all)
	}

	// nothing beyond the one list
	for _, p := range []string{fmt.Sprintf("/api/v1/lists/%d", forBob), fmt.Sprintf("/api/v1/lists/%d", mine), fmt.Sprintf("/api/v1/wishes/%d", secret), sh(owen)} {
		a.expect(404, a.bob, "GET", p, nil)
	}
	_, _, peek := a.call(a.bob, "GET", fmt.Sprintf("/api/v1/wishes?list=%d&status=all", forBob), nil)
	if len(peek) != 0 {
		t.Fatalf("bob peeks %v", peek)
	}
	a.expect(404, a.bob, "PUT", fmt.Sprintf("/api/v1/lists/%d", owen), map[string]any{"name": "x"})
	a.expect(404, a.bob, "DELETE", fmt.Sprintf("/api/v1/lists/%d", owen), nil)
	a.expect(404, a.bob, "POST", "/api/v1/wishes", map[string]any{"list_id": forBob, "title": "sneaked"})
	a.expect(400, a.bob, "PUT", fmt.Sprintf("/api/v1/wishes/%d", w1), map[string]any{"list_id": forBob})
	a.expect(404, a.bob, "PUT", fmt.Sprintf("/api/v1/wishes/%d", secret), map[string]any{"list_id": owen})
	a.expect(404, a.bob, "GET", fmt.Sprintf("/api/v1/shared/%d", owen), nil) // not a giver view
	a.expect(404, a.carol, "GET", fmt.Sprintf("/api/v1/lists/%d", owen), nil)
	a.expect(404, a.carol, "GET", fmt.Sprintf("/api/v1/wishes/%d", w1), nil)
	// the owner still moves wishes freely
	a.ok(a.alice, "PUT", fmt.Sprintf("/api/v1/wishes/%d", secret), map[string]any{"list_id": forBob})

	// removing the co-planner ends it
	shares, _ := a.st.ListShares(t.Context(), owen)
	if len(shares) != 1 || shares[0].Kind != store.ShareKindCollab {
		t.Fatalf("shares = %v", shares)
	}
	a.expect(204, a.alice, "DELETE", fmt.Sprintf("/api/v1/lists/%d/shares/%d", owen, shares[0].ID), nil)
	a.expect(404, a.bob, "GET", fmt.Sprintf("/api/v1/lists/%d", owen), nil)
	a.expect(404, a.bob, "GET", fmt.Sprintf("/api/v1/wishes/%d", w1), nil)
}

func TestCollabRecipientMatch(t *testing.T) {
	emily := &store.User{Name: "Emily Riley", Email: "emilykriley@gmail.com"}
	noName := &store.User{Email: "emilykriley@gmail.com"}
	for _, c := range []struct {
		l    store.List
		u    *store.User
		want bool
	}{
		{store.List{Name: "Emily", Recipient: "Emily"}, emily, true},
		{store.List{Name: "Christmas", Recipient: "Emily Riley"}, emily, true},
		{store.List{Name: "Emily's birthday"}, emily, true},
		{store.List{Name: "Gifts", Recipient: "Emily"}, noName, true},
		{store.List{Name: "Gifts", Recipient: "emilykriley@gmail.com"}, noName, true},
		{store.List{Name: "Owen", Recipient: "Owen"}, emily, false},
		{store.List{Name: "Mara", Recipient: "Mara"}, noName, false},
	} {
		if got := collabRecipientMatch(&c.l, c.u); got != c.want {
			t.Errorf("%+v / %s: got %v", c.l, c.u.Email, got)
		}
	}
}
