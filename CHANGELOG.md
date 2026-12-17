# Changelog

## v0.10.1 (fix: case study videos on reload)

- Webflow strips `muted` and `loop` from custom <video> elements on publish. Browsers only autoplay muted videos on a fresh load, so the Still Browsing videos stayed still on reload and only played after arriving from the homepage (a click counts as interaction). New autoplay-video module (.sb-video) sets muted/loop/playsinline from script and plays each video while on screen (paused off screen). Homepage videos were unaffected (the carousel already did this).
- Verified live: plain reload with no user interaction, hero plays; the three final-design videos play when scrolled to.

## v0.10.0 (Still Browsing: homepage slot, autoplay carousel, case study page)

- Homepage: second project is now "Still Browsing?" (A Netflix Redesign for Progressive Browsing.), replacing Twitch; the row links to /still-browsing. Slide shows the Netflix TV still from FINAL (1525:128); its video goes in once Reina sends the file.
- work-carousel: project videos autoplay (muted, looping) from page load; only on-screen copies play. Hovering a title keeps that project's video playing (no restart) while every other video pauses and every other thumbnail darkens to brightness 0.75 (0.3s). Leaving the list resumes and un-darkens them. Artful crossfade, zoom, spin and row blur unchanged.
- New page /still-browsing (Figma 1398:2), duplicated from the Artful template: intro (Our Team / My Role / Duration, Overview), Context & Challenge, Research (methods, tabling photo, synthesis, assumed-vs-found table), Design (principles, draggable sketches, decision, whiteboards, iterations, three final-design video slots), Conclusion, VIEW NEXT: MEDIPAL.
- New sketch-shuffle module (.sk-board): drag any sketch; the one held comes to the top and stays; cards can't leave the frame. Mouse, pen and touch. Tested locally and live (dragged past the corner: stops flush at 947x641).
- Videos (Reina's originals, 2026-12-16): 1216.mp4 = homepage slide + case study hero; naomi/angelo/leah.mov = the three final-design videos. Web encodes 1920w H.264 CRF 26, no audio, faststart (2.2–2.8 MB each, from 64–95 MB), served from the repo via jsDelivr. Case study videos autoplay muted on loop; homepage one follows the carousel rules. Verified live: all 5 load and play, fill their frames, no errors.
- Site head: Switzer weight 500 added (the page uses Medium).
- Tested: local headless (autoplay, hover pause/darken, no restart, release resume; drag/bounds/z-order) and live on webflow.io at 1440 (rows 460/602/744, hover states, drag bounds, 23 images load, no broken images).

## v0.9.7 — 2026-12-15

- Homepage: while a project is selected, the other rows (titles, descriptions, lines) blur slightly, per Figma "FINAL (Selection)" layer blur 4 (CSS blur 2px, 0.3s). Clears when leaving the list.

## v0.9.6 — 2026-12-15

- Homepage: hovering a project title now also animates its carousel thumbnail like the old grid hovers (Reina): subtle 1.04 zoom (0.6s), Artful crossfades to the cat-drawing image (0.6s), Twitch / WoofWatch play their screen recordings over the phone screen from the start and loop. Leaving resets.

## v0.9.5 — 2026-12-15

- Homepage (Figma "FINAL" + "FINAL (Selection)"): ▶ and row arrows removed; each project has a 493px #d9d9d9 divider line under it; selected row = #060606 bar from 30px above the title down to the line, white title, #d9d9d9 description (line blends into the bar). Name moved to y=239 with 14px to the tagline. Carousel interactions unchanged.
- Artful case study (Figma CASE STUDY): title now sits in a left column beside the intro image (both start at y=212), page nav below it (sticky); content column 947px with 20px right margin; subtitle at 40%. Fade-in now title first, then page nav + content.

## v0.9.4 — 2026-12-14

- Artful case study reformatted to updated Figma 1398:2: lowercase top-left nav (about / work / linkedin / resume), 20px margins, 40px italic title, sentence-case headings and page nav, Switzer Light body with 24px line height, #060606 throughout, Artful photo in the intro image.
- Page nav: inactive titles now Light at 40% (was Regular at 60%); active stays Semibold at 100%. Sticky position 20px from the top.

## v0.9.3 — 2026-12-14

- Homepage carousel: hovering a project now centers its thumbnail on the screen (replaces per-row alignment) — Reina.
- Matched updated FINAL frame: carousel starts at x=674 (left panel 46.81%), row text area 505px with arrows at x=578; descriptions stay 377px wide.

## v0.9.2 — 2026-12-14

- Homepage carousel alignment per row (Reina): top project lines up with the image top, middle with the image center, bottom with the image bottom, so the whole thumbnail shows beside the highlighted row.

## v0.9.1 — 2026-12-14

- Homepage carousel: hovering a project now centers its thumbnail alongside the highlighted row (was top-aligned) — Reina.
- Tanya Hair & Makeup removed from the list and carousel (three projects for now) — Reina.
- Matched updated FINAL frame: left panel 568px (39.44%), 20/21px margins, nav at top 20px, gaps 149px / 145px, name + titles #060606, descriptions/tagline/arrows at 40%.

## v0.9.0 — 2026-12-14

- New homepage (Figma "FINAL" + "FINAL (Select Mode)", page 120:2): fixed one-screen layout. Left: nav, ▶ (decorative), name + tagline, works list. Right: slow endless vertical carousel of Artful, Twitch: Redesign, WoofWatch, Tanya Hair & Makeup thumbnails.
- Hovering (or keyboard-focusing) a project turns its row black (#060606, white title, 60% white text) and spins the carousel so that project's thumbnail top lines up with the row's top. Leaving the list resumes the slow drift.
- New module: work-carousel (motion.workCarousel: speed 24px/s, spin 0.9s power3.inOut, shortest way round, resume after 0.6s with a 1.2s ramp — all placeholders).
- Old homepage (hero, arrows, 2x2 grid) removed; kept as a draft backup page "Home (previous, Dec 2026 backup)" (/home-previous, not published).

## v0.8.2 — 2026-11-22

- Fix: page nav clicks were also handled by Webflow's built-in anchor scrolling, which pulled sections to the top of the screen (and could highlight the wrong title). Webflow's handler is now blocked for page nav links.
- Any section that fits on screen now lands centered (was: only sections under 70% of the screen height). Sections taller than the screen put their heading at eye level (30% down).

## v0.8.1 — 2026-11-22

- Page nav clicks now land the section at eye level instead of flush to the top (Reina): sections that fit on screen are centered; taller ones put their heading about 30% down the screen. The highlight line moved to 45% to match, so the clicked title is always the one that lights up.

## v0.8.0 — 2026-11-22

- New Artful work page (/artful), built from Figma node 1398:2. Image areas are gray placeholders as designed; text is the Figma copy.
- Artful thumbnail and title on the homepage now open the page (tile wrapped in a link; hover effects unchanged).
- Load fade-in: title block first, then the page nav + content (same timing as the homepage).
- PAGE NAV stays fixed while scrolling (sticky, 64px from the top). The current section's title turns semibold and fully opaque with a 0.3s fade; others stay at 60%. Clicking a title scrolls smoothly to its section (instant with reduced motion) and updates the address (#research etc.).
- VIEW NEXT: MEDIPAL is in place but not linked yet (no MediPal page).
- Head: Switzer 700 added (bold phrase in Context & Challenge).

## v0.7.0 — 2026-11-17

- Twitch: Redesign and WoofWatch thumbnails now show Reina's Figma frame (phone on its start screen) and play her screen recording on hover, over the phone screen with rounded corners; looping. Leaving stops it and returns to the start screen. Touch: plays while on screen.
- Videos are Reina's original recordings, only resized to 354x770 and with audio removed (no smoothing, no loop blend — per Reina).
- The video stays hidden until it is actually playing, so the still is always the Figma export.
- Hover zoom now scales the whole thumbnail stage, so phone and video stay aligned.
- Removed the old static phone mockups from tiles 2 and 3.

## v0.6.0 (arrows start invisible + thumbnail hover zoom)

- Arrows updated to Figma's thinner version (1px stems, smaller heads; SVG 171x40 at -2.91px).
- `arrow-grow`: arrows start invisible (stem length 0), heads fade in over the first 15% of growth; full shape at 300px of scroll.
- `thumb-zoom` module (selector `.project-tile-media`): hover/focus zooms the image(s) inside to 104% (0.6s, power2.out), back on leave; runs alongside the Artful fade. Mouse/trackpad only; skipped on touch and reduced motion; tiles without images skipped.
- Tested headless: arrow geometry/visibility at 0/20/45/150/300px, fade + zoom together, caption hover ignored.

## 2026-11-17 (Webflow only): navbar scrolls with the page

- `.site-nav` position fixed -> absolute: the navbar (name + links) sits 64px from the top of the page and scrolls away with the hero. The `nav-theme` module still runs but has no visible effect now.

## v0.5.0 (hero fade-in + growing arrows)

- `hero-intro` module: on load, hero text fades in (1.2s, power2.out), then the "SCROLL FOR WORKS" cue 0.4s later. Waits up to 1s for web fonts. Site head hides both blocks via `html.js-intro` until then; failsafe removes the class after 4s if the script never loads. Reduced motion: shown immediately.
- `arrow-grow` module: splits each arrow into stem + head; over the first 300px of scrolling, stems grow from 30% to full length (top anchored) and heads ride the tips. Reverses on scroll up. Reduced motion: full arrows.
- Loader: modules can attach by CSS selector (`selector` property), since some original Webflow elements reject attribute edits.
- Tested headless: fade timing, arrow geometry at 0/150/300/600px and scrolling back, reduced motion; no errors.

## 2026-11-17 (Webflow only): landing page redesign, round 3

- From Figma FINAL 1313:515 (updated): nav name semibold; hero block at 266px, headline 68px / 885px wide (kept "A multidisciplinary"), subtitle 24px; new "SCROLL FOR WORKS" label + new arrows at 614px; grid bottom padding 101px; descriptions Switzer Light (300 added to font loading).
- Thumbnail 1 (Artful): unchanged, hover fade kept.
- Thumbnail 2 (Twitch: Redesign): video + purple stage removed; static iPhone mockup (Figma 1369:1273 at 2x incl. shadow) on #EEE. thumb-video module and video files kept in repo, unused.
- Thumbnail 3 (WoofWatch): static phone mockup (Figma 1369:1334 at 2x incl. shadow) on #EDEDED.
- Thumbnail 4: #EEE placeholder; caption duplicates Artful as in Figma.
- Verified live at 1440x900 against Figma positions; no console errors.

## v0.4.0 (second thumbnail: prototype video on hover)

- `thumb-video` module: video rests on its first frame; hover (image only) or keyboard focus plays it from the start, looping; leaving pauses and resets to the first frame. Touch: plays while at least half on screen, resets when scrolled away. Reduced motion on touch: stays on first frame. Lazy: starts loading near the viewport.
- Video `assets/thumbnails/thumb2-prototype.mp4` (16s, 60fps, 324x704, 918 KB) from the 2026-11-14 6:13 PM recording: Figma's prototype only updated the scroll every 2-4 frames (jump-and-hold judder). Fixed by dropping held frames and motion-interpolating to 60fps (scene-cut detection keeps instant screen changes clean). Ends with a 0.4s crossfade into the exact first frame for a seamless loop. Poster: `thumb2-prototype-poster.jpg`.
- Served from jsDelivr (Webflow can't host plain video files).
- Webflow: tile 2 = purple stage (#843EFD), phone mockup (Figma 1356:1191 at 2x, asset thumb2-phone.png), video in the screen area (left 4%, top 1.6%, 91% x 96.7%, radius 16.8%/7.7%; sized ~0.5px past the green edge, verified 0 green pixels at 4x), CSS dynamic island (#0D0D0D).

## 2026-11-14 (Webflow only): Artful thumbnail images v2

- Swapped the first tile's images to Figma 1343:487 (default) and 1343:494 (hover), exported at 2x as artful-thumb-default-v2 / artful-thumb-hover-v2. Picture frame now stays the same size between states. The v1 assets remain in the Webflow asset library.

## v0.3.1 (Artful thumbnail live)

- Hover now limited to the image (caption no longer triggers it). Mouse-out fade confirmed.
- `thumb-fade` can be attached to the hover image itself (Webflow rejected attribute edits on the original tile elements).
- Webflow: Artful images uploaded as assets (Figma 1332:420 / 1332:424 at 2x, 1332x900 JPG) and stacked in the first tile.

## v0.3.0 (thumbnail hover fade: Artful)

- `thumb-fade` module: two stacked images per thumbnail; hover or keyboard focus fades the hover image in over 0.6s (power2.out), leaving fades it out. Touch devices: fades in once when the thumbnail's middle reaches the bottom of the screen.
- Settings in `motion.thumbFade`.
- Tested headless: mouse hover in/out, keyboard focus, touch (390x844) scroll-in, with Webflow's overwrite setting reproduced.

## 2026-11-14 (Webflow only): thumbnail grid update

- From updated Figma (grid 1332:391): 30px column/row gaps, 40px left margin, 20px between image and caption.
- Caption is now stacked: title (Switzer semibold, #060606) over a description (regular, #060606 at 60%, max 595px wide). Year removed; class renamed project-tile-year -> project-tile-description.
- Placeholder copy from Figma: "ARTFUL" / "Tangible IoT design for intergenerational connection." on all four tiles.

## 2026-11-14 (Webflow only, no code change): thumbnail grid

- Replaced the project stack with a 2-column thumbnail grid from Figma: 4 tiles, gray 666x450 media placeholder, caption row (title Switzer semibold 20px left, year regular right), 23px gaps, 39/40px side margins.
- Hero height 890 -> 826px to match the new frame.
- Added Switzer 600 to the font loading. Removed the stack's Webflow classes.
- Grid sizing is fluid: tiles keep the 666:450 shape at other widths (tablet/phone layouts still on hold).

## v0.2.2 (project stack: clear screen when you arrive)

- Removed the resting 214px peek so each card fills the whole screen when reached; the next card rises from the bottom edge to cover it (Reina's choice after reviewing staging).

## v0.2.1 (fix: project stack on the live site)

- Live-site bug: Webflow's GSAP Interactions set a global overwrite:'auto', which cancelled the third card's second movement, so the last transition never ran. Also: after a window resize, cards waiting their turn kept their old positions.
- Fix: card positions and darkening are now computed directly from scroll progress instead of tweened. Same result whether scrolling down, back up, jumping or resizing; unaffected by Webflow's GSAP settings.
- Tested headless with Webflow's overwrite setting reproduced: all scroll steps, scroll back, resize mid-scroll, focus, reduced motion.

## v0.2.0 (landing: hero + project stack, desktop)

- Webflow: nav (fixed), hero (Figma FINAL 1313:515 at 1440), project stack with 3 gray placeholder cards.
- Fonts: Switzer via Fontshare API; Redaction 10 via Fontsource/jsDelivr (OFL). Loaded in site head.
- `project-stack` module: pinned full-screen stack; next card slides up 1:1 with scroll; covered card darkens; following card moves into the 214px peek. Keyboard focus scrolls to the focused card. Reduced motion: plain vertical list.
- `nav-theme` module: per-section `data-nav-theme="light|dark"`; nav text switches between palette colors.
- Tested headless at 1440x900: card positions at each scroll step, darkening, nav switching, focus, reduced motion, no console errors.
- Placeholders awaiting design: darkening amount (0.5), light nav color (#f8f8f8), nav color fade (0.3s), card content, project links, nav link targets.

## v0.1.0 (setup)

- Project scaffold: Vite build to a single IIFE file, module loader, media conditions, empty motion settings, empty project list.
- Webflow footer loader snippet with live mode (pinned commit + integrity hash) and per-browser preview mode.
- Webflow: loader snippet installed in site footer custom code; GSAP Core, ScrollTrigger and SplitText enabled in Site Settings.
- No design work implemented.

## Outstanding

- Site not yet published: the loader can't be checked live until a publish (needs Reina's go-ahead).
