# SPRINT STATUS, indelible.

> **The single source of truth for this repository's current state.** Every agent reads this at Step 3 of the sync system. If it contradicts your memory of the project, this file wins.
>
> **This file is always current, like `technical/canon/`: it says what is happening, what is blocked and what is next, and it is revised in place.** The week documents are the append-only record of what happened. **History does not accumulate here.** A closed item leaves this file and is recorded in the week document of the day it closed.

**Last updated:** 5 October 2026, by **S0 CoordinationHub** (the seat held by the session's 1E agent at the Steward's direction), at the session's close: the weekly roll (one day late), brand kit v3.5, and a full wind-down. ✅ **STAMPED CURRENT.**

**Written into since, unstamped:** 9 October 2026, by **1E Website Lead** at its session close (priorities 1 to 3, the claim-law item, blocker 6, git state). **S0 has not restamped it.**

**Active week:** [`WEEK_OF_OCTOBER_5.md`](WEEK_OF_OCTOBER_5.md). The week of 28 September is in [`../archive/weekly/`](../archive/weekly/WEEK_OF_SEPTEMBER_28.md).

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

## Claim law

**Claim law lives in [`../foundation/CLAIM_LAW.md`](../foundation/CLAIM_LAW.md)**, moved there on 1 October 2026. Read it in full at step 1 of every sync. **Proposed rules awaiting the Steward are listed here until ruled**, then move there.

*None proposed.* **One tension for `indelible.Imagery`'s S0, raised by 1E on 9 October:** at the Steward's direction, the website's Imagery Top Priorities band no longer lists **per-capture signing** or **self-reported details**, to be fixed in the prototypes before any showing or beta test. **Imagery's claim law still lists both as roadmap that is always labeled.** The site says nothing false, but says less than the claim law asks; **if a public push happens before the fixes land, the two lines are restored.** Imagery's claim law is Imagery's to amend.

---

## Priorities

> ⏰ **Deadline: 20 October 2026, 15:10 UTC.** **The push is two steps since 9 October, from `website/`:** `npm run release` (stores the files Brotli-compressed and writes their headers into `dist/ws-resources.json`; 37.1 MB to 29.8 MB, lossless), then `site-builder deploy dist --epochs <n>`. A test push before R-CON needs at least 2 epochs. The site went live on 3 October with its new files stored for **2 epochs**, a testing choice (Steward). **When they expire, `indelible.wal.app` stops serving**: the site object points at them, not at the old build. **The final push, with `--epochs max` or `--epochs 46` (the old term, to 11 July 2028), must land before then**, and any test push in between must carry enough epochs to pass R-CON. *The push, from `website/`: `site-builder deploy dist --epochs <n>`, which updates the site object named in `website/public/ws-resources.json`.*

