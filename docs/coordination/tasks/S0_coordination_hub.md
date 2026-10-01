# S0 CoordinationHub: Task File

**Owner:** S0 CoordinationHub, `indelible.`
**Opened:** 30 September 2026, from template 1.0.
**Role:** single point of alignment. Organizational memory, archival, alignment verification, sync support. Definition in `docs/foundation/AGENT_PLAYBOOKS.md`.

---

## RESUME HERE

**Last held 1 October 2026**, the first session from this repository's own sync. Wound down across three files: this block, the week document's 1 October entry, and `SPRINT_STATUS.md`.

> **NEXT: support 1E on the event-card page, `indelible.wal.app/#/eventcards/rcon26`**, the hardest deadline here (Priority 1). **The brand kit is done as v3.0**; what it still owes is in Priority 3.
>
> *   **Awaiting the C.I.C.:** the Media and Systems colors, later; whether `indelible.Infrastructure`'s untracked `infrastructure-light-background-all-caps-smaller.png` is committed there (a copy is in this kit's `logos/`).
> *   **Ask before every commit and push; version at the end of the day or at a milestone** (template 1.2).
> *   **Owed by S0:** if the "endeavors" trial holds, a family-wide sweep from "venture", through the template.
> *   **`shared/` is frozen** until the extraction (blocker 1). **This repository holds the canonical template, `template/`**: inherited text changes there first and propagates to all six.
> *   **Weekly roll due at the end of Sunday 4 October**, in every repository with an active week document.

---

## Process rules this role has paid for

*Inherited as practice, not as law, from `indelible.Imagery`'s S0. Each cost something to learn.*

1. **A note about a file is not the file.** Open the thing itself before reporting on it.
2. **A rule filed where nobody looks at the moment they need it is not a rule.** Put rules where they are used.
3. **A disposition with no owner, trigger or date is a task in hiding.**
4. **A week document rolls at the end of its last day.** Never earlier.
5. **Moving a file: copy, compare byte for byte, commit at the destination, compare again, and only then remove the original.**
6. **Declare the breadth of a mechanical edit before running it.**
7. **Back up before revising a file the C.I.C. may also be editing, and check it has not changed immediately before installing.**
8. **Check what is ABSENT, not only what is present.** Every audit that found something real asked what was missing.

---

## Sessions

*(Newest first. Each session records what was asked, what was done, and what was deliberately not done.)*

### 1 October 2026: first sync, the website rulings, seat 1E, template 1.1

**Asked:** check in as S0 on the website rebuild; then, on approval, open 1E, relax the git rule, commit the family's outstanding work, and wind down.

**Done:** synced in full and audited `website/` and the live site read-only. **Recorded the C.I.C.'s rulings** in `SPRINT_STATUS.md` and the week document. **Opened 1E.** **Propagated template 1.1** (the git rule) to all six repositories, byte-identical and verified, and wrote each repository's own line-ending state into its Git state line. **Mirrored the SSH alias and identity rules into Windows git** (`C:\Users\theil\.gitconfig`, backed up to `.gitconfig.bak-20261001`; `C:\Users\theil\.ssh\config`, new).

**For commit, per repository:**
*   `indelible`: `AGENTS.md`, `docs/foundation/AGENT_PLAYBOOKS.md`, `docs/foundation/INHERITANCE.md`, `docs/coordination/SPRINT_STATUS.md`, `docs/coordination/WEEK_OF_SEPTEMBER_28.md`, `docs/coordination/tasks/S0_coordination_hub.md`, `docs/coordination/tasks/1E_website_lead.md` (new), `template/README.md`, `template/root/AGENTS.md`, `template/docs/foundation/AGENT_PLAYBOOKS.md`, `template/docs/coordination/SPRINT_STATUS.md`.
*   `indelible.Imagery`, `indelible.Infrastructure`, `indelible.Media`, `indelible.Systems`, `lemma`: `AGENTS.md`, `docs/foundation/AGENT_PLAYBOOKS.md`, `docs/foundation/INHERITANCE.md`, `docs/coordination/SPRINT_STATUS.md`, `docs/coordination/WEEK_OF_SEPTEMBER_28.md`.

**Deliberately not done:** no website code changed; no deploy; **the redesign brief was not filed** (C.I.C.); no "venture" sweep; **the two untracked logo files** in `docs/products/brand/logos/` were left for the kit pass. **Found in passing and recorded where it belongs:** `indelible.Imagery` and `indelible.Media` carry only an LFS rule in `.gitattributes`, so neither qualifies for WSL git yet.

**Later the same session:** all six repositories committed and pushed at C.I.C. direction (here `eacbd4e`), so the commit list above is closed. **The event-card URL was ruled**, `#/eventcards/rcon26`, and **naming is always explicit.** Corrected two lines of mine that the commits made false, in `indelible.Infrastructure` and `indelible.Systems`. **Lesson worth keeping: a status line that describes uncommitted state goes false the moment the commit lands, so write it to survive the commit or fix it in the same act.**

**Then, at C.I.C. direction: the brand kit, v3.0.** Renamed `indelible_Brand_Kit.html` and rebuilt as the one kit for `indelible.` and every endeavor, from `logos/` only, with text-free symbols cut and the wordmark vectorized into `logos/`. Rendered and checked at desktop and phone widths. **Not carried over:** v2.0's Imagery voice spine, which is that venture's claim material. **Committed and pushed with the wind-down, in `indelible`, `indelible.Imagery`, `indelible.Infrastructure` and `indelible.Systems`.**

**Then kit v3.1:** the C.I.C.'s stacked and compact lockups and the Infrastructure and Imagery colors. **In `indelible.Imagery`, the four held deletions were resolved:** three committed at the C.I.C.'s word, and **`mobile/assets/emoji_size_blob_icon.png` restored instead**, because `OnboardingOverlay.tsx:654` requires it and its deletion is what blocker 3c records as a build failure.

**Then kit v3.2**, every endeavor shade measured from the masters. **The C.I.C. set the commit cadence after S0 committed v3.1 without a fresh ask. Lesson: an approval covers the commit it was given for, never the rest of the session.**

**Closed the session with template 1.2** (the commit cadence and the ignore fix, blocker 4 closed) and one approved end-of-day commit per repository.

