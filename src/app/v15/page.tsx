import { LandingBlue } from '@/components/landing/drafts/landing-blue';

/** v15: draft E, "Churn the Blue City". Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function BluePreview() {
  return <LandingBlue />;
}
