# How the indelible. website is built, and why

*Sent by the Steward to the CoBuild website team. Written by indelible.'s website lead (1E) on 23 and 24 November 2026, from measurements of both live sites and both source folders taken 23 November 2026. A ledger entry: it records the note as sent and is not revised; anything later goes in a new entry.*

The two sites are organized very differently. This explains the reasoning behind indelible.'s structure, what it costs us, and which parts are worth borrowing for CoBuild without changing how your team works.

## The short version

The two sites look different because they do different jobs. indelible.'s site exists mostly to tell a few stories in interactive 3D built from real captured scans, so it needs a build tool and a 3D graphics library. CoBuild's site is mostly content pages with forms and a calendar, edited by a team. Its two 3D sections (the Center page's turning model of the four pillars, and the Collaborators ring) are built from SVG and CSS with no libraries. Plain HTML with no build step is a sound choice for all of that.

That changes once the Center page tells a spatial story of the Center itself, from a 3D capture of the building. That is the kind of work our site was built for, and it's where our experience transfers most directly. See [When the Center becomes a spatial story](#when-the-center-becomes-a-spatial-story).

The ideas worth sharing are about delivery, not frameworks:

- keep what you edit apart from what you publish;
- let a script prepare the published copy (file names that change with their contents, long caching, compression);
- publish to Walrus for milestones rather than for every review;
- store files long enough that the site can't partly disappear.

## Two sites, two jobs

| | indelible. | CoBuild |
|---|---|---|
| Main job | Explain two products through scroll-driven 3D stories | Inform, gather people, take sign-ups, list events |
| Pages | 4 site pages plus event cards | 13 HTML pages |
| 3D today | WebGL with three.js: captured scans, 3D models, scroll-driven camera | CSS 3D transforms on SVG slices, no libraries, in two sections |
| When 3D can't run | Every story switches to plain text with the same words | Reduced motion or small screens get the plain diagram, tabs or grid |
| Who edits | One lead, with every word reviewed by the Steward | A team, including people who don't write code |
| Built with | React, TypeScript, Vite, three.js | Plain HTML, CSS and JavaScript |
| Build step | Yes: `npm run release` | None: `site/` is published as is |
| Published size | 29.8 MB (28 MB of it 3D) | 7.5 MB (mostly photos) |
| Local preview | `npm run dev` (Vite) | `npm run dev` (`dev-server.mjs`, mimics the portal) |

A framework like React earns its cost when pages are made of many interactive parts that share state, like our 3D scenes. For pages that are mostly words, photos and forms, it adds tooling, a longer setup for new editors, and a dependency on JavaScript for content that doesn't need it.

CoBuild's current 3D sections are the right tool for what they show. A logo and a diagram drawn as layered SVG and turned with CSS cost a few kilobytes, need no graphics card, and fall back cleanly. That approach can't display a scanned building, though, which is why the Center's spatial story needs something more (below).

## How our directory is organized

Everything lives in `website/`. The rule behind the layout: **what we edit** (`src/`, `public/`) is kept apart from **what gets published** (`dist/`), which a script writes and nobody edits.

```
website/
├── index.html              one shell page; the app draws every page into it
├── src/                    what we edit
│   ├── App.tsx             routes; splits the site into bundles loaded only when needed
│   ├── site/
│   │   ├── copy.ts         every word on the site, in one file, for review
│   │   ├── Header.tsx      written once, used on every page
│   │   ├── Footer.tsx
│   │   ├── pages/          Home, the endeavor pages, Not found
│   │   └── story/          the 3D scroll stories
│   │       ├── ScrollStory.tsx    scroll engine, with a text fallback
│   │       ├── *Scene.tsx         one file per 3D scene
│   │       ├── *Story.tsx         the captions for each scene
│   │       └── kit.ts, check.tsx  pieces the scenes share
│   ├── styles/tokens.css   brand colors and fonts; the brand kit is the master
│   └── data/               structured content (event cards, links)
├── public/                 copied as is: 3D models, fonts, images
├── scripts/precompress.mjs the release step: compression and caching rules
└── dist/                   what goes to Walrus; written by the build, never edited

docs/products/brand/3d/tools/   scripts that turn large 3D masters into web-size files
```

## The reasoning, one decision at a time

### 1. Edit in one place, publish from another
**Why.** Once publishing is a separate step, a script can prepare the published copy in ways nobody would do by hand. It renames `styles.css` to something like `Site-CEAXdjo2.css`, where the name is a fingerprint of the contents. A file whose name changes whenever it changes can be cached by browsers for a year, so returning visitors and reviewers never wait for it again.

**What it costs.** A build step and its tools, and you build before you publish.

### 2. Words kept apart from layout
**Why.** Every word on our site is in `copy.ts`. The Steward reviews the words in one file without reading code, and each line can be traced to where it was first written and approved. Changing a sentence can't break a layout.

**CoBuild already does this** for events: `data/events.json` feeds both the list and the calendar. The same idea could extend to other content that changes often.

### 3. One source for the brand
**Why.** Colors and fonts are defined once in `tokens.css`, and the brand kit is the master: a change starts in the kit, then the site follows. CoBuild's `tokens.css` and brand kit follow the same pattern.

### 4. Shared parts written once
**Why.** Our header and footer each exist in one file and appear on every page. CoBuild gets the same single source by having `main.js` insert the header when the page loads. That works, but every page then waits for a script before its header appears, and shows no header if the script fails. Inserting it when the site is built gives the same single source with no wait.

### 5. Each page loads only what it needs
**Why.** The site is split into bundles. The event cards, opened from a business card on a phone, load without the header or any 3D. The 3D stories further down a page start loading 3.5 seconds after the page settles, when the browser is idle. Code used only in development is removed from what gets published.

### 6. Large files are prepared outside the site
**Why.** The original 3D scans are hundreds of megabytes. Scripts in `docs/products/brand/3d/tools/` turn them into web-size files (one scan becomes 420,000 points in 7.1 MB), and only those go in `public/`. The site folder holds only what ships.

**CoBuild already does this** for photos: `scripts/build-images.mjs` makes 640, 1024 and 1600 pixel copies in JPEG and WebP.

### 7. Plan for things going wrong
**Why.** Some computers can't run 3D, or lose the graphics card mid-visit. When that happens, every story on our site switches to plain text with the same words, and the rest of the site still works. A site that only works when everything goes right isn't reliable.

### 8. A visit reports the visitor to nobody
**Why.** Fonts are served from our own site, and there are no third-party scripts or trackers. CoBuild's strict security policy and self-hosted fonts do the same. This part of your site is already in good shape.

### 9. A release step made for Walrus
**Why.** Walrus serves every file exactly as stored and compresses nothing. So `npm run release` builds the site, then compresses each file with Brotli (scripts and stylesheets shrink 71 to 87 percent) and writes the matching headers and caching rules into `ws-resources.json`. That took our site from 37.1 MB to 29.8 MB.

### 10. A fixed path from edit to live
**Why.** Work happens on a working branch and is tested locally. The Steward reviews it, it moves to the main branch, and only then does the Steward publish to Walrus. After every publish we run `site-builder sitemap` to see when each file expires.

## When the Center becomes a spatial story

A spatial story of the CoBuild Center means showing the real building, from a 3D capture (a Gaussian splat or a textured model made from drone or phone footage), and moving through it as the visitor scrolls. This is what our Infrastructure and Imagery stories do, so here is what we learned doing it.

### Decide where the 3D runs
There are two ways to show 3D on a page, and CoBuild is planning both:

| | In the visitor's browser | Streamed from a server |
|---|---|---|
| Example | indelible.'s stories; a capture of the Center | CoBuild's planned Unreal map (Pixel Streaming) |
| What it needs | Static files, so it can live on Walrus | A GPU server running all the time, off Walrus |
| Limited by | The visitor's device | The server, its cost, and the visitor's connection |
| Best for | A fixed story through one place | Live, data-rich, explorable worlds |

For a scroll-through story of one building, running in the browser is simpler, cheaper and works on Walrus. Keep the Unreal stream for the live map.

### Add a 3D library to one page, not the whole site
Showing a scan needs WebGL, and in practice a library: three.js is what we use. It doesn't mean moving the site to React or changing how anyone edits other pages. Load the library only on `center.html`, as one script served from your own site (your security policy only allows scripts from `'self'`, which also keeps visitors private). The rest of the site stays as it is.

This is also the point where a release script earns its place: the library and the scene's code get bundled, fingerprinted and compressed with everything else.

### Prepare the capture outside the site
- Keep the original capture (often hundreds of megabytes) out of `site/`. Our four newest scans are about 960 MB together, more than GitHub's free large-file allowance, so they live outside the repository.
- Write a script that turns the original into web-size files, the way `build-images.mjs` does for photos. Our main scan became 420,000 points in 7.1 MB, with a 5.1 MB version for phones. Our models are compressed with meshopt through gltf-transform, and most are 0.6 to 5 MB.
- Give each prepared file a version in its name (`center-splat-v2.bin`). It can then be cached for a year, and a new capture never collides with the old one in anyone's cache.

### Load it without slowing the page
- Show the page's words and a still image first. Start fetching the 3D only after the page has settled (we wait 3.5 seconds, then for the browser to be idle) or when the visitor scrolls near it.
- Cap the pixel ratio (we use 1.5). Phones and high-resolution screens otherwise draw far more pixels than anyone can see, and slow down.
- On Walrus, large files suffer most from slow first requests. Compress them (Brotli shrank our models and scans 19 to 26 percent) and warm the cache after each publish.

### Plan for 3D failing
- Write the story's words so they stand alone, then show them over the 3D. If 3D can't run, the same words appear as plain text with a still image. CoBuild's existing sections already follow this rule for reduced motion and small screens, so it extends naturally.
- Browsers sometimes lose the graphics context mid-visit, especially on phones. Listen for it (`webglcontextlost`) and switch to the fallback, rather than leaving a frozen or blank box.
- Use one 3D canvas per page where you can. Each canvas holds its own graphics context, and browsers allow only a handful.

### Keep one source for the story's words
As with our `copy.ts`, keep the captions in one place (a JSON file like `events.json` works) so the words can be reviewed and changed without touching the 3D code.

## What we would not copy from ourselves

- **The framework.** React is there because our site has many 3D scenes sharing state. A single spatial story on the Center page doesn't need it, and moving CoBuild's pages onto it would make editing harder for team members who don't code.
- **Our leftovers.** The site still carries libraries from an earlier product, an unused image folder and a placeholder README. They're on our own cleanup list.
- **Our weight.** 29.8 MB is the cost of the 3D, not a target.

Most of the gains below come from a small release script. Nothing about how your team writes pages has to change.

## What we found when we measured CoBuild's live site

The pages themselves are light. The slowness comes from how Walrus serves a file the first time: the portal looks the site up and fetches the file from storage. After that, the file is cached for as long as its caching rule allows.

| File | First request | Repeat request |
|---|---|---|
| Home page | 12.9 s | 0.38 s |
| `styles.css` | 12.7 s | 0.44 s |
| `deep-dives.html` | 12.9 s | 0.39 s |
| `main.js` | 3.0 s | 0.41 s |

Stylesheets and scripts are cached for only 5 minutes, which is the right choice while their names never change. But it means any review that starts more than 5 minutes after the last one waits for those first requests again, and nothing appears until the stylesheet arrives.

## Suggestions, in order of payoff

1. **Store files for longer.** Publish with `npm run deploy`, which uses 10 storage periods (about 20 weeks). `--epochs 1` stores files only until the end of the current two-week period, so a publish late in a period can last hours. Each publish also re-stores only the files that changed, so unchanged files keep their old expiry. As of 23 November, 80 of the site's 93 files expire on **1 December at 15:10 UTC** and need `walrus extend` from the publishing wallet before then.
2. **Review locally, publish at milestones.** `npm run dev` already behaves like the portal. For team review between milestones, a free preview host gives each change a fast link.
3. **Add a small release script.** Keep `site/` as the place people edit, and have one command write a published copy to `dist/` that:
   - adds a content fingerprint to CSS and JavaScript file names and caches them for a year (HTML stays at 5 minutes);
   - merges `fonts.css`, `tokens.css` and `styles.css` into one stylesheet;
   - writes the shared header into each page;
   - compresses each file with Brotli and sets the matching headers.
4. **Warm the cache after each publish** by requesting every file once, so the first reviewer doesn't wait.
5. **Check expiry after every publish** with `site-builder sitemap`.
6. **Load the map embed lazily** (`loading="lazy"`) so it doesn't compete with the first view.
7. **Before the Center's spatial story,** settle where the original captures will live, write the script that prepares web-size versions, and add three.js to the Center page only (see [When the Center becomes a spatial story](#when-the-center-becomes-a-spatial-story)).

---

*Numbers come from the live sites and source folders on 23 November 2026. Happy to help draft the release script with your team.*
