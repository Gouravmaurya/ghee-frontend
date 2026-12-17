'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Photo } from '@/components/photo';
import type { MarketDish } from './market-content';

/** v17's dishes: tall photographs on a thumb-sized rail. Arrows do the same job for a mouse. */
export function DishRail({ dishes, heading }: { dishes: MarketDish[]; heading: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16) * (window.innerWidth > 1024 ? 2 : 1), behavior: 'smooth' });
  };
  const arrow = 'hidden size-14 items-center justify-center rounded-2xl bg-act text-on-act hover:bg-quiet sm:flex';

  return (
    <>
      <div className="frame flex items-end justify-between gap-6">
        <h2 id="cook-heading" className="max-w-[14ch] text-[clamp(2.1rem,1.2rem+3.6vw,4.5rem)] leading-[0.96]">
          {heading}
        </h2>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => move(-1)} aria-label="Earlier dishes">
            <ArrowLeft className="size-6" aria-hidden />
          </button>
          <button type="button" className={arrow} onClick={() => move(1)} aria-label="More dishes">
            <ArrowRight className="size-6" aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={rail} tabIndex={0} aria-label="Dishes" className="snap-track mt-7 gap-4 px-[clamp(1rem,2.2vw,2rem)] lg:mt-10">
        {dishes.map((d) => (
          <li key={d.name} className="relative isolate flex h-[29rem] w-[76vw] max-w-[24rem] flex-col justify-end overflow-hidden rounded-[1.75rem] text-white lg:h-[34rem]">
            <Photo photo={d.photo} sizes="(min-width: 640px) 384px, 76vw" position={d.position} className="!absolute inset-0 -z-10" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#2a0d1c_4%,rgb(42_13_28/0.86)_36%,rgb(42_13_28/0)_68%)]" />
            <div className="p-6 lg:p-7">
              <p lang="hi" aria-hidden className="hindi text-[3.25rem] leading-none font-extrabold text-glow">
                {d.hi}
              </p>
              <h3 className="mt-2 text-xl">{d.name}</h3>
              <p className="mt-2 leading-snug">{d.how}</p>
              <p className="mt-3 font-bold text-glow">{d.amount}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
