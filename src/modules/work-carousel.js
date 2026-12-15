// Homepage works carousel (Figma "FINAL" + "FINAL (Select Mode)", 2026-12-14).
//
// The right column is a slow, endless vertical carousel of project thumbnails.
// Hovering (or keyboard-focusing) a project in the list on the left turns its
// row black and spins the carousel so that project's thumbnail is centered
// on the screen (Reina, 2026-12-14; replaces the earlier per-row alignment).
// Leaving the list lets the slow drift pick up again from there.
//
// The selected project's thumbnail also animates the way the old homepage
// thumbnails did on hover (Reina, 2026-12-15): a subtle zoom, plus
//   - Artful: crossfade to the hover image (.work-slide-hover)
//   - Twitch / WoofWatch: the screen recording (.work-slide-video) plays over
//     the phone screen from the start, looping; hidden until it's playing so
//     the still always shows first. Leaving resets everything.
//
// Webflow markup:
//   .work-list  > .work-row[data-work="artful"] (one per project)
//                   .work-title, .work-desc, .work-line (divider under the row)
//   .work-carousel > .work-track > .work-slide[data-work="artful"] (same keys)
// The script clones the slides so the loop has no gap.
//
// Attaches by selector: .work-carousel

import { motion } from '../core/motion.js';

