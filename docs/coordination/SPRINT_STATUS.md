# SPRINT STATUS, indelible.

> **The single source of truth for this repository's current state.** Every agent reads this at Step 3 of the sync system. If it contradicts your memory of the project, this file wins.
>
> **This file is always current, like `technical/canon/`: it says what is happening, what is blocked and what is next, and it is revised in place.** The week documents are the append-only record of what happened. **History does not accumulate here.** A closed item leaves this file and is recorded in the week document of the day it closed.

**Last updated:** 26 October 2026, by **S0 CoordinationHub** (the seat held by the session's 1E agent at the Steward's direction), bringing the sync system current: the week of 5 October rolled fifteen days late, the week of 26 October opened, the live site's storage read from the network, and both seats' resume blocks corrected. **1E's unstamped writes of 9 and 19 October are reviewed and adopted unchanged.** ✅ **STAMPED CURRENT.**

**Active week:** [`WEEK_OF_OCTOBER_26.md`](WEEK_OF_OCTOBER_26.md). Earlier weeks are in [`../archive/weekly/`](../archive/weekly/): 28 September and 5 October. **The weeks of 12 and 19 October were never opened**; what was recorded of them is in the 5 October week, under "After this week".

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

> ⏰ **Storage, urgent: 29 of the site's 51 live files expire on 3 November 2026, 15:10 UTC** (read with `site-builder sitemap`, 26 October): every 3D model, the stylesheets, the fonts, the step images, the contact photo and the manifest. **Without them the site loses its styling and every 3D story.** The 19 October push re-stored only the files that changed (paid to April 2028); **`site-builder` does not extend unchanged files.** All 29 are one stored bundle. **The Steward's fix, before then:** `walrus extend --blob-obj-id 0xa3f74f4e846b34aa8c21e623a7f813dd7cc8a1f87dd24c9646f0a1157e09f357 --epochs-extended <n>`, from the wallet that owns the site (epochs run 14 days; at most 53 ahead). **After any later push, run `site-builder sitemap` and check that nothing expires early.** **The push, from `website/`:** `npm run release`, then `site-builder deploy dist --epochs <n>`.

1.  **The website rebuild is live, in testing** (Steward, 3 October). **`indelible.wal.app` is the root and final address**; `indelibleblob.wal.app` points at the same site object and is transitional. The home page (vision and values, the home 3D story, the endeavor cards, the Survey) and both endeavor homes, each with its own 3D story, as far as each endeavor's foundation documents support. **Seat 1E.** **Next, in order:**
    1.  **The Steward's review**: the first round (a recorded conversation, `docs/products/brand/transcriptions/`) was worked in full by 1E on 6 October, the Infrastructure page rebuilt from the R-CON deck on 9 October, and **on 19 October the headers and cards went general** (no "insurance carriers", no wildfire framing in the leads; the stories still carry both cases), the use case became "An example use case", and **Recognition** sections joined both endeavor pages. **All of it is live** (the Steward's push, 19 to 26 October).
    2.  **The final copy edit.** **Infrastructure's page now rests on the R-CON deck and white paper; its real cases wait on ratification** (the Camp Fire, the LA fires, the Maryland crash model, FEMA and burn severity are `agent-verified`, needing the Steward's ratification only). All copy is draft, in `website/src/site/copy.ts`, with its sources; it waits on the Steward's ruling of the **guiding-principles drafts** (`docs/foundation/GUIDING_PRINCIPLES_DRAFT.md` here and in `indelible.Infrastructure`, `indelible.Media`, `indelible.Systems`; drafted by S0 on 1 October; **the root draft's values are proposed as the family's shared standard**). Nothing is installed until the Steward rules.
    3.  **The release review**, before the final push: the Survey still wears the old black and emerald; `public/branding/` ships 5.3 MB of old images; the PWA manifest ships beside the self-removing worker; cyan fills several buttons per view against the kit's rationing rule; the camera model (5 MB) wants a trim for phones; `Pending.tsx` has no users; `website/package.json` still carries the retired name `indelible-blob-website` (internal only, never served).
    4.  **The git checkpoint, the merge to `main`, then the final push** (see the storage note above).
    *   **Standing rulings for the site** (Steward, 1 to 3 October): the home page and the vision-and-values page are one page. **The Survey stays live on Formspree** until an in-house, Walrus-backed replacement exists. **Verify, Guides, Research and Transparency are out of the live build**, kept intact as a dev-only `indelible.Media` skeleton in `website/src/media/`, for Media to take. **The main call to action is "Start a conversation"**, to `https://calendly.com/indelible_collective/30min`. **The 3D visuals are explanation, not claims.** **Every link to `indelibleblob.wal.app` dies.** In-house replacements (survey, GitHub) are the long-term aim.
    *   **Rules the 3D stories now keep** (1E, 2 October): every scene's focus is framed clear of the captions (`StoryCanvas.tsx`); captions sit on a Panel-navy plate; **verdict colors only report results**: anchor green for an exact match, the refusal color for a failed check, bone and slate for everything else (`story/kit.ts`). Masters and prep scripts are in `docs/products/brand/3d/` (Git LFS, about 790 MB of the 1 GB allowance; see blocker 6).
