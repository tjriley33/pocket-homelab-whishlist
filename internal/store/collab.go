package store

import (
	"context"
)

// Co-planners (fork addition). A "collab" share lets another person on the box
// plan a gift list together with its owner: they see what the owner sees
// (prices, notes, bought, spent, budget) and can add, edit and mark wishes
// bought. The owner keeps the list; only gift lists take co-planners. It
// reuses the shares table (kind = 'collab'), so no schema change is needed and
// the upstream image still opens the database (it simply ignores these rows).

// ShareKindCollab is the shares.kind value for a co-planner.
const ShareKindCollab = "collab"

// ShareWithCollab adds a person as co-planner on a list (idempotent).
func (s *Store) ShareWithCollab(ctx context.Context, listID, userID int64) error {
	_, err := s.DB.ExecContext(ctx, `INSERT INTO shares (list_id, kind, user_id) VALUES (?, 'collab', ?) ON CONFLICT DO NOTHING`, listID, userID)
	return err
}

// CollabOwner returns the owner of a gift list the person co-plans, or
// ErrNotFound when they do not co-plan it (their own lists included).
func (s *Store) CollabOwner(ctx context.Context, uid, listID int64) (int64, error) {
	var owner int64
	err := s.DB.QueryRowContext(ctx, `SELECT l.user_id FROM lists l
		JOIN shares sh ON sh.list_id = l.id AND sh.kind = 'collab' AND sh.user_id = ?
		WHERE l.id = ? AND l.user_id <> ? AND l.kind = 'gifts' AND l.archived = 0`, uid, listID, uid).Scan(&owner)
	if err != nil {
		return 0, notFound(err)
	}
	return owner, nil
}

// CollabWithMe lists the gift lists the person co-plans.
func (s *Store) CollabWithMe(ctx context.Context, uid int64) ([]List, error) {
	return s.queryLists(ctx, `JOIN shares sh ON sh.list_id = l.id AND sh.kind = 'collab' AND sh.user_id = ?
		WHERE l.archived = 0 AND l.user_id <> ? AND l.kind = 'gifts' ORDER BY l.name, l.id`, uid, uid)
}

// WishListID returns the list a wish is on.
func (s *Store) WishListID(ctx context.Context, wishID int64) (int64, error) {
	var id int64
	if err := s.DB.QueryRowContext(ctx, `SELECT list_id FROM wishes WHERE id = ?`, wishID).Scan(&id); err != nil {
		return 0, notFound(err)
	}
	return id, nil
}
