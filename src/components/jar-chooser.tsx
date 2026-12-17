'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { addToCart, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';
import { formatPrice, MAX_QTY_PER_LINE } from '@/lib/pricing';
import type { PhotoSlot } from '@/lib/photos';
import { Photo } from './photo';
import { PincodeCheck } from './pincode-check';
import { FreeDeliveryBar } from './free-delivery-bar';

export type ChooserProduct = {
  id: string;
  slug: string;
  name: string;
  size: string;
  pricePaise: number;
  mrpPaise: number | null;
  /** Null when the name carries no volume; the per-100 ml line is then hidden. */
  volumeMl: number | null;
  inStock: boolean;
  photo: PhotoSlot | null;
};

const per100 = (p: ChooserProduct) => (p.volumeMl ? Math.round((p.pricePaise * 100) / p.volumeMl) : null);

/**
 * The landing page's working instrument. Each size is a card that carries its
 * own price and price per 100 ml, so the two jars can be compared at a glance
 * before choosing. Picking one changes the jar photo, the price block and the
 * delivery bar together. Prices are the server-rendered product prices; the
 * line total is display only and checkout re-prices everything on the server.
 */
export function JarChooser({
  products,
  freeShippingThresholdPaise,
}: {
  products: ChooserProduct[];
  freeShippingThresholdPaise: number;
}) {
  const firstInStock = products.find((p) => p.inStock) ?? products[0];
  const [selectedId, setSelectedId] = useState(firstInStock.id);
  const [qty, setQty] = useState(1);
  const inCart = useCartLines().find((l) => l.productId === selectedId)?.qty ?? 0;

  const product = products.find((p) => p.id === selectedId) ?? firstInStock;
  const lineTotal = product.pricePaise * qty;
  const saving = product.mrpPaise && product.mrpPaise > product.pricePaise ? product.mrpPaise - product.pricePaise : 0;
  // The best value per 100 ml gets a plain-words note on its card.
  const values = products.map(per100).filter((v): v is number => v !== null);
  const bestValue = values.length > 1 ? Math.min(...values) : null;

  const add = () => {
    addToCart(product.id, qty);
    setQty(1);
    openCartDrawer();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
      {/* Every jar is rendered and the chosen one shown, so changing size is
          a crossfade with nothing to load. */}
      <div data-chooser-photo className="relative aspect-[4/5] w-full lg:col-span-5">
        {products.map((p) => (
          <div
            key={p.id}
            className={`absolute inset-0 transition-opacity duration-300 ${p.id === product.id ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={p.id !== product.id}
          >
            {p.photo ? (
              <Photo
                photo={p.photo}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="arch size-full bg-studio"
                imgClassName="object-contain object-bottom"
                grade={false}
              />
            ) : (
              <div className="arch size-full bg-studio" />
            )}
          </div>
        ))}
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <h2 id="choose-heading" className="text-head">
          Choose your jar
        </h2>

        <fieldset className="mt-8">
          <legend className="sr-only">Jar size</legend>
          <div className="grid grid-cols-2 gap-3">
            {products.map((p) => {
              const selected = p.id === product.id;
              const unit = per100(p);
              return (
                <label
                  key={p.id}
                  className={`relative flex cursor-pointer flex-col rounded-2xl p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink sm:p-5 ${
                    selected ? 'bg-ink text-paper' : 'bg-paper-2 text-ink hover:bg-quiet'
                  } ${p.inStock ? '' : 'cursor-not-allowed opacity-50'}`}
                >
                  <input
                    type="radio"
                    name="jar-size"
                    value={p.id}
                    checked={selected}
                    disabled={!p.inStock}
                    onChange={() => {
                      setSelectedId(p.id);
                      setQty(1);
                    }}
                    className="sr-only"
                  />
                  <span className="font-display text-2xl sm:text-3xl">{p.size}</span>
                  <span className="mt-3 text-lg font-semibold tabular-nums">{formatPrice(p.pricePaise)}</span>
                  {unit !== null && (
                    <span className={`text-sm tabular-nums ${selected ? 'text-paper/75' : 'text-ink-muted'}`}>
                      {formatPrice(unit)} per 100 ml
                    </span>
                  )}
                  {!p.inStock && <span className="mt-1 text-sm">Back soon</span>}
                  {p.inStock && unit !== null && unit === bestValue && (
                    <span className={`mt-1 text-sm font-medium ${selected ? 'text-act' : 'text-ink'}`}>
                      Best value
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-5xl tabular-nums">{formatPrice(product.pricePaise)}</span>
          {saving > 0 && (
            <>
              <span className="text-lg text-ink-muted line-through tabular-nums">
                {formatPrice(product.mrpPaise!)}
              </span>
              <span className="text-base font-semibold">You save {formatPrice(saving)}</span>
            </>
          )}
        </div>
        <p className="mt-1 text-sm text-ink-muted">Inclusive of all taxes</p>

        <div className="mt-6 flex items-center gap-4">
          <div className="flex items-center rounded-full bg-quiet p-1" role="group" aria-label="How many jars">
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full hover:bg-paper disabled:opacity-40"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="One fewer jar"
            >
              <Minus className="size-4" aria-hidden />
            </button>
            <span className="w-10 text-center text-lg font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full hover:bg-paper disabled:opacity-40"
              onClick={() => setQty((q) => Math.min(MAX_QTY_PER_LINE - inCart, q + 1))}
              disabled={qty + inCart >= MAX_QTY_PER_LINE}
              aria-label="One more jar"
            >
              <Plus className="size-4" aria-hidden />
            </button>
          </div>
          <div className="flex-1">
            <FreeDeliveryBar subtotalPaise={lineTotal} thresholdPaise={freeShippingThresholdPaise} />
          </div>
        </div>

        <button
          type="button"
          onClick={add}
          disabled={!product.inStock}
          className="mt-6 flex h-14 w-full items-center justify-center rounded-full bg-ink text-lg font-semibold text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {product.inStock ? `Add to cart · ${formatPrice(lineTotal)}` : 'Out of stock'}
        </button>
        {inCart > 0 && (
          <p className="mt-3 text-center text-sm">
            {inCart} already in your cart ·{' '}
            <button type="button" onClick={openCartDrawer} className="underline underline-offset-4">
              View cart
            </button>
          </p>
        )}

        <div className="mt-8">
          <PincodeCheck />
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-2 inline-flex min-h-11 items-center text-base font-medium underline underline-offset-4"
        >
          Everything about the {product.size} jar
        </Link>
      </div>
    </div>
  );
}
