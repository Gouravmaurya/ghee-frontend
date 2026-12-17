import { LandingMarket } from '@/components/landing/drafts/landing-market';

/** v16: the light marketplace homepage. Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function MarketPreview() {
  return <LandingMarket />;
}
