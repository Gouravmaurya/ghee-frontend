import { getActiveProducts, getShippingSettings } from '@/db/services/catalog';
import { computeTotals, PricingError } from '@/lib/pricing';

/** Prices the cart from the sample products, in the shape the cart drawer expects. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { cart?: unknown } | null;
  if (!Array.isArray(body?.cart)) return Response.json({ error: 'Your cart could not be read.' }, { status: 400 });

  const cart = body.cart as { productId: string; qty: number }[];
  const [products, shipping] = await Promise.all([getActiveProducts(), getShippingSettings()]);
  const find = (id: string) => products.find((p) => p.id === id);

  const unavailableIds = cart.map((l) => l?.productId).filter((id) => !find(id));
  if (unavailableIds.length > 0) return Response.json({ error: 'That jar is not on sale.', unavailableIds }, { status: 409 });

  try {
    const { lines, ...totals } = computeTotals(
      cart.map((l) => ({ productId: l.productId, qty: l.qty, unitPricePaise: find(l.productId)!.pricePaise })),
      shipping,
    );
    return Response.json({
      ...totals,
      courier: null,
      lines: lines.map((l) => {
        const p = find(l.productId)!;
        return { ...l, name: p.name, mrpPaise: p.mrpPaise, weightGrams: 0, stock: p.stock };
      }),
    });
  } catch (error) {
    if (error instanceof PricingError) return Response.json({ error: error.message }, { status: 400 });
    throw error;
  }
}
