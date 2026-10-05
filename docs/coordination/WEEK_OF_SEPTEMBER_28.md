# Coordination Hub, Week of September 28 to October 4, 2026

**CLOSED. Stamped by S0, 5 October 2026.** Opened 30 September 2026. **Opened in `indelible` from template 1.0** by S0 of `indelible.Imagery`, holding the seat at the C.I.C.'s direction for the family's reorganization.

> **The roll was one day late.** The week ended at the end of Sunday 4 October; it was rolled on Monday 5 October by S0, the seat held by the session's 1E agent at the Steward's direction. **All unstamped content is reviewed and adopted unchanged:** 1E's entries of 1 to 4 October and S0's of 1, 3 and 4 October. **Nothing of 5 October is recorded here.** The week has three September days and four October days, so it counts toward October (METHOD §4). Continues in `WEEK_OF_OCTOBER_5.md`.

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

**Seat 1E Website Lead was opened** (METHOD §7): role section and roster in `AGENT_PLAYBOOKS.md`, and `tasks/1E_website_lead.md`.

**Later: committed and pushed across the family, at C.I.C. direction.** Here `eacbd4e`; `indelible.Imagery` `45cc07d`, `indelible.Infrastructure` `203eb3d`, `indelible.Media` `257a8a5`, `indelible.Systems` `cbc822d`, `lemma` `49bacc2`, each carrying 30 September's outstanding work and template 1.1. **Imagery's four deliberately unstaged deletions stayed out** (its blocker 3c). Two Windows download markers beside the new sticker marks were deleted rather than committed (blocker 4).

**The event-card URL was ruled: `indelible.wal.app/#/eventcards/rcon26`**, and `#/eventcards/rcon26/<member>` per team member. **Naming is always explicit** (C.I.C.), so each event's cards, and each member's, can be counted by the follow-ups they produce.

**The brand kit became v3.0, at C.I.C. direction.** Renamed `indelible_Brand_Kit.html`, the one kit for `indelible.` and every endeavor, built from `logos/` only. **Added to `logos/`:** two text-free symbols cut from the transparent lockups (`indelible-mark-opaline-cube.png`, `indelible-mark-dark-cube.png`), the `indelible.` wordmark as vector in screen and print (`indelible_wordmark.svg`, `indelible_wordmark_print.svg`, from the earlier outlines), and the die-cut sticker renamed `indelible-sticker-die-cut.png`. **New in the kit:** "endeavors" and the never-list of "subsidiary," "parent" and "umbrella"; the two cube finishes, one per ground; the mark in 3D; endeavor name colors, with **Infrastructure, Media and Systems not yet chosen**; contrast measured, every text color passing WCAG AA. **Left out on purpose:** v2.0's voice spine, register by room and figure rules, which are `indelible.Imagery`'s claim material. **Blocker 2 closed.** Live references repointed here and in `indelible.Imagery`.

**Then kit v3.1, from the C.I.C.'s decided layouts.** The endeavor lockup is **stacked**, with a **compact header** variant that sets the endeavor's word in capitals. **Infrastructure is cyan** (`#00FFFF` on dark, `#00BCCD` on light); **Imagery is pale lavender** (`#E3D8FE` on dark). Asked once, because the message and the graphics disagreed; **the graphics rule.** The light-ground period moved from `#0E7490` to `#00BCCD`, matching the light masters. Five layout exports were added to `logos/` under explicit names.

**Then kit v3.2, measured from the full-resolution masters.** The endeavor sets in `indelible.Imagery` and `indelible.Infrastructure` were sampled variant by variant: **every name has a dark-ground shade and a light-ground shade.** Infrastructure `#00FFFF` / `#00BCCD`; Imagery `#E3D8FF` / `#6A4BA8`; indelible `#F2F4FF` / `#0A0E27`; the period `#00FFFF` / `#00BCCD`. **This corrects v3.1's `#E3D8FE`**, read from a compressed copy. The nine masters were copied into `logos/` byte-identical, replacing v3.1's five compressed exports.

**The C.I.C. set the commit cadence:** ask before every commit and push, and version only at the end of the day or at a major operational milestone. **S0 had committed v3.1 and the Imagery cleanup without a fresh ask**; nothing after that was committed.