1.  **The website rebuild is live, in testing** (Steward, 3 October). **`indelible.wal.app` is the root and final address**; `indelibleblob.wal.app` points at the same site object and is transitional. The home page (vision and values, the home 3D story, the endeavor cards, the Survey) and both endeavor homes, each with its own 3D story, as far as each endeavor's foundation documents support. **Seat 1E.** **Next, in order:**
    1.  **The Steward's review**: the first round (a recorded conversation, `docs/products/brand/transcriptions/`) was worked in full by 1E on 6 October, and the Infrastructure page rebuilt from the R-CON deck on 9 October. **The Steward is testing that build locally for a few days** (committed, not yet pushed to Walrus).
    2.  **The final copy edit.** **Infrastructure's page now rests on the R-CON deck and white paper; its real cases wait on ratification** (the Camp Fire, the LA fires, the Maryland crash model, FEMA and burn severity are `agent-verified`, needing the Steward's ratification only). All copy is draft, in `website/src/site/copy.ts`, with its sources; it waits on the Steward's ruling of the **guiding-principles drafts** (`docs/foundation/GUIDING_PRINCIPLES_DRAFT.md` here and in `indelible.Infrastructure`, `indelible.Media`, `indelible.Systems`; drafted by S0 on 1 October; **the root draft's values are proposed as the family's shared standard**). Nothing is installed until the Steward rules.
    3.  **The release review**, before the final push: the Survey still wears the old black and emerald; `public/branding/` ships 5.3 MB of old images; the PWA manifest ships beside the self-removing worker; cyan fills several buttons per view against the kit's rationing rule; the camera model (5 MB) wants a trim for phones; `Pending.tsx` has no users; `website/package.json` still carries the retired name `indelible-blob-website` (internal only, never served).
    4.  **The git checkpoint**, then **the final push** (see the deadline above).
    *   **Standing rulings for the site** (Steward, 1 to 3 October): the home page and the vision-and-values page are one page. **The Survey stays live on Formspree** until an in-house, Walrus-backed replacement exists. **Verify, Guides, Research and Transparency are out of the live build**, kept intact as a dev-only `indelible.Media` skeleton in `website/src/media/`, for Media to take. **The main call to action is "Start a conversation"**, to `https://calendly.com/indelible_collective/30min`. **The 3D visuals are explanation, not claims.** **Every link to `indelibleblob.wal.app` dies.** In-house replacements (survey, GitHub) are the long-term aim.
    *   **Rules the 3D stories now keep** (1E, 2 October): every scene's focus is framed clear of the captions (`StoryCanvas.tsx`); captions sit on a Panel-navy plate; **verdict colors only report results**: anchor green for an exact match, the refusal color for a failed check, bone and slate for everything else (`story/kit.ts`). Masters and prep scripts are in `docs/products/brand/3d/` (Git LFS, about 420 MB of the 1 GB allowance).
2.  **R-CON, 12 to 16 October.** The connection page is live at **`indelible.wal.app/#/eventcards/rcon26`** (ruled 1 October; per member `#/eventcards/rcon26/<member>`; naming is always explicit), reached only by the cards' QR code: the `indelible.Infrastructure` lockup, the tagged `indelible_collective` booking link, copy-to-clipboard emails, a contact file per person (Jeremy Jeffay, Joe Alexander). **Still to do:** open the printed URL on a phone, and retest the contact photo on a phone (`ENCODING=BASE64`, changed 1 October after the Windows contacts app did not show it). **Seat 1E.**
3.  **The brand kit is v3.5, [`indelible_Brand_Kit.html`](../products/brand/indelible_Brand_Kit.html)** (5 October: **3D snapshots** of both marks as the website draws them, 4096 and 2048 px, and **the 2D marks at 2048 px**, AI upscales of the approved art; 4 October: the Steward's approved endeavor lockups, the endeavor's word in capitals, replacing the title-case stacked lockup and the compact header; running text keeps one capital, `indelible.Imagery`), the one kit for `indelible.` and every endeavor (Infrastructure cyan `#00FFFF` / `#00BCCD`, Imagery lavender `#E3D8FF` / `#6A4BA8`). **v3.3 adds** the mark in 3D as built, its two 2048 px stills, the rules a 3D story keeps (captions clear and on a Panel plate; verdict colors only for results), and the process illustrations; it also fits on a phone with no sideways scroll, a defect that predated it. **The Steward reorganized `logos/` on 5 October:** `LiveLogoVersions/` holds every file in current use, `IterationsThroughBrandLogos&Elements/` the retired ones (renamed from `BrandLogos&Elements/` on 6 October; the kit names neither); the kit's paths follow. **Infrastructure's light-ground cyan is the kit's `#00BCCD`** (Steward, 5 October); the approved light and transparent files were recolored from `#01B3C9` to match. **The two wordmark SVGs are restored to `LiveLogoVersions/`** from git, unchanged (Steward, 5 October), beside the dark-ground `indelible-dark-backgroundWordOnly.png`. **Owed to it:** the Media and Systems colors (Steward, later), and a 16 px favicon draw if that size matters. **Keep it poignant, comprehensive, yet concise.** **The R-CON presentation series is built on it, in `indelible.Infrastructure`** (see that repository's sprint file).
4.  **The shared standard**, awaiting the Steward (see the guiding-principles drafts above).

---

## Live blockers

> **Only what is live.** Numbers are permanent identifiers and are never reissued; a gap means the item closed and is recorded in a week document. **New items continue from 7.**

