import Link from 'next/link';

/** Checkout, tracking, accounts and policies are linked from the designs but live in the store itself. */
export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24">
      <h1 className="text-3xl">This page is not in the preview</h1>
      <p className="mt-3 text-lg">Only the landing pages are here. Checkout, tracking, accounts and policies are part of the store itself.</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
        See all seven designs
      </Link>
    </main>
  );
}
