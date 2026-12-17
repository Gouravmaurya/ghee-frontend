'use client';

import { useRef, useState } from 'react';
import { Photo } from '@/components/photo';
import type { MarketDish } from './market-content';

/**
 * v16's round shortcuts. In a marketplace they open categories; here each dish
 * opens how ghee goes into it. A real tablist: arrow keys move between dishes.
 */
export function DishPicker({ dishes }: { dishes: MarketDish[] }) {
  const [at, setAt] = useState(0);
  const [prev, setPrev] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dish = dishes[at];

  const open = (i: number, focus = false) => {
    if (i === at) return;
    setPrev(at);
    setAt(i);
    const tab = tabs.current[i];
    if (focus) tab?.focus({ preventScroll: true });
    tab?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Dishes"
        className="snap-track -mx-[clamp(1rem,2.2vw,2rem)] gap-4 px-[clamp(1rem,2.2vw,2rem)] py-2 xl:justify-between"
        onKeyDown={(e) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          open((at + step + dishes.length) % dishes.length, true);
        }}
      >
        {dishes.map((d, i) => (
          <button
            key={d.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`dish-tab-${i}`}
            aria-selected={i === at}
            aria-controls="dish-panel"
            tabIndex={i === at ? 0 : -1}
            onClick={() => open(i)}
            className="group w-[6.5rem] snap-center text-center lg:w-32"
          >
            <span
              className={`mx-auto block size-24 rounded-full p-1.5 transition-[background-color] duration-300 lg:size-28 ${
                i === at ? 'bg-act' : 'bg-paper-2 group-hover:bg-quiet'
              }`}
            >
              <Photo photo={{ ...d.photo, alt: '' }} sizes="120px" position={d.position} className="size-full rounded-full" />
            </span>
            <span className={`mt-2.5 block text-[0.95rem] ${i === at ? 'font-semibold' : 'font-medium text-ink-muted'}`}>{d.name}</span>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="dish-panel"
        aria-labelledby={`dish-tab-${at}`}
        tabIndex={0}
        className="mt-5 grid overflow-hidden rounded-3xl bg-paper-2 lg:grid-cols-12"
      >
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[27rem]">
          {/* The last photo stays underneath while the new one comes up over it. */}
          <Photo photo={{ ...dishes[prev].photo, alt: '' }} sizes="(min-width: 1024px) 58vw, 100vw" position={dishes[prev].position} className="!absolute inset-0" />
          <Photo key={at} photo={dish.photo} sizes="(min-width: 1024px) 58vw, 100vw" position={dish.position} className="swap-in !absolute inset-0" />
        </div>
        <div key={dish.name} className="swap-text flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-14">
          <p lang="hi" aria-hidden className="hindi text-[clamp(3rem,2rem+3.4vw,5rem)] leading-[1.15] text-scene">
            {dish.hi}
          </p>
          <h3 className="mt-1 text-2xl">{dish.name}</h3>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-muted">{dish.how}</p>
          <p className="mt-6 w-fit rounded-full bg-quiet px-5 py-2.5 font-semibold">{dish.amount}</p>
        </div>
      </div>
    </div>
  );
}
