# Fork notes (tjriley33)

This fork of [abjelosevic88/pocket-homelab-whishlist](https://github.com/abjelosevic88/pocket-homelab-whishlist) adds **co-planners on gift lists**. Everything else is upstream.

## What it adds

- A gift list's owner can add a co-planner (another account on the box) from the list's **Co-planner** button. The co-planner sees what the owner sees (ideas, prices, notes, bought, spent, budget) and can add, edit, delete and mark ideas bought. The list shows in their sidebar under **Shared with me** and opens at `/lists/<id>`.
- The owner keeps the list: renaming, archiving, deleting and sharing stay owner-only, and a co-planner cannot move ideas to another list.
- Guards: link shares and giver-style user shares stay refused for gift lists; co-planners are refused on your own wishlists; a gift list that looks like it is **for** the person (recipient or list name against their name or email) is refused.

- **Paste to add:** every list page has a paste box. Paste (or drop, or pick) a link, a few lines of text, or a picture; `POST /api/v1/lists/{id}/paste` answers with suggested wishes and saves nothing. The page shows them with checkboxes and editable names, then posts the chosen ones to `/wishes`. Links go through the normal page reader; other lines and pictures go to the AI set in Settings (`CompleteImage` sends the picture as an OpenAI-style `image_url` part, so the model must read images). Without the AI each line becomes an idea and pictures are refused. A single item read from a picture gets the picture as its photo. Co-planners can use it too.

- **Edge sign-in for the native apps:** with `WISHLIST_EDGE_SECRET` set, a request whose `X-Home-Edge` header matches it (constant-time) runs as the existing account whose email equals `Remote-Email` (case ignored). The K10 edge Caddy adds both on `wishlist-api.taylor-riley.com` after Authelia bearer forward-auth and strips `Authorization`, so Taylor and Emily each sign in to the app as themselves. A wrong secret, a missing email or an unknown email is 401, and no account is ever created this way. Without the header, or with the variable empty, auth is upstream's. Code: `internal/server/edge.go`, `GetUserByEmailFold` in `internal/store/users.go`, tests `internal/server/edge_test.go`.

- **Ask bubble:** the admin's pages carry the Ask bubble from taylor-portal (`web/public/portal-nav.js`, copied and versioned by its `scripts/sync-nav.sh`), without the app switcher. Members never load it, and Notes refuses anyone but Taylor. Code: `web/src/components/AskBubble.tsx`.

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

Paste to add lives in `internal/server/paste.go`, `internal/ai/ai.go` (`CompleteImage`, `chat`) and `web/src/components/paste.tsx`.

Conflicts are most likely in `internal/server/auth.go` (`resolveAuth` calls `edgeUser` first), `internal/server/http.go` (route list), `handleCreateShare` in `lists_api.go`, and `web/src/pages/ListPage.tsx`.
