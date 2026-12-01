# SPRINT STATUS, indelible.

> **The single source of truth for this repository's current state.** Every agent reads this at Step 3 of the sync system. If it contradicts your memory of the project, this file wins.
>
> **This file is always current, like `technical/canon/`: it says what is happening, what is blocked and what is next, and it is revised in place.** The week documents are the append-only record of what happened. **History does not accumulate here.** A closed item leaves this file and is recorded in the week document of the day it closed.

**Last updated:** 1 December 2026, by **S0 CoordinationHub** (the seat held by the session's 1E agent at the Steward's direction): **the week of 26 October rolled, October consolidated, November recorded as having no weeklies, the first §4b review done, and the week of 30 November opened.** All unstamped writes since 26 October, 1E's of 23 November to 1 December, are reviewed and adopted unchanged. ✅ **STAMPED CURRENT.**

**Active week:** [`WEEK_OF_NOVEMBER_30.md`](WEEK_OF_NOVEMBER_30.md). October is consolidated: [`../archive/monthly/MONTH_OF_OCTOBER_2026.md`](../archive/monthly/MONTH_OF_OCTOBER_2026.md), its weeklies in [`../archive/weekly/2026-10/`](../archive/weekly/2026-10/). **November has no weeklies** (none was opened); what was recorded of it is in the week of 26 October, under "After this week", and [`../archive/monthly/MONTH_OF_NOVEMBER_2026.md`](../archive/monthly/MONTH_OF_NOVEMBER_2026.md) says so.

---

## ▶ Read this first

**What this repository is, and what it is not.** The "is not" column is the load-bearing half: every recurring error in this family has been a conflation rather than a gap.

| Thing | What it is | What it is not |
|---|---|---|
| **`indelible.`** (this repository) | The root organization: the shared standard, the website, the brand kit, the template, and **the settled language, [`POSITIONING_AND_VOICE.md`](../products/brand/POSITIONING_AND_VOICE.md)** | **Not a venture, not Lemma, and not a legal umbrella over Lemma** |
| **The ventures** (endeavors in public copy) | `indelible.Imagery`, `indelible.Infrastructure`, `indelible.Systems`, `indelible.Media`, each its own legal entity and repository | **Not departments of this repository.** Their agents work in their own repositories |
| **Lemma Cooperative** | The research corpus, guiding principles, the community & capital pool, the patent commons. **To become the CoBuild Research Cooperative** (Steward, 29 October). Forming | **A separate legal entity.** Not a venture of `indelible.`, and not CoBuild Montana |
| **CoBuild Montana** | A Missoula nonprofit on the society and systems side; works with `indelible.` (MIT Solve) and asks Lemma for research | **Independent.** Spoken with, never for |
| **`veracity` Cooperative** and the `veracity` mark | Its own cooperative and the certification mark. **On hold** (Steward, 29 October) | **Not held by Lemma or by `indelible.`.** Nothing files until L1 reports on descriptiveness |

**Standing ruling, 1 December 2026 (Steward): "Building in public is the path for indelible and CoBuild."** Lemma's Blocker 9 is removed. Ideas and research may be shared openly, each idea with its originator and date. **Open:** whether this lifts `indelible.Infrastructure`'s "what, never how" rule and `indelible.Imagery`'s disclosure blockers 26 and 35 (theirs to amend, on the Steward's word).

---

## Claim law

**Claim law lives in [`../foundation/CLAIM_LAW.md`](../foundation/CLAIM_LAW.md).** Read it in full at step 1 of every sync. **Proposed rules awaiting the Steward are listed here until ruled**, then move there.

*   **Proposed (S0, §4b review, 1 December):** claim law should name **`POSITIONING_AND_VOICE.md`** as the source of settled wording for every public line, and record the **building-in-public** ruling and what it does not lift (sourced claims still need ratified nodes). Not changed on agent authority.
*   **Raised for the Steward and the partner, from the article series (1 December):** the partner's Track A lists **"proof of reality, at the moment of capture"** as approved positioning; Positioning and Voice retired "provable reality" and forbids claiming to prove reality. It also describes Imagery and Infrastructure as **"in pilot build for the Montana State Biochar Alliance project"**, wording new to this repository. **Neither document is to be changed until the Steward and the partner have met** (Steward, 1 December).
*   **One tension for `indelible.Imagery`'s S0, raised by 1E on 9 October:** the website's Imagery Top Priorities band omits **per-capture signing** and **self-reported details** (Steward: to be fixed in the prototypes first); Imagery's claim law still lists both. **If a public push precedes the fixes, the two lines are restored.**

---

## Priorities

