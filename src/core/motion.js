// Single source of truth for motion values (durations, easing, distances).
// Every module reads from here, so a request like "make the darkening subtler"
// is one change in one place.
//
// Values marked PLACEHOLDER have no Figma source yet and are waiting on Reina.

export const motion = {
  stack: {
    // How much of the next card rests at the bottom of the screen (px).
    // 0 = no resting peek: each card fills the whole screen when reached, and
    // the next card rises from the bottom edge to cover it (Reina, 2026-11-13,
    // "clear screen when you arrive"). Was 214 (Figma offset).
    peek: 0,
    // Opacity of the dark overlay on a card once it's fully covered.
    // PLACEHOLDER: "darkens gradually" approved; exact amount not designed yet.
    coveredShade: 0.5,
    // Shade color (the site's ink color).
    shadeColor: '#060606',
  },
  thumbFade: {
    // Hover crossfade on project thumbnails (approved 2026-11-14: fade, 0.6s).
    duration: 0.6,
    // Gentle slow-down at the end.
    ease: 'power2.out',
    // Touch devices: play once when this much of the thumbnail is on screen
    // ("center bottom" = the image's middle reaches the bottom of the screen).
    touchStart: 'center bottom',
  },
  heroIntro: {
    // Page-load fade-in of the hero text, then the "SCROLL FOR WORKS" cue
    // (approved 2026-11-17: "gently fade in"). Opacity only, no movement.
    // PLACEHOLDER timings: not specified in design.
    duration: 1.2,
    ease: 'power2.out',
    cueDelay: 0.4, // cue starts this long after the hero text
    maxFontWait: 1, // seconds to wait for web fonts before fading in anyway
  },
  arrowGrow: {
    // Hero arrows grow into their full shape as the page scrolls
    // (approved 2026-11-17). Stems lengthen downward, heads ride the tips.
    // PLACEHOLDER values: not specified in design.
    // Arrows start invisible at the top of the page (Reina, 2026-11-17): stems
    // grow from zero length and the heads fade in over the first part.
    startLength: 0, // stem length at the top of the page (share of full)
    headFadeIn: 0.15, // share of the growth over which the heads fade in
    scrollDistance: 300, // px of scrolling to reach full length
  },
  thumbZoom: {
    // Subtle zoom of the image inside a thumbnail on hover (approved
    // 2026-11-17), alongside any existing hover effect. Mouse/trackpad only.
    // PLACEHOLDER amount: "subtle" requested, exact value not specified.
    scale: 1.04,
    duration: 0.6, // matches the Artful fade
    ease: 'power2.out',
  },
  workCarousel: {
    // Homepage works carousel (Figma "FINAL", 2026-12-14).
    // Slow drift speed in px per second (content moves up).
    // PLACEHOLDER: "slow" — exact speed not designed.
    speed: 24,
    // Spin to a hovered project. PLACEHOLDER duration/ease.
    spinDuration: 0.9,
    spinEase: 'power3.inOut',
    // 'shortest' = whichever way round is closer; 'forward' = always keep moving up.
    spinDirection: 'shortest',
    // After the pointer leaves the list: wait, then ease back up to full drift speed.
    resumeDelay: 0.6,
    resumeRamp: 1.2,
    // Selected row (Figma "FINAL (Selection)", 2026-12-15): #060606 bar from
    // 30px above the title down to the divider line, white title, #d9d9d9 text.
    activeBg: '#060606',
    activeDesc: '#d9d9d9',
    // Divider line under each row (hidden into the bar when selected).
    lineColor: '#d9d9d9',
    // Unselected rows blur while one is selected (Figma layer blur 4, which
    // matches CSS blur(2px) — Figma's radius is about twice the CSS value).
    otherBlur: 2,
    blurDuration: 0.3, // PLACEHOLDER: not specified in design
    // While a project is selected, the other thumbnails darken slightly
    // (Reina, 2026-12-16: "pause and slightly darken"). CSS brightness:
    // 1 = unchanged, 0.75 = 25% darker. PLACEHOLDER amount and timing.
    otherBrightness: 0.75,
    darkenDuration: 0.3,
    rowFade: 0.2,
    // Resting row colors (Figma FINAL, updated 2026-12-14): titles #060606,
    // descriptions + arrows at 40%.
    ink: '#060606',
    mutedOpacity: 0.4,
  },
  pageNav: {
    // Work-page section nav (approved 2026-11-22). The current section's title
    // turns semibold and fully opaque; the others sit at 60% (from Figma).
    activeOpacity: 1,
    inactiveOpacity: 0.4, // Figma update 2026-12-14 (was 0.6)
    activeWeight: '600', // Semibold
    inactiveWeight: '300', // Light (Figma update 2026-12-14; was Regular)
    duration: 0.3, // "quick fade" (Reina, 2026-11-22)
    ease: 'power2.out',
    // A section becomes current once its top passes this line (share of the
    // screen height from the top). Sits just below where clicked sections land.
    // PLACEHOLDER: not specified in design.
    activeLine: 0.45,
    // Where a clicked section lands (Reina, 2026-11-22: "more centered to the
    // screen or eye level" instead of flush to the top). Sections that fit on
    // screen are centered (Reina, 2026-11-22: "double check sections are
    // centered"); ones taller than the screen put their heading at eyeLevel
    // (share of the screen height from the top). Never lower than just above
    // activeLine.
    eyeLevel: 0.3,
  },
  nav: {
    // Nav text color for each background theme set with data-nav-theme.
    // "light" background -> dark text. "dark" background -> light text.
    // PLACEHOLDER: light text color not chosen yet; using the page background.
    textColor: {
      light: '#060606',
      dark: '#f8f8f8',
    },
    // Color crossfade when the theme changes (seconds).
    // PLACEHOLDER: not specified in design.
    colorDuration: 0.3,
  },
};
