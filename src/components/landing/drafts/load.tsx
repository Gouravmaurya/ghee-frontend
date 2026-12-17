import type { ChooserProduct } from '@/components/jar-chooser';
import { getActiveProducts, getSettings, getShippingSettings } from '@/db/services/catalog';
import { productPhoto, sizeLabel, volumeMl } from '@/lib/photos';

/** What every draft landing page reads from the catalogue. Null when nothing is on sale. */
export async function loadLanding() {
  const [products, shipping, settings] = await Promise.all([getActiveProducts(), getShippingSettings(), getSettings()]);
  if (products.length === 0) return null;

  const jars: ChooserProduct[] = products.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    size: sizeLabel(p.name),
    pricePaise: p.pricePaise,
    mrpPaise: p.mrpPaise,
    volumeMl: volumeMl(p.name),
    inStock: p.stock > 0,
    photo: productPhoto(p),
  }));
  const smallest = jars.reduce((a, b) => ((a.volumeMl ?? Infinity) <= (b.volumeMl ?? Infinity) ? a : b));
  const largest = jars.reduce((a, b) => ((a.volumeMl ?? 0) >= (b.volumeMl ?? 0) ? a : b));
  return { jars, smallest, largest, shipping, settings, freeAt: shipping.freeShippingThresholdPaise };
}

export function NothingOnSale() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-2xl">Nothing on sale yet</h1>
      <p className="mt-2 text-muted-foreground">
        No products are active. Add one in <code className="font-mono text-sm">/admin/products</code>.
      </p>
    </main>
  );
}
