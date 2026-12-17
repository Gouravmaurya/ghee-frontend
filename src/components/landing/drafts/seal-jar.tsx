'use client';

import { useState } from 'react';
import type { ChooserProduct } from '@/components/jar-chooser';
import { Photo } from '@/components/photo';
import { PHOTOS } from '@/lib/photos';
import { JarOrder } from './jar-order';

/** E: choose, then the lid twists shut on the jar as it goes into the cart (with a haptic tick on Android). */
export function SealJar({ products, freeAt }: { products: ChooserProduct[]; freeAt: number }) {
  const [sealed, setSealed] = useState(0);
  const photo = products[0].photo ?? PHOTOS.jar500;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="relative mx-auto w-[min(26rem,80vw)] lg:col-span-5">
        <div className="absolute -inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(243_154_30/0.35),transparent)]" aria-hidden />
        <Photo photo={photo} sizes="(min-width: 1024px) 34vw, 80vw" grade={false} className="aspect-square w-full rounded-full bg-studio" imgClassName="object-contain" />
        {sealed > 0 && (
          <span key={sealed} aria-hidden className="seal-lid absolute top-[6%] left-[21%] h-[13%] w-[58%] rounded-md bg-[linear-gradient(90deg,#a8781c,#f6d27a_30%,#c99532_60%,#f1c766)] shadow-lg" />
        )}
        <p role="status" className="mt-4 text-center font-semibold">
          {sealed > 0 ? 'Sealed and in your cart.' : 'Pick a size, then seal it.'}
        </p>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <JarOrder
          products={products}
          freeAt={freeAt}
          name="blue-size"
          display="f-dmserif"
          addLabel="Seal it"
          onAdd={() => {
            setSealed((n) => n + 1);
            navigator.vibrate?.(20);
          }}
        />
      </div>
    </div>
  );
}
