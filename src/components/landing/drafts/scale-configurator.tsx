'use client';

import type { ChooserProduct } from '@/components/jar-chooser';
import { FreeDeliveryBar } from '@/components/free-delivery-bar';
import { PincodeCheck } from '@/components/pincode-check';
import { Photo } from '@/components/photo';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { PriceLine, Stepper, per100, useJarOrder } from './jar-order';

/**
 * D: the jars side by side at their true relative size (height goes with the
 * cube root of volume), each one a button. Under them, the arithmetic.
 */
export function ScaleConfigurator({ products, freeAt }: { products: ChooserProduct[]; freeAt: number }) {
  const order = useJarOrder(products);
  const max = Math.max(...products.map((p) => p.volumeMl ?? 0)) || 1;

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex h-[min(28rem,60vw)] items-end justify-center gap-[6%] border-b-[1.5px] border-ink" role="radiogroup" aria-label="Jar size">
          {products.map((p) => {
            const on = p.id === order.product.id;
            const scale = Math.cbrt((p.volumeMl ?? max) / max);
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={!p.inStock}
                onClick={() => order.select(p.id)}
                className="group flex h-full flex-1 flex-col items-center justify-end disabled:opacity-40"
              >
                <div style={{ width: `${scale * 100}%` }}>
                  <Photo
                    photo={p.photo ?? PHOTOS.jar500}
                    sizes="(min-width: 1024px) 26vw, 44vw"
                    grade={false}
                    className={`aspect-square w-full transition-[opacity,filter] duration-300 ${on ? '' : 'opacity-45 grayscale group-hover:opacity-80'}`}
                    imgClassName="object-contain object-bottom"
                  />
                </div>
                <span className="sr-only">{p.size}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex justify-center gap-[6%]">
          {products.map((p) => (
            <p key={p.id} className="flex-1 text-center">
              <span className="block text-2xl font-extrabold">{p.size}</span>
              <span className="text-sm text-ink-muted tabular-nums">
                {formatPrice(p.pricePaise)}
                {per100(p) !== null && ` · ${formatPrice(per100(p)!)} per 100 ml`}
              </span>
              {!p.inStock && <span className="block text-sm">Back soon</span>}
            </p>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink-muted">Shown to scale. Tap a jar to choose it.</p>
      </div>

      <div className="flex flex-col gap-7 lg:col-span-4 lg:col-start-9">
        <PriceLine order={order} display="font-extrabold tracking-tight" />
        <div className="flex flex-wrap gap-3">
          <Stepper order={order} />
          <button
            type="button"
            disabled={!order.product.inStock}
            onClick={order.add}
            className="flex h-14 min-w-[13rem] flex-1 items-center justify-center rounded-lg bg-ink px-4 font-medium whitespace-nowrap text-paper hover:opacity-90 disabled:opacity-50"
          >
            {order.product.inStock ? `Add ${order.product.size} · ${formatPrice(order.lineTotal)}` : 'Back soon'}
          </button>
        </div>
        <FreeDeliveryBar subtotalPaise={order.lineTotal} thresholdPaise={freeAt} />
        <PincodeCheck />
      </div>
    </div>
  );
}
