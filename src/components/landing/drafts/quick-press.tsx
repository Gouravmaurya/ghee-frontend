'use client';

import type { ChooserProduct } from '@/components/jar-chooser';
import { addToCart, openCartDrawer } from '@/lib/cart';

/** One jar, one press. */
export function QuickPress({ jar, className }: { jar: ChooserProduct; className: string }) {
  return (
    <button
      type="button"
      disabled={!jar.inStock}
      onClick={() => {
        addToCart(jar.id, 1);
        openCartDrawer();
      }}
      className={`press mt-6 h-14 w-full max-w-60 rounded-2xl px-6 text-lg font-extrabold disabled:opacity-50 ${className}`}
    >
      {jar.inStock ? 'Add to cart' : 'Back soon'}
      {jar.inStock && <span className="sr-only">, {jar.size}</span>}
    </button>
  );
}
