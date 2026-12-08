package server

import (
	"crypto/subtle"
	"errors"
	"net/http"
	"strings"

	"github.com/abjelosevic88/pocket-homelab-wishlist/internal/store"
)

// Fork: edge auth for the native apps. The K10 edge Caddy serves
// wishlist-api.taylor-riley.com behind Authelia bearer forward-auth, strips
// Authorization, and adds X-Home-Edge (a shared secret) plus Authelia's
// Remote-Email. A request carrying the right secret runs as the existing
// account with that email; it never creates one.

var errEdge = errors.New("edge auth refused")

// edgeUser reports ok=true when the request is an edge request (X-Home-Edge
// present and WISHLIST_EDGE_SECRET set); err is then non-nil unless it resolved
// to an existing user. ok=false leaves the usual auth paths untouched.
func (s *Server) edgeUser(r *http.Request) (*store.User, bool, error) {
	got := r.Header.Get("X-Home-Edge")
	if s.cfg.EdgeSecret == "" || got == "" {
		return nil, false, nil
	}
	if subtle.ConstantTimeCompare([]byte(got), []byte(s.cfg.EdgeSecret)) != 1 {
		return nil, true, errEdge
	}
	email := strings.ToLower(strings.TrimSpace(r.Header.Get("Remote-Email")))
	if email == "" || !strings.Contains(email, "@") {
		return nil, true, errEdge
	}
	u, err := s.store.GetUserByEmailFold(r.Context(), email)
	if err != nil || u == nil {
		return nil, true, errEdge
	}
	return u, true, nil
}