**Template 1.2, at C.I.C. direction**: the commit cadence joins `AGENTS.md` and General Shared Knowledge, and the inherited ignore line becomes `*Zone.Identifier`. Propagated to all six repositories and verified byte-identical; **`indelible.Imagery` took the inherited `.gitignore` block for the first time.** **Blocker 4 closed.** **The C.I.C. retired `BrandLogos&Elements/`**, the earlier `indelible.Imagery` set, by emptying it; the deletion was committed with the day's work, and the kit and `README.md` now say the set lives in git history. The day's work was committed and pushed in every repository at the C.I.C.'s word, as the session's close.

**S0 wound down its first session.**

**1E held its seat for the first time**, the same day, on `buildBreakBuild`. **Built the R-CON event-card page** at `#/eventcards/rcon26`: its own small bundle, about 70 KB compressed rather than the whole site's 660 KB, with no 3D scene or wallet code; the `indelible.Infrastructure` lockup; a tagged Calendly button (Calendly records `utm_*` tags on bookings); email buttons for jeremy.indelible@proton.me and joe.indelible@proton.me; a saved contact noting "Met at R-CON 2026"; and **a home link in the corner that leads out only**, since nothing on the site links back (C.I.C.). Instrument Sans is served from the site, with its license. **Also:** the Admin page deleted; the browser tab and app name now say `indelible.`; dependencies pinned to the last shipped `yarn.lock`, and the build's CSS matched the live site's byte for byte. Tested at three screen sizes, with and without motion. **The C.I.C. ruled that no agent deploys**: an agent tests on `buildBreakBuild`, the C.I.C. tests locally, the work merges to `main`, and the C.I.C. deploys. **Nothing committed.**

**Later, 1E built Phase 1 of the rebuild on `buildBreakBuild`**, after the C.I.C. ruled the home page and the vision-and-values page one page, the Survey live on Formspree, the old features unplugged into a `media/` skeleton, and "Start a conversation" to the new Calendly link. **The production build fell from about 660 KB to about 110 KB compressed**, and was checked to carry no wallet, Seal or verifier code and no Google Fonts. **Found and fixed:** the old footer newsletter's private mode encrypted a signup and discarded it while saying "You're subscribed!", and its public mode said the same when Formspree failed. The Survey's equivalent option was already disabled, so the Survey was not affected. **The event card** now copies each email instead of opening a mail app, and saves a contact per person (Jeremy Jeffay and Joe Alexander, their titles, the dark cube as the photo).

**S0 then drafted the guiding principles** for `indelible.`, `indelible.Infrastructure`, `indelible.Media` and `indelible.Systems`, at C.I.C. direction, each as `GUIDING_PRINCIPLES_DRAFT.md` beside the skeleton, **awaiting the C.I.C.** Blocker 5 opened for drift found in `indelible.Imagery`'s foundation. **Nothing committed.**

---

### Thursday 1 October, evening: the home story and the first copy

*   **1E finished the home page's 3D story** with the Steward's models, and the Steward approved it after three refinements: the cube assembling from outside in, the copies fended off as it arrives, and the departing lights handed off to the endeavor cards. **A bug of 1E's was found and fixed on the way:** the compressed models store each part's position on the part, and setting it outright had sent every piece to the center of the blob.
*   **The first site copy went in as a draft** (`website/src/site/copy.ts`), from the root guiding-principles draft and each endeavor's claim law, for the Steward to review on the dev server. **Nothing committed.**

### Thursday 1 October, late: template 1.3, the Steward and claim law

*   **Template 1.3 propagated by S0 of `indelible.`, at the Steward's direction.** **"Steward" replaces "C.I.C."** for the human who sets the mission, rules on proposals and approves every commit and deploy: the acronym meant nothing to anyone but its author, and read to others as "commander in chief". **Live documents use the new word; records keep the words they were written in, so earlier entries in this document still say "C.I.C."** **Claim law moved out of the sprint file into `docs/foundation/CLAIM_LAW.md`** and joined step 1 of the sync system, because a standing rule does not belong in the active workspace. The template gained a `CLAIM_LAW.md` skeleton; this repository's draft guiding principles and the brand kit point to the new file. `INHERITANCE.md` records 1.3. **Nothing committed.**


