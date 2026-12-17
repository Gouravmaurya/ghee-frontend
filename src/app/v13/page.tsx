import { LandingPhad } from '@/components/landing/drafts/landing-phad';

/** v13: draft C, "The Painted Scroll". Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function PhadPreview() {
  return <LandingPhad />;
}
