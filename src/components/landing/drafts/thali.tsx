'use client';

import { useState } from 'react';
import { Photo } from '@/components/photo';
import type { PhotoSlot } from '@/lib/photos';

type Dish = { name: string; hi: string; body: string; spoons: string; photo: PhotoSlot };

const SPOTS = ['top-[8%] left-[30%]', 'top-[30%] right-[6%]', 'bottom-[8%] left-[34%]', 'top-[34%] left-[6%]'];
const TINT = ['#e9a23b', '#e8c98a', '#d98a2c', '#e7cf62'];

/** E: a steel thali from above. Tap a katori and a spoon of ghee goes in; the dish opens beside it. */
export function Thali({ dishes }: { dishes: Dish[] }) {
  const [on, setOn] = useState(0);
  const [pour, setPour] = useState(0);
  const dish = dishes[on];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="relative mx-auto aspect-square w-[min(34rem,88vw)] lg:col-span-6">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_40%_35%,#f4f6fa,#c9ced8_55%,#9aa1ae)] shadow-[0_30px_60px_-24px_rgb(15_30_68/0.6)]" />
        <div className="absolute inset-[6%] rounded-full border-2 border-white/60" />
        <div className="absolute top-1/2 left-1/2 size-[30%] -translate-1/2 rounded-full bg-[radial-gradient(circle,#f0d39a,#d9a85a)] shadow-inner" aria-hidden />
        {dishes.map((d, i) => (
          <button
            key={d.name}
            type="button"
            aria-pressed={i === on}
            onClick={() => {
              setOn(i);
              setPour((n) => n + 1);
            }}
            className={`absolute size-[30%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#fbfcfe,#b9bfca)] p-[7%] shadow-[0_8px_16px_rgb(15_30_68/0.3)] transition-transform focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-act ${SPOTS[i % SPOTS.length]} ${
              i === on ? 'scale-110' : 'hover:scale-105'
            }`}
          >
            <span className="relative block size-full overflow-hidden rounded-full" style={{ background: TINT[i % TINT.length] }}>
              {i === on && <span key={pour} aria-hidden className="thali-ghee absolute inset-0 rounded-full" />}
            </span>
            <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-sm font-semibold whitespace-nowrap text-ink">{d.name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="lg:col-span-5 lg:col-start-8">
        <Photo key={dish.name} photo={dish.photo} sizes="(min-width: 1024px) 38vw, 92vw" className="thali-photo aspect-[4/3] w-full rounded-[1.5rem]" />
        <p className="mt-6 flex items-baseline gap-4">
          <span lang="hi" className="f-dmserif text-5xl text-gold-text">
            {dish.hi}
          </span>
          <span className="f-dmserif text-3xl">{dish.name}</span>
        </p>
        <p className="mt-2 text-lg text-ink-muted">{dish.body}</p>
        <p className="mt-1 font-semibold">{dish.spoons[0].toUpperCase() + dish.spoons.slice(1)}.</p>
      </div>
    </div>
  );
}
