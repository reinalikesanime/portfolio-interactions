# Implementation decisions

Technical decisions, with the reason and who approved them. Creative decisions belong to Reina and are not recorded as mine.

| Date | Decision | Reason | Approved |
|---|---|---|---|
| 2026-11-13 | Webflow Basic site plan, static pages, no CMS | Existing plan; edits go through Claude rather than Webflow's editor | Reina |
| 2026-11-13 | Project list in `src/projects.js` instead of CMS | Basic plan has no CMS; one place to order projects | Reina |
| 2026-11-13 | Motion lives in custom code; native Webflow Interactions only where clearly simpler (flagged when used) | Reina tweaks animations through Claude, not in Webflow directly | Reina |
| 2026-11-13 | GSAP from Webflow's hosted GSAP, not bundled | Avoids shipping two copies; free and hosted by Webflow | Proposed in plan |
| 2026-11-13 | Public GitHub repo `portfolio-interactions`, served via jsDelivr pinned to commit ids, with integrity hash | Free CDN, exact rollbacks; tag pushes are blocked from Claude's session, commit ids are equally fixed | Reina |
| 2026-11-13 | Preview via `pi-ref` browser flag loading any pushed commit, instead of a localhost dev server | Claude's dev server runs in the cloud, so Reina's browser can't reach localhost | Claude (technical) |
| 2026-11-13 | Modules attached with `data-module`, lazy-started near viewport | Survives layout changes in Webflow; keeps initial load light | Proposed in plan |

## Design clarifications (from Reina)

| Date | Item | Decision |
|---|---|---|
| 2026-11-13 | Hero headline copy | "A multidisciplinary designer with an inclusive approach." (Figma reads "An"; corrected in build) |
| 2026-11-13 | Text color | All text #060606, including the hero headline (Figma has it at #000000) |
| 2026-11-13 | Project stack motion | Physical stack: each card slides up over the previous one (not a wipe) |
| 2026-11-13 | Card size | Full screen |
| 2026-11-13 | Peeking | Next card peeks below the current one (Figma: 214px at 1440 wide). Superseded below. |
| 2026-11-13 | Scroll feel | Exact, moves 1:1 with the scrollbar, no smoothing (to confirm) |
| 2026-11-13 | Card text | Cards will carry text; designed with each thumbnail |
| 2026-11-13 | Nav | Always visible; color changes to stay legible over each background. Superseded 2026-11-17. |
| 2026-11-13 | Covered card | Darkens gradually as the next card slides over it |
| 2026-11-13 | Nav color method | Per card: each card marked light/dark, nav switches between palette colors |
| 2026-11-13 | Tablet/phone | On hold; build desktop first |
| 2026-11-13 | Clear screen when you arrive | Each card fills the whole screen (width and height) when reached; the next card rises from the bottom edge and covers it. No resting peek (peek: 0). |
| 2026-11-14 | Landing projects layout | Scrolling project stack replaced by a static 2x2 thumbnail grid (Figma FINAL 1313:515, grid 1332:391) so everything is visible at a glance. No interactions yet. `project-stack` module kept in the repo, unused, in case it's wanted later. |
| 2026-11-14 | Artful thumbnail hover | Crossfade from Figma 1332:420 to 1332:424, 0.6s. Touch devices: plays as the thumbnail scrolls into view. Mouse-out fades back (confirmed). Hover area: image only (confirmed). |
| 2026-11-14 | Second thumbnail | Figma 1348:1136 (purple 666x450) + phone mockup 1356:1191; recording replaces the green screen. Plays only on hover, otherwise first frame. Touch: plays while on screen (matches Artful). Dynamic island redrawn in CSS over the video (measured from Figma). |
| 2026-11-17 | Second thumbnail | Replaced by static Twitch mockup; no interactions on thumbnails 2-4 for now. Hover video retired (code kept). |
| 2026-11-17 | Hero fade-in | Hero text and scroll cue fade in gently on load (opacity only). Timings are placeholders (1.2s, cue +0.4s). |
| 2026-11-17 | Arrows grow on scroll | Arrows start invisible (Reina) and grow into their designed shape as the page scrolls. Placeholder: full at 300px of scroll. |
| 2026-11-17 | Nav position | Navbar stays at the top of the page and scrolls away (no longer pinned). |
| 2026-11-17 | Thumbnail hover zoom | Image inside each thumbnail zooms in subtly on hover, alongside existing effects. Placeholder: 104%, 0.6s. Hover devices only. |

