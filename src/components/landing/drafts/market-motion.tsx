'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * The motion layer for /v16 and /v17. Both pages are complete without it, and
 * under reduced motion it does nothing.
 *   [data-drift]  a photograph moves slower than its frame
 *   [data-fill]   a bar fills as its section crosses the screen
 *   [data-wipes]  stacked scenes become one sticky screen that wipes between them
 */
export function MarketMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    // Nested scrolling stays native, so the cart drawer's list still scrolls.
    const lenis = new Lenis({ anchors: { offset: -88 }, lerp: 0.12, allowNestedScroll: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const wipes = document.querySelectorAll<HTMLElement>('[data-wipes]');
    wipes.forEach((el) => el.classList.add('is-wiping'));

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((frame) => {
        gsap.fromTo(
          frame.querySelector('img'),
          { yPercent: -5, scale: 1.12 },
          { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: bar, start: 'top 85%', end: 'top 35%', scrub: 0.5 } },
        );
      });

      wipes.forEach((section) => {
        const scenes = gsap.utils.toArray<HTMLElement>('[data-wipe]', section);
        const tl = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
        });
        // Each scene holds, then the next comes across: from the right, then from below, and so on.
        scenes.slice(1).forEach((scene, i) => {
          const from = i % 2 === 0 ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)';
          tl.fromTo(scene, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)' }, '+=0.45');
          tl.fromTo(scene.querySelector('img'), { scale: 1.2 }, { scale: 1 }, '<');
        });
        tl.to({}, { duration: 0.45 });
      });
    });
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      wipes.forEach((el) => el.classList.remove('is-wiping'));
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
