'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Loader2, Minus, Plus, Trash2, X } from 'lucide-react';
import { CART_OPEN_EVENT, setQty } from '@/lib/cart';
import { useCartLines, useQuote } from '@/lib/use-cart';
import { formatPrice, MAX_QTY_PER_LINE } from '@/lib/pricing';
import { FreeDeliveryBar } from './free-delivery-bar';

export type DrawerProduct = { id: string; name: string; image: string | null };

/**
 * The cart, slid over whatever page the shopper is on, so adding a jar never
 * takes them away from what they were reading.
 *
 * A native <dialog> opened with showModal(): the browser traps focus, closes it
 * on Esc and makes the rest of the page inert, which is everything a hand-built
 * drawer gets wrong. Every amount comes from /api/quote, the same pricing path
 * checkout charges against.
 */
export function CartDrawer({
  products,
  freeShippingThresholdPaise,
}: {
  products: DrawerProduct[];
  freeShippingThresholdPaise: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const lines = useCartLines();
  // Priced only while open: a closed drawer has no reason to call the server.
  const { data: quote, isPending, isFetching, isError } = useQuote(open ? lines : []);

  useEffect(() => {
    const show = () => {
      dialog.current?.showModal();
      setOpen(true);
    };
    window.addEventListener(CART_OPEN_EVENT, show);
    return () => window.removeEventListener(CART_OPEN_EVENT, show);
  }, []);

  const close = () => dialog.current?.close();
  const image = (id: string) => products.find((p) => p.id === id)?.image ?? null;

  return (
    <dialog
      ref={dialog}
      onClose={() => setOpen(false)}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-label="Your cart"
      className="cart-drawer m-0 mt-auto h-[85dvh] max-h-none w-full max-w-none rounded-t-3xl bg-paper p-0 text-ink sm:mt-0 sm:ml-auto sm:h-dvh sm:w-[26rem] sm:rounded-none"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 className="font-display text-2xl">Your cart</h2>
          <button
            type="button"
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full hover:bg-quiet"
            aria-label="Close cart"
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-5 text-center">
            <p className="text-body">Your cart is empty.</p>
            <Link
              href="/#choose"
              onClick={close}
              className="inline-flex h-12 items-center rounded-full bg-ink px-7 font-semibold text-paper"
            >
              Choose a jar
            </Link>
          </div>
        ) : isError ? (
          <p role="alert" className="flex-1 px-5 py-6 text-body">
            We couldn&apos;t price your cart just now.{' '}
            <Link href="/cart" onClick={close} className="underline">
              Open the full cart
            </Link>{' '}
            to try again.
          </p>
        ) : isPending || !quote ? (
          <div className="flex flex-1 items-center justify-center gap-2 text-ink-muted">
            <Loader2 className="size-5 animate-spin" aria-hidden />
            Pricing your cart…
          </div>
        ) : (
          <>
            <ul className={`flex-1 overflow-y-auto px-5 ${isFetching ? 'opacity-70' : ''}`}>
              {quote.lines.map((line) => {
                const src = image(line.productId);
                return (
                  <li key={line.productId} className="flex gap-4 py-3">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-studio">
                      {src && (
                        <Image src={src} alt="" fill sizes="80px" className="photo-grade object-cover" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <p className="font-medium">{line.name}</p>
                        <p className="font-medium tabular-nums">{formatPrice(line.lineTotalPaise)}</p>
                      </div>
                      <div className="mt-auto flex items-center gap-1">
                        <button
                          type="button"
                          className="flex size-11 items-center justify-center rounded-full bg-quiet"
                          onClick={() => setQty(line.productId, line.qty - 1)}
                          aria-label={line.qty === 1 ? `Remove ${line.name}` : `One fewer ${line.name}`}
                        >
                          {line.qty === 1 ? <Trash2 className="size-4" aria-hidden /> : <Minus className="size-4" aria-hidden />}
                        </button>
                        <span className="w-8 text-center tabular-nums" aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          className="flex size-11 items-center justify-center rounded-full bg-quiet disabled:opacity-40"
                          onClick={() => setQty(line.productId, line.qty + 1)}
                          disabled={line.qty >= MAX_QTY_PER_LINE}
                          aria-label={`One more ${line.name}`}
                        >
                          <Plus className="size-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="space-y-4 bg-paper-2 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <FreeDeliveryBar
                subtotalPaise={quote.itemsSubtotalPaise}
                thresholdPaise={freeShippingThresholdPaise}
              />
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">{formatPrice(quote.itemsSubtotalPaise)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="flex h-14 w-full items-center justify-center rounded-full bg-ink text-base font-semibold text-paper hover:opacity-90"
              >
                Checkout · {formatPrice(quote.itemsSubtotalPaise)}
              </Link>
              <Link href="/cart" onClick={close} className="block text-center text-sm underline underline-offset-4">
                View full cart
              </Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
