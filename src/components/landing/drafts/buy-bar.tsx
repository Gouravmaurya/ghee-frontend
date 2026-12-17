'use client';

import { useEffect, useState } from 'react';
import { CartBar } from '@/components/cart-bar';
import type { ChooserProduct } from '@/components/jar-chooser';
import { addToCart, cartCount, openCartDrawer } from '@/lib/cart';
import { useCartLines } from '@/lib/use-cart';
import { formatPrice } from '@/lib/pricing';

/**
 * Phones only: the way to buy, once the page's own buy area (#shop) has been
 * scrolled past. With something in the cart it gives way to the cart bar.
 */
export function BuyBar({ product }: { product: ChooserProduct }) {
  const empty = cartCount(useCartLines()) === 0;
  const [past, setPast] = useState(false);

  useEffect(() => {
    const shop = document.getElementById('shop');
    if (!shop) return;
    const seen = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(shop);
    return () => seen.disconnect();
  }, []);

  if (!empty) return <CartBar />;
  if (!past || !product.inStock) return null;
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 bg-paper-2 px-4 pt-3 shadow-[0_-8px_30px_rgb(40_10_20/0.14)] sm:hidden">
      <div className="flex items-center justify-between gap-4">
        <p className="leading-tight">
          <span className="block font-semibold">{product.size} jar</span>
          <span className="tabular-nums">{formatPrice(product.pricePaise)}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            addToCart(product.id, 1);
            openCartDrawer();
          }}
          className="h-12 flex-1 rounded-full bg-scene px-6 font-semibold text-on-scene"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
