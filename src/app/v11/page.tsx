import { LandingLedger } from '@/components/landing/drafts/landing-ledger';

/** v11: draft A, "The Ledger". Kept out of search so it never competes with /. */
export const instant = false;
export const metadata = { robots: { index: false, follow: false } };

export default function LedgerPreview() {
  return <LandingLedger />;
}
