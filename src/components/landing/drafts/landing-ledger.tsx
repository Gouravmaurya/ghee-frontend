import Image from 'next/image';
import Link from 'next/link';
import { CartBar } from '@/components/cart-bar';
import { Photo } from '@/components/photo';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { DISHES, FAQ, NEVER, PhotoCredits, STEPS, deliveryLine } from './content';
import { loadLanding, NothingOnSale } from './load';
import { OrderSlip } from './order-slip';
import { ScrollVars } from './scroll-vars';
import { ThumbTabs } from './thumb-tabs';
import './drafts.css';

/**
 * Draft A, "The Ledger" (/v11). Marwari merchants kept the red cloth
 * bahi-khata; Rajghar opens its own. Trust through bookkeeping: the batch, the
 * hours and the price are written down. Every figure a buyer acts on is set in
 * print type; the handwriting only annotates.
 */
const HEAD = 'f-rozha text-[clamp(2.4rem,1.5rem+3vw,4.5rem)] leading-[1.02] text-balance';

/* Sample until the owner supplies real figures: shares of the jar price. */
const SPLIT = [
  { what: 'Milk from herds near Jodhpur', share: 0.46, note: 'the biggest line, always' },
  { what: 'Hands: setting, churning, cooking', share: 0.17, note: 'two days of work' },
  { what: 'Fuel and the kitchen', share: 0.05, note: 'a low flame, for hours' },
  { what: 'Glass jar, lid and label', share: 0.08, note: 'glass, not plastic' },
  { what: 'Packing and courier', share: 0.11, note: 'boxed to arrive whole' },
];

/* Sample batch log until the batch table exists. */
const BATCHES = [
  { no: '044', date: '3 Dec', jars: 46, status: 'Sold out' },
  { no: '045', date: '6 Dec', jars: 52, status: 'Sold out' },
  { no: '046', date: '9 Dec', jars: 48, status: 'Available' },
  { no: '047', date: '12 Dec', jars: 50, status: 'Bottling' },
];

