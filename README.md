# indelible.

**`indelible.` is the root organization.** It is the shared standard of business and technology that each venture upholds, and the brand that unifies them. **Each venture is its own legal entity with its own repository and its own agent organization.** (C.I.C. ruling, 24 September 2026.)

**This folder is named `indelible`, without the period**, because Windows cannot handle a folder name ending in one.

## The ventures, each a sibling folder of this one

| Venture | What it does | Folder |
|---|---|---|
| `indelible.Imagery` | Deepfake prevention for insurance carriers | `~/indelible.Imagery` |
| `indelible.Infrastructure` | Spatial reconstruction and analysis, with an environmental remote-sensing path | `~/indelible.Infrastructure` |
| `indelible.Media` | Personally owned and operated content creation and distribution. Dormant | `~/indelible.Media` |
| `indelible.Systems` | AI coordination and constraint. Not started | none yet |

**Lemma Cooperative is not a venture of `indelible.`** It is a separate entity and lives at `~/lemma`.

## What is here

| Path | What it is |
|---|---|
| `website/` | **The unified website.** One site for `indelible.`, with a page serving as the main page for each venture, starting with `indelible.Imagery` and then `indelible.Infrastructure`. Moved from `indelible-blob` on 29 September 2026 |
| `shared/` | The shared TypeScript library the website builds against. **A copy**, taken from `indelible-blob` on 29 September 2026; the ventures keep their own |
| `package.json` | Ties `website/` and `shared/` together as one workspace |