## Pending decisions

- Light nav color for dark cards (chosen when cards are designed).
- Spacing below the grid (40px used; Figma frame ends before the grid does).

- Smooth scrolling library (Lenis proposed): confirm once scroll designs are in.
- Page transitions: Barba.js vs. View Transitions API, once transition designs are in.
- Breakpoint values in `src/core/media.js`: match to Figma frames.
- Thumbnail method per project: decided one project at a time, starting with a pilot.

## 2026-11-17 — Video thumbnails (Twitch: Redesign, WoofWatch)
- Reina: videos play on hover, with only the start screen as the static image.
- Reina: use the recordings she sent as-is; do not use the smoothed version. Encoded only for web (354x770, H.264, muted). No loop crossfade, so the loop jumps from last frame to start screen.
- Static image = Figma export of each tile frame (1364:1246, 1364:1261) at 2x. Video overlays the Figma content frame (Twitch 243.52,41 177x367.46; WoofWatch 244.05,32.05 177x385; radius 18.83px), object-fit cover like Figma's FILL.
- Video hidden until playing (implementation choice so the still always matches Figma exactly).
- Zoom applies to the whole .thumb-stage on video tiles.

## 2026-11-22 — Work pages: Artful first
- Reina: clicking the Artful thumbnail/title opens the Artful page (Figma 1398:2).
- Fade-in: "Title, then the rest" (title block, then nav + content 0.4s later).
- Page nav switch: "Quick fade (~0.3s)"; weight swaps to semibold.
- VIEW NEXT: left unlinked until a MediPal page exists.
- Implementation choices (flag to Reina, easy to change in motion.js / Webflow):
  - Sticky nav sits 64px from the top (level with the navbar's top margin).
  - A section becomes current when its top passes 25% of the screen height (40% made the short Context section get skipped on click).
  - Clicking scrolls smoothly; the section lands 64px from the top.
  - Navbar links other than REINA PEREZ (home) are still placeholders, as on the homepage.
- Site is on the Basic plan (no CMS), so each work page is a static page.
- Context & Challenge frame in Figma is 184px tall (16px more than its contents); matched with combo class cs-section-context (padding-bottom 15.5px) so later sections land where Figma has them. Verified live: sections within 2–4px of Figma (line-height rounding).

## 2026-11-22 — Page nav click position
- Reina: clicked sections should land "more centered to the screen or eye level" instead of flush to the top.
- Implemented: centered if the section fits on screen; otherwise heading at 30% of screen height (motion.pageNav.eyeLevel). Highlight line moved 25% -> 45% (activeLine) so the clicked section is the active one. Conclusion can't scroll past the page end, so it sits lower; it still highlights (bottom-of-page rule).

## 2026-11-22 — Page nav centering fix
- Reina: Context & Challenge wasn't centered on click. Cause: Webflow's own anchor-link smooth scroll (delegated on document) also ran and scrolled the target to the top. page-nav now calls stopPropagation on its links.
- Reina: "double check sections are centered" -> every section that fits the screen is centered. Taller-than-screen sections: heading at 30%.
- Known limit: Conclusion is the last section and the page ends below it, so it can't scroll up to center (lands lower). Centering it would need extra space at the bottom of the page — a design change, not made; flagged to Reina.
- Testing note: the hidden browser pane draws no frames, so smooth scrolling can't be verified there; tested in local headless Chrome with a stand-in for Webflow's handler.

## 2026-11-22 — Artful case study copy
- Reina: fill placeholder text on the Artful page from the project file (Figma nSU1Y7dgf6ZpRFvWNhL8nJ, "Team: The Jack Rabbits"); text only, no images yet. Template re-read (1398:2): Overview now real Artful text; intro block gap 60 -> 40.
- Sources: 5 - Final Documentation (research quotes, key takeaways, design principles, Why Art?, concept, system flow), 2 - Presentation (participants, four research insights, HMW question), Pamphlet (privacy Q&A), Deliverables for 6/2 (task split: Reina on Muse + Etch sketches, Etch digital interface, pamphlet copy + layout).
- Not invented: Final Reflection slide is empty, so Conclusion summarizes documented outcomes rather than personal takeaways. MY ROLE and DURATION left as in Reina's template (file suggests the project ran spring 2026, e.g. deliverables due 6/2, an NPR source dated 2026-05-12, screenshots dated 2026-06-10, but the template says April–June 2025) — flagged to Reina.
- Overview copied exactly from Reina's template, including "your own. Imprint display frame" (the final deck reads "your own Imprint display frame") — flagged, not changed.
- Context & Challenge keeps the template's pattern of a bold closing line (the HMW question).
- 2026-11-22: Reina edited the Artful copy directly in Webflow and added bold to the research quote and to Muse / Etch / Imprint. Per Reina, all bolded body text is now semibold: cs-bold = 600, applied to every <strong> in the copy (her new ones had no class, so they rendered at 700).

## 2026-12-10 — Artful copy fixes + research diagram
- Applied Reina-approved fixes: "doin" typo + run-on in Research para 1 (rewritten as suggested), commas in Research para 2, Conclusion comma, curly apostrophes (team’s, It’s). Overview full stop and Duration still open.
- Research diagram (Reina: "create a diagram for the research ... the image under the research block"): built as live HTML in Webflow (figure.cs-diagram, rd-* classes) in place of the research placeholder, same 955:627 slot, background #eeeeee (Reina's thumbnail stage gray), Switzer, her VIEW NEXT arrow. Source copy in webflow-snippets/artful-research-diagram.*.
  - Why not an image/Figma: Switzer is a local font on Reina's machine, so Figma's plugin runtime can't load it, and Fontshare is blocked from the build workspace, so a rendered PNG would use a substitute font. Live HTML uses the site's real Switzer, stays crisp, and is editable in Webflow.
  - Content (all from project file): focus group / interviews / AARP 64% stat -> desires & fears (Key Takeaways slide) -> four insights -> guiding question.
  - Open: copy says "nine participants" but the presentation page itemises 6 (focus group) + 2 (couple) = 8. Diagram avoids a total; flagged to Reina.
  - Not visually verified on live staging (browser bridge unavailable; staging blocks automated fetch). Verified via local render (stand-in font) + Webflow structure/styles.

## 2026-12-14 — New homepage with works carousel
- Source: Figma 1483:1039 "FINAL" and 1499:1466 "FINAL (Select Mode)".
- Reina's answers: list = match the carousel (Artful, Twitch: Redesign, WoofWatch, TH&M; Reina to send TH&M title/description — "Tanya Hair & Makeup" / "Description coming soon." for now); ▶ icon decorative; spin target = "level with the row" (thumbnail top edge = hovered row's top edge, as the Select Mode mock lines up); page = one fixed screen, carousel fills the right side and loops forever.
- Implementation choices (flag to Reina): drift up at 24px/s; spin takes the shortest way round in 0.9s; drift resumes 0.6s after leaving the list; row highlight fades in 0.2s. Only Artful links (no other case study pages yet); other rows are focusable for keyboard.
- Vertical spacing: the design needs ~1011px of screen height. The two big gaps (nav->name 191px, name->list 149px) are flex spacers (.home-gap-a / -b, grow 191:149, max = Figma value, min 24px), so they shrink in proportion to whatever space is left (screen height or longer content). Type sizes and the list are unchanged. Verified live: fits with no overflow at 800px tall.
- Descriptions for Twitch: Redesign and WoofWatch don't fit Figma's 377px text column at 16px, so those rows wrap to two lines (141px instead of 120px). Kept as designed; flagged to Reina (options: shorter copy, or a wider column).
- Tagline typo: Figma says "Washingion"; built as "Washington" — flagged.
- Thumbnails exported at 2x from the Figma frames; Twitch/WoofWatch show their start screens (no hover video in the carousel — not in this design).
- The former homepage modules (hero-intro, arrow-grow, thumb-*) stay in the bundle but have nothing to attach to on the new homepage.
- 2026-12-14 (later): Reina resized the FINAL frame (now 1440x1022): project titles 24 -> 20px; descriptions + tagline Switzer Light (300); gaps nav->name 191 -> 124px and name->list 149 -> 114px. Applied in Webflow (work-title, work-desc, home-tagline, home-gap-a/-b). Verified live at 1440x1022: ▶, name, tagline, first title and description land on Figma's exact y positions; hover alignment still exact; no errors.
- FINAL now shows 3 list rows (carousel still 4 slides). Site keeps 4 rows (incl. Tanya Hair & Makeup) until Reina confirms — asked.
- Twitch/WoofWatch descriptions still wrap to two lines at 377px even in Light.

