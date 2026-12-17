import Link from 'next/link';
import Image from 'next/image';
import { PackageSearch, UserRound } from 'lucide-react';
import { CartLink } from './cart-link';
import { CartDrawer } from './cart-drawer';
import { getCustomerEmail } from '@/lib/customer-auth';
import { getActiveProducts, getShippingSettings } from '@/db/services/catalog';
import { productPhoto } from '@/lib/photos';

/**
 * Slim: on a phone the brand, three icons and the cart are all that earn space,
 * and with four destinations there is nothing for a hamburger menu to hide.
 *
 * `overHero` is the landing page: the header floats over the hero photograph
 * and takes the theme's dark scene colour once the page moves (CSS scroll
 * timeline, see .header-over-hero). Every other page gets the solid light
 * header from the start.
 */
export async function SiteHeader({
  overHero = false,
  centered = false,
  wordmark = '/brand/wordmark-text-ink.png',
}: {
  overHero?: boolean;
  /** The landing layout: logo centred, shop links left, account and cart right. */
  centered?: boolean;
  /** The centred wordmark, in the ink of the page it sits on. */
  wordmark?: string;
}) {
  // Signed in or not changes one word in the nav, and nothing else: buying has
  // never required an account and still does not.
  const [email, products, shipping] = await Promise.all([
    getCustomerEmail(),
    getActiveProducts(),
    getShippingSettings(),
  ]);
  const signedIn = Boolean(email);
  const account = signedIn ? '/account' : '/account/login';

  const base = 'hidden min-h-11 items-center px-3 text-[0.95rem] font-medium';
  const link = `${base} sm:flex`;
  const wideLink = `${base} lg:flex`;
  const icon = 'flex size-11 items-center justify-center rounded-full sm:hidden';

  const drawer = (
    <CartDrawer
      products={products.map((p) => ({ id: p.id, name: p.name, image: productPhoto(p)?.src ?? null }))}
      freeShippingThresholdPaise={shipping.freeShippingThresholdPaise}
    />
  );

  if (centered) {
    return (
      <>
        <header className="sticky top-0 z-30 bg-paper text-ink">
          <div className="frame grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center">
            <nav className="flex items-center" aria-label="Shop">
              <Link href="#shop" className={link}>
                Shop
              </Link>
              <Link href="#process" className={wideLink}>
                How it&apos;s made
              </Link>
              <Link href="/track" className={wideLink}>
                Track order
              </Link>
              <Link href="/track" className={icon} aria-label="Track your order">
                <PackageSearch className="size-5" aria-hidden />
              </Link>
            </nav>
            <Link href="/" className="flex h-9 items-center" aria-label="Rajghar, home">
              <Image src={wordmark} alt="Rajghar" width={420} height={160} priority className="h-9 w-auto" />
            </Link>
            <nav className="flex items-center justify-end" aria-label="Account">
              <Link href={account} className={link}>
                {signedIn ? 'My orders' : 'Sign in'}
              </Link>
              <Link href={account} className={icon} aria-label={signedIn ? 'Your orders' : 'Sign in'}>
                <UserRound className="size-5" aria-hidden />
              </Link>
              <CartLink />
            </nav>
          </div>
        </header>
        {drawer}
      </>
    );
  }

  return (
    <>
      <header
        className={`${overHero ? 'header-over-hero fixed' : 'header-solid sticky'} inset-x-0 top-0 z-30`}
      >
        <div className="frame flex h-16 items-center gap-2">
          {/* The wordmark at its natural 420x160 ratio: cream over the dark
              landing scenes, green on the light pages. */}
          <Link href="/" className="flex h-8 items-center" aria-label="Rajghar, home">
            <Image
              src={overHero ? '/brand/wordmark-text-cream.png' : '/brand/wordmark-text-green.png'}
              alt="Rajghar"
              width={420}
              height={160}
              priority
              className="h-8 w-auto"
            />
          </Link>

          <nav className="ml-auto flex items-center gap-0.5" aria-label="Main">
            <Link href="/#choose" className={link}>
              Shop
            </Link>
            <Link href="/#process" className={wideLink}>
              How it&apos;s made
            </Link>
            <Link href="/track" className={link}>
              Track order
            </Link>
            <Link href="/track" className={icon} aria-label="Track your order">
              <PackageSearch className="size-5" aria-hidden />
            </Link>
            <Link href={account} className={link}>
              {signedIn ? 'My orders' : 'Sign in'}
            </Link>
            <Link href={account} className={icon} aria-label={signedIn ? 'Your orders' : 'Sign in'}>
              <UserRound className="size-5" aria-hidden />
            </Link>
            <Link href="/contact" className={wideLink}>
              Help
            </Link>
            <CartLink />
          </nav>
        </div>
      </header>

      {drawer}
    </>
  );
}
