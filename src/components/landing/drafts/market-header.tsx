import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, PackageSearch, UserRound } from 'lucide-react';
import { CartDrawer } from '@/components/cart-drawer';
import { CartLink } from '@/components/cart-link';
import { getActiveProducts, getShippingSettings } from '@/db/services/catalog';
import { getCustomerEmail } from '@/lib/customer-auth';
import { productPhoto } from '@/lib/photos';
import { PincodePill } from './pincode-pill';

const NAV = [
  { href: '#cook', label: 'Cook with it' },
  { href: '#process', label: 'How it is made' },
  { href: '#questions', label: 'Before you buy' },
  { href: '#delivery', label: 'Delivery' },
  { href: '/contact', label: 'Contact' },
];

/** v16's marketplace header: logo, one wide field, account, orders and cart, then the page's own sections. */
export async function MarketHeader() {
  const [email, products, shipping] = await Promise.all([getCustomerEmail(), getActiveProducts(), getShippingSettings()]);
  const icon = 'flex h-11 min-w-11 items-center justify-center gap-2 rounded-full text-[0.95rem] font-medium xl:px-3';

  return (
    <>
      <header className="sticky top-0 z-30 bg-paper">
        <div className="frame flex h-[4.5rem] items-center gap-4 lg:h-[5.5rem] lg:gap-10">
          <Link href="/" aria-label="Rajghar, home" className="shrink-0">
            <Image src="/brand/wordmark-text-maroon.png" alt="Rajghar" width={420} height={160} priority className="h-10 w-auto lg:h-12" />
          </Link>
          <PincodePill className="hidden max-w-[40rem] flex-1 lg:mx-auto lg:block" />
          <nav aria-label="Account" className="ml-auto flex items-center lg:ml-0">
            <Link href={email ? '/account' : '/account/login'} className={icon}>
              <UserRound className="size-5" aria-hidden />
              <span className="sr-only xl:not-sr-only">{email ? 'My orders' : 'Account'}</span>
            </Link>
            <Link href="/track" className={icon}>
              <PackageSearch className="size-5" aria-hidden />
              <span className="sr-only xl:not-sr-only">Track order</span>
            </Link>
            <CartLink label />
          </nav>
        </div>
      </header>
      <div className="frame pb-3 lg:hidden">
        <PincodePill />
      </div>
      <nav aria-label="On this page" className="frame hidden items-center gap-2 pb-4 lg:flex">
        <Link href="#shop" className="mr-5 flex h-12 items-center gap-3 rounded-full bg-scene px-7 font-semibold text-on-scene hover:bg-scene-2">
          Shop both jars <ArrowRight className="size-4" aria-hidden />
        </Link>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="flex h-11 items-center rounded-full px-4 font-medium hover:bg-quiet">
            {n.label}
          </Link>
        ))}
      </nav>
      <CartDrawer
        products={products.map((p) => ({ id: p.id, name: p.name, image: productPhoto(p)?.src ?? null }))}
        freeShippingThresholdPaise={shipping.freeShippingThresholdPaise}
      />
    </>
  );
}
