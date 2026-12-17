/**
 * Pure money maths. Every amount is an integer number of paise — never a float,
 * never rupees. This module is the only place totals are computed, and it is
 * fed exclusively from DB values (products + settings), never from the client.
 */

export type PricedLine = {
  productId: string;
  /** Unit price in paise, as read from products.price_paise. */
  unitPricePaise: number;
  qty: number;
};

export type ShippingSettings = {
  flatShippingPaise: number;
  /** Subtotal at or above this ships free. 0 disables free shipping. */
  freeShippingThresholdPaise: number;
};

export type Totals = {
  itemsSubtotalPaise: number;
  shippingPaise: number;
  totalPaise: number;
  lines: Array<PricedLine & { lineTotalPaise: number }>;
};

export class PricingError extends Error {}

/**
 * Caps, enforced here as well as in the checkout schema. Without them a client
 * could post qty 1e12: every input would pass the integer checks individually,
 * while unitPrice * qty silently exceeds Number.MAX_SAFE_INTEGER and the total
 * sent to Razorpay stops being the total we computed. A real customer never
 * approaches these numbers; they exist to keep the arithmetic exact.
 */
export const MAX_QTY_PER_LINE = 20;
export const MAX_LINES_PER_CART = 20;

function assertPaise(value: number, label: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new PricingError(`${label} must be a non-negative integer of paise, got ${value}`);
  }
}

function assertQty(qty: number): void {
  if (!Number.isSafeInteger(qty) || qty < 1) {
    throw new PricingError(`qty must be a positive integer, got ${qty}`);
  }
  if (qty > MAX_QTY_PER_LINE) {
    throw new PricingError(`qty may not exceed ${MAX_QTY_PER_LINE} per line, got ${qty}`);
  }
}

/** Guards a computed amount, not an input: multiplication can leave the safe range. */
function assertComputed(value: number, label: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new PricingError(`${label} is not an exact non-negative integer: ${value}`);
  }
}

export function computeTotals(
  lines: PricedLine[],
  settings: ShippingSettings,
  /**
   * The courier's own charge for this parcel to this pincode, when it is
   * known. Undefined means we could not ask — no pincode yet, or the courier
   * API did not answer — and the flat rate stands. The free-shipping threshold
   * still wins over both: it is a promise made on the product page.
   */
  courierRatePaise?: number,
): Totals {
  if (lines.length === 0) throw new PricingError('cart is empty');
  if (lines.length > MAX_LINES_PER_CART) {
    throw new PricingError(`cart may not hold more than ${MAX_LINES_PER_CART} lines`);
  }

  assertPaise(settings.flatShippingPaise, 'flatShippingPaise');
  assertPaise(settings.freeShippingThresholdPaise, 'freeShippingThresholdPaise');

  const seen = new Set<string>();
  const priced = lines.map((line) => {
    assertQty(line.qty);
    assertPaise(line.unitPricePaise, 'unitPricePaise');
    if (seen.has(line.productId)) {
      throw new PricingError(`duplicate product in cart: ${line.productId}`);
    }
    seen.add(line.productId);
    const lineTotalPaise = line.unitPricePaise * line.qty;
    assertComputed(lineTotalPaise, `lineTotalPaise for ${line.productId}`);
    return { ...line, lineTotalPaise };
  });

  const itemsSubtotalPaise = priced.reduce((sum, l) => sum + l.lineTotalPaise, 0);
  assertComputed(itemsSubtotalPaise, 'itemsSubtotalPaise');

  // At the threshold exactly, shipping is free. 0 means "no free shipping".
  const shipsFree =
    settings.freeShippingThresholdPaise > 0 &&
    itemsSubtotalPaise >= settings.freeShippingThresholdPaise;
  if (courierRatePaise !== undefined) assertPaise(courierRatePaise, 'courierRatePaise');
  const shippingPaise = shipsFree ? 0 : (courierRatePaise ?? settings.flatShippingPaise);

  const totalPaise = itemsSubtotalPaise + shippingPaise;
  assertComputed(totalPaise, 'totalPaise');

  return { itemsSubtotalPaise, shippingPaise, totalPaise, lines: priced };
}

/**
 * Shiprocket bills by slab: round the summed grams up to the next 0.5 kg.
 * A zero-weight cart would otherwise be submitted as 0 kg and rejected.
 */
export function billableWeightKg(lines: Array<{ weightGrams: number; qty: number }>): number {
  const grams = lines.reduce((sum, l) => {
    assertQty(l.qty);
    if (!Number.isSafeInteger(l.weightGrams) || l.weightGrams < 0) {
      throw new PricingError(`weightGrams must be a non-negative integer, got ${l.weightGrams}`);
    }
    return sum + l.weightGrams * l.qty;
  }, 0);
  const slabs = Math.ceil(grams / 500);
  return Math.max(slabs, 1) * 0.5;
}

/**
 * Display only, for the storefront: "₹899" rather than "₹899.00" when the
 * amount is whole rupees. Checkout and invoices keep formatPaise.
 */
export function formatPrice(paise: number): string {
  return paise % 100 === 0 ? `₹${(paise / 100).toLocaleString('en-IN')}` : formatPaise(paise);
}

/** Display only. Never feed this back into a calculation. */
export function formatPaise(paise: number): string {
  const sign = paise < 0 ? '-' : '';
  const abs = Math.abs(paise);
  return `${sign}₹${(abs / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Stable fingerprint of a cart, stored on the order so a repeat checkout with
 * the same client_ref but an edited cart is treated as a new checkout rather
 * than charging the stale amount.
 */
export function cartHash(lines: Array<{ productId: string; qty: number }>): string {
  return lines
    .map((l) => `${l.productId}:${l.qty}`)
    .sort()
    .join('|');
}
