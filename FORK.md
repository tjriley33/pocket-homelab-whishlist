# Fork notes (tjriley33)

This fork of [abjelosevic88/pocket-homelab-whishlist](https://github.com/abjelosevic88/pocket-homelab-whishlist) adds **co-planners on gift lists**. Everything else is upstream.

## What it adds

- A gift list's owner can add a co-planner (another account on the box) from the list's **Co-planner** button. The co-planner sees what the owner sees (ideas, prices, notes, bought, spent, budget) and can add, edit, delete and mark ideas bought. The list shows in their sidebar under **Shared with me** and opens at `/lists/<id>`.
- The owner keeps the list: renaming, archiving, deleting and sharing stay owner-only, and a co-planner cannot move ideas to another list.
- Guards: link shares and giver-style user shares stay refused for gift lists; co-planners are refused on your own wishlists; a gift list that looks like it is **for** the person (recipient or list name against their name or email) is refused.

## How it works

- No schema change. A co-planner is a row in `shares` with `kind = 'collab'`. The upstream image ignores these rows, so rolling back to upstream keeps the database working (co-planners simply lose access).
- `internal/server/collab.go`: the `asCollab` middleware wraps the owner's list-scoped routes (`GET /lists/{id}`, `PUT /lists/{id}/order`, `/wishes`, `/wishes/{id}/...`). When the caller co-plans the target list, the request runs as the list's owner, so the store's usual owner scoping applies unchanged. All other routes are untouched.
- `internal/store/collab.go`: `ShareWithCollab`, `CollabOwner`, `CollabWithMe`, `WishListID`.
- Tests: `internal/server/collab_test.go`.

## Rebasing on upstream

```
git fetch upstream --tags
git rebase upstream/main   # or the release tag
go test ./... && (cd web && npm run build)
```

Conflicts are most likely in `internal/server/http.go` (route list), `handleCreateShare` in `lists_api.go`, and `web/src/pages/ListPage.tsx`.
