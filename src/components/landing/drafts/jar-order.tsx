'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { addToCart, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';
import { formatPrice, MAX_QTY_PER_LINE } from '@/lib/pricing';
import type { ChooserProduct } from '@/components/jar-chooser';
import { FreeDeliveryBar } from '@/components/free-delivery-bar';
import { PincodeCheck } from '@/components/pincode-check';

export const per100 = (p: ChooserProduct) => (p.volumeMl ? Math.round((p.pricePaise * 100) / p.volumeMl) : null);

/**
 * The buying state every draft shares: chosen size, quantity, what is already
 * in the cart, and the add. Each draft dresses it differently. Prices shown are
 * the server-rendered product prices; checkout re-prices on the server.
 */
export function useJarOrder(products: ChooserProduct[]) {
  const first = products.find((p) => p.inStock) ?? products[0];
  const [id, setId] = useState(first.id);
  const [qty, setQty] = useState(1);
  const inCart = useCartLines().find((l) => l.productId === id)?.qty ?? 0;
  const product = products.find((p) => p.id === id) ?? first;
  const saving = product.mrpPaise && product.mrpPaise > product.pricePaise ? product.mrpPaise - product.pricePaise : 0;

  return {
    product,
    qty,
    saving,
    lineTotal: product.pricePaise * qty,
    canMore: qty + inCart < MAX_QTY_PER_LINE,
    select: (pid: string) => {
      setId(pid);
      setQty(1);
    },
    more: () => setQty((q) => Math.min(MAX_QTY_PER_LINE - inCart, q + 1)),
    fewer: () => setQty((q) => Math.max(1, q - 1)),
    add: () => {
      addToCart(product.id, qty);
      setQty(1);
      openCartDrawer();
    },
  };
}
export type JarOrderState = ReturnType<typeof useJarOrder>;

export function SizeRadios({
  products,
  order,
  name,
  display = '',
}: {
  products: ChooserProduct[];
  order: JarOrderState;
  name: string;
  display?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-medium">Size</legend>
      <div className="grid grid-cols-2 gap-3">
        {products.map((p) => {
          const on = p.id === order.product.id;
          const unit = per100(p);
          return (
            <label
              key={p.id}
              className={`flex cursor-pointer flex-col rounded-2xl p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                on ? 'bg-ink text-paper' : 'bg-paper-2 hover:bg-quiet'
              } ${p.inStock ? '' : 'cursor-not-allowed opacity-50'}`}
            >
              <input
                type="radio"
                name={name}
                value={p.id}
                checked={on}
                disabled={!p.inStock}
                onChange={() => order.select(p.id)}
                className="sr-only"
              />
              <span className={`text-2xl ${display}`}>{p.size}</span>
              <span className="mt-2 font-semibold tabular-nums">{formatPrice(p.pricePaise)}</span>
              {unit !== null && (
                <span className={`text-sm tabular-nums ${on ? 'opacity-75' : 'text-ink-muted'}`}>{formatPrice(unit)} per 100 ml</span>
              )}
              {!p.inStock && <span className="mt-1 text-sm">Back soon</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Stepper({ order }: { order: JarOrderState }) {
  return (
    <div className="flex items-center rounded-full bg-paper-2" role="group" aria-label="How many jars">
      <button type="button" className="flex size-14 items-center justify-center rounded-full disabled:opacity-40" onClick={order.fewer} disabled={order.qty <= 1} aria-label="One fewer jar">
        <Minus className="size-4" aria-hidden />
      </button>
      <span className="w-6 text-center text-lg font-semibold tabular-nums" aria-live="polite">
        {order.qty}
      </span>
      <button type="button" className="flex size-14 items-center justify-center rounded-full disabled:opacity-40" onClick={order.more} disabled={!order.canMore} aria-label="One more jar">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/** Price, MRP struck through, and the tax line. */
export function PriceLine({ order, display = '' }: { order: JarOrderState; display?: string }) {
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className={`text-5xl leading-none tabular-nums ${display}`}>{formatPrice(order.product.pricePaise)}</span>
        {order.saving > 0 && <span className="text-lg text-ink-muted line-through tabular-nums">{formatPrice(order.product.mrpPaise!)}</span>}
      </p>
      <p className="mt-2 text-sm text-ink-muted">
        Inclusive of all taxes
        {order.saving > 0 && <span className="font-semibold text-gold-text tabular-nums"> · You save {formatPrice(order.saving)}</span>}
      </p>
    </div>
  );
}

/** The complete instrument, for drafts that only restyle its frame. */
export function JarOrder({
  products,
  freeAt,
  name,
  display,
  addLabel = 'Add to cart',
  onAdd,
}: {
  products: ChooserProduct[];
  freeAt: number;
  name: string;
  display?: string;
  addLabel?: string;
  /** Runs after the jar is in the cart: a draft's own flourish. */
  onAdd?: () => void;
}) {
  const order = useJarOrder(products);
  return (
    <div className="flex flex-col gap-7">
      <SizeRadios products={products} order={order} name={name} display={display} />
      <PriceLine order={order} display={display} />
      <div className="flex flex-wrap gap-3">
        <Stepper order={order} />
        <button
          type="button"
          disabled={!order.product.inStock}
          onClick={() => {
            order.add();
            onAdd?.();
          }}
          className="flex h-14 min-w-[13rem] flex-1 items-center justify-center rounded-full bg-act px-4 font-semibold whitespace-nowrap text-on-act transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {order.product.inStock ? `${addLabel} · ${formatPrice(order.lineTotal)}` : 'Back soon'}
        </button>
      </div>
      <FreeDeliveryBar subtotalPaise={order.lineTotal} thresholdPaise={freeAt} />
      <PincodeCheck />
    </div>
  );
}
