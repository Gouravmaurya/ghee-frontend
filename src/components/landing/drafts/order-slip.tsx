'use client';

import { useState } from 'react';
import type { ChooserProduct } from '@/components/jar-chooser';
import { FreeDeliveryBar } from '@/components/free-delivery-bar';
import { PincodeCheck } from '@/components/pincode-check';
import { Photo } from '@/components/photo';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { PriceLine, SizeRadios, Stepper, useJarOrder } from './jar-order';

/**
 * A: the chooser as a carbon-copy order slip. Adding a jar tears the stub off
 * along the perforation and a fresh slip settles in its place.
 */
export function OrderSlip({ products, freeAt }: { products: ChooserProduct[]; freeAt: number }) {
  const order = useJarOrder(products);
  const [torn, setTorn] = useState(0);
  const photo = order.product.photo ?? PHOTOS.jar500;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="relative lg:col-span-5">
        <div className="tape absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-3" aria-hidden />
        <Photo photo={photo} sizes="(min-width: 1024px) 38vw, 90vw" grade={false} className="aspect-square w-full -rotate-2 border-[10px] border-paper-2 bg-studio shadow-xl" imgClassName="object-contain" />
      </div>

      <div className="lg:col-span-7">
        <div className="bg-paper-2 shadow-[0_20px_40px_-24px_rgb(60_20_5/0.5)]">
          <div className="perf" aria-hidden />
          <div className="px-6 pt-4 pb-8 sm:px-10">
            <p className="flex justify-between text-sm text-ink-muted">
              <span>Rajghar, Jodhpur</span>
              <span>Order slip</span>
            </p>
            <p className="f-kalam ink-blue mt-3 text-2xl">For your kitchen</p>
            <div className="mt-6 flex flex-col gap-7">
              <SizeRadios products={products} order={order} name="ledger-size" display="f-rozha" />
              <PriceLine order={order} display="f-rozha" />
              <FreeDeliveryBar subtotalPaise={order.lineTotal} thresholdPaise={freeAt} />
              <PincodeCheck />
            </div>
          </div>

          <div className="perf-line mx-4" aria-hidden />
          <div key={torn} className={`flex flex-wrap gap-3 px-6 py-6 sm:px-10 ${torn ? 'slip-return' : ''}`}>
            <Stepper order={order} />
            <button
              type="button"
              disabled={!order.product.inStock}
              onClick={(e) => {
                const stub = e.currentTarget.parentElement!;
                order.add();
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                stub.classList.add('torn');
                stub.addEventListener('animationend', () => setTorn((n) => n + 1), { once: true });
              }}
              className="flex h-14 min-w-[13rem] flex-1 items-center justify-center rounded-full bg-act px-4 font-semibold whitespace-nowrap text-on-act transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {order.product.inStock ? `Tear off and add · ${formatPrice(order.lineTotal)}` : 'Back soon'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
