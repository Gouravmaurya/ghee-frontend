'use client';

import { useState } from 'react';

const STATES = [
  { upTo: 19, name: 'Set and grainy', body: 'In a winter kitchen it sets firm, with the danedar grain all through it. Scoop it with a dry spoon; it melts the moment it meets hot food.' },
  { upTo: 28, name: 'Soft and spoonable', body: 'Most of the year it sits soft, part grain and part gold. This is how most kitchens know it.' },
  { upTo: 45, name: 'Liquid gold', body: 'In a hot summer it can turn fully liquid in the jar. Nothing is wrong with it; real ghee does both.' },
];

/**
 * B: turn the kitchen's temperature and watch the ghee set or loosen, so a
 * buyer knows that grainy in December and runny in May are both normal.
 */
export function TempDial() {
  const [t, setT] = useState(22);
  const state = STATES.find((s) => t <= s.upTo) ?? STATES[2];
  const melt = Math.min(1, Math.max(0, (t - 14) / 20));

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div className="relative mx-auto aspect-square w-[min(26rem,80vw)]" aria-hidden>
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fbfbf8,#d9d7d0_70%,#b9b6ac)] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)]" />
        <div
          className="absolute inset-[9%] rounded-full transition-[background-color] duration-300"
          style={{ backgroundColor: `color-mix(in oklab, #f7e3a0 ${100 - melt * 100}%, #e9a100)` }}
        />
        <div
          className="grain absolute inset-[9%] rounded-full transition-opacity duration-300"
          style={{ opacity: 1 - melt }}
        />
        <div
          className="absolute inset-[9%] rounded-full bg-[radial-gradient(ellipse_at_35%_28%,rgb(255_255_255/0.75),transparent_35%)] transition-opacity duration-300"
          style={{ opacity: melt }}
        />
      </div>

      <div>
        <p className="f-instrument text-[clamp(4rem,3rem+4vw,7rem)] leading-none italic tabular-nums" aria-live="polite">
          {t} °C
        </p>
        <h3 className="mt-4 text-2xl font-semibold">{state.name}</h3>
        <p className="mt-2 max-w-[44ch] text-lg text-ink-muted">{state.body}</p>
        <label htmlFor="temp" className="mt-8 block font-medium">
          Your kitchen’s temperature
        </label>
        <input
          id="temp"
          type="range"
          min={12}
          max={40}
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
          className="pour-range-h mt-3 w-full"
        />
        <p className="mt-2 flex justify-between text-sm text-ink-muted">
          <span>Winter</span>
          <span>Summer</span>
        </p>
      </div>
    </div>
  );
}
