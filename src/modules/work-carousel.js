// Homepage works carousel (Figma "FINAL" + "FINAL (Select Mode)", 2026-12-14).
//
// The right column is a slow, endless vertical carousel of project thumbnails.
// Hovering (or keyboard-focusing) a project in the list on the left turns its
// row black and spins the carousel to that project's thumbnail, lined up with
// the highlighted row so the whole image shows (Reina, 2026-12-14):
//   first row  -> row top    = image top
//   last row   -> row bottom = image bottom
//   rows between -> row center = image center
// Leaving the list lets the slow drift pick up again from there.
//
// Webflow markup:
//   .work-list  > .work-row[data-work="artful"] (one per project)
//                   .work-title, .work-desc, .work-arrow (svg, stroke=currentColor)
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
      if (desc) gsap.to(desc, { color: on ? 'rgba(255,255,255,0.6)' : `rgba(6,6,6,${cfg.mutedOpacity})`, duration: d, overwrite: 'auto' });
      const arrow = row.querySelector('.work-arrow');
      if (arrow) gsap.to(arrow, { opacity: on ? 0.6 : cfg.mutedOpacity, duration: d, overwrite: 'auto' });
    };
    rows.forEach((r) => paint(r, false, true));

    let activeRow = null;
    const select = (row) => {
      if (activeRow === row) return;
      if (activeRow) paint(activeRow, false);
      activeRow = row;
      paint(row, true);
      if (resumeCall) { resumeCall.kill(); resumeCall = null; }

      const i = keys.indexOf(row.dataset.work);
      if (i < 0) return;
      measure();
      // Where thumbnail i's top should land (relative to the carousel).
      const rb = row.getBoundingClientRect();
      const top0 = carousel.getBoundingClientRect().top;
      const r = rows.indexOf(row);
      let landTop;
      if (r === 0) landTop = rb.top - top0;                                   // tops level
      else if (r === rows.length - 1) landTop = rb.bottom - top0 - slideH;    // bottoms level
      else landTop = rb.top + rb.height / 2 - top0 - slideH / 2;              // centers level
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
    };
    const release = () => {
      if (activeRow) { paint(activeRow, false); activeRow = null; }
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
