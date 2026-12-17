'use client';

import { useRef, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { ChooserProduct } from '@/components/jar-chooser';
import { addToCart, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';
import { formatPrice, MAX_QTY_PER_LINE } from '@/lib/pricing';
import { JarCut } from './jar-cut';
import { spoons } from './market-content';

/** v16's product row: two wide cards, the jars in true proportion to each other. */
export function JarCards({ products }: { products: ChooserProduct[] }) {
  return (
    <ul className={`grid gap-4 ${products.length > 1 ? 'xl:grid-cols-2' : ''}`}>
      {products.map((p, i) => (
        <JarCard key={p.id} product={p} tone={i % 2 === 0 ? 'bg-[#f8e3b0]' : 'bg-[#f3d9d3]'} />
      ))}
    </ul>
  );
}

function JarCard({ product: p, tone }: { product: ChooserProduct; tone: string }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inCart = useCartLines().find((l) => l.productId === p.id)?.qty ?? 0;
  const room = MAX_QTY_PER_LINE - inCart;
  const saving = p.mrpPaise && p.mrpPaise > p.pricePaise ? p.mrpPaise - p.pricePaise : 0;

  const add = () => {
    addToCart(p.id, qty);
    setQty(1);
    setAdded(true);
    clearTimeout(timer.current);
    // Long enough to see the tick, short enough not to wait for the drawer.
    timer.current = setTimeout(() => {
      setAdded(false);
      openCartDrawer();
    }, 550);
  };

  return (
    <li className="grid overflow-hidden rounded-3xl bg-paper sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className={`flex h-64 items-end justify-center pb-8 sm:h-[24rem] ${tone}`}>
        <div className="flex h-[92%] items-end">
          <JarCut jar={p} sizes="(min-width: 640px) 220px, 180px" />
        </div>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-[2rem] leading-tight">{p.size}</h3>
        <p className="mt-1 text-ink-muted">
          {p.volumeMl ? `About ${spoons(p.volumeMl)} tablespoons` : 'Cow’s milk ghee'}
        </p>

        <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-[2.5rem] leading-none tabular-nums">{formatPrice(p.pricePaise)}</span>
          {saving > 0 && (
            <>
              <s className="text-lg text-ink-muted tabular-nums">
                <span className="sr-only">MRP </span>
                {formatPrice(p.mrpPaise!)}
              </s>
              <span className="font-semibold text-gold-text">Save {formatPrice(saving)}</span>
            </>
          )}
        </p>
        <p className="mt-2 text-[0.95rem] text-ink-muted">
          {p.volumeMl && <>{formatPrice(Math.round((p.pricePaise * 100) / p.volumeMl))} per 100 ml. </>}GST included.
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-8">
          {p.inStock ? (
            <>
              <div className="flex items-center rounded-full bg-paper-2 p-1" role="group" aria-label={`How many ${p.size} jars`}>
                <button type="button" className="flex size-11 items-center justify-center rounded-full hover:bg-quiet disabled:opacity-35" onClick={() => setQty(qty - 1)} disabled={qty <= 1} aria-label="One fewer">
                  <Minus className="size-4" aria-hidden />
                </button>
                <span className="w-7 text-center font-semibold tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button type="button" className="flex size-11 items-center justify-center rounded-full hover:bg-quiet disabled:opacity-35" onClick={() => setQty(qty + 1)} disabled={qty >= room} aria-label="One more">
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
              <button type="button" onClick={add} disabled={added || room < 1} className="group flex items-center gap-3 rounded-full font-semibold disabled:opacity-100">
                <span aria-live="polite">{added ? 'Added' : room < 1 ? 'Cart is full' : <>Add<span className="sr-only"> {p.size} to cart</span></>}</span>
                <span className={`flex size-14 items-center justify-center rounded-full transition-colors ${added ? 'bg-scene text-on-scene' : 'bg-act text-on-act group-hover:bg-glow'}`}>
                  {added ? <Check className="pop size-6" aria-hidden /> : <ShoppingBag className="size-6" aria-hidden />}
                </span>
              </button>
            </>
          ) : (
            <p className="rounded-full bg-quiet px-5 py-3 font-semibold">Sold out. Back soon.</p>
          )}
        </div>
      </div>
    </li>
  );
}
