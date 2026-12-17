import { beforeEach, describe, expect, it } from 'vitest';
import { addToCart, cartCount, CART_STORAGE_KEY, readCart, setQty, writeCart } from './cart';
import { MAX_QTY_PER_LINE } from './pricing';

// Minimal localStorage so the trust-boundary logic is testable in node.
beforeEach(() => {
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
      },
      dispatchEvent: () => true,
    },
  });
  Object.defineProperty(globalThis, 'Event', { configurable: true, value: class {} });
});

const seed = (raw: string) => globalThis.window.localStorage.setItem(CART_STORAGE_KEY, raw);

describe('cart storage is a trust boundary', () => {
  it.each([
    ['not json', '{oh no'],
    ['not an array', '{"productId":"a","qty":1}'],
    ['qty zero', '[{"productId":"a","qty":0}]'],
    ['qty negative', '[{"productId":"a","qty":-5}]'],
    ['qty fractional', '[{"productId":"a","qty":1.5}]'],
    ['qty over the cap', `[{"productId":"a","qty":${MAX_QTY_PER_LINE + 1}}]`],
    ['qty as a string', '[{"productId":"a","qty":"3"}]'],
    ['missing productId', '[{"qty":3}]'],
    ['empty productId', '[{"productId":"","qty":3}]'],
  ])('discards %s', (_label, raw) => {
    seed(raw);
    expect(readCart()).toEqual([]);
  });

  it('keeps the valid lines and drops the invalid ones', () => {
    seed('[{"productId":"a","qty":2},{"productId":"b","qty":0},{"productId":"c","qty":1}]');
    expect(readCart()).toEqual([
      { productId: 'a', qty: 2 },
      { productId: 'c', qty: 1 },
    ]);
  });

  it('collapses a duplicated product rather than pricing it twice', () => {
    seed('[{"productId":"a","qty":2},{"productId":"a","qty":5}]');
    expect(readCart()).toEqual([{ productId: 'a', qty: 2 }]);
  });
});

describe('cart operations', () => {
  it('adds to an existing line instead of appending a second one', () => {
    writeCart([{ productId: 'a', qty: 2 }]);
    expect(addToCart('a', 3)).toEqual([{ productId: 'a', qty: 5 }]);
  });

  it('clamps at the per-line cap instead of overflowing it', () => {
    writeCart([{ productId: 'a', qty: MAX_QTY_PER_LINE - 1 }]);
    expect(addToCart('a', 50)).toEqual([{ productId: 'a', qty: MAX_QTY_PER_LINE }]);
  });

  it('removes a line when its quantity reaches zero', () => {
    writeCart([{ productId: 'a', qty: 1 }, { productId: 'b', qty: 2 }]);
    expect(setQty('a', 0)).toEqual([{ productId: 'b', qty: 2 }]);
  });

  it('counts units, not lines', () => {
    expect(cartCount([{ productId: 'a', qty: 2 }, { productId: 'b', qty: 3 }])).toBe(5);
  });
});
