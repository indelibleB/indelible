# Coordination Hub, Week of September 28 to October 4, 2026

**ACTIVE WEEK.** Opened 30 September 2026. **Opened in `indelible` from template 1.0** by S0 of `indelible.Imagery`, holding the seat at the C.I.C.'s direction for the family's reorganization. **No agent of this repository's own has held the seat yet.**

> **This document is append-only, like `ledger/`. `SPRINT_STATUS.md` is always current, like `canon/`.** Work is recorded here in the day it happened, by whichever agent did it. **No agent stamps; declaring a file current is S0's roll act alone.**

---

## Overview

The repository took the family template, and the canonical template itself was built here. **Nothing was recorded here on 28 or 29 September**, because this coordination tier did not exist; the 29 September repository split is recorded in `indelible.Imagery`'s archive.

---

## Daily logs

### Wednesday 30 September: opened from the template

*   **The canonical template was created in `template/`**, version 1.0: `README.md` explaining the inheritance rule, the root files, and the foundation, coordination, technical and archive skeletons. **METHOD gained §7, inheritance across a family, and §4b check 6** in the same act, in `indelible.Imagery`, and the template's copy of METHOD is byte-identical to it.
*   **This repository took the template:** `AGENTS.md`, `CLAUDE.md`, `docs/README.md`, the foundation tier, this coordination tier with S0 seated, the technical registry and the archive. **`docs/canon/` moved to `docs/technical/canon/`**, copied and compared first, and `README.md` now points there.
*   **`.gitignore` gained the inherited block**, with the directory-level audit rule, and **`.gitattributes` the LF line-ending rule.** ⚠ **Nine text files here are stored with CRLF on disk**, seven in `website/src/` and two in `shared/`. If Windows git shows them as modified after this change, the change is line endings only; **the two in `shared/` must not be committed before the extraction** (blocker 1).
*   **`LICENSE` was not installed**, because its holder is undecided (blocker 3).
*   **The GitHub repository `indelibleB/indelible` was created and pushed by the C.I.C.**, private, before any of this. **None of today's changes is committed.**

**Later the same session, at C.I.C. direction: the repository root was organized into the folder structure.** `brand/`, the unified brand kit and `BrandLogos&Elements/`, moved to `docs/products/brand/`, beside the logo variants already in `docs/products/brand/logos/`. **Copied, compared, and only then removed.** The kit embeds its images and nothing in `website/` or `shared/` referenced the folder, so nothing broke. **Code stays at the root** (`website/`, `shared/`, `package.json`), as in `indelible.Imagery`, so its toolchain keeps working. `template/` stays at the root, where METHOD §7 and every repository's `AGENTS.md` point. **Every live reference in the family was repointed** to `../indelible/docs/products/brand/`.


**Later that evening: committed, and the accounts separated.** The C.I.C. committed the day's work as `d68d51f`, which supersedes "None of today's changes is committed" above. A push from WSL had failed because WSL's SSH key belongs to `LCknowledge`, which cannot see this private repository. **Each GitHub account now has its own key and SSH host alias**, the `indelible*` remotes use `github-indelibleB`, and **commit identity follows the folder**, so commits here are credited to `indelibleB`. `d68d51f` is, and touches nothing in `website/` or `shared/`.

---

### Thursday 1 October: the website rulings, seat 1E, template 1.1

**S0 held the seat for the first time from this repository's own sync**, and audited the website read-only. **The C.I.C. ruled:**

*   **`indelible.wal.app` is the root and final address**; the root page gives vision and values, and navigation leads to each endeavor's home, **`indelible.Infrastructure` first, then `indelible.Imagery`.** An animated, interactive 3D site built around the blob-in-cube mark.
*   **"Endeavors" replaces "ventures" in public copy, on trial.** Lemma and `veracity` stay off the site.
*   **Every feature keeps working wherever it goes:** Verify to `indelible.Media`. **The Admin page is deleted.**
*   **A hidden R-CON connection page** for the event's business cards, with the Calendly link for now.
*   **Git may run from Windows or WSL.** Propagated as **template 1.1** to all six repositories, byte-identical, and recorded in each one's week document. **Windows git was given the same identity rules and the `github-indelibleB` alias**, since the remotes changed the night before; verified from Windows for `indelible`, `indelible.Imagery` and `indelible.Media`. **`lemma` cannot push from Windows** until an `LCknowledge` key exists there.
*   **An outside redesign brief was read as a planning aid, not filed** (C.I.C.): it is recorded in the work, and our rulings override it where they differ.

**What the audit proved:** both `indelible.wal.app` and `indelibleblob.wal.app` serve the same Blob build from site object `0x045ff5…19cb` on mainnet, storage through 11 July 2028. **Only the home page resolves by path**; `/verify` returns 404 and `/#/verify` works. **The base36 object-ID host returns 404 on `wal.app`.** The Admin page's login is a client-side flag over invented figures. No dependencies are installed, so **whether the site builds is unproven.**

**The C.I.C. reorganized the brand folder by usefulness:** `docs/products/brand/logos/` holds what is in current use for `indelible.`, including the two cube sticker marks and the two emoji blob icons moved in from `BrandLogos&Elements/`, **most of which is now outdated.**

**Seat 1E Website Lead was opened** (METHOD §7): role section and roster in `AGENT_PLAYBOOKS.md`, and `tasks/1E_website_lead.md`. **Nothing committed.**

---

## Current state and handoff

**This document is the append-only record.** Current state lives in [`SPRINT_STATUS.md`](SPRINT_STATUS.md), and S0's handoff in [`tasks/S0_coordination_hub.md`](tasks/S0_coordination_hub.md).