---

### Friday 2 October, early: the session closes

*   **S0 and 1E wound down** at the Steward's direction, across their task files, this document and `SPRINT_STATUS.md` (stamped current). **No git work tonight:** the Steward reviews the site in its latest form and commits before any further breaking work. **Next session:** the two endeavor pages' 3D stories.

### Friday 2 October: the endeavor stories

*   **The Steward ruled the commit checkpoint:** work continues until the website is complete, then it is committed once, reviewed and approved for production.
*   **1E built both endeavor pages' 3D stories on `buildBreakBuild`**, replacing the last two "Copy pending" boxes. **Infrastructure's is drawn from the Steward's own capture**, a 3D Gaussian splat of a red-rock and pine hillside (`docs/products/brand/3d/redrocks3DGS.ply`, 231 MB, in Git LFS; the folder now uses about 420 MB of the 1 GB allowance), prepared by a new script to 5.1 MB, and 2.6 MB for phones, and drawn by a small renderer of 1E's own rather than a 900 KB library. A drawn drone's pass reveals the model; the trees vanish from it without anything showing; the limit is stated; the model gathers into the blob as the cube forms. **Imagery's** draws only what its claim law calls proven: capture, a fingerprint on a public record, anyone checking, and an edited copy whose whole fingerprint changes. The home story now shares their shell and cube assembly, its timing unchanged. **Captions are draft copy in `copy.ts`.** Types, lint, a production build, a headless WebGL2 compile of the splat shaders (which caught a fragment-shader error, fixed) and a check of the loader on the real file pass. **Not yet seen running; the Steward reviews locally. Nothing committed.**

*   **Later: the Steward tested.** The drone's pass worked and the splat did not draw. **Cause, 1E's:** each splat's quad was built with its axes turned clockwise, so all of them were culled as back faces, silently. Fixed, and drawn double-sided. **Imagery's How it works was rebuilt after the Steward's Startup World Cup solution slide** ("Made at capture. Not inferred afterward.") with its three poster illustrations. The Steward ruled the hillside needs no place name or capture method. **Nothing committed.**

*   **Last, at the Steward's direction:** Imagery's How it works became a short 3D story of one insurance claim at a house, from the Steward's 3D models of the slide's three illustrations, the brand's mark standing in for their blob; the illustrated cards remain as its fallback. The splat was made sharper by keeping every surviving splat on desktop, a detail-keeping set on phones, and a closer view. **Nothing committed.**

*   **Then, the Steward's two notes on How it works and a try at view-dependent color:** the browser's panes are built clean in code, because the generator had modeled the flat blob into their surface, and both hash strips now carry the slide's one pattern, so the fingerprints match exactly. The splat keeps first-order view-dependent color on desktop (15.0 MB), measured as a subtle shift. **Nothing committed.**

*   **Then a readability and brand-color review of all four 3D stories, at the Steward's direction,** captured at every caption on desktop and phone. **Fixed:** each scene's focus now renders clear of the captions (a shared framing rule); captions sit on a quiet panel in the kit's Panel navy and hand off without overlapping; arrivals and departures that slid through captions are short fades; Imagery's early photos sit higher. **Brand colors:** matches are now the kit's anchor green (it had been Infrastructure's cyan), failed checks the refusal color, and cyan, amber and white used decoratively became bone; the washing glow is gone. The values heading on the home page is centered. **Infrastructure's frames were not captured** (the Steward stopped it: the caption panel settles its readability). **Nothing committed.**

---

### Saturday 3 October: the site goes live