export default {
  selector: '.work-carousel',
  init(carousel) {
    const gsap = window.gsap;
    const cfg = motion.workCarousel;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = carousel.querySelector('.work-track');
    const originals = Array.from(track ? track.querySelectorAll('.work-slide') : []);
    if (!originals.length) return;

    // Two extra copies below the originals so the column is always full.
    for (let c = 0; c < 2; c++) {
      originals.forEach((s) => {
        const clone = s.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a, [tabindex]').forEach((el) => el.setAttribute('tabindex', '-1'));
        track.appendChild(clone);
      });
    }

    const keys = originals.map((s) => s.dataset.work);
    let slideH = 0;
    let setH = 0;
    const measure = () => {
      slideH = originals[0].getBoundingClientRect().height;
      setH = slideH * originals.length;
    };
    measure();

    // y = how far the carousel has travelled (px). Content moves up as y grows.
    const state = { y: 0, speed: reduce ? 0 : 1 };
    const wrap = (v) => ((v % setH) + setH) % setH;
    const setY = gsap.quickSetter(track, 'y', 'px');
    const render = () => setY(-wrap(state.y));
    render();

    let spinning = null;
    let resumeCall = null;
    const tick = (time, deltaMs) => {
      if (spinning || !state.speed) return;
      state.y += (cfg.speed * state.speed * Math.min(deltaMs, 100)) / 1000;
      render();
    };
    gsap.ticker.add(tick);

    // ---- List rows ----
    const list = document.querySelector('.work-list');
    const rows = Array.from(document.querySelectorAll('.work-row'));
    const paint = (row, on, instant) => {
      const d = instant || reduce ? 0 : cfg.rowFade;
      gsap.to(row, { backgroundColor: on ? cfg.activeBg : 'rgba(6,6,6,0)', color: on ? '#ffffff' : cfg.ink, duration: d, overwrite: 'auto' });
      const desc = row.querySelector('.work-desc');
      if (desc) gsap.to(desc, { color: on ? cfg.activeDesc : `rgba(6,6,6,${cfg.mutedOpacity})`, duration: d, overwrite: 'auto' });
      const line = row.querySelector('.work-line');
      if (line) gsap.to(line, { backgroundColor: on ? cfg.activeBg : cfg.lineColor, duration: d, overwrite: 'auto' });
      const arrow = row.querySelector('.work-arrow');
      if (arrow) gsap.to(arrow, { opacity: on ? 0.6 : cfg.mutedOpacity, duration: d, overwrite: 'auto' });
    };
    rows.forEach((r) => paint(r, false, true));

    // ---- Thumbnail effects for the selected project ----
    const fade = motion.thumbFade;
    const zoom = motion.thumbZoom;
    const slidesFor = (key) => Array.from(track.querySelectorAll(`.work-slide[data-work="${key}"]`));
    const setFx = (key, on, finalY) => {
      const vh = carousel.getBoundingClientRect().height;
      slidesFor(key).forEach((slide) => {
        const kids = Array.from(slide.children);
        // Zoom every layer around the slide's centre so the video stays on the phone.
        if (!reduce) {
          const cx = slide.offsetWidth / 2;
          const cy = slide.offsetHeight / 2;
          kids.forEach((el) => {
            gsap.to(el, {
              scale: on ? zoom.scale : 1,
              transformOrigin: `${cx - el.offsetLeft}px ${cy - el.offsetTop}px`,
              duration: zoom.duration,
              ease: zoom.ease,
              overwrite: 'auto',
            });
          });
        }
        const hover = slide.querySelector('.work-slide-hover');
        if (hover) gsap.to(hover, { autoAlpha: on ? 1 : 0, duration: reduce ? 0 : fade.duration, ease: fade.ease, overwrite: 'auto' });
        const video = slide.querySelector('.work-slide-video');
        if (video) {
          if (on) {
            // Only the copy that ends up on screen plays.
            const top = slide.offsetTop - (finalY == null ? wrap(state.y) : finalY);
            if (top > vh || top + slideH < 0) return;
            video.muted = true;
            if (!video._fxBound) {
              video.addEventListener('playing', () => { if (video._fxOn) video.style.opacity = '1'; });
              video._fxBound = true;
            }
            video._fxOn = true;
            try { video.currentTime = 0; } catch (e) { /* not loaded yet */ }
            const p = video.play();
            if (p && p.catch) p.catch(() => {});
          } else {
            video._fxOn = false;
            video.pause();
            video.style.opacity = '0';
            try { video.currentTime = 0; } catch (e) { /* not loaded yet */ }
          }
        }
      });
    };

    // Other rows soften while one is selected (Figma "FINAL (Selection)":
    // layer blur 4 on the unselected rows).
    const blurOthers = (active) => {
      rows.forEach((r) => {
        gsap.to(r, {
          filter: `blur(${active && r !== active ? cfg.otherBlur : 0}px)`,
          duration: reduce ? 0 : cfg.blurDuration,
          ease: 'power2.out',
          overwrite: false,
        });
      });
    };

    let activeRow = null;
    const select = (row) => {
      if (activeRow === row) return;
      if (activeRow) { paint(activeRow, false); setFx(activeRow.dataset.work, false); }
      activeRow = row;
      paint(row, true);
      blurOthers(row);
      if (resumeCall) { resumeCall.kill(); resumeCall = null; }

      const i = keys.indexOf(row.dataset.work);
      if (i < 0) return;
      measure();
      // Thumbnail i lands vertically centered in the carousel (= the screen).
      const landTop = (carousel.getBoundingClientRect().height - slideH) / 2;
      const want = wrap(i * slideH - landTop);
      const cur = wrap(state.y);
      let delta = want - cur;
      if (cfg.spinDirection === 'forward') delta = wrap(delta);
      else if (delta > setH / 2) delta -= setH; // shortest way round
      else if (delta < -setH / 2) delta += setH;
      state.y = cur;
      if (spinning) spinning.kill();
      spinning = gsap.to(state, {
        y: cur + delta,
        duration: reduce ? 0 : cfg.spinDuration,
        ease: cfg.spinEase,
        onUpdate: render,
        onComplete: () => { spinning = null; },
      });
      state.speed = 0;
      setFx(row.dataset.work, true, wrap(cur + delta));
    };
    const release = () => {
      if (activeRow) { paint(activeRow, false); setFx(activeRow.dataset.work, false); activeRow = null; }
      blurOthers(null);
      if (reduce) return;
      if (resumeCall) resumeCall.kill();
      resumeCall = gsap.delayedCall(cfg.resumeDelay, () => {
        resumeCall = null;
        gsap.to(state, { speed: 1, duration: cfg.resumeRamp, ease: 'power1.in', overwrite: 'auto' });
      });
    };

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => select(row));
      row.addEventListener('focusin', () => select(row));
    });
    if (list) {
      list.addEventListener('mouseleave', release);
      list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) release(); });
    }

    window.addEventListener('resize', () => {
      const progress = setH ? wrap(state.y) / setH : 0;
      measure();
      state.y = progress * setH;
      render();
    });
  },
};
