'use client';

import { useEffect } from 'react';

/**
 * The drafts' only motion engine. It writes scroll progress into CSS and CSS
 * does the moving:
 *   [data-progress]      --p from 0 (entering the bottom of the screen) to 1 (leaving the top)
 *   [data-progress=pin]  --p from 0 to 1 across a tall section whose child is sticky
 *   [data-reveal]        gets .is-in once it is a fifth of the way up the screen
 * Under reduced motion nothing is written, and the CSS shows every end state.
 */
export function ScrollVars() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('still');
      return;
    }
    root.classList.add('moving');

    const els = [...document.querySelectorAll<HTMLElement>('[data-progress]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const p = el.dataset.progress === 'pin' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            seen.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -20% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      seen.disconnect();
      root.classList.remove('moving', 'still');
    };
  }, []);
  return null;
}
