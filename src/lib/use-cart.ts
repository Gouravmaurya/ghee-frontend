'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { CART_CHANGED_EVENT, CART_STORAGE_KEY, readCart, writeCart, type CartLine } from './cart';

/**
 * The cart as a React value, read straight from localStorage through
 * useSyncExternalStore rather than copied into state by an effect. An effect
 * copy renders once with an empty cart and again with the real one, which is
 * the flash of "your cart is empty" on a page that has items in it.
 *
 * The snapshot is the raw string, because useSyncExternalStore compares
 * snapshots by identity and a fresh array every call would never stop
 * re-rendering.
 */
function subscribe(onChange: () => void): () => void {
  window.addEventListener(CART_CHANGED_EVENT, onChange);
  // Another tab writing the cart fires `storage`, not our own event.
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CART_CHANGED_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

const getSnapshot = () => window.localStorage.getItem(CART_STORAGE_KEY) ?? '';
/** The server has no localStorage, so it renders the empty cart. */
const getServerSnapshot = () => '';

export function useCartLines(): CartLine[] {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // readCart() validates and de-duplicates; `raw` is only the change signal.
  return useMemo(() => (raw === '' ? [] : readCart()), [raw]);
}

export type QuoteLine = {
  productId: string;
  name: string;
  unitPricePaise: number;
  mrpPaise: number | null;
  weightGrams: number;
  stock: number;
  qty: number;
  lineTotalPaise: number;
};

export type Quote = {
  itemsSubtotalPaise: number;
  shippingPaise: number;
  totalPaise: number;
  lines: QuoteLine[];
  /** The courier the shipping figure came from; null when quoted flat. */
  courier: { name: string; etdDays: number | null } | null;
};

/**
 * Prices the cart on the server. Keyed on the cart's contents, so moving
 * between /cart and /checkout reuses the answer instead of re-pricing, while
 * any change to the cart is a new key and is priced afresh. The browser never
 * totals money itself.
 */
export function useQuote(
  lines: CartLine[],
  /** Where it is going, once the customer has typed it. */
  destination?: { pincode?: string; cod?: boolean },
) {
  const key = lines.map((l) => `${l.productId}:${l.qty}`).sort().join('|');
  // Only a complete pincode is worth a courier lookup.
  const pincode = /^[1-9][0-9]{5}$/.test(destination?.pincode ?? '') ? destination!.pincode : undefined;
  const cod = destination?.cod ?? false;

  return useQuery<Quote>({
    queryKey: ['quote', key, pincode ?? 'flat', cod],
    enabled: lines.length > 0,
    // A price edited in /admin must reach a cart left open, but not at the cost
    // of a round trip on every navigation.
    staleTime: 60_000,
    retry: 1,
    /* Changing a quantity makes a new key. Without this the whole summary
       drops to its loading state on every tap of plus, which on a phone reads
       as the page breaking; with it the previous total stays on screen,
       dimmed by the caller, until the new one arrives. */
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ cart: lines, ...(pincode ? { pincode, cod } : {}) }),
      });
      const payload = await response.json();

      if (!response.ok) {
        /* A product that was withdrawn while the cart sat in localStorage is
           the cart's problem to fix, not the customer's: drop those lines and
           let the write event re-run this query on what is left. Dropping is
           safe because every amount is recomputed server-side afterwards. */
        const stale: string[] = payload.unavailableIds ?? [];
        if (stale.length > 0) {
          writeCart(lines.filter((l) => !stale.includes(l.productId)));
          throw new Error('removed-unavailable');
        }
        throw new Error(payload.error ?? 'Could not price your cart.');
      }

      return payload as Quote;
    },
  });
}
