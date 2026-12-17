import { LandingCounter } from '@/components/landing/drafts/landing-counter';

/** v17: the same homepage, louder and phone-first. Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function CounterPreview() {
  return <LandingCounter />;
}