**1. `shared/` is one of three identical copies of the security-critical library** (`indelible.Imagery` blocker 78). ⛔ **No edit to any copy before it is extracted into one package.** The website builds against this copy.

**3. `LICENSE` is not yet written.** Every repository is private and keeps all rights by default. **Who holds the copyright is the Steward's decision with L1 and L2** (`indelible.Imagery` blocker 79). The text is ready in `template/root/LICENSE`.

**5. Drift in `indelible.Imagery`'s foundation, for its S0.** Its Constitution Part 3 diagram and the Translation Lexicon's "two names" section still place Lemma above the endeavors, with ventures spinning out of it. **That predates the 24 September ruling** that `indelible.` is the root organization and Lemma a separate entity. Flagged by S0 of `indelible.` while drafting; not edited here, because Imagery's foundation is Imagery's.

**6. The new 3D masters would outgrow GitHub's free LFS allowance** (1 GB of storage). About 790 MB is committed after 9 October (measured from `git lfs ls-files`), and the allowance also caps downloads at 1 GB a month. **Four new splat masters the Steward added** (`docs/products/brand/3d/3DGScliff.ply`, `3DGSforestFloor.ply`, `campus3DGS.ply`, `campus3DGS2.ply`, about 960 MB together) **are on disk and not committed.** They need another home, or an LFS data pack (Steward's decision). Raised by 1E, 9 October.

---

## Git state

*   **Remote:** indelibleB/indelible, private. **Branches:** `main` holds the last approved commit; **`buildBreakBuild` is where web work happens** (Steward, 1 October 2026).
*   **What is live is committed on `buildBreakBuild` as `e318f07`, "website version - phase 1 public testing"** (Steward, 3 October), and pushed: the rebuild, the stories, the copy, kit v3.3, the 3D masters (in LFS) and prep scripts, the drafts and template 1.3. **`main` is still at `37315b5` (1 October)**, so `main` is not what is live.
*   **The second round is committed on `buildBreakBuild` (9 October, at the Steward's word) and pushed, but not live:** the reviewers' round, the Infrastructure use case, the load work and the R-CON card changes. **The live site still serves `e318f07`.**
*   **Next (Steward, 2 October): once the reviewers' reports are in and the site is approved for production, merge `buildBreakBuild` to `main`**, so that `main` is again what is live. **The five siblings took template 1.3, claim law and the drafts in commits of 3 October** (Imagery `c02d2ce` and Media `91a175e` on `build-break-build`, committed with Windows git, since neither had the line-ending rule yet (both took it the same day, so git now runs from WSL or Windows in all six); Infrastructure `7bca001`, Systems `310fc06` and `lemma` `8f24c04` on `main`), all pushed.
*   **The website flow (Steward, 1 October 2026): an agent builds and tests on `buildBreakBuild`, the Steward tests, the work merges to `main`, and the Steward deploys.** ⛔ **No agent deploys anything, ever.** Deploying is the Steward's act alone (held on 3 October: the agent prepared the build and the command, and the Steward pushed).
*   **Standing rule:** agents propose diffs, the Steward reviews, commits happen on approval. **Cadence (Steward, 1 October 2026):** ask before every commit and push; version only at the end of the day or at a major operational milestone.
*   ⚠ **Git runs from Windows or WSL** (Steward, 1 October 2026). `.gitattributes` is committed and no text is stored with CRLF, so both sides agree. The commit identity and the `github-indelibleB` host alias are set on both.

---

## Archival state and cadence

*   **`archive/weekly/` holds one week**, `WEEK_OF_SEPTEMBER_28.md`, rolled 5 October, one day late. It counts toward **October** (four of its seven days). **September needs no consolidation here**: this repository's first week belongs to October, so there is no September monthly and no September §4b review to run.

| Due | What |
|---|---|
| **End of Sunday 11 October 2026** | Weekly roll of `WEEK_OF_OCTOBER_5.md` to `archive/weekly/`; open `WEEK_OF_OCTOBER_12.md` |
| **End of Saturday 31 October 2026** | October's consolidation: `MONTH_OF_OCTOBER_2026.md`, the month's weeklies filed into `archive/weekly/2026-10/` with a provenance README, and **the first §4b foundation and canon review** |
