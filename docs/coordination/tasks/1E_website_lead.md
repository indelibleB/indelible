# 1E Website Lead: Task File

**Owner:** 1E Website Lead, `indelible.`
**Opened:** 1 October 2026, by S0 at the Steward's direction.
**Role:** the unified website at `indelible.wal.app`. Definition in `docs/foundation/AGENT_PLAYBOOKS.md`.

---

## RESUME HERE

**Last held 2 to 3 October 2026**, wound down in full at the Steward's direction. **Work on `buildBreakBuild`. Never deploy**: you build and test, the Steward tests, the work merges to `main`, and the Steward deploys (held on 3 October: you prepare the build and the command, the Steward pushes). Ask before every commit.

> **NOW: the site is live on Walrus, in testing, and several reviewers are reviewing it** (Steward, 3 October); **wait for their reports** before the copy edit and release review. **Its source is committed on `buildBreakBuild` as `e318f07` and pushed; the merge to `main` follows approval.** ⏰ **Its new files expire 20 October, 15:10 UTC** (2 epochs): the final push, `--epochs max` or `46`, must land before then. **Next, in order:** the Steward's review on Walrus, desktop and phone; the final copy edit (`src/site/copy.ts`, all draft, waiting on the guiding-principles rulings); the release review; the git checkpoint and merge to `main`; the final push. **R-CON, 12 to 16 October:** open the printed `#/eventcards/rcon26` URL on a phone and retest the contact photo there.
>
> *   **Follow brand kit v3.5 on the site:** the endeavor lockup sets the endeavor's word in capitals (since v3.4); the header and endeavor heroes still set title case in live type.
> *   **The release review list:** the Survey still wears the old black and emerald; `public/branding/` ships 5.3 MB of old images; the PWA manifest ships beside the self-removing worker; cyan fills several buttons per view against the kit's rationing rule; the camera model (5 MB) wants a trim for phones; `Pending.tsx` has no users; `website/package.json` is still named `indelible-blob-website` (rename to `indelible-website` and update the lockfile; the root scripts call it by folder).
> *   **What is built:** the home story (approved); Infrastructure's story, from the Steward's splat with our own renderer (`story/splats/`); Imagery's story; Imagery's 3D How it works (`story/HowItWorksScene.tsx`), with the illustrated cards as its fallback. Shared: `ScrollStory.tsx`, `StoryCanvas.tsx`, `kit.ts`. Models in `public/3d/`; masters and prep scripts in `docs/products/brand/3d/` (Git LFS).
> *   **Rules for any story:** frame the focus clear of the captions (`StoryCanvas` does it: 62% across and 40% down, 34% down on phones); captions sit on the Panel-navy plate; **verdict colors only report results** (`kit.ts`: ANCHOR for an exact match, REFUSE for a failed check, BONE and SLATE for the rest; identity cyan and lavender name things and are never decoration). **Never set a compressed model's part transform outright**; move it relative to its rest transform. **A second canvas on a page gets its own copy of the mark** (`cloneMark`).
> *   **The splat's weight:** 15.0 MB on desktop with first-order view-dependent color (measured subtle), 5.1 MB on phones. The 9.8 MB file without it is one prep command away.
> *   **`src/media/` is dev-only**, and the production build carries none of it. **Nothing on the main site links to `#/eventcards/...`.**
> *   **Visual checks:** the Steward's own test is the check. **Screenshot passes only when the Steward asks** (they asked for the readability review of 2 October), and diagnosis by measurement is fine.

---

## Sessions

*(Newest first. Each session records what was asked, what was done, and what was deliberately not done.)*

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

