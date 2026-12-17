// Ideation sketches you can shuffle like cards (Still Browsing case study,
// Reina 2026-12-16): drag any sketch around; the one you're holding comes to
// the top of the pile and stays there when you let go. Sketches can't be
// dragged outside their frame.
//
// Webflow markup:
//   .sk-board            (the frame; position: relative)
//     .sk-card           (one per sketch, absolutely positioned from Figma)
//       img
//
// Mouse, pen and touch all work (pointer events). Attaches by selector: .sk-board

export default {
  selector: '.sk-board',
  init(board) {
    const cards = Array.from(board.querySelectorAll('.sk-card'));
    if (!cards.length) return;

    // Each card's drag offset from its Figma position, in px.
    const offset = new Map(cards.map((c) => [c, { x: 0, y: 0 }]));
    let top = cards.length; // DOM order = Figma layer order (first is lowest)
    cards.forEach((card, i) => {
      card.style.zIndex = String(i + 1);
      card.style.touchAction = 'none';
      card.style.cursor = 'grab';
      card.style.userSelect = 'none';
      card.querySelectorAll('img').forEach((img) => {
        img.draggable = false;
        img.style.pointerEvents = 'none';
      });
    });

    // Keep the whole card inside the board.
    const clamp = (card, x, y) => {
      const bw = board.clientWidth;
      const bh = board.clientHeight;
      const minX = -card.offsetLeft;
      const minY = -card.offsetTop;
      const maxX = bw - card.offsetWidth - card.offsetLeft;
      const maxY = bh - card.offsetHeight - card.offsetTop;
      return {
        x: Math.min(Math.max(x, Math.min(minX, maxX)), Math.max(minX, maxX)),
        y: Math.min(Math.max(y, Math.min(minY, maxY)), Math.max(minY, maxY)),
      };
    };
    const place = (card, x, y) => {
      offset.set(card, { x, y });
      card.style.transform = `translate(${x}px, ${y}px)`;
    };

    let drag = null;
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const card = e.currentTarget;
      e.preventDefault();
      card.setPointerCapture(e.pointerId);
      top += 1;
      card.style.zIndex = String(top);
      card.style.cursor = 'grabbing';
      const o = offset.get(card);
      drag = { card, id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y };
    };
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = clamp(drag.card, drag.ox + e.clientX - drag.sx, drag.oy + e.clientY - drag.sy);
      place(drag.card, p.x, p.y);
    };
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.card.style.cursor = 'grab';
      drag = null;
    };
    cards.forEach((card) => {
      card.addEventListener('pointerdown', onDown);
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerup', onUp);
      card.addEventListener('pointercancel', onUp);
    });

    // If the window resizes, pull any card that ended up outside back in.
    window.addEventListener('resize', () => {
      cards.forEach((card) => {
        const o = offset.get(card);
        const p = clamp(card, o.x, o.y);
        place(card, p.x, p.y);
      });
    });
  },
};