## 2026-12-14 — Homepage round 3
- Reina: remove Tanya Hair & Makeup ("only focus on 3 projects for now"); on hover, center the thumbnail alongside the highlighted row instead of lining up tops. Implemented: thumbnail center = row center.
- Matched FINAL 1483:1039 changes: carousel starts at x=568 (872px wide), margins 20/21px, nav top 20px, gaps 149/145px, #060606 ink, 40% muted text and arrows, WoofWatch slide background #f8f8f8.
- Export note: slides below y=1022 are clipped by the FINAL frame, so Figma exports of Twitch/WoofWatch came back cut off or blank. Exported from temporary clones outside the frame ("TEMP export — … (safe to delete)"), deleted after upload.
- 2026-12-14 (later): Reina: "center title has the matching image center, the top title level with the top of the image, the bottom title lines up with the bottom ... so that everything shows when highlighted." Implemented by row position in the list (first = tops, last = bottoms, any in between = centers). Note: on screens shorter than the image (~590px at 1440 wide) the image can't fully show regardless.
- 2026-12-14 (later): Reina: "when hovering over text, make the corresponding image center on the screen" -> thumbnail vertically centered in the viewport for every row. FINAL frame resized again: carousel x=674 (766.7x518 slides), row container 505px (arrow at 578); description text nodes still 377px wide, kept (so Twitch/WoofWatch still wrap — widening them to 505px would fit on one line; flagged).
- 2026-12-14 (later): Reina approved widening the homepage descriptions to 505px (work-desc max-width 505). Verified live: all three descriptions on one line, rows back to 120px (431 / 553 / 675), matching the FINAL frame.

