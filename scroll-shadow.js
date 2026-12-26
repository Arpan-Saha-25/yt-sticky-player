(() => {
  const CLASS_NAME = "yt-sticky-scrolled";
  const SCROLL_THRESHOLD = 12;
  let ticking = false;

  const updateScrollState = () => {
    const isScrolled = window.scrollY > SCROLL_THRESHOLD;
    document.documentElement.classList.toggle(CLASS_NAME, isScrolled);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollState();
})();
