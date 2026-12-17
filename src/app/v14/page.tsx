import { LandingPassport } from '@/components/landing/drafts/landing-passport';

/** v14: draft D, "Batch Passport". Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function PassportPreview() {
  return <LandingPassport />;
}
