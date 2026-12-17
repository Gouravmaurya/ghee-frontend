'use client';

import { useRef, useState } from 'react';

type Item = { tab: string; q: string; a: string };

/** A: the questions as index tabs cut into the book's edge. Arrow keys move between tabs. */
export function ThumbTabs({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const n = (i + items.length) % items.length;
    setOn(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="grid overflow-hidden rounded-r-2xl bg-paper-2 sm:grid-cols-[1fr_auto]">
      <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${on}`} className="ruled margin-rule min-h-72 px-6 py-8 pl-[clamp(2.5rem,7vw,5rem)] sm:px-12 sm:pl-[clamp(2.5rem,7vw,5rem)]">
        <h3 className="f-rozha text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)] leading-tight">{items[on].q}</h3>
        <p className="mt-5 max-w-[52ch] text-lg leading-9">{items[on].a}</p>
      </div>
      <div role="tablist" aria-label="Questions" aria-orientation="vertical" className="flex overflow-x-auto bg-scene sm:flex-col">
        {items.map((it, i) => (
          <button
            key={it.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === on}
            aria-controls="tab-panel"
            tabIndex={i === on ? 0 : -1}
            onClick={() => setOn(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') go(i + 1);
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') go(i - 1);
            }}
            className={`min-h-14 shrink-0 px-5 text-left font-semibold transition-colors sm:px-6 ${
              i === on ? 'bg-paper-2 text-ink' : 'text-on-scene hover:bg-on-scene/10'
            }`}
          >
            {it.tab}
          </button>
        ))}
      </div>
    </div>
  );
}
