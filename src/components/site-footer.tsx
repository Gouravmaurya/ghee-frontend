import Link from 'next/link';
import Image from 'next/image';
import { getSettings } from '@/db/services/catalog';

const LINKS = [
  { href: '/#choose', label: 'Shop' },
  { href: '/track', label: 'Track your order' },
  { href: '/contact', label: 'Contact us' },
  { href: '/shipping-policy', label: 'Shipping' },
  { href: '/refund-policy', label: 'Returns and refunds' },
  { href: '/privacy-policy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

/** `flush` drops the top gap, for pages whose last section is already dark. */
export async function SiteFooter({ flush = false }: { flush?: boolean }) {
  const s = await getSettings();

  return (
    <footer className={`bg-scene-2 text-on-scene ${flush ? '' : 'mt-20'}`}>
      <div className="frame grid gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-20">
        <div className="lg:col-span-4">
          <Image src="/brand/wordmark-text-cream.png" alt="Rajghar" width={420} height={160} className="h-12 w-auto" />
          <p className="text-body mt-4 max-w-[30ch] text-on-scene-muted">
            Bilona ghee from Jodhpur, Rajasthan. Delivered across India.
          </p>
        </div>

        <nav className="lg:col-span-4 lg:col-start-6" aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6">
            {LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-on-scene hover:text-glow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-1 text-sm text-on-scene-muted lg:col-span-3 lg:col-start-10">
          {s.sellerLegalName && <p>{s.sellerLegalName}</p>}
          {s.sellerGstin && <p>GSTIN {s.sellerGstin}</p>}
          {s.supportEmail && (
            <p>
              <a href={`mailto:${s.supportEmail}`} className="underline underline-offset-4">
                {s.supportEmail}
              </a>
            </p>
          )}
          {s.supportPhone && (
            <p>
              <a href={`tel:${s.supportPhone.replace(/\s/g, '')}`} className="underline underline-offset-4">
                {s.supportPhone}
              </a>
            </p>
          )}
          <p className="pt-3">Prices include GST. Payments by Razorpay.</p>
          <p>© {new Date().getFullYear()} Rajghar</p>
        </div>
      </div>
    </footer>
  );
}
