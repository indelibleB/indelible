# Coordination Hub, Week of October 5 to October 11, 2026

**ACTIVE WEEK.** Opened 5 October 2026 by S0 at the weekly roll, **one day late**, the seat held by the session's 1E agent at the Steward's direction. [`WEEK_OF_SEPTEMBER_28.md`](../archive/weekly/WEEK_OF_SEPTEMBER_28.md) was stamped and rolled to `archive/weekly/` in the same act.

> **This document is append-only, like `ledger/`. `SPRINT_STATUS.md` is always current, like `canon/`.** Work is recorded here in the day it happened, by whichever agent did it. **No agent stamps; declaring a file current is S0's roll act alone.**

---

## Overview

**The rebuilt website is live on Walrus in testing, and reviewers are reporting** (Steward). This week holds the reviewers' reports, then the copy edit and release review, the merge of `buildBreakBuild` to `main`, and **the final push, which must land before the live files expire on 20 October.** **R-CON runs 12 to 16 October**; its presentation series is `indelible.Infrastructure`'s, built by that repository's own S4. Brand kit follow-ups continue here.

---

## Daily logs

### Monday 5 October: the logos, one shade, and the roll

*   **The Steward reorganized `docs/products/brand/logos/`:** `LiveLogoVersions/` now holds every file in current use, including the approved endeavor set in `final-endeavors-pngs/` (no longer under a folder named for a word the kit never uses for an endeavor); `BrandLogos&Elements/` holds the retired title-case endeavor files and the earlier Imagery print logo. **The two wordmark SVGs were removed in the same pass**, and `indelible-dark-backgroundWordOnly.png` was added.
*   **The Steward ruled Infrastructure's light-ground cyan is the kit's `#00BCCD`.** The approved `INFRASTRUCTURE-light-background` and `-transparent` files filled the word with `#01B3C9`; **recolored to `#00BCCD`**, solid pixels exact, anti-aliased edges re-mixed at their original blend, transparency kept, nothing outside the word touched (checked by sampling and by eye; originals backed up outside the repository).
*   **Brand kit, the same day:** its paths follow the reorganization, the corrected lockup is embedded, the ruling is recorded in section 05, and the three questions it answered left section 10. **Still owed to the kit:** the wordmark. The word-only PNG serves dark-ground screen use, but not light grounds, print at size or one-color work, which the SVGs did; **recommended:** restore the SVGs from git unchanged and keep the PNG beside them. **Awaiting the Steward.**
*   **The Steward ruled the wordmark SVGs come back:** `indelible_wordmark.svg` and `indelible_wordmark_print.svg` restored to `LiveLogoVersions/` from git, byte for byte identical to their committed versions. The kit's references hold again, and the word-only PNG stays beside them for dark-ground screen use.
*   **The weekly roll, by S0:** `WEEK_OF_SEPTEMBER_28.md` stamped closed, its late roll stated, its content adopted unchanged, and moved to `archive/weekly/` by copy and byte comparison, the original to be removed only after the copy is committed (S0's rule 5). This document opened. `SPRINT_STATUS.md` restamped. **The siblings' weeks are rolled by their own S0s.** Committed and pushed as `d7d571d` at the Steward's word, with the kit, the logos and the records; the archived copy was then compared again (identical) and the original removed from `coordination/`, **its deletion left uncommitted for the next session's close** (Steward).

*   **Brand kit v3.5, at the Steward's direction.** **The 3D snapshots:** both marks rendered in three.js exactly as the website draws the mark (its glass, studio light and the logo angle), at 4096 and 2048 px, transparent: `indelible-mark-{opaline,dark}-3d-{4096,2048}.png` in `LiveLogoVersions/`, with the render scripts in `3d/tools/`. The dark mark is not on the website; it renders from its master with the same treatment. The 1 October stills moved to `BrandLogos&Elements/` as `...-3d-render-20261001.png`. **The 2D marks at 2048 px:** the approved 386 and 363 px marks upscaled with Real-ESRGAN's anime model, the clearest of three methods compared at full size. **A cleanup pass on the dark mark was tried and declined by the Steward** (it dulled the logo); the unretouched upscale is the one used. **No 4096 2D version:** that would stretch the upscale too far. **The Steward will return to the generator for larger originals.** A Blender re-render was tried first and abandoned, because it answered neither need. Section 03 names the large versions, section 04 shows the snapshots, and the cover now says `logos/LiveLogoVersions/`. Checked at desktop and phone width. **Nothing committed.**

*   **The session wound down in full**, at the Steward's direction: both resume blocks reread and corrected (S0's still said the siblings needed Windows git and listed the restored wordmarks as owed; 1E's pointed at kit v3.4), `SPRINT_STATUS.md` restamped, and **everything committed and pushed at the Steward's word**, including the removal of the rolled week's original. **Open for the next session:** the reviewers' reports on the live site; the 20 October storage deadline; the roll at the end of Sunday 11 October.

### Tuesday 6 October: the reviewers' round, by 1E

*   **The first review arrived as a recorded conversation** between the Steward and Joe Alexander (`docs/products/brand/transcriptions/`, added by the Steward with `Translation_Lexicon.md`; the Steward also renamed `logos/BrandLogos&Elements/` to `logos/IterationsThroughBrandLogos&Elements/`). **1E worked every task in it**, at the Steward's direction.
*   **The desktop 3D failure:** reviewers' desktops often showed only the text fallback, and Chrome eventually refused 3D for the site. **Cause, by reading the code:** heavy GPU work (dpr 2, a transmission material, a 15 MB splat) and a WebGL probe context that was never released. **Fixed:** dpr capped at 1.5, the lens tinted rather than transmissive, the desktop splat cut to 420,000 splats (7.1 MB), the probe released, and a lost context now falls back to text. **Not yet confirmed on the reviewer's desktop.**
*   **The home page:** the name in live type replaces "INDELIBLE." in capitals; the hero is boiled down from the Steward's own description; the values move below the story and the endeavors; "Start a conversation" leaves the hero; a 768 px still replaces the grainy 256 px one; the story's captions are the ones settled in the conversation, one size, no subheadings; the copies swirl until the original is lost among them; header +10%, footer +20%, "All rights reserved"; the endeavor lockups set the word in capitals, per kit v3.4.
*   **Questions to the `indelible.Infrastructure` team** were written and answered the same day (the leading problem, what exists, what the record settles, the scenario, ratification, the one sentence, words, R-CON status, deck to site). **A draft Infrastructure page took their answers.**

### Friday 9 October: the R-CON deck into the Infrastructure page, and load time, by 1E

*   **The Infrastructure page was rebuilt from the R-CON deck and white paper** (`indelible.Infrastructure`, `docs/products/rcon/`), in two phases: the general story over the hillside, then the use case, **"Was the clearance done before the fire?"**, always labeled an illustration. **The use case is a new 3D story** from the Steward's three models (`docs/products/brand/3d/roninUtilityUseCaseStep1Capture/`, `...Step2Record/`, `...Step3Verify/`, prepared by the new `tools/prep-web-utility.mjs`). **Step 3's generated browser fused its panes and strips**, so the check uses Imagery's browser, now shared by both endeavors (`story/check.tsx`; Steward: whatever makes the flow slickest). **No case is cited:** every case in the deck is `agent-verified`, not ratified.
*   **At the Steward's direction:** the use case's last placard and the "What a checkable record would change" section removed; both endeavors' stories paced slower; Imagery's viewfinder centered on the blob itself; Imagery's closing line ends at "That is what indelible.Imagery proves."; **per-capture signing and self-reported details removed from Imagery's Top Priorities band**, to be fixed in the prototypes before any showing (Imagery's claim law still lists them; flagged in `SPRINT_STATUS.md`).
*   **Load time, with no loss of fidelity:** Walrus serves files uncompressed (`content-encoding: identity`, measured on the live site). **The new `npm run release` stores them Brotli-compressed** and writes the headers into `ws-resources.json`, as the Walrus Sites docs describe, with year-long caching for hashed files: **37.1 MB to 29.8 MB**, the 3D library 985 KB to 220 KB. Lower stories now prefetch on idle, and scenes precompile their shaders off screen. Tested through a local server sending the same headers.
*   **The R-CON card:** "lovely" lowercased; both titles "Founding Steward"; both contact files carry the die-cut sticker on navy.
*   **Committed and pushed on `buildBreakBuild` at the Steward's word**, after a full wind-down. **Not committed:** four new splat masters (about 960 MB; they would exceed GitHub's 1 GB free LFS allowance) and `3d/B1689-7005.pdf`, for the Steward to place.

---

## Current state and handoff

**This document is the append-only record.** Current state lives in [`SPRINT_STATUS.md`](SPRINT_STATUS.md), and S0's handoff in [`tasks/S0_coordination_hub.md`](tasks/S0_coordination_hub.md).
