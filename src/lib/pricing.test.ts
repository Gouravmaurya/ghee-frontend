import { describe, expect, it } from 'vitest';
import {
  billableWeightKg,
  cartHash,
  computeTotals,
  formatPaise,
  MAX_LINES_PER_CART,
  MAX_QTY_PER_LINE,
  PricingError,
} from './pricing';

const settings = { flatShippingPaise: 7900, freeShippingThresholdPaise: 99900 };

describe('computeTotals', () => {
  it('sums a single line and adds flat shipping', () => {
    const t = computeTotals([{ productId: 'a', unitPricePaise: 49900, qty: 1 }], settings);
    expect(t.itemsSubtotalPaise).toBe(49900);
    expect(t.shippingPaise).toBe(7900);
    expect(t.totalPaise).toBe(57800);
  });

  it('sums a multi-line cart', () => {
    const t = computeTotals(
      [
        { productId: 'a', unitPricePaise: 49900, qty: 1 },
        { productId: 'b', unitPricePaise: 25000, qty: 2 },
      ],
      { flatShippingPaise: 7900, freeShippingThresholdPaise: 0 },
    );
    expect(t.itemsSubtotalPaise).toBe(99900);
    expect(t.lines[1].lineTotalPaise).toBe(50000);
    expect(t.totalPaise).toBe(107800);
  });

  it('ships free exactly at the threshold', () => {
    const t = computeTotals([{ productId: 'a', unitPricePaise: 99900, qty: 1 }], settings);
    expect(t.itemsSubtotalPaise).toBe(99900);
    expect(t.shippingPaise).toBe(0);
    expect(t.totalPaise).toBe(99900);
  });

  it('charges shipping one paisa below the threshold', () => {
    const t = computeTotals([{ productId: 'a', unitPricePaise: 99899, qty: 1 }], settings);
    expect(t.shippingPaise).toBe(7900);
  });

  it('treats a zero threshold as no free shipping', () => {
    const t = computeTotals([{ productId: 'a', unitPricePaise: 500000, qty: 1 }], {
      flatShippingPaise: 7900,
      freeShippingThresholdPaise: 0,
    });
    expect(t.shippingPaise).toBe(7900);
  });

  it.each([0, -1, 1.5, NaN])('rejects qty %s', (qty) => {
    expect(() =>
      computeTotals([{ productId: 'a', unitPricePaise: 49900, qty }], settings),
    ).toThrow(PricingError);
  });

  it('rejects a negative or fractional price', () => {
    expect(() =>
      computeTotals([{ productId: 'a', unitPricePaise: -1, qty: 1 }], settings),
    ).toThrow(PricingError);
    expect(() =>
      computeTotals([{ productId: 'a', unitPricePaise: 49900.5, qty: 1 }], settings),
    ).toThrow(PricingError);
  });

  it(`allows qty exactly ${MAX_QTY_PER_LINE} and rejects one more`, () => {
    expect(
      computeTotals([{ productId: 'a', unitPricePaise: 100, qty: MAX_QTY_PER_LINE }], settings)
        .itemsSubtotalPaise,
    ).toBe(100 * MAX_QTY_PER_LINE);
    expect(() =>
      computeTotals([{ productId: 'a', unitPricePaise: 100, qty: MAX_QTY_PER_LINE + 1 }], settings),
    ).toThrow(PricingError);
  });

  it('rejects a cart with more lines than the cap', () => {
    const lines = Array.from({ length: MAX_LINES_PER_CART + 1 }, (_, i) => ({
      productId: `p${i}`,
      unitPricePaise: 100,
      qty: 1,
    }));
    expect(() => computeTotals(lines, settings)).toThrow(PricingError);
  });

  it('refuses a price so large that the line total leaves the exact range', () => {
    // Each input passes on its own; only the product is unsafe. Without the
    // computed-value guard this would return a total that is not the total.
    expect(() =>
      computeTotals(
        [{ productId: 'a', unitPricePaise: Number.MAX_SAFE_INTEGER - 1, qty: 2 }],
        settings,
      ),
    ).toThrow(PricingError);
  });

  it('refuses a subtotal that leaves the exact range across several lines', () => {
    const half = Math.floor(Number.MAX_SAFE_INTEGER / 2);
    expect(() =>
      computeTotals(
        [
          { productId: 'a', unitPricePaise: half, qty: 1 },
          { productId: 'b', unitPricePaise: half, qty: 1 },
          { productId: 'c', unitPricePaise: half, qty: 1 },
        ],
        settings,
      ),
    ).toThrow(PricingError);
  });

  it('rejects an empty cart', () => {
    expect(() => computeTotals([], settings)).toThrow(PricingError);
  });

  it('rejects the same product twice (qty belongs on one line)', () => {
    expect(() =>
      computeTotals(
        [
          { productId: 'a', unitPricePaise: 49900, qty: 1 },
          { productId: 'a', unitPricePaise: 49900, qty: 1 },
        ],
        settings,
      ),
    ).toThrow(PricingError);
  });
});

describe('billableWeightKg', () => {
  it('rounds one 1 kg jar to 1 kg', () => {
    expect(billableWeightKg([{ weightGrams: 1000, qty: 1 }])).toBe(1);
  });

  it('rounds up to the next half kilo', () => {
    expect(billableWeightKg([{ weightGrams: 1000, qty: 1 }, { weightGrams: 200, qty: 1 }])).toBe(1.5);
  });

  it('sums multiple jars', () => {
    expect(billableWeightKg([{ weightGrams: 1000, qty: 3 }])).toBe(3);
  });

  it('never bills below one slab', () => {
    expect(billableWeightKg([{ weightGrams: 0, qty: 1 }])).toBe(0.5);
  });
});

describe('cartHash', () => {
  it('is independent of line order', () => {
    expect(cartHash([{ productId: 'b', qty: 2 }, { productId: 'a', qty: 1 }])).toBe(
      cartHash([{ productId: 'a', qty: 1 }, { productId: 'b', qty: 2 }]),
    );
  });

  it('changes when a qty changes', () => {
    expect(cartHash([{ productId: 'a', qty: 1 }])).not.toBe(cartHash([{ productId: 'a', qty: 2 }]));
  });
});

describe('formatPaise', () => {
  it('renders rupees with two decimals', () => {
    expect(formatPaise(99900)).toBe('₹999.00');
    expect(formatPaise(1)).toBe('₹0.01');
  });
});
