'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { cartCount, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';

/**
 * Opens the cart drawer. Still a real link to /cart, so it works before
 * hydration and with JavaScript off, and a middle-click opens the full page.
 */
export function CartLink({ label = false }: { label?: boolean }) {
  const count = cartCount(useCartLines());

  return (
    <Link
      href="/cart"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        openCartDrawer();
      }}
      className={`relative flex h-11 items-center justify-center gap-2 rounded-full ${label ? 'px-3' : 'w-11'}`}
      aria-label={count > 0 ? `Cart, ${count} items` : 'Cart, empty'}
    >
      <ShoppingBag className="size-5" aria-hidden />
      {label && <span className="hidden text-[0.95rem] font-medium xl:inline">Cart</span>}
      {count > 0 && (
        <span className="absolute top-0.5 left-[1.55rem] min-w-5 rounded-full bg-act px-1 text-center text-xs font-semibold text-on-act tabular-nums">
          {count}
        </span>
      )}
    </Link>
  );
}