*   **The Steward put the rebuilt website live on Walrus**, from `buildBreakBuild`'s working tree, updating the existing site object `0x045ff5…19cb` on mainnet: the home page and its 3D story, both endeavor homes with their 3D stories and Imagery's 3D How it works, the Survey, and the R-CON page at `#/eventcards/rcon26`. **The agent prepared the build (types, lint, a clean audit: no wallet, verifier or Seal code; 39 MB in 45 files) and the command; the Steward pushed**, keeping the ruling that no agent deploys. **Stored for 2 epochs, a testing choice:** the new files expire on **20 October at 15:10 UTC**, so the final push must land before then. One epoch would have ended on 6 October, before R-CON.
*   **Nothing is committed:** the live site's source exists only in the working tree until the checkpoint, by the Steward's choice to test on Walrus first.
*   **The Steward noticed the build still prints `indelible-blob-website`:** the internal package name in `website/package.json`, never served. Its rename joins the release review.
*   **S0's roll of `SPRINT_STATUS.md`**, at the Steward's direction, the seat held by the session's 1E agent: **closed and moved out:** the R-CON page's merge-and-deploy step, the endeavor stories' local review, the first copy's arrival; **corrected:** "`main` is what is live" (no longer true) and a Priority 2 line that kept Verify and the Guides on the site until Media deploys, which the Steward's later ruling of 1 October had replaced; **added:** the 20 October deadline and the release-review list. Stamped current. **The weekly roll waits for the end of Sunday 4 October**, per the rule that a week rolls at the end of its last day.
*   **Brand kit v3.3**, at the Steward's direction, S0's seat still held: section 04 now shows the mark in 3D as built, with both 2048 px stills on their own grounds (opaline on navy, dark on white), the rules a 3D story keeps, and where the masters live; section 09 gains the website's 3D stories and the process illustrations; section 10 drops the two assets now delivered. **A phone-width defect older than this version was fixed in the same pass:** the page scrolled sideways at 390 px, from the name examples, the endeavor lockups and one image; each now fits, names unbroken. v3.2 is kept as the scratch backup until the commit.
*   **The Steward asked for an R-CON presentation series in the Startup World Cup format** (deck with PDF and PPTX, one-page executive summary, light and dark 24x36 posters, image briefs). **It belongs to `indelible.Infrastructure`**, whose sprint file already names it the Steward's next session there and says to open the seat that builds it first; **nothing was built here**, keeping the rule that this repository's agents do not work in siblings. The agent's proposed process and six open questions went with the Steward to that repository's S0.
*   **The session wound down** at the Steward's direction.
*   **Then, at the Steward's word: committed and pushed to `buildBreakBuild` as `e318f07`, "website version - phase 1 public testing"**: 138 files, 24 masters in LFS (668 MB). The first push uploaded the LFS objects and then lost its connection before the commit landed; the retry landed it, and the remote was checked to match. **`main` stays at `37315b5` until the merge after the reviewers' reports.** The four coordination files that described the work as uncommitted were corrected after it, and committed and pushed as a follow-up at the Steward's word (`96d46e6`).
*   **Then the five siblings, at the Steward's word:** template 1.3, claim law and the guiding-principles drafts. `indelible.Imagery` (`c02d2ce`) and `indelible.Media` (`91a175e`) were committed with **Windows git**, because neither carries the line-ending rule: WSL git showed 87 and 575 changed files there, of which 30 and 21 were real, and Windows git saw exactly those. `indelible.Infrastructure` (`7bca001`, with its two all-caps lockups, which settles the open question on the first), `indelible.Systems` (`310fc06`) and `lemma` (`8f24c04`, its own identity) with WSL git. Every push was checked against the remote.

### Sunday 4 October: the endeavor lockups

*   **Brand kit v3.4, at the Steward's direction:** the Steward's approved endeavor lockups (`logos/final-endeavors-pngs/final-subsidiary-pngs/`, with its own README) replace the title-case stacked lockups and the compact header. **The rule changed with them:** in the lockup the endeavor's word is set in capitals; in running text it keeps one capital, `indelible.Imagery`. Sections 01, 03 and 09 and the live-type lockups follow; rendered at desktop and phone width with no sideways scroll. **Left for the Steward** (kit section 10): retiring the superseded files, the folder name, and one shade (`#01B3C9` sampled against the kit's `#00BCCD`). **The website's live-type lockups still set title case;** following the kit there is 1E's, after the reviewers' reports. **Nothing committed.**
*   **The weekly roll is due at the end of today.**

---

## Current state and handoff

**This document is the append-only record.** Current state lives in [`SPRINT_STATUS.md`](SPRINT_STATUS.md), and S0's handoff in [`tasks/S0_coordination_hub.md`](tasks/S0_coordination_hub.md).
