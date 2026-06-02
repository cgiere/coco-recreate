import { gsap } from 'gsap';
import { nextTick } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export async function useScrollFxBar() {
  if (!import.meta.client) return;

  await nextTick();
  requestAnimationFrame(() => {
    verticalBarFX();
    // onRefresh();

    window.addEventListener('load', onRefresh, { once: true });
    setTimeout(onRefresh, 250);
  });

  function verticalBarFX() {

    const bars = gsap.utils.toArray('.v-bar');

    bars.forEach((el) => {
      const bar = el.querySelector('span');

      if (!bar) return;

      gsap.fromTo(
        bar,
        { yPercent: 50 },
        {
          yPercent: -50,
          ease: 'none',
          scrollTrigger: {
            id: 'scroll-fx-bar',
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            invalidateOnRefresh: true,
            scrub: true
          }
        }
      );
    });
  }

  function onRefresh() {
    ScrollTrigger.refresh();
  }
}