1.  **The article series** (Steward, 1 December). **Track A**, the partner's: `products/articles/Indelible Public Learning Series-10 piece.md` and `Indelible Foundational Articles 1 to 5.md`. **Track B**, the Steward's: `products/articles/ARC_PROPOSAL.md` (13 articles, scoped across the whole of Lemma's corpus; ratified before publishing by the Steward and the team). ⛔ **Neither is edited until the Steward and the partner have discussed them**; committed as shared (`4091f37`). **Next:** the Steward's call with the partner; then refinements, templates for both tracks, and removing overlaps (1E's suggestions are in the week of 26 October's 1 December entries and the session record).
2.  **Positioning and Voice** (`products/brand/POSITIONING_AND_VOICE.md`, renamed from the Translation Lexicon and brought current on 1 December): **the Steward is reviewing it in full.** It is the distilled layer every article, talk and page draws from. Lemma's `NARRATIVE.md` still calls its companion "the Translation Lexicon"; that line is Lemma's to update.
3.  **The website** (seat 1E). **Live: the Steward's publish of 1 December** (compression and caching standard; storage now runs to 20 April 2027 and 11 July 2028). **Built and committed, not yet live** (`340de18`): each page fetches its opening story's models at once; every story shows the still mark until its scene can draw; splats load as models do; new icons from the current mark. **Next, in order:**
    1.  **The Steward publishes** from `website/`: `npm run deploy`, then `npm run warm`; `npm run speed` checks uncached read times and expiry.
    2.  **The Steward's call on the largest models** (camera 3.9 MB and logo 3.4 MB, compressed): slimming them is the remaining root fix for slow first loads, at some cost in fidelity; 1E shows before and after on request.
    3.  **The release review:** the Survey's old black and emerald; `public/branding/` (5.3 MB unused, still deployed; the favicon no longer uses it); the PWA manifest beside the self-removing worker; cyan rationing; `Pending.tsx` unused; `website/package.json` still named `indelible-blob-website`.
    4.  **The merge of `buildBreakBuild` to `main`**, after the Steward approves for production.
    *   **Standing rulings:** the home page and the vision-and-values page are one page; the Survey stays on Formspree; Verify, Guides, Research and Transparency stay in the dev-only `website/src/media/` skeleton for `indelible.Media`; the main call to action is "Start a conversation"; **the 3D visuals are explanation, not claims**; verdict colors only report results; **no agent deploys, ever.** Both `indelible.wal.app` and `indelibleblob.wal.app` serve the site (checked 1 December).
    *   **Why first loads were slow (measured 1 December):** Walrus reads a file from particular storage nodes; when one does not answer, the read waits about 12 seconds. 13 of 94 nodes did not answer, and large files are the ones it catches. **Design answer (Steward, 1 December: function that lasts, not patches):** caching and compression on every publish, the opening files fetched at once, a placeholder so no story is blank, and smaller models.
4.  **The brand kit is v3.5**, [`indelible_Brand_Kit.html`](../products/brand/indelible_Brand_Kit.html), the one kit for `indelible.` and every endeavor. **Owed to it:** the Media and Systems colors (Steward, later).
5.  **The shared standard**, awaiting the Steward: the guiding-principles drafts (`foundation/GUIDING_PRINCIPLES_DRAFT.md` here and in three siblings; **the root draft's values are proposed as the family's shared standard**).

---

## Live blockers

> **Only what is live.** Numbers are permanent identifiers and are never reissued; a gap means the item closed and is recorded in a week document. **New items continue from 8.**

**1. `shared/` is one of three identical copies of the security-critical library** (`indelible.Imagery` blocker 78). ⛔ **No edit to any copy before it is extracted into one package.**

**3. `LICENSE` is not yet written.** Who holds the copyright is the Steward's decision with L1 and L2 (`indelible.Imagery` blocker 79). The text is ready in `template/root/LICENSE`.

**5. Drift in `indelible.Imagery`'s foundation, for its S0.** Its Constitution Part 3 diagram still places Lemma above the endeavors. **The lexicon half is resolved:** the lexicon now lives here as Positioning and Voice, and its family section was corrected on 1 December.

**6. The 3D masters outgrow GitHub's free LFS allowance.** Four splat masters (`docs/products/brand/3d/3DGScliff.ply`, `3DGSforestFloor.ply`, `campus3DGS.ply`, `campus3DGS2.ply`, about 960 MB) and `3d/B1689-7005.pdf` are on disk and **not committed**: another home, or an LFS data pack (Steward's decision).

**7. The technical canon carries links from its first home** (§4b review, 1 December). `technical/canon/THREAT_MODEL_GROUNDING.md` points to `archive/earlyDays/security/` and to four venture threat models, none of which exists in this repository (it was written in `indelible.Imagery`). **For 1D or the Executive Engineer to repair or re-point**; the content is not edited by S0.

---

## Git state

*   **Remote:** indelibleB/indelible, private. **Branches:** `main` holds the last approved commit (`37315b5`, 1 October); **`buildBreakBuild` is where web work happens.** **`buildBreakBuild` is at the commit that closes this roll**; before it `340de18` (load time, the CoBuild note, the record), `4091f37` (the article proposals and Positioning and Voice) and `30ba4f8` (the 26 October wind-down).
*   **The website flow:** an agent builds and tests on `buildBreakBuild`, the Steward tests, the work merges to `main`, and the Steward deploys. ⛔ **No agent deploys anything, ever.**
*   **Standing rule:** agents propose diffs, the Steward reviews, commits happen on approval. **Cadence:** ask before every commit and push; version at the end of the day or at a milestone.
*   ⚠ **Git runs from Windows or WSL.** `.gitattributes` is committed; no text is stored with CRLF.
*   **Lemma** is at `5999fab` on `main` (Blocker 9 removed), pushed.

---

## Archival state and cadence

*   **October is consolidated** (1 December, a month late): `archive/monthly/MONTH_OF_OCTOBER_2026.md`, and the weeks of 28 September, 5 October and 26 October in `archive/weekly/2026-10/` with a provenance README. **The weeks of 12 and 19 October were never opened.**
*   **November is recorded as having no weeklies:** `archive/monthly/MONTH_OF_NOVEMBER_2026.md` and `archive/weekly/2026-11/README.md` say so and point to what was recorded. Nothing is reconstructed.
*   **The first §4b review ran on 1 December**: findings in S0's task file and in October's monthly.

| Due | What |
|---|---|
| **End of Sunday 6 December 2026** | Weekly roll of `WEEK_OF_NOVEMBER_30.md`; open `WEEK_OF_DECEMBER_7.md` |
| **End of Sunday 3 January 2027** | The last December roll (the week of 28 December is four days December's), then **December's consolidation** and the §4b review |
