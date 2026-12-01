# October 2026, indelible.

**Written 1 December 2026 by S0** (the seat held by the session's 1E agent at the Steward's direction), at October's consolidation, a month late. **A monthly is what we later said about a month; the weeklies are what was written at the time**, and they are in [`../weekly/2026-10/`](../weekly/2026-10/). Where this summary and a weekly disagree, the weekly wins.

**The weeks:** 28 September (four October days), 5 October, and 26 October (six October days). **The weeks of 12 and 19 October were never opened**; what was recorded of them is in the week of 5 October, under "After this week".

---

## The month in one paragraph

**This repository came into being and put the website live.** It took the family template (and built the canonical one) on 30 September, opened seats S0 and 1E, and on 3 October **the rebuilt website went live on Walrus**: the home page with its 3D story, both endeavor homes with their own 3D stories, Imagery's How it works in 3D, the Survey and the R-CON event cards. Reviewers reported in, and the site was reworked through October: the desktop 3D failures fixed, the Infrastructure page rebuilt from the R-CON deck with a 3D use case, headers made general rather than about one industry, and Recognition added. **The brand kit went from v3.0 to v3.5.** **`indelible.Infrastructure` won first place at R-CON's Builders Hackathon.** The month ended with the sync system brought current after it had drifted.

## What happened, by thread

**The repository and the method.** Template 1.0 created in `template/` and taken here (30 September); 1.1 (git from Windows or WSL), 1.2 (the commit cadence) and 1.3 ("Steward" replaces "C.I.C.") propagated to all six repositories, byte-identical. **The Steward set the commit cadence on 1 October:** ask before every commit and push, version at the end of the day or at a milestone. Seat 1E Website Lead opened on 1 October.

**The website.** The Steward's rulings of 1 October: `indelible.wal.app` is the root; the root page gives vision and values and leads to each endeavor; "endeavors" replaces "ventures" in public copy, on trial; the Admin page deleted; old features kept as a dev-only `indelible.Media` skeleton. Phase 1 cut the production build from about 660 KB to 110 KB compressed. **Live on 3 October** (`e318f07`). The reviewers' round of 6 October fixed the desktop 3D failures (dpr capped at 1.5, the lens tinted, the splat cut to 420,000 splats, the WebGL probe released, a lost context falling back to text). On 9 October the Infrastructure page was rebuilt from the R-CON deck and white paper, with the utility use case in 3D, and **the release step began compressing files for Walrus** (37.1 MB to 29.8 MB). On 19 October the headers and cards went general (`9aa3e05`), with Recognition for R-CON and Imagery's two awards.

**The brand kit.** v3.0 to v3.5 between 1 and 5 October: one kit for every endeavor, the endeavor colors measured from the masters (Infrastructure `#00FFFF` / `#00BCCD`, Imagery `#E3D8FF` / `#6A4BA8`), the approved endeavor lockups, the mark in 3D as built, and the logos reorganized by the Steward into `LiveLogoVersions/` and `IterationsThroughBrandLogos&Elements/`.

**Outside the site.** The guiding-principles drafts for four repositories (1 October, awaiting the Steward). The Translation Lexicon arrived here with the deck-review transcript (6 October). The BIA Hub venture canvas condensed for CoBuild's working group (19 October). Call preparation for the Steward (26 October).

**Storage.** The site's files were found expiring on two dates, because `site-builder` does not extend unchanged files; the lesson, recorded on 26 October: **after every publish, read `site-builder sitemap` and check nothing expires early.**

## How the method held

**Rolls ran late all month:** the week of 28 September one day late, the week of 5 October fifteen days late, the weeks of 12 and 19 October never opened, and the week of 26 October thirty days late. **The cause is the same each time: a roll needs a session, and none ran on its day.** The sync system was brought current on 26 October, and again on 1 December.

## The first §4b review (1 December 2026)

Run at this consolidation, over the foundation (`GUIDING_PRINCIPLES.md`, `METHOD_TO_THE_MADNESS.md`, `AGENT_PLAYBOOKS.md`, `CLAIM_LAW.md`, `INHERITANCE.md`), the root files (`AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/README.md`) and the technical canon. **Outside its scope, and why:** the drafts awaiting the Steward (`GUIDING_PRINCIPLES_DRAFT.md`), because they are proposals, not foundation; the products tier, which is reviewed by the seats that own it.

1. **Claim-law agreement:** no disagreement between foundation and claim law. **Proposed to the Steward:** claim law names `POSITIONING_AND_VOICE.md` as the settled wording and records the building-in-public ruling.
2. **Retired names and phrases:** none in live foundation or root files. The draft's source list names "the Translation Lexicon", correctly for when it was written.
3. **Present-tense capability claims:** none found.
4. **Misdirecting instructions:** none in the foundation or root files; both site addresses resolve. **The technical canon's `THREAT_MODEL_GROUNDING.md` links to files that exist only in `indelible.Imagery`** (blocker 7, for 1D or the Executive Engineer).
5. **Roster completeness:** S0 and 1E appear in every table.
6. **Inheritance:** `AGENTS.md` (but for its owned line), `CLAUDE.md`, `METHOD_TO_THE_MADNESS.md`, `archive/README.md`, `.gitattributes`, and the inherited sections of `AGENT_PLAYBOOKS.md` and `technical/README.md` match template 1.3 exactly. No drift.
