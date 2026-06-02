export const smoothScrollTo = function(value, callback) {
  const start = window.pageYOffset;
  const destination = value instanceof Element ? value.getBoundingClientRect().top + window.scrollY : value;
  const offset = destination === 0 ? 0 : window.innerWidth < 768 ? 15 : 10;
  const distance = destination - offset - start;
  const startTime = performance.now();

  if (start === destination) return false;

  function step(timestamp) {
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / 666, 1);
    const easedProgress = easeInOutQuad(progress);

    window.scrollTo(0, start + distance * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      if (callback) callback();
    }
  }

  requestAnimationFrame(step);

  function easeInOutQuad() {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }
}