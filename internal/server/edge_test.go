package server

import (
	"fmt"
	"testing"

	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/config"
)

// Fork: edge auth maps X-Home-Edge + Remote-Email to an existing account only.
func TestEdgeAuth(t *testing.T) {
	const sec = "edge-secret-for-tests"
	a := newApp(t, func(c *config.Config) { c.EdgeSecret = sec })
	gift := num(a.ok(a.alice, "POST", "/api/v1/lists", map[string]any{"name": "Bob", "kind": "gifts", "recipient": "Bob"}), "id")
	own := num(a.ok(a.bob, "POST", "/api/v1/lists", map[string]any{"name": "Bob's own"}), "id")

	// right secret: runs as that person, email case ignored
	a.ok("edge:"+sec+"|ALICE@example.com", "GET", fmt.Sprintf("/api/v1/lists/%d", gift), nil)
	a.ok("edge:"+sec+"|bob@example.com", "GET", fmt.Sprintf("/api/v1/lists/%d", own), nil)
	// Bob cannot read Alice's gift list for him through the edge path
	if code, _, _ := a.call("edge:"+sec+"|bob@example.com", "GET", fmt.Sprintf("/api/v1/lists/%d", gift), nil); code < 400 {
		t.Fatalf("bob read alice's gift list: %d", code)
	}
	_, _, lists := a.call("edge:"+sec+"|bob@example.com", "GET", "/api/v1/lists", nil)
	for _, l := range lists {
		if num(l.(map[string]any), "id") == gift {
			t.Fatalf("bob's lists include alice's gift list")
		}
	}
	// refusals: wrong secret, unknown email (never created), missing email
	a.expect(401, "edge:wrong|alice@example.com", "GET", "/api/v1/lists", nil)
	a.expect(401, "edge:"+sec+"|mallory@example.com", "GET", "/api/v1/lists", nil)
	a.expect(401, "edge:"+sec, "GET", "/api/v1/lists", nil)
	if _, err := a.st.GetUserByEmail(t.Context(), "mallory@example.com"); err == nil {
		t.Fatal("edge auth created an account")
	}
	// bearer tokens keep working
	a.ok(a.bob, "GET", "/api/v1/lists", nil)
}

// With no secret configured the header is ignored, not trusted.
func TestEdgeAuthOff(t *testing.T) {
	a := newApp(t, nil)
	a.expect(401, "edge:|alice@example.com", "GET", "/api/v1/lists", nil)
	a.expect(401, "edge:anything|alice@example.com", "GET", "/api/v1/lists", nil)
}
