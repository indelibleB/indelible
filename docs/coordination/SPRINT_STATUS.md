# SPRINT STATUS, indelible.

> **The single source of truth for this repository's current state.** Every agent reads this at Step 3 of the sync system. If it contradicts your memory of the project, this file wins.
>
> **This file is always current, like `technical/canon/`: it says what is happening, what is blocked and what is next, and it is revised in place.** The week documents are the append-only record of what happened. **History does not accumulate here.** A closed item leaves this file and is recorded in the week document of the day it closed.

**Last updated:** 1 October 2026 by **S0 CoordinationHub**, at the close of its first session: the website rulings, seat 1E, template 1.1, the event-card URL. ✅ **STAMPED CURRENT.**

**Active week:** [`WEEK_OF_SEPTEMBER_28.md`](WEEK_OF_SEPTEMBER_28.md).

---

## ▶ Read this first

**What this repository is, and what it is not.** The "is not" column is the load-bearing half: every recurring error in this family has been a conflation rather than a gap.

| Thing | What it is | What it is not |
|---|---|---|
| **`indelible.`** (this repository) | The root organization: the shared standard, the website, the brand kit, the template | **Not a venture, not Lemma, and not a legal umbrella over Lemma** |
| **The ventures** | `indelible.Imagery`, `indelible.Infrastructure`, `indelible.Systems`, `indelible.Media`, each its own legal entity and repository | **Not departments of this repository.** Their agents work in their own repositories |
| **Lemma Cooperative** | Holds guiding principles, the community & capital pool, the patent commons and the research corpus. Forming | **A separate legal entity.** Not a venture of `indelible.` |
| **`veracity` Cooperative** and the `veracity` mark | Its own cooperative, holding the standards council and the certification mark | **Not held by Lemma or by `indelible.`.** The mark is never a company name, and nothing files until L1 reports on descriptiveness |

---

## Claim law, binding on every agent

**This repository has no claim law of its own yet, and the shared standard is awaiting the C.I.C.** (proposed in `indelible.Imagery`'s `SPRINT_STATUS.md`, "Awaiting the C.I.C."). Until it is ruled:

*   **Every public line about a venture obeys that venture's claim law.** Today that is `indelible.Imagery`'s, under Claim Law in `../indelible.Imagery/docs/coordination/SPRINT_STATUS.md`. **Read it in full before writing a word of website copy.** The one line to carry: **origin and integrity are the two things `indelible.Imagery` proves; everything else is roadmap or someone else's claim. Never pair a hardware word with a truth word.**
*   **Nothing on the site may cite an entry that is not `ratified`** in `../lemma/docs/technical/corpus/CITATIONS.md`.
*   **The brand kit in `docs/products/brand/` is the master.** No artifact departs from it, and a brand change happens there first.
*   **"Endeavors," on trial** (C.I.C., 1 October 2026). Public copy calls `indelible.Imagery`, `indelible.Infrastructure` and the rest **endeavors**, because "venture" does not sit with the values of `indelible.`. **Never "subsidiary," "parent" or "umbrella"**: each is its own legal entity, and ownership is undecided (Constitution Part 3). The records still say "venture"; a family-wide sweep waits on the trial.
*   **Lemma and `veracity` never appear on the site** (C.I.C., 1 October 2026).
*   **House style:** no em dashes, American English, APA 7th citations. Plain speech.

---

## Priorities

1.  **The R-CON connection page. Deadline: the card print run, ahead of R-CON, 12 to 16 October.** An unlisted page that only the QR code on the event's business cards reaches: one-tap contact save, the Calendly booking link tagged by event, and nothing else. **The URL is ruled: `indelible.wal.app/#/eventcards/rcon26`**, and per team member `#/eventcards/rcon26/<member>` (C.I.C., 1 October 2026). **Naming is always explicit.** The scheme lets each event's cards, and each member's, be counted by the follow-ups they produce as events move from active to archive. It rests on `HashRouter`, the same mechanism that serves `/#/verify` today. **Seat 1E.**
2.  **The website rebuild** (C.I.C., 1 October 2026). **`indelible.wal.app` is the root and the final address**; `indelibleblob.wal.app` serves the same Blob build and is transitional. **The root landing page is a concise overview of vision and values. Main navigation leads to each endeavor's home**, and each grows its own site from there: **`indelible.Infrastructure` first, then `indelible.Imagery`**, each only as far as its own foundation documents support. **An animated, interactive 3D site**, its signature the text-free blob-in-cube mark in 3D, with readable contrast, reduced-motion support and a static fallback. **Seat 1E.**
    *   **Features keep working wherever they go.** Verify and the Guides go to `indelible.Media`, which already holds a copy of this site; the Survey goes there tentatively. **They leave this site only after Media deploys its own.** **The Admin page is deleted** (C.I.C.: it is a client-side flag over invented figures).
    *   **The root copy needs Constitution Parts 1 and 2**, which are unwritten.
3.  **The brand kit is v3.1, [`indelible_Brand_Kit.html`](../products/brand/indelible_Brand_Kit.html)**, the one kit for `indelible.` and every endeavor. **Ruled 1 October:** the endeavor lockup is stacked, with a compact header variant setting the endeavor's word in capitals; **Infrastructure is cyan** (`#00FFFF` dark, `#00BCCD` light), **Imagery pale lavender** (`#E3D8FE` dark). **Owed to it:** Imagery's light-ground color and the Media and Systems colors (C.I.C., later), full-resolution lockup masters, a large text-free symbol master, and the 3D mark once 1E builds it. **Keep it poignant, comprehensive, yet concise**; `logos/` is the current set (C.I.C., 1 October 2026).
4.  **The shared standard**, awaiting the C.I.C.

---

## Live blockers

> **Only what is live.** Numbers are permanent identifiers and are never reissued; a gap means the item closed and is recorded in a week document. **New items continue from 5.**

**1. `shared/` is one of three identical copies of the security-critical library** (`indelible.Imagery` blocker 78). ⛔ **No edit to any copy before it is extracted into one package.** The website builds against this copy.

**3. `LICENSE` is not yet written.** Every repository is private and keeps all rights by default. **Who holds the copyright is the C.I.C.'s decision with L1 and L2** (`indelible.Imagery` blocker 79). The text is ready in `template/root/LICENSE`.

**4. Windows does not see the `*:Zone.Identifier` ignore rule.** Through `\\wsl.localhost`, Windows git reads the colon in these download-marker files as a private-use character, so the inherited rule never matches and the markers show as untracked. Two were deleted before the 1 October commit. **The fix is a template change**, adding `*Zone.Identifier`, and propagates as 1.2. S0.

---

## Git state

*   **Remote:** indelibleB/indelible, private. **Branch:** `main`.
*   **Standing rule:** agents propose diffs, the C.I.C. reviews, commits happen on approval.
*   **All six repositories were committed and pushed on 1 October**; here, `eacbd4e`. **The S0 wind-down of 1 October is not yet committed.**
*   ⚠ **Git runs from Windows or WSL** (C.I.C., 1 October 2026). `.gitattributes` is committed and no text is stored with CRLF, so both sides agree. The commit identity and the `github-indelibleB` host alias are set on both.

---

## Archival state and cadence

*   `archive/` is empty. The first weekly rolls at the end of the active week's last day.

| Due | What |
|---|---|
| **End of Sunday 4 October 2026** | Weekly roll of `WEEK_OF_SEPTEMBER_28.md` to `archive/weekly/`; open the next week document |
| **End of each month** | Month-end consolidation and the §4b review |
