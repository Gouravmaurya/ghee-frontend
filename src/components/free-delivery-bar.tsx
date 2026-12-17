import { formatPrice } from '@/lib/pricing';

/**
 * How far the cart is from free delivery, as a thick bar and one sentence.
 * Renders nothing when free delivery is switched off (threshold 0).
 * Display only: whether shipping is free is decided by computeTotals.
 */
export function FreeDeliveryBar({
  subtotalPaise,
  thresholdPaise,
  tone = 'light',
}: {
  subtotalPaise: number;
  thresholdPaise: number;
  tone?: 'light' | 'dark';
}) {
  if (thresholdPaise <= 0) return null;
  const gap = thresholdPaise - subtotalPaise;
  const share = Math.min(1, Math.max(0, subtotalPaise / thresholdPaise));

  return (
    <div>
      <p className="text-sm" aria-live="polite">
        {gap > 0 ? (
          <>
            Add <span className="font-semibold tabular-nums">{formatPrice(gap)}</span> more for free delivery
          </>
        ) : (
          <span className="font-semibold">Free delivery on this order</span>
        )}
      </p>
      <div
        className={`mt-2 h-1.5 overflow-hidden rounded-full ${tone === 'dark' ? 'bg-on-scene/20' : 'bg-ink/10'}`}
        aria-hidden
      >
        <div
          className="h-full rounded-full bg-act transition-[width] duration-300 ease-out"
          style={{ width: `${share * 100}%` }}
        />
      </div>
    </div>
  );
}
