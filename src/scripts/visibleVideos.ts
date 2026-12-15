// One observer for both the trailer and guide clips. A threshold is a notification
// boundary, not a filter: initial entries and downward crossings can be below it.
if ('IntersectionObserver' in window) {
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const userPaused = new WeakSet<HTMLVideoElement>();
  const observerPaused = new WeakSet<HTMLVideoElement>();
  const threshold = 0.5;

  function pause(video: HTMLVideoElement) {
    if (video.paused) return;
    observerPaused.add(video);
    video.pause();
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (motion.matches) return;
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (!(entry.isIntersecting && entry.intersectionRatio >= threshold)) pause(video);
        else if (!userPaused.has(video)) video.play().catch(() => {});
      }
    },
    { threshold },
  );
  videos.forEach((video) => {
    video.addEventListener('pause', () => {
      if (!observerPaused.delete(video)) userPaused.add(video);
    });
    video.addEventListener('play', () => userPaused.delete(video));
    if (!motion.matches) observer.observe(video);
  });
  motion.addEventListener('change', () => {
    if (motion.matches) {
      observer.disconnect();
      videos.forEach(pause);
    } else {
      videos.forEach((video) => observer.observe(video));
    }
  });
}
