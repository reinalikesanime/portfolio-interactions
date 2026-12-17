// Muted, looping autoplay videos on work pages (Still Browsing case study).
//
// Webflow drops the `muted` and `loop` attributes from custom <video> elements
// when it publishes, and browsers only autoplay on a fresh page load when the
// video is muted. So the videos stayed still on reload and only played when
// you arrived from the homepage (Reina, 2026-12-16). This sets muted/loop/
// playsinline from script and plays each video while it's on screen
// (paused off screen to keep the page light).
//
// Attaches by selector: .sb-video

export default {
  selector: '.sb-video',
  init(video) {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    const play = () => {
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    };

    if (!('IntersectionObserver' in window)) {
      play();
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) play();
        else if (!video.paused) video.pause();
      });
    }, { rootMargin: '100px 0px' });
    io.observe(video);
  },
};
