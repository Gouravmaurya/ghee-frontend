'use client';

import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { ChooserProduct } from '@/components/jar-chooser';
import { PincodeCheck } from '@/components/pincode-check';
import { addToCart, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';
import { formatPrice, MAX_QTY_PER_LINE } from '@/lib/pricing';
import { JarCut } from './jar-cut';

/**
 * v17's first screen is the shop counter: the jar on a butter field with the
 * size, the quantity and the live total beside it. On a phone everything up to
 * the buy button fits above the fold.
 */
export function CounterHero({
  products,
  arrives,
  freeLine,
}: {
  products: ChooserProduct[];
  arrives: string;
  freeLine: string;
}) {
  const [id, setId] = useState((products.find((p) => p.inStock) ?? products[0]).id);
  const [qty, setQty] = useState(1);
  const jar = products.find((p) => p.id === id) ?? products[0];
  const inCart = useCartLines().find((l) => l.productId === id)?.qty ?? 0;
  const room = MAX_QTY_PER_LINE - inCart;
  const total = jar.pricePaise * qty;
  const saving = jar.mrpPaise && jar.mrpPaise > jar.pricePaise ? (jar.mrpPaise - jar.pricePaise) * qty : 0;
  const tagged = products.find((p) => p.mrpPaise && p.mrpPaise > p.pricePaise);

  return (
    <div className="frame grid gap-x-6 pt-5 pb-10 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pt-10 lg:pb-14">
      <h1 id="hero-heading" className="relative z-[1] text-[clamp(2.05rem,1rem+4.6vw,5.25rem)] leading-[0.95] lg:col-span-7">
        Jodhpur’s ghee, by the jar
      </h1>

      {/* The word and the thing: घी at poster size with the jar stood in front. */}
      <div className="relative mt-2 flex h-[min(34svh,17rem)] items-end justify-center sm:h-80 lg:col-span-7 lg:mt-4 lg:h-auto lg:min-h-[26rem] xl:col-span-8">
        <p
          lang="hi"
          aria-hidden
          className="hindi absolute bottom-[-0.12em] left-[0.02em] text-[clamp(13rem,62vw,18rem)] leading-none font-extrabold text-scene select-none lg:text-[min(27vw,56svh)] xl:text-[min(31vw,52svh)]"
        >
          घी
        </p>
        <div key={jar.id} className="jar-set absolute right-[4%] bottom-0 flex h-full items-end sm:right-[16%] lg:right-[4%] lg:h-full xl:right-0 xl:h-[118%]">
          <JarCut jar={jar} priority sizes="(min-width: 1024px) 300px, 180px" />
        </div>
        {tagged && tagged.id !== id && (
          <button
            type="button"
            onClick={() => setId(tagged.id)}
            className="absolute top-[8%] right-0 rotate-6 rounded-2xl bg-paper px-3.5 py-2.5 text-left leading-tight font-bold sm:right-[14%] lg:right-[6%] lg:px-5 lg:py-3.5 lg:text-lg"
          >
            <span className="block text-scene">Save {formatPrice(tagged.mrpPaise! - tagged.pricePaise)}</span>
            on the {tagged.size}
          </button>
        )}
      </div>

      <div className="relative z-10 rounded-[1.75rem] bg-paper p-4 sm:p-7 lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-center lg:p-9 xl:col-span-4 xl:col-start-9">
        <fieldset>
          <legend className="sr-only lg:not-sr-only lg:mb-3 lg:font-bold">Which jar?</legend>
          <div className="grid grid-cols-2 gap-2">
            {products.map((p) => (
              <label
                key={p.id}
                className={`relative flex min-h-16 cursor-pointer flex-col justify-center rounded-2xl px-4 py-2 leading-tight transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-scene lg:min-h-24 lg:px-5 ${
                  p.id === id ? 'bg-ink text-paper' : 'bg-paper-2 hover:bg-quiet'
                } ${p.inStock ? '' : 'cursor-not-allowed opacity-60'}`}
              >
                <input
                  type="radio"
                  name="counter-size"
                  className="sr-only"
                  checked={p.id === id}
                  disabled={!p.inStock}
                  onChange={() => {
                    setId(p.id);
                    setQty(1);
                  }}
                />
                <span className="text-lg font-extrabold lg:text-2xl">{p.size}</span>
                <span className="tabular-nums">{p.inStock ? formatPrice(p.pricePaise) : 'Back soon'}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-3 flex items-center gap-3 lg:mt-6 lg:justify-between">
          <div className="flex shrink-0 items-center rounded-2xl bg-paper-2" role="group" aria-label="How many jars">
            <button type="button" className="flex size-12 items-center justify-center rounded-2xl hover:bg-quiet disabled:opacity-35 lg:size-14" onClick={() => setQty(qty - 1)} disabled={qty <= 1} aria-label="One fewer jar">
              <Minus className="size-5" aria-hidden />
            </button>
            <span key={qty} className="pop w-8 text-center text-xl font-extrabold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" className="flex size-12 items-center justify-center rounded-2xl hover:bg-quiet disabled:opacity-35 lg:size-14" onClick={() => setQty(qty + 1)} disabled={qty >= room} aria-label="One more jar">
              <Plus className="size-5" aria-hidden />
            </button>
          </div>
          <p className="ml-auto text-right leading-tight">
            <Counting paise={total} className="block text-[1.75rem] leading-none font-extrabold lg:text-[2.75rem]" />
            <span className="text-[0.95rem] text-ink-muted">{saving > 0 ? `You save ${formatPrice(saving)}` : 'GST included'}</span>
          </p>
        </div>

        <button
          type="button"
          disabled={!jar.inStock || room < 1}
          onClick={() => {
            addToCart(jar.id, qty);
            setQty(1);
            openCartDrawer();
          }}
          className="press mt-4 h-14 w-full rounded-2xl bg-scene text-lg font-extrabold text-on-scene disabled:opacity-50 lg:mt-6 lg:h-16 lg:text-xl"
        >
          {!jar.inStock ? 'Sold out, back soon' : room < 1 ? 'Your cart is full' : 'Add to cart'}
        </button>

        <p className="mt-5 font-semibold">
          {arrives}
          <span className="block font-normal text-ink-muted">{freeLine}</span>
        </p>
        <div className="mt-5">
          <PincodeCheck />
        </div>
      </div>
    </div>
  );
}

/** A price that runs to its new value. Screen readers hear only the final one. */
function Counting({ paise, className }: { paise: number; className?: string }) {
  const [shown, setShown] = useState(paise);
  const from = useRef(paise);

  useEffect(() => {
    const start = from.current;
    if (start === paise) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = still ? 1 : Math.min(1, Math.max(0, (now - t0) / 380));
      // Whole rupees on the way, the exact amount at the end.
      const value = t === 1 ? paise : Math.round((start + (paise - start) * (1 - (1 - t) ** 3)) / 100) * 100;
      from.current = value;
      setShown(value);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [paise]);

  return (
    <span className={`tabular-nums ${className}`}>
      <span aria-hidden>{formatPrice(shown)}</span>
      <span className="sr-only" aria-live="polite">
        Total {formatPrice(paise)}
      </span>
    </span>
  );
}
