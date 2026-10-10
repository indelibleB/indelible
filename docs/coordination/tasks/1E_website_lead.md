# 1E Website Lead: Task File

**Owner:** 1E Website Lead, `indelible.`
**Opened:** 1 October 2026, by S0 at the Steward's direction.
**Role:** the unified website at `indelible.wal.app`. Definition in `docs/foundation/AGENT_PLAYBOOKS.md`.

---

## RESUME HERE

**Last held 6 to 9 October 2026**, wound down in full at the Steward's direction. **Work on `buildBreakBuild`. Never deploy**: you build and test, the Steward tests, the work merges to `main`, and the Steward deploys (you prepare the build and the command, the Steward pushes). Ask before every commit.

> **NOW: the rebuild's second round is committed on `buildBreakBuild` and the Steward is testing it for a few days.** The live site still serves the 3 October build. ⏰ **Its files expire 20 October, 15:10 UTC**: the final push (`--epochs max` or `46`) must land before then, and any test push before R-CON (12 to 16 October) needs at least 2 epochs. **The push is now two steps, from `website/`:** `npm run release` (Brotli-compresses into `dist/` and writes the headers into `dist/ws-resources.json`), then `site-builder deploy dist --epochs <n>`. After a release, `dist/` is Walrus-only; preview with `npm run build && npm run preview`.
>
> *   **Waiting on the Steward:** their review of this round; ratification of the deck's cases (the Camp Fire, the LA fires, the Maryland crash model, FEMA, burn severity are all `agent-verified`, needing ratification only), after which a precedent section could cite them; whether to name Jeremy and Joe and the NASA and Montana Space Grant funding (the page says "two funded research phases"); "for whom first" in Infrastructure's lead; "permanently comparable against copies" on the home story (Imagery's claim law says a record "can only be lost"); the bottom "Start a conversation" on the home page (kept); naming each endeavor in the copyright line (blocker 3, with L1 and L2).
> *   **Imagery's Top Priorities band dropped per-capture signing and self-reported details** (Steward, 9 October: both to be fixed in the prototypes before any showing). Imagery's claim law still lists them; **if a public push happens before those fixes, restore the two lines.**
> *   **Patent check owed:** "anchored at the moment it is made, with every step tracked" on the Infrastructure page names what, not how, but rule 2 of Infrastructure's claim law asks L1 and L0 to clear it before R-CON.
> *   **The release review list, still open:** the Survey's old black and emerald; `public/branding/` (5.3 MB unused); the PWA manifest beside the self-removing worker; cyan on several buttons per view; the camera model (5 MB; its texture seams stop it simplifying, so it needs hand work); `Pending.tsx` unused; `package.json` still named `indelible-blob-website`. **Further load levers, each with a cost:** KTX2 textures (less upload hitch, slight softening).
> *   **What is built:** the home story, with the swirl (the original joins the copies' ring at "lost among the copies"); Infrastructure's general story (the hillside) and its use case (`UtilityScene.tsx`: the Steward's corridor and record models, then the shared check); Imagery's story (the viewfinder now centers on the blob itself) and How it works. **The check (browser, panes, strips, equal) is shared in `story/check.tsx`**; helpers (`fade`, `plate`, `roundedRect`) are in `kit.ts`. All captions are one size, no subheadings. Both endeavor stories are paced at 1000vh, both lower stories at 680vh.
> *   **Rules for any story:** frame the focus clear of the captions, and **check it by projecting the scene's bounds through the camera rig** (no screenshots unless the Steward asks); verdict colors only report results; never set a compressed model's part transform outright; a second canvas gets its own copy of the mark (`cloneMark`). **A lost GPU context now falls back to text** for every story on that visit (`ScrollStory.tsx`); dpr is capped at 1.5.
> *   **Load:** lower stories prefetch 3.5 s after load, on idle; scenes precompile their shaders off screen where the GPU compiles in parallel. The desktop splat is 420,000 splats, 7.1 MB.
> *   **The 3D masters:** the Steward added four new splat masters (`3DGScliff`, `3DGSforestFloor`, `campus3DGS`, `campus3DGS2`, about 960 MB together) that are **not committed**: they would exceed GitHub's 1 GB free LFS allowance. They need another home or an LFS data pack.

---

## Sessions

*(Newest first. Each session records what was asked, what was done, and what was deliberately not done.)*

### 6 to 9 October 2026: the reviewers' round, the Infrastructure deck, and load time

**Asked:** sync as 1E; then every task in the review transcript of Joe and Jeremy (`docs/products/brand/transcriptions/`); questions for the `indelible.Infrastructure` team; on 9 October, the R-CON deck, white paper and three 3D models into a two-phase Infrastructure page; pacing, a placard and a section cut; Imagery's viewfinder, closing line, pacing and two Top Priorities lines; load time without losing fidelity; the R-CON card's "lovely", titles and contact photo; a full wind-down, commit and push.

**Done:** the desktop 3D failure diagnosed by reading the code (GPU load, a leaked probe context, and Chrome blocking WebGL after a crash) and fixed: dpr capped, lens transmission dropped, desktop splat lightened, probe released, lost context falls back to text. Home: name in live type, hero from the Steward's own description, values moved below the endeavors, hero CTA removed, sharper cube still, the agreed captions, the swirl, header +10%, footer +20%, "All rights reserved", capitals lockups. Infrastructure: rebuilt from the deck and white paper, with the team's answers; the use-case story from the Steward's corridor and record models (`prep-web-utility.mjs`), with Imagery's browser for the check because the generated one fused its panes. Imagery: viewfinder centered, closing line trimmed, two priorities removed at the Steward's direction. Load: Brotli pre-compression with headers and caching (`npm run release`, 37.1 MB to 29.8 MB), idle prefetch, shader precompile. Every change tested with `tsc`, ESLint, a production build and a headless smoke run at 1280 and 390 wide; the release tested through a local server sending the same headers; framing checked by projection.

**Deliberately not done:** no deploy; no screenshot passes; no case cited (none ratified); no method described; the footer's entity list (blocker 3); the camera trim (it would not simplify cleanly); the four new splat masters left uncommitted (LFS: about 790 MB committed of the 1 GB allowance).



### 3 October 2026: the push to Walrus, and S0's roll

**Asked:** update the Walrus site with the new code; then, on reflection, only how to push it; then the status of priorities and a coordination cleanup.

**Done:** a fresh production build and audit; read the site's object ID, the builder's version and context, the wallet and the epoch timing, all read-only; gave the Steward the push commands. **Advised 2 epochs over 1:** one would have expired on 6 October, before R-CON, and the site stops serving when its files expire. The Steward pushed. **Then held S0 at the Steward's direction** for the roll (see S0's task file).

**Deliberately not done:** no deploy by the agent (the standing ruling held); no commit; no package rename (offered for the checkpoint).


### 2 October 2026: the two endeavor stories

**Asked:** sync, then the 3D stories for `indelible.Infrastructure` and `indelible.Imagery`. The Steward ruled the commit waits until the website is complete, reviewed and approved for production, and supplied a 3D Gaussian splat of their own (`docs/products/brand/3d/redrocks3DGS.ply`) for Infrastructure.

**Done:** analyzed the splat (y-down, sky shell, pines on red rock, 11 degree tilt) and wrote `tools/prep-web-splat.mjs` (230 MB to 5.1 MB, and 2.6 MB for phones); wrote a small splat renderer; pulled the story shell, canvas and cube assembly out of the home story; built both stories with captions as draft copy in `copy.ts`; replaced the last two "Copy pending" boxes. **Found and fixed before handing over:** the fragment shader used `gl_FragColor`, which three's GLSL3 mode does not define, so the forest would have drawn nothing.

**Deliberately not done:** no screenshot passes or dev-only hooks (Steward rule); no commit; no deploy; no place name for the hillside; no claim of how it was captured.

### 1 October 2026: the R-CON event-card page

**Asked:** sync as 1E; then, on approval, install, build, build the event-card page, retire the Blob name from the tab, delete Admin.

**Done:** `yarn.lock` taken from `indelible.Media` so the build matches what last shipped (CSS hash identical); the site split into two lazy bundles; `#/eventcards/rcon26` built with the `indelible.Infrastructure` lockup, tagged booking, two email buttons, a saved contact, and a one-way home link (Steward); Admin deleted; title and manifest say `indelible.`. Tested with `tsc`, ESLint, a production build and headless renders at 390, 360 and 1280 wide.

**Deliberately not done:** no deploy (Steward: agents never deploy); no commit; nothing on the main site changed beyond the tab name and Admin.

### 1 October 2026, later: event card refinements, then Phase 1

**Asked:** refine the R-CON page (centering, understated interactivity, copy-to-clipboard emails, a contact per person with names, titles and a photo); then Phase 1 of the rebuild with the Steward's rulings on one root page, the Survey, the Media skeleton, the service worker and the Calendly link.

**Done:** the card page rebuilt and tested with a scripted browser (clipboard, live region, downloads, both contact files decoded); the photo label changed to `ENCODING=BASE64` after it did not show in the Windows contacts app (**retest pending on a phone**). Phase 1: tokens and self-hosted fonts, the shell, `media/` dev-only, Survey kept on Formspree without wallet plumbing (the original copy kept in `media/legacy/`), a new newsletter that reports real failures, a self-removing service worker, `data/links.ts` holding every outbound link. Checked with `tsc`, ESLint, a production build audit and screenshots at desktop and phone width.

**Deliberately not done:** no copy invented (all "Copy pending"); no change to the Survey's wording or consent line; no deploy; no commit.

**Then:** the Survey's statements rewritten plainly (Steward: simple and understated), its unreachable path screens removed, its Cancel fixed, and a mocked end-to-end run confirming the same Formspree payload. **Phase 2 first pass** built and screenshotted at eight story beats, no errors.

**Then, later on 1 October:** assessed the Steward's three 3D packages (two image-to-3D reconstructions of the mark and a simpler Manus build); stored the masters in Git LFS under `docs/products/brand/3d/`; wrote the web prep pipeline (parts named, cube material separate, centered, ~270k triangles, ~5 MB); compared painted, hybrid and from-scratch glass at the true logo angle; rendered the 2048 px stills into `logos/`. **The headless Linux browser lost WebGL mid-session**; renders were made through Windows Chrome on the real GPU instead. **Nothing wired into the site yet; nothing committed.**

**Then, the story version 2 was built** in `src/site/story/` from the Steward's models (`public/3d/camera-mirrorless.glb`, 5.0 MB, and `public/3d/indelible-mark-opaline.glb`, 4.2 MB; masters and prep scripts in `docs/products/brand/3d/`): camera, lens dive, sensor and photon, the moment, copies, the cube assembling from the model's parts, the settle at the logo angle, departures. **Passes `tsc` and ESLint. Not yet seen working:** headless captures came back blank and were not chased further. **The Steward tests it on the dev server**, and asked for no dev-only test hooks and no more local screenshot passes (Steward, 1 October): build what ships, and let the Steward's local test be the visual check. **The camera model is still heavy for phones** and wants a further trim once the look is approved.

**Steward tested version 2: "the flow is slick."** Two refinements asked and made: **the cube now assembles from outside in** (base from below, each post from its own side, top from above), so no part crosses the blob, and every part lands exactly in the model, rendering solid once whole; **the departing lights now hand off** from the 3D scene's bottom edge (`story/handoff.ts`) to two page lights (`story/EndeavorLights.tsx`) that travel with the scroll to each card, which lights in its color on arrival. Types, lint and build pass; the Steward checks the look locally.

**Then the Steward saw only the top and base, both landing mid-blob, and no posts.** **Cause, confirmed in the file:** meshopt compression stores each part's position and scale on its node (base at y -0.591, top at 0.623, posts at about 0.77 out, blob at scale 0.685), and the story code set positions and scales outright, sending every part to the center and drawing the blob about 1.5 times too large. **Fixed: parts are moved and sized relative to their stored rest transform** (`restPos`, `restScale` in `StoryScene.tsx`). **Rule for any future model work: never set a compressed model's part transform outright.**

**Then the cube "fends off" the copies (Steward):** the copies keep crowding until the cube arrives; the base lifts them; **the four posts arrive one at a time** (front, right, back, left, each from a different height, with a slight overshoot and settle), each pushing away the copies on its side; the top seals it; any stragglers leave. The "Anyone can look inside" caption moved to 0.82 to follow the sealed cube.

**Then the first copy, at the Steward's direction:** every "Copy pending" box except the two endeavor stories replaced with draft copy from `src/site/copy.ts`: the home hero, six values, endeavor card lines; Infrastructure's problem, "there is no product yet", roadmap-tagged items and its limit; Imagery's two proofs with the prevention limit, the three steps and the amber Top Priorities band led by the analog hole. Types and lint pass. **Not seen running; the Steward reviews locally. Nothing committed.**

