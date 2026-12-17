/**
 * The cart lives in localStorage and holds nothing but product ids and
 * quantities. No prices, no names, no totals: the server recomputes every
 * amount from the database on each request, so there is nothing here worth
 * tampering with and nothing to go stale when you edit a price in /admin.
 */
import { MAX_LINES_PER_CART, MAX_QTY_PER_LINE } from './pricing';

export const CART_STORAGE_KEY = 'rajghar.cart.v1';
export const CART_CHANGED_EVENT = 'rajghar:cart-changed';

export type CartLine = { productId: string; qty: number };

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== 'object' || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.productId === 'string' &&
    line.productId.length > 0 &&
    line.productId.length <= 64 &&
    Number.isSafeInteger(line.qty) &&
    (line.qty as number) >= 1 &&
    (line.qty as number) <= MAX_QTY_PER_LINE
  );
}

/**
 * localStorage is user-writable, so this is a trust boundary: anything that
 * does not parse as a clean cart is discarded rather than repaired.
 */
export function readCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed
      .filter(isCartLine)
      .filter((l) => (seen.has(l.productId) ? false : (seen.add(l.productId), true)))
      .slice(0, MAX_LINES_PER_CART);
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]): void {
  if (typeof window === 'undefined') return;
  const clean = lines.filter((l) => l.qty >= 1).slice(0, MAX_LINES_PER_CART);
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(clean));
  // Lets any other mounted component re-read without a shared store.
  window.dispatchEvent(new Event(CART_CHANGED_EVENT));
}

/** Adds to the existing quantity, clamped at the per-line cap. */
export function addToCart(productId: string, qty: number): CartLine[] {
  const lines = readCart();
  const existing = lines.find((l) => l.productId === productId);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, MAX_QTY_PER_LINE);
  } else {
    if (lines.length >= MAX_LINES_PER_CART) return lines;
    lines.push({ productId, qty: Math.min(qty, MAX_QTY_PER_LINE) });
  }
  writeCart(lines);
  return lines;
}

export function setQty(productId: string, qty: number): CartLine[] {
  const lines = readCart()
    .map((l) => (l.productId === productId ? { ...l, qty } : l))
    .filter((l) => l.qty >= 1);
  writeCart(lines);
  return lines;
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.qty, 0);
}

export const CART_OPEN_EVENT = 'rajghar:open-cart';

/** Asks the cart drawer (mounted in the site header) to open. */
export function openCartDrawer(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(CART_OPEN_EVENT));
}