export async function LandingLedger() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, freeAt, shipping } = data;

  const price = smallest.pricePaise;
  const lines = SPLIT.map((s) => ({ ...s, paise: Math.round(price * s.share) }));
  const margin = price - lines.reduce((sum, l) => sum + l.paise, 0);

  return (
    <div data-theme="ledger" className="f-archivo flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="cloth px-4 py-2.5 text-center text-[0.8125rem] text-on-scene">
        {deliveryLine(freeAt, shipping.flatShippingPaise)}
        <span className="text-on-scene-muted"> · Written up and sent from Jodhpur</span>
      </p>
      <SiteHeader centered wordmark="/brand/wordmark-text-maroon.png" />

      <main>
        {/* ── The open book ── */}
        <section aria-labelledby="hero-heading" className="cloth px-2 py-6 sm:px-6 sm:py-10">
          <div className="mx-auto grid max-w-[88rem] overflow-hidden rounded-md shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] lg:grid-cols-2">
            <div className="ruled spine relative px-6 py-10 sm:px-12 lg:py-16">
              <div className="relative mx-auto w-[min(70%,20rem)] lg:mx-0">
                <div className="tape absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rotate-[-6deg]" aria-hidden />
                <Photo
                  photo={smallest.photo ?? PHOTOS.jar500}
                  sizes="(min-width: 1024px) 22vw, 70vw"
                  priority
                  grade={false}
                  className="aspect-square w-full -rotate-3 border-[10px] border-paper-2 bg-studio shadow-xl"
                  imgClassName="object-contain"
                />
              </div>
              <h1 id="hero-heading" className="f-rozha mt-10 text-[clamp(2.9rem,1.6rem+4.4vw,5.6rem)] leading-[0.98] text-balance">
                Every rupee, written down.
              </h1>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-muted">
                Bilona ghee from Jodhpur, kept the way Marwari merchants kept their books: every batch, every hour and every rupee in ink.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="#shop" className="inline-flex h-14 items-center rounded-full bg-act px-8 text-lg font-semibold text-on-act hover:opacity-90">
                  Choose your jar · from {formatPrice(price)}
                </Link>
                <Link href="#price" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
                  See where the money goes
                </Link>
              </div>
            </div>

            <div className="ruled margin-rule relative px-6 py-10 pl-[clamp(2.5rem,7vw,5rem)] sm:px-12 sm:pl-[clamp(2.5rem,7vw,5rem)] lg:py-16">
              <p className="flex justify-between text-sm text-ink-muted">
                <span>बही खाता · Batch register</span>
                <span>Page 47</span>
              </p>
              <ol className="f-kalam ink-blue mt-8 space-y-0 text-[clamp(1.35rem,1.1rem+0.8vw,1.9rem)] leading-[2.25rem]">
                {[
                  '11 Dec · milk boiled, curd set in six matkas',
                  '12 Dec · churned by hand before sunrise, 4 hrs',
                  '12 Dec · butter on a low flame, 5 hrs',
                  '13 Dec · 50 jars filled warm, sealed, dated',
                ].map((t, i) => (
                  <li key={t} className="write w-fit py-[0.12rem]" style={{ '--i': i } as React.CSSProperties}>
                    {t}
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t-2 border-act/70 pt-3">
                <p className="f-kalam write text-2xl font-bold text-gold-text" style={{ '--i': 4 } as React.CSSProperties}>
                  Batch 047 · closed, one ingredient
                </p>
              </div>
              <div className="seal f-rozha mt-10 ml-auto grid size-40 place-items-center rounded-full text-center leading-tight sm:size-44" aria-hidden>
                <span>
                  RAJGHAR
                  <span lang="hi" className="block text-3xl">राजघर</span>
                  JODHPUR
                </span>
              </div>
              <p className="mt-6 text-sm text-ink-muted">Sample entries. The live page reads the real batch log.</p>
            </div>
          </div>
        </section>

        {/* ── The price, itemised ── */}
        <section id="price" aria-labelledby="price-heading" className="frame scroll-mt-24 pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="price-heading" className={HEAD}>
                Where your {formatPrice(price)} goes
              </h2>
              <p className="mt-5 text-lg text-ink-muted">
                The {smallest.size} jar, line by line. Factory ghee is cheaper for reasons, and these are ours.
              </p>
              <p className="mt-4 text-sm text-ink-muted">Sample split. The owner fills in the real figures before launch.</p>
            </div>
            <div className="ruled margin-rule rounded-2xl px-6 py-6 pl-[clamp(2.5rem,7vw,5rem)] shadow-[0_20px_40px_-28px_rgb(60_20_5/0.6)] sm:px-10 sm:pl-[clamp(2.5rem,7vw,5rem)] lg:col-span-7 lg:col-start-6">
              <ul>
                {[...lines, { what: 'Rajghar keeps', paise: margin, note: 'to make the next batch' }].map((l, i) => (
                  <li key={l.what} data-reveal style={{ '--i': i } as React.CSSProperties} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-[0.35rem] leading-[1.55rem]">
                    <span>
                      {l.what}
                      <span className="f-kalam ink-blue ml-3 hidden text-lg sm:inline">{l.note}</span>
                    </span>
                    <span className="font-semibold tabular-nums">{formatPrice(l.paise)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 grid grid-cols-[1fr_auto] items-baseline border-t-2 border-b-[6px] border-double border-ink pt-2 pb-1 text-xl font-semibold">
                <span>The price of the jar</span>
                <span className="tabular-nums">{formatPrice(price)}</span>
              </p>
            </div>
          </div>
        </section>

        {/* ── The batch register ── */}
        <section aria-labelledby="register-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="register-heading" className={HEAD}>
              The batch register
            </h2>
            <p className="max-w-[40ch] text-ink-muted">Small batches, and when one is gone it is gone. No countdown needed: the book shows it.</p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl bg-paper-2">
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-ink-muted">
                  {['Batch', 'Sealed on', 'Jars', 'Status'].map((h) => (
                    <th key={h} scope="col" className="px-3 py-4 font-medium sm:px-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BATCHES.map((b, i) => (
                  <tr key={b.no} data-reveal style={{ '--i': i } as React.CSSProperties} className="border-t border-ink/10">
                    <td className="f-rozha px-3 py-5 text-2xl sm:px-6 sm:text-3xl">{b.no}</td>
                    <td className="f-kalam ink-blue px-3 py-5 text-xl sm:px-6 sm:text-2xl">{b.date}</td>
                    <td className="px-3 py-5 sm:px-6 text-lg tabular-nums">{b.jars}</td>
                    <td className="px-3 py-5 sm:px-6">
                      <span
                        className={`inline-block -rotate-3 rounded-md border-2 px-3 py-1 text-sm font-bold uppercase ${
                          b.status === 'Sold out' ? 'border-act text-act' : b.status === 'Available' ? 'border-ink bg-ink text-paper' : 'ink-blue border-current'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-muted">Sample rows until the admin records batches.</p>
        </section>

        {/* ── The order slip ── */}
        <section id="shop" aria-labelledby="shop-heading" className="frame scroll-mt-24 pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="shop-heading" className={`${HEAD} mb-12`}>
            Write your order
          </h2>
          <OrderSlip products={jars} freeAt={freeAt} />
        </section>

        {/* ── Process in the margins ── */}
        <section id="process" aria-labelledby="process-heading" className="scroll-mt-24 pt-[clamp(5rem,10vw,9rem)]">
          <div className="frame">
            <h2 id="process-heading" className={HEAD}>
              Two days, in the margins
            </h2>
          </div>
          <div className="ruled margin-rule mt-10 py-8">
            <div className="frame space-y-14 pl-[clamp(2.5rem,6vw,5rem)]">
              {STEPS.map((s, i) => (
                <article key={s.en} data-reveal className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <p className="f-kalam text-xl text-gold-text">{s.when}</p>
                    <p lang="hi" className="f-rozha mt-1 inline-block border-b-4 border-act/70 text-[clamp(3rem,2rem+3vw,5rem)] leading-tight">
                      {s.hi}
                    </p>
                    <h3 className="f-rozha mt-3 text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-[48ch] text-lg leading-9 text-ink-muted">{s.body}</p>
                  </div>
                  <div className={`relative w-56 sm:w-64 lg:col-span-4 lg:col-start-9 lg:w-full ${i % 2 ? 'rotate-2' : '-rotate-2'}`}>
                    <div className="tape absolute -top-3 left-6 z-10 h-6 w-20 -rotate-6" aria-hidden />
                    <Photo photo={s.photo} sizes="(min-width: 1024px) 28vw, 64vw" className="aspect-[4/3] w-full border-8 border-paper-2 shadow-lg" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Struck entries ── */}
        <section aria-labelledby="never-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="never-heading" className={HEAD}>
                Never in this book
              </h2>
              <p className="mt-5 text-lg text-ink-muted">One ingredient: cultured cow’s milk butter. Everything else is crossed out.</p>
            </div>
            <ul className="space-y-4 lg:col-span-6 lg:col-start-7">
              {NEVER.map((item, i) => (
                <li key={item} data-reveal style={{ '--i': i } as React.CSSProperties} className="relative flex items-center gap-5">
                  <span className="f-rozha relative text-[clamp(2rem,1.6rem+1.4vw,3rem)] text-ink-muted">
                    {item}
                    <span aria-hidden className="strike-bar absolute inset-x-[-4%] top-[55%] h-1 rounded bg-act" />
                  </span>
                  <span aria-hidden className="cancelled rotate-[-8deg] rounded border-2 border-act px-2 py-0.5 text-xs font-bold tracking-wide text-act">
                    CANCELLED
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Household accounts ── */}
        <section aria-labelledby="kitchen-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="kitchen-heading" className={HEAD}>
            Household accounts
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DISHES.map((d, i) => (
              <li key={d.name} data-reveal style={{ '--i': i } as React.CSSProperties} className="rounded-2xl bg-paper-2 p-4 pb-6">
                <Photo photo={d.photo} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/5] w-full rounded-lg" />
                <p className="f-kalam ink-blue mt-4 text-2xl">
                  {d.day}: {d.name.toLowerCase()}, {d.spoons}
                </p>
                <p className="mt-1 text-ink-muted">{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Thumb-tab questions ── */}
        <section aria-labelledby="faq-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="faq-heading" className={`${HEAD} mb-10`}>
            Notes for customers
          </h2>
          <ThumbTabs items={FAQ} />
          <p className="mt-5 text-ink-muted">
            The full terms:{' '}
            <Link href="/shipping-policy" className="underline underline-offset-4">
              shipping
            </Link>{' '}
            and{' '}
            <Link href="/refund-policy" className="underline underline-offset-4">
              returns
            </Link>
            .
          </p>
        </section>

        {/* ── The book closes ── */}
        <section aria-labelledby="closing-heading" className="pt-[clamp(5rem,10vw,9rem)]">
          <div className="cloth relative px-6 py-[clamp(4rem,9vw,8rem)] text-center text-on-scene">
            <div className="clasp absolute top-1/2 right-0 hidden h-24 w-16 -translate-y-1/2 rounded-l-xl sm:block" aria-hidden />
            <Image src="/brand/monogram-gold.png" alt="" width={160} height={160} className="mx-auto h-28 w-auto opacity-80 [filter:drop-shadow(0_1px_0_rgb(0_0_0/0.4))]" />
            <h2 id="closing-heading" className="f-rozha mx-auto mt-8 max-w-[18ch] text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-none">
              Open your account with the {smallest.size} jar.
            </h2>
            <p className="mx-auto mt-5 max-w-[40ch] text-lg text-on-scene-muted">It lasts a month in most kitchens. Your first entry in our book.</p>
            <Link href="#shop" className="mt-10 inline-flex h-14 items-center rounded-full bg-on-scene px-9 text-lg font-semibold text-scene hover:opacity-90">
              Choose your jar · from {formatPrice(price)}
            </Link>
          </div>
        </section>

        <PhotoCredits />
        <div aria-hidden className="h-20 sm:hidden" />
      </main>

      <SiteFooter flush />
      <CartBar />
      <ScrollVars />
    </div>
  );
}
