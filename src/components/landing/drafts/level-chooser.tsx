'use client';

import type { ChooserProduct } from '@/components/jar-chooser';
import { FreeDeliveryBar } from '@/components/free-delivery-bar';
import { PincodeCheck } from '@/components/pincode-check';
import { formatPrice } from '@/lib/pricing';
import { PriceLine, Stepper, per100, useJarOrder } from './jar-order';

/**
 * B: drag the ghee up the glass. The slider snaps to the sizes on sale, the
 * gold level follows, and so do the price and the rate per 100 ml. Extra jars
 * line up on a shelf beside it.
 */
export function LevelChooser({ products, freeAt }: { products: ChooserProduct[]; freeAt: number }) {
  const order = useJarOrder(products);
  const sorted = [...products].sort((a, b) => (a.volumeMl ?? 0) - (b.volumeMl ?? 0));
  const idx = sorted.findIndex((p) => p.id === order.product.id);
  const max = Math.max(...sorted.map((p) => p.volumeMl ?? 0)) || 1;
  const level = ((order.product.volumeMl ?? max) / max) * 100;
  const unit = per100(order.product);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="flex items-end justify-center gap-6 lg:col-span-6">
        {/* The glass, drawn: lid, walls, and the gold at the chosen level. */}
        <div className="relative h-[min(30rem,62vh)] w-[min(17rem,52vw)]" aria-hidden>
          <div className="absolute inset-x-[6%] top-0 h-[9%] rounded-lg bg-[linear-gradient(90deg,#a8781c,#f6d27a_30%,#c99532_60%,#f1c766)] shadow-md" />
          <div className="absolute inset-x-0 top-[10%] bottom-0 overflow-hidden rounded-[1.6rem_1.6rem_2.2rem_2.2rem] border-[6px] border-[#e9dcc4] bg-[linear-gradient(90deg,rgb(255_255_255/0.7),rgb(255_255_255/0.15)_30%,rgb(255_255_255/0.5))]">
            <div
              className="pour-level absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,#ffd45e,#f2a007_70%,#d98500)]"
              style={{ height: `${level * 0.92}%` }}
            >
              <div className="absolute inset-x-0 top-0 h-3 bg-[#ffe7a1] opacity-80" />
            </div>
            <div className="absolute inset-y-0 left-[12%] w-[8%] bg-white/35" />
          </div>
        </div>

        <div className="flex h-[min(26rem,56vh)] flex-col items-center gap-3">
          <span className="text-sm font-medium text-ink-muted">{sorted.at(-1)?.size}</span>
          <input
            type="range"
            min={0}
            max={sorted.length - 1}
            step={1}
            value={Math.max(0, idx)}
            onChange={(e) => order.select(sorted[Number(e.target.value)].id)}
            aria-label="Jar size"
            aria-valuetext={order.product.size}
            className="pour-range flex-1"
          />
          <span className="text-sm font-medium text-ink-muted">{sorted[0]?.size}</span>
        </div>
      </div>

      <div className="flex flex-col gap-7 lg:col-span-5 lg:col-start-8">
        <div>
          <p className="text-ink-muted">You are filling</p>
          <p className="f-instrument mt-1 text-6xl italic">{order.product.size}</p>
          {unit !== null && <p className="mt-1 text-ink-muted tabular-nums">{formatPrice(unit)} per 100 ml</p>}
          {!order.product.inStock && <p className="mt-1 font-medium">Back soon</p>}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sizes">
          {sorted.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === order.product.id}
              disabled={!p.inStock}
              onClick={() => order.select(p.id)}
              className={`min-h-11 rounded-full px-5 font-medium disabled:opacity-40 ${p.id === order.product.id ? 'bg-ink text-paper' : 'bg-quiet'}`}
            >
              {p.size}
            </button>
          ))}
        </div>
        <PriceLine order={order} display="f-instrument" />
        <div className="flex flex-wrap gap-3">
          <Stepper order={order} />
          <button
            type="button"
            disabled={!order.product.inStock}
            onClick={order.add}
            className="flex h-14 min-w-[13rem] flex-1 items-center justify-center rounded-full bg-act px-4 font-semibold whitespace-nowrap text-on-act hover:opacity-90 disabled:opacity-50"
          >
            {order.product.inStock ? `Fill my jar · ${formatPrice(order.lineTotal)}` : 'Back soon'}
          </button>
        </div>
        <div className="flex h-10 items-end gap-1.5" aria-hidden>
          {Array.from({ length: order.qty }, (_, i) => (
            <span key={i} className="shelf-jar block h-8 w-5 rounded-[3px_3px_6px_6px] border-t-4 border-[#c99532] bg-[#f2a007]" />
          ))}
          <span className="ml-2 self-center text-sm text-ink-muted">{order.qty === 1 ? 'one jar' : `${order.qty} jars`} on the shelf</span>
        </div>
        <FreeDeliveryBar subtotalPaise={order.lineTotal} thresholdPaise={freeAt} />
        <PincodeCheck />
      </div>
    </div>
  );
}