2.  **R-CON 2026 is over: `indelible.Infrastructure` took first place at the Builders Hackathon** (Steward, 19 October), for wildfire resilience and for measurement, reporting and verification of rare earth minerals; recorded on its page under Recognition, beside `indelible.Imagery`'s MSU Venture Competition (second place, Social Impact) and UM Startup Challenge (Most Innovative) results. **The card page `#/eventcards/rcon26` stays live** while the printed cards circulate; **the new business cards will carry a QR code to the main site** (`logos/LiveLogoVersions/qr-codeWebsite.png`). The contact files carry the die-cut sticker and "Founding Steward" titles (9 October). **Still to do:** retest a contact photo on a phone. **Seat 1E.**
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
*   **The first public build was `e318f07`, "website version - phase 1 public testing"** (Steward, 3 October), on `buildBreakBuild`. **`main` is still at `37315b5` (1 October)**, so `main` is not what is live; **what is live is `9aa3e05`'s build**, pushed by the Steward between 19 and 26 October.
*   **`buildBreakBuild` holds, in order:** `b1af9a4` (9 October: the reviewers' round, the Infrastructure use case, the load work, the R-CON card) and `9aa3e05` (19 October: general headers, the example use case, Recognition, the website QR code and the deck-review transcript), both pushed and both live.
*   **Next (Steward, 2 October): once the reviewers' reports are in and the site is approved for production, merge `buildBreakBuild` to `main`**, so that `main` is again what is live. **The five siblings took template 1.3, claim law and the drafts in commits of 3 October** (Imagery `c02d2ce` and Media `91a175e` on `build-break-build`, committed with Windows git, since neither had the line-ending rule yet (both took it the same day, so git now runs from WSL or Windows in all six); Infrastructure `7bca001`, Systems `310fc06` and `lemma` `8f24c04` on `main`), all pushed.
*   **The website flow (Steward, 1 October 2026): an agent builds and tests on `buildBreakBuild`, the Steward tests, the work merges to `main`, and the Steward deploys.** ⛔ **No agent deploys anything, ever.** Deploying is the Steward's act alone (held on 3 October: the agent prepared the build and the command, and the Steward pushed).
*   **Standing rule:** agents propose diffs, the Steward reviews, commits happen on approval. **Cadence (Steward, 1 October 2026):** ask before every commit and push; version only at the end of the day or at a major operational milestone.
*   ⚠ **Git runs from Windows or WSL** (Steward, 1 October 2026). `.gitattributes` is committed and no text is stored with CRLF, so both sides agree. The commit identity and the `github-indelibleB` host alias are set on both.

---

## Archival state and cadence

*   **`archive/weekly/` holds two weeks:** `WEEK_OF_SEPTEMBER_28.md` (rolled 5 October, one day late) and `WEEK_OF_OCTOBER_5.md` (rolled 26 October, fifteen days late). Both count toward **October**. **The weeks of 12 and 19 October have no weekly**: they were never opened, and nothing is reconstructed for them. **September needs no consolidation here**: this repository's first week belongs to October.

| Due | What |
|---|---|
| **End of Sunday 1 November 2026** | Weekly roll of `WEEK_OF_OCTOBER_26.md`, then **October's consolidation**: `MONTH_OF_OCTOBER_2026.md`, the month's three weeklies filed into `archive/weekly/2026-10/` with a provenance README naming the two weeks that were never opened, and **the first §4b foundation and canon review**. *(Held to 1 November, not 31 October, because the week of 26 October is six days October's and belongs to its consolidation.)* Then open `WEEK_OF_NOVEMBER_2.md`. |
