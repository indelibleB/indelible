# indelible.

**`indelible.` is the root organization.** It is the shared standard of business and technology that each venture upholds, and the brand that unifies them. **Each venture is its own legal entity with its own repository and its own agent organization.** (Steward ruling, 24 September 2026.)

**This folder is named `indelible`, without the period**, because Windows cannot handle a folder name ending in one.

## The ventures, each a sibling folder of this one

| Venture | What it does | Folder |
|---|---|---|
| `indelible.Imagery` | Deepfake prevention for insurance carriers | `~/indelible.Imagery` |
| `indelible.Infrastructure` | Spatial reconstruction and analysis, with an environmental remote-sensing path | `~/indelible.Infrastructure` |
| `indelible.Media` | Personally owned and operated content creation and distribution. Dormant | `~/indelible.Media` |
| `indelible.Systems` | AI coordination and constraint. Not started | `~/indelible.Systems` |

**Lemma Cooperative is not a venture of `indelible.`** It is a separate entity and lives at `~/lemma`.

## What is here

| Path | What it is |
|---|---|
| `website/` | **The unified website.** One site for `indelible.`, with a page serving as the main page for each venture, starting with `indelible.Imagery` and then `indelible.Infrastructure`. Moved from `indelible-blob` on 29 September 2026 |
| `shared/` | The shared TypeScript library the website builds against. **A copy**, taken from `indelible-blob` on 29 September 2026; the ventures keep their own |
| `package.json` | Ties `website/` and `shared/` together as one workspace |
| `docs/products/brand/` | **The unified `indelible.` brand kit and every wordmark and logo variant.** Every venture aligns to it; ventures differ only in the color of their name after the `indelible.` prefix (Steward, 29 September 2026). Moved from `indelible-blob/docs/products/indelible-imagery/brand/`. **`indelible_Brand_Kit.html` is the kit, v3.0 of 1 October 2026**, and `logos/` holds the current masters; the earlier `indelible.Imagery` set was retired on 1 October 2026 and stays in git history. **Moved from `brand/` at the repository root on 30 September 2026** |
| `docs/technical/canon/THREAT_MODEL_GROUNDING.md` | The adversary base every venture's threat model builds on. Moved from `indelible-blob` on 29 September 2026 |
| `template/` | **The canonical repository template every repository in the family inherits from** (METHOD §7). Added 30 September 2026. Read `template/README.md` before changing anything in it |

## Working in this repository

**Read [`AGENTS.md`](AGENTS.md) first**, human or agent. It points at the mandatory sync system in [`docs/foundation/AGENT_PLAYBOOKS.md`](docs/foundation/AGENT_PLAYBOOKS.md). **This repository runs the `indelible.` family template, version 1.0** (30 September 2026); `docs/foundation/INHERITANCE.md` says which files are inherited and which are this entity's own.