## 2026-12-14 — Artful case study reformat
- Source: Figma 1398:2 (updated). Applied formatting only; kept the site's corrected copy (Figma still has the pre-fix text, e.g. "doin", straight apostrophes) and Reina's semibold phrases (added in Webflow, not in Figma).
- New top nav replaces the old right-aligned navbar (no REINA PEREZ link in the design). "work" links to the homepage so there's a way back; others still placeholders. Flagged.
- Sticky page nav top 64 -> 20px (level with the new 20px nav margin, same reasoning as before).
- Paragraph spacing 24px (one blank line) in all sections; Figma's Conclusion has no blank line between its two paragraphs — kept consistent with the other sections; flagged.
- Intro image: reused the uploaded homepage Artful asset (same crop and 1.48 ratio; 1503px wide for a 947px slot) because the Designer connection is down; swap for the 2x intro export when it's back.
- Research diagram stays (Figma Frame 167 is an empty 955x627 slot). Design image still a gray placeholder as in Figma.
- Removed the Context section's 15.5px Figma-height padding (the text is now longer than that fixed frame).
- 2026-12-14 (later): Homepage FINAL updated to match the case study style: lowercase nav (about / work / linkedin / resume) and name "reina perez" at 40px Redaction; name->tagline gap 24px; tagline->list gap 129px. Figma's name box is 31px tall with 40px type (auto line height 48px overflows it), so the name uses line-height 48px with margin-bottom -17px to keep Figma's positions (tagline at y=281). Verified live at 1440x1022: name 226, tagline 281, list 431 — all match.

