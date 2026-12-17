'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

const TURN = Math.PI * 2;
/* About seven full turns of the churn to bring the butter up. */
const PER_TURN = 14;

/**
 * E: the visitor churns. Drag round the pot (finger or mouse), or press the
 * Churn button / Space, and the curd swirls, froth rises and butter gathers.
 * Buying is never behind it: "Choose your jar" and "Skip" are on screen the
 * whole time.
 */
export function ChurnHero({ fromPrice }: { fromPrice: string }) {
  const [progress, setProgress] = useState(0);
  const [angle, setAngle] = useState(0);
  const [seconds, setSeconds] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const started = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const done = progress >= 100;

  const prog = useRef(0);
  const advance = (turns: number) => {
    const p = prog.current;
    if (p >= 100) return;
    started.current ??= performance.now();
    const next = Math.min(100, p + turns * PER_TURN);
    prog.current = next;
    setProgress(next);
    setAngle((a) => a + turns * 360);
    if (Math.floor(next / 10) > Math.floor(p / 10)) navigator.vibrate?.(8);
    if (next >= 100) setSeconds(Math.max(1, Math.round((performance.now() - started.current) / 1000)));
  };

  const at = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[linear-gradient(#2f5fb8,#1d3d86)] text-on-scene">
      <BlueHouses />
      <div className="frame grid gap-10 pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(9rem,16vw,13rem)] lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h1 id="hero-heading" className="f-dmserif text-[clamp(3rem,1.8rem+4.4vw,6rem)] leading-[0.98]" aria-live="polite">
            {done ? 'That took us two days.' : 'Churn it yourself.'}
          </h1>
          <p className="mt-5 max-w-[36ch] text-xl text-on-scene/85">
            {done
              ? `You did it in ${seconds} second${seconds === 1 ? '' : 's'}. Ours is churned by hand at dawn, for hours, before it ever meets a flame.`
              : 'Rajghar ghee starts as curd, churned by hand. Spin the churn and bring the butter up.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="#shop" className="inline-flex h-14 items-center rounded-full bg-act px-8 text-lg font-semibold text-on-act hover:opacity-90">
              Choose your jar · from {fromPrice}
            </Link>
            {done ? (
              <button
                type="button"
                onClick={async () => {
                  const text = `I churned Rajghar ghee in ${seconds} seconds. It takes them two days.`;
                  try {
                    if (navigator.share) await navigator.share({ text, url: location.href });
                    else {
                      await navigator.clipboard.writeText(`${text} ${location.href}`);
                      setCopied(true);
                    }
                  } catch {}
                }}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {copied ? 'Link copied' : 'Share your churn'}
              </button>
            ) : (
              <Link href="#shop" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
                Skip the churn
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center lg:col-span-6 lg:col-start-7">
          <div
            className="churn-pot relative aspect-square w-[min(30rem,82vw)] cursor-grab touch-none select-none active:cursor-grabbing"
            style={{ '--a': `${angle}deg`, '--q': progress / 100 } as React.CSSProperties}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              last.current = at(e);
            }}
            onPointerMove={(e) => {
              if (last.current === null) return;
              const now = at(e);
              let d = now - last.current;
              if (d > Math.PI) d -= TURN;
              if (d < -Math.PI) d += TURN;
              last.current = now;
              advance(Math.abs(d) / TURN);
            }}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
            aria-hidden
          >
            <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(#f39a1e ${progress}%, rgb(255 255 255 / 0.16) ${progress}% 100%)` }} />
            <div className="absolute inset-[5%] rounded-full bg-[#d9692a] shadow-[inset_0_0_0_1.4rem_#c05520,0_30px_60px_-20px_rgb(0_0_0/0.5)]" />
            <div className="churn-curd absolute inset-[17%] rounded-full" />
            <div className="churn-froth absolute inset-[17%] rounded-full" />
            {[
              [-18, -10, 1],
              [14, 12, 0.8],
              [-6, 20, 0.7],
              [20, -16, 0.6],
              [0, 0, 1.2],
            ].map(([x, y, s], i) => (
              <span
                key={i}
                className="churn-butter absolute top-1/2 left-1/2 size-[14%] rounded-[45%_55%_50%_50%] bg-[#ffd04a] shadow-[inset_-4px_-4px_0_#f2b632]"
                style={{ '--x': `${x * 9}%`, '--y': `${y * 9}%`, '--s': s, '--d': `${i * 0.12}` } as React.CSSProperties}
              />
            ))}
            <div className="absolute top-1/2 left-1/2 size-[7%] -translate-1/2 rounded-full bg-[#3a1a0c] shadow-[0_0_0_0.5rem_rgb(58_26_12/0.25)]" />
          </div>
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => advance(0.6)}
              disabled={done}
              className="h-12 rounded-full border-2 border-on-scene/70 px-6 font-semibold disabled:opacity-40"
            >
              Churn
            </button>
            <p className="tabular-nums text-on-scene-muted" role="status">
              {done ? 'Butter’s up' : `${Math.round(progress)}% churned · drag round the pot`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Jodhpur's blue houses along the bottom edge, three depths. */
export function BlueHouses({ className = '' }: { className?: string }) {
  const houses = [
    [0, 13, 34, '#5b86d6'],
    [11, 12, 46, '#88a9e6'],
    [22, 15, 28, '#dce7f8'],
    [36, 10, 38, '#5b86d6'],
    [45, 14, 22, '#a9c3ee'],
    [58, 12, 34, '#88a9e6'],
    [69, 11, 26, '#dce7f8'],
    [79, 10, 40, '#5b86d6'],
    [88, 12, 30, '#a9c3ee'],
  ] as const;
  return (
    <div aria-hidden className={`absolute inset-x-0 bottom-0 -z-10 h-[clamp(7rem,14vw,12rem)] ${className}`}>
      {houses.map(([left, w, h, fill]) => (
        <div key={left} className="absolute bottom-0" style={{ left: `${left}%`, width: `${w}%`, height: `${h * 2}%`, background: fill }}>
          <span className="absolute top-[22%] left-[22%] h-[24%] w-[20%] rounded-t-full bg-[#1d3d86]" />
          <span className="absolute top-[22%] right-[22%] h-[24%] w-[20%] rounded-t-full bg-[#1d3d86]" />
        </div>
      ))}
    </div>
  );
}
