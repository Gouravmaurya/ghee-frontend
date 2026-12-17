import { LandingPour } from '@/components/landing/drafts/landing-pour';

/** v12: draft B, "Pour". Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function PourPreview() {
  return <LandingPour />;
}
