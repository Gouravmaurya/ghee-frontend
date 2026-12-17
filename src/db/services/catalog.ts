import { connection } from 'next/server';

/**
 * Sample data in place of the store's database, so the pages run with nothing
 * to set up. The shapes and function names match the real service, which is
 * why the components need no changes to move back into the store.
 */
export type Product = {
  id: string;
  slug: string;
  name: string;
  pricePaise: number;
  mrpPaise: number | null;
  stock: number;
  imageUrl: string | null;
};

const PRODUCTS: Product[] = [
  { id: 'sample-500ml', slug: 'rajghar-ghee-500ml', name: 'Rajghar Ghee 500 ml', pricePaise: 89_900, mrpPaise: null, stock: 50, imageUrl: null },
  { id: 'sample-1l', slug: 'rajghar-ghee-1l', name: 'Rajghar Ghee 1 litre', pricePaise: 169_900, mrpPaise: 179_800, stock: 50, imageUrl: null },
];

const SETTINGS = {
  flatShippingPaise: 7_900,
  freeShippingThresholdPaise: 150_000,
  codEnabled: true,
  sellerLegalName: null as string | null,
  sellerGstin: null as string | null,
  supportEmail: 'support@example.com' as string | null,
  supportPhone: null as string | null,
};

/** Waits for a request, as a database read would: the pages print today's dates. */
export async function getActiveProducts(): Promise<Product[]> {
  await connection();
  return PRODUCTS;
}

export async function getSettings() {
  await connection();
  return SETTINGS;
}

export async function getShippingSettings() {
  const { flatShippingPaise, freeShippingThresholdPaise, codEnabled } = await getSettings();
  return { flatShippingPaise, freeShippingThresholdPaise, codEnabled };
}
