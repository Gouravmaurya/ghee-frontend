'use client';

import { ArrowRight, ShoppingBag } from 'lucide-react';
import { cartCount, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';

/**
 * Appears only once something is in the cart, pinned where a thumb rests, and
 * opens the drawer. Deliberately shows no total: the price of a cart is the
 * server's figure, and a number computed here could disagree with what gets
 * charged.
 */
export function CartBar() {
  const count = cartCount(useCartLines());
  if (count === 0) return null;

  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 px-4 pt-3 sm:hidden">
      <button
        type="button"
        onClick={openCartDrawer}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-base font-semibold text-paper"
      >
        <ShoppingBag aria-hidden className="size-5" />
        View cart · {count} {count === 1 ? 'jar' : 'jars'}
        <ArrowRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}