## 2026-12-15 — Formatting round (FINAL, FINAL (Selection), CASE STUDY)
- Reina: "keep interactions intact but update formatting". FINAL is now 1525:128; the former FINAL (1483:1039) is renamed "FINAL (Selection)" and shows the hover state.
- Homepage: removed ▶ and arrows; rows = 30px top padding, title/description, 32px, 1px #d9d9d9 line (493px); rows 21px apart (texts at 460/602/744 like Figma). Gaps 198px (nav->name) and 108px (tagline->first bar). Selected: bar #060606, title #fff, description #d9d9d9, line #060606.
- Case study: new .cs-aside column (309px, stretches full height so the page nav can stay sticky) holding the title block and the page nav 186px below it; .cs-body gap 144px; cs-main padding 212/20/20/20. Title block width auto, subtitle nowrap (Figma's title frame is 973px wide and overlaps the gap). hero-intro cue for work pages = .cs-nav + .cs-content; head CSS hides those instead of .cs-body.
- 2026-12-15: Designer connection back. Uploaded 2x exports of the current FINAL (1525:128) carousel slides (Artful JPG, Twitch PNG, WoofWatch PNG with #f8f8f8 background) as *-v3 assets and swapped them in; uploaded a dedicated artful-intro.jpeg (1468:962) for the case study intro. Temporary Figma export clones deleted. Verified live: new images load, no errors.
- 2026-12-15: Reina: "when the selected work's title is hovered on, animate as they did before (when hovering on the image)". Reused the old values (motion.thumbFade 0.6s power2.out, motion.thumbZoom 1.04 / 0.6s) inside work-carousel. Artful hover = existing asset artful-thumb-hover-v2 (checked pixel-aligned with the new carousel image: mean diff 1.6/255, no offset). Videos = existing twitch-/woofwatch-thumb.mp4 (Reina's originals) placed on the Figma Content Frame rects of the new slides (same proportions as before; rounded corners 21.68px as %). Every layer zooms around the slide centre so the video stays on the phone. Only the on-screen copy of a looping slide plays. Videos are 354px wide (made for the old 177px screens; now ~204px) — fine at 1x, slightly soft on retina.
- 2026-12-15: Fix after release: .work-slide needed position:relative (WHTML didn't add it to the existing style), so the hover image/videos were placed against the carousel. Verified live at 1440x1022: Artful crossfade + zoom centred; Twitch and WoofWatch videos play exactly on the phone screens (positions match Figma after the 1.04 zoom), the previous video stops/hides when switching, all reset on leave; no errors.
- 2026-12-15: Missed in the formatting round — FINAL (Selection) has LAYER_BLUR radius 4 on the unselected row frames (Frame 176/177). Added: motion.workCarousel.otherBlur = 2 (CSS px; Figma's blur radius is ~2x CSS), blurDuration 0.3 (placeholder). Applies to whole rows incl. the divider line, like the Figma frames.

## 2026-12-16 — Still Browsing (homepage slot, autoplay, case study page)
- Reina: replace the second title/image with the Netflix ones, keep everything else. Figma FINAL now also shows "Stumble" as the third project and a 4th (TH&M) slide, but she said keep everything else intact, so WoofWatch stays third and TH&M stays off. Flagged.
- Autoplay: "carousel autoplays the videos for each project" = WoofWatch (phone) and Still Browsing (full slide); Artful has no video (keeps its hover crossfade). Only copies on screen play (IntersectionObserver) so the 3x cloned loop doesn't run 6 videos. Reduced motion: no autoplay; a hovered project's video still plays, as before.
- "Slightly darken": brightness 0.75 over 0.3s (motion.workCarousel.otherBrightness / darkenDuration). PLACEHOLDER — not specified.
- Hovered video "continues to play": no longer restarted from 0 on hover (the old hover-to-play behaviour reset it).
- Still Browsing slide: Figma slide 767x518 is entirely the video (Rectangle 7 video fill), so the video fills the slide; the still is the export of that rectangle (first frame).
- Videos: Figma's API can't export video fills, so Reina sent the originals. 1216.mp4 (3840x2160, 82 MB) serves both the homepage slide and the case study hero; naomi/angelo/leah.mov (2564x1442) the final designs. Encoded at 1920 wide (enough for ~930px slots on retina), audio removed (they play muted), first frame as poster. Frames are 926x528 vs 16:9 video, so object-fit: cover trims ~1% top/bottom, same as Figma's FILL.
- Case study page: duplicated Artful (keeps template, page nav, hero-intro fade) and rebuilt content to 1398:2. Page-only combos so Artful is untouched: cs-sections-64 (Figma section gap 64 vs Artful 80), cs-body-164 (content at x=493, 927 wide, per this frame; Artful is 473/947).
- Figma "Medium" weight used as Switzer 500 (added to the Fontshare link). Subheadings (Assumptions, Questions, …) = Semibold 20 at 30% opacity.
- Copy is Reina's Figma copy verbatim (it's her new writing). Possible typos left as-is and flagged: "resdesign", "Gen Z prefer watching", "what they supposed to do", "to target too many choices lead to decision paralysis", "craft, (actors".
- Sketch board: 15 cards at Figma positions (% of the 927x627 frame), Figma layer order. Photo cards keep Figma's 3 drop shadows (as CSS); exported without baked-in shadows via temporary clones (deleted). Drag = pointer events (no Draggable plugin dependency). No lift/scale/rotation added — only "held card on top" as asked. Cards that start slightly past the frame edge in Figma (sketch 1 top -2px, sketch 6 right +5px) get pulled inside on first drag.
- Whiteboard figure: two photos clipped to the frame as in Figma (first starts 15px left of the frame).
- During verification the browser pane tab that held the Webflow Designer MCP app was navigated away (my mistake); needs reopening only for further asset uploads.

## 2026-12-16 — Still Browsing: typos, whiteboards, hierarchy + spacing
- Reina: "Fix typos", "adjust formatting so there's clear hierarchy and consistent spacing", "no web formatting type crimes".
- Typos fixed (site only; Figma untouched): resdesign → redesign; "How searching looks like" → "How searching looks"; "Gen Z prefer watching on a TV than on a phone" → "Gen Z prefers watching on a TV rather than on a phone"; "doing what they supposed to do" → "vs. doing what they're supposed to do"; "to target too many choices lead to" → "to target how too many choices lead to"; "craft, (actors" → "craft (actors"; "one-hour long" → "hour-long"; "next steps”." → "next steps.”".
- Typography: en dashes for ranges (2–3, 17–26, October 2026–December 2026), real ellipses (We assumed…, We found…), curly quotes throughout, text-wrap: pretty on case-study paragraphs/list items (page head CSS) to avoid one-word last lines. Spaces moved outside bold runs (Webflow trimmed trailing spaces inside <strong>, gluing "picks.Discovery").
- Whiteboards: matched Figma update (left photo -9,-7 at 481x641 under the right one) — no seam.
- Spacing scale (replaces Figma's mixed 64/32/20/18/16/8): 96 between sections; 48 between subsections; 24 between blocks inside a subsection (paragraphs, lists, figures, table, video series); 12 heading → its text and image → its caption; 8 between list items. Figures and the findings table moved inside the subsection they belong to so they group with their text. Combo cs-sections-64 renamed cs-sections-96.
- Hierarchy: captions get their own style (Light 14/20 at 60% ink) so they read as secondary to body text (16/24). Headings unchanged (section: Semibold 20 ink; subsection: Semibold 20 at 30%).
- Not changed (flag): body text runs the full 927px column (~120+ characters a line, above the usual 60–80); same as Artful and the Figma layout.

## 2026-12-16 — Fix: case study videos didn't autoplay on reload
- Cause: Webflow drops `muted`/`loop` from custom <video> markup when publishing; unmuted autoplay is blocked without prior interaction. Fix in code (autoplay-video module) rather than markup, since re-adding the attributes in Webflow doesn't survive publishing. Off-screen videos pause (resume when scrolled back), same as the homepage carousel.

## 2026-12-20 — Artful: text-only, Still Browsing formatting
- Reina: "update my Artful to be similar to the Still Browsing one and take out image placeholders and the diagram … have it be only text."
- Removed: intro photo (asset artful-intro.jpeg kept in the library for later), the live research diagram (figure.cs-diagram; source still in webflow-snippets/artful-research-diagram.*), and the gray Design placeholder. Page has no images or figures now.
- Applied the Still Browsing system with the same classes: content at x=493, 927 wide (cs-body-164); 96 between sections (cs-sections-96); heading → text 12, paragraphs 24 (sb-sub / cs-copy); intro facts as columns (My Role 137 | Duration 230, gap 40) with Overview full width below (sb-intro, 48). Section ids unchanged, so the page nav still works.
- Typography: Duration "April 2025—June 2025" → en dash range "April 2025–June 2025"; Overview typo "your own. Imprint" → "your own Imprint"; text-wrap: pretty via page head CSS; spaces moved outside bold phrases (Webflow drops spaces at the edge of <strong>).
- Bold stays Semibold 600 (cs-bold) per Reina's earlier Artful request; Still Browsing uses Medium 500 per its Figma.
- Not verified in a browser this time: the desktop browser link wasn't connected and the workspace can't reach webflow.io; checked the element tree in Webflow instead (structure, classes, no images/figures).
- 2026-12-20 (follow-up): Reina: "put the intro photo animation back". Restored the intro photo (artful-intro.jpeg, same cs-image cs-image-intro classes) at the top of Introduction; it fades in with the content after the title as before (hero-intro). 48px from the photo to the facts (sb-stack), same as the Still Browsing hero. Diagram and Design placeholder stay removed.
