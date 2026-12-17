import Link from 'next/link';
import { ArrowRight, Leaf, PackageCheck, PackageSearch, RefreshCw, ShieldCheck, Truck, Wine } from 'lucide-react';
import { Photo } from '@/components/photo';
import { SiteFooter } from '@/components/site-footer';
import { dayMonth, deliveryDates } from '@/lib/delivery-dates';
import { MARKET, STOCK, type PhotoSlot } from '@/lib/photos';
import { formatPrice } from '@/lib/pricing';
import { BuyBar } from './buy-bar';
import { PhotoCredits, STEPS, deliveryLine } from './content';
import { DishPicker } from './dish-picker';
import { JarCards } from './jar-cards';
import { JarCut } from './jar-cut';
import { loadLanding, NothingOnSale } from './load';
import { MARKET_DISHES, marketFaq } from './market-content';
import { MarketHeader } from './market-header';
import { MarketMotion } from './market-motion';
import './market.css';

/**
 * v16: a calm, light marketplace homepage,
 * rebuilt around two jars. Search becomes a pincode check, categories become
 * dishes, the sale tag carries the real saving, and reviews stay out until
 * there are some: their place holds answers instead.
 */
const HEAD = 'text-[clamp(1.9rem,1.4rem+1.9vw,3rem)] leading-[1.08]';
const PANEL = 'rounded-3xl bg-paper-2 p-5 sm:p-8 lg:p-12';

export async function LandingMarket() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, largest, freeAt, shipping, settings } = data;

  const saving = largest.mrpPaise && largest.mrpPaise > largest.pricePaise ? largest.mrpPaise - largest.pricePaise : 0;
  const dates = deliveryDates();
  const [keeps, ...answers] = marketFaq(shipping.codEnabled);
  const heroJars = largest.id === smallest.id ? [largest] : [smallest, largest];

  const stops = [
    { date: 'Today', what: 'You order', detail: 'Pay online and the confirmation arrives by email.' },
    { date: `By ${dates.dispatchBy.weekday}, ${dayMonth(dates.dispatchBy)}`, what: 'It leaves Jodhpur', detail: 'Boxed with filler, with a tracking link on your order page.' },
    { date: `${dayMonth(dates.earliest)} to ${dayMonth(dates.latest)}`, what: 'It reaches your door', detail: 'Three to seven working days with the courier.' },
  ];

  return (
    <div data-theme="market" className="flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <div className="bg-scene text-on-scene">
        <ul className="frame flex h-11 items-center justify-center gap-x-12 text-[0.95rem]">
          <li className="flex items-center gap-2.5">
            <Truck className="size-[1.1rem] text-glow" aria-hidden /> {deliveryLine(freeAt, shipping.flatShippingPaise)}
          </li>
          <li className="hidden items-center gap-2.5 md:flex">
            <PackageCheck className="size-[1.1rem] text-glow" aria-hidden /> Packed within two working days
          </li>
          <li className="hidden items-center gap-2.5 lg:flex">
            <ShieldCheck className="size-[1.1rem] text-glow" aria-hidden /> Secure payment by Razorpay
          </li>
        </ul>
      </div>

      <MarketHeader />

      <main className="frame space-y-4 pb-4 lg:space-y-6 lg:pb-6">
        {/* ── Hero: the jars on a stone ledge in front of a jharokha, the tag
            hung from the top edge with the saving the 1 litre really carries. ── */}
        <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden rounded-3xl bg-[#ecdccb] lg:h-[clamp(32rem,calc(100svh-14.5rem),44rem)]">
          <div className="absolute inset-x-0 top-0 -z-10 h-full max-lg:top-[42%] max-lg:h-[58%] lg:left-[36%]">
            <div data-drift className="size-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_30%)] lg:[mask-image:linear-gradient(to_right,transparent,black_38%)]">
              <Photo photo={MARKET.jharokha} sizes="(min-width: 1024px) 64vw, 100vw" priority className="size-full" position="50% 40%" />
            </div>
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[13%] bg-[linear-gradient(#d8ab92,#bd8468)] lg:h-[16%] lg:[mask-image:linear-gradient(to_right,transparent_38%,black_58%)]" />

          <div className="grid h-full lg:grid-cols-12 lg:grid-rows-1">
            <div className="flex flex-col justify-center px-6 pt-10 sm:px-10 lg:col-span-6 lg:px-16 lg:pt-0">
              <h1 id="hero-heading" className="max-w-[13ch] text-[clamp(2.7rem,1.5rem+3.9vw,5rem)] leading-[1.02] lg:max-w-none">
                Two days go into every jar
              </h1>
              <p className="mt-5 max-w-[36ch] text-[1.1875rem] leading-relaxed text-ink">
                Curd set overnight in Jodhpur, churned by hand, then cooked down on a low flame until it turns to ghee.
              </p>
              {saving > 0 && (
                <p className="mt-4 font-semibold sm:hidden">
                  Save {formatPrice(saving)} on the {largest.size} jar.
                </p>
              )}
              <Link href="#shop" className="mt-7 inline-flex h-14 w-fit items-center gap-3 rounded-full bg-act px-8 text-lg font-semibold text-on-act transition-colors hover:bg-glow">
                Choose your jar <ArrowRight className="size-5" aria-hidden />
              </Link>
              <ul className="mt-10 hidden flex-wrap gap-x-8 gap-y-3 font-medium lg:flex">
                <Fact icon={<Leaf />}>One ingredient</Fact>
                <Fact icon={<Wine />}>Packed in glass</Fact>
                <Fact icon={<PackageCheck />}>Batch date on the label</Fact>
              </ul>
            </div>
            <div className="flex h-[21rem] items-end justify-center pb-5 sm:h-[26rem] lg:col-span-6 lg:h-full lg:justify-start lg:pb-10 lg:pl-[4%]">
              <div className="flex h-[92%] items-end gap-[clamp(0.5rem,2vw,2rem)] lg:h-[74%]">
                {heroJars.map((j) => (
                  <JarCut key={j.id} jar={j} priority sizes="(min-width: 1024px) 300px, 180px" />
                ))}
              </div>
            </div>
          </div>

          {saving > 0 && (
            <Link href="#shop" className="hang-tag absolute top-0 right-10 hidden w-36 rounded-b-2xl bg-act px-3 pt-9 pb-6 text-center text-on-act sm:block lg:right-14">
              <span className="block font-semibold">{largest.size}</span>
              <span className="font-display mt-1 block text-[2.1rem] leading-none">Save {formatPrice(saving)}</span>
              <span className="mt-2 block text-[0.95rem]">on its MRP</span>
            </Link>
          )}
        </section>

        {/* ── Round shortcuts: dishes, not categories. ── */}
        <section id="cook" aria-labelledby="cook-heading" className="scroll-mt-24 py-8 lg:py-12">
          <h2 id="cook-heading" className={`${HEAD} mb-6 lg:mb-8`}>
            What are you cooking today?
          </h2>
          <DishPicker dishes={MARKET_DISHES} />
        </section>

        {/* ── The two jars. ── */}
        <section id="shop" aria-labelledby="shop-heading" className={`${PANEL} scroll-mt-24`}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-9">
            <h2 id="shop-heading" className={HEAD}>
              {jars.length > 1 ? 'Two sizes, the same ghee' : 'The jar'}
            </h2>
            <p className="text-ink-muted">
              Order today and it should arrive {dayMonth(dates.earliest)} to {dayMonth(dates.latest)}.
            </p>
          </div>
          <JarCards products={jars} />
        </section>

        {/* ── Three reasons to pick a jar. ── */}
        <section aria-label="Which jar, and why" className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-6">
          <Tile href="#shop" tone="bg-[#f8e3b0]" photo={MARKET.rotiTava} position="50% 50%" title="For roti and dal, every day" cta={`${smallest.size} from ${formatPrice(smallest.pricePaise)}`} />
          <Tile href="#shop" tone="bg-[#f3d9d3]" photo={MARKET.ladduBesan} position="50% 47%" title="For laddus and festivals" cta={`${largest.size} at ${formatPrice(largest.pricePaise)}`} />
          <Tile href="#process" tone="bg-[#dce6ee]" photo={MARKET.gheePan} position="55% 60%" title="From curd, not from cream" cta="How it is made" className="md:max-lg:col-span-2" />
        </section>

        {/* ── How it is made: one strip of four frames, cut to different lengths. ── */}
        <section id="process" aria-labelledby="process-heading" className={`${PANEL} scroll-mt-24`}>
          <div className="mb-7 grid gap-3 lg:mb-9 lg:grid-cols-12 lg:items-end">
            <h2 id="process-heading" className={`${HEAD} lg:col-span-7`}>
              From curd to ghee, by hand
            </h2>
            <p className="text-lg text-ink-muted lg:col-span-5">The same four steps for every batch, and nothing added along the way.</p>
          </div>
          <ol className="grid gap-x-2 gap-y-8 sm:grid-cols-2 lg:grid-cols-[5fr_3.4fr_4.2fr_3.2fr]">
            {STEPS.map((s, i) => (
              <li key={s.en}>
                <div data-drift className={`h-60 overflow-hidden lg:h-80 ${['rounded-2xl lg:rounded-r-none', 'rounded-2xl lg:rounded-none', 'rounded-2xl lg:rounded-none', 'rounded-2xl lg:rounded-l-none'][i]}`}>
                  <Photo photo={s.photo} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" className="size-full" position={['40% 40%', '55% 50%', '60% 60%', '75% 55%'][i]} />
                </div>
                <h3 className="mt-5 text-[1.375rem] leading-snug">
                  <span lang="hi" className="hindi mr-2.5 font-normal text-gold-text">
                    {s.hi}
                  </span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[38ch] leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Before you buy: where reviews go once real ones exist. ── */}
        <section id="questions" aria-labelledby="questions-heading" className="grid scroll-mt-24 gap-4 lg:grid-cols-12 lg:gap-6">
          <div data-drift className="min-h-72 overflow-hidden rounded-3xl lg:col-span-4">
            <Photo photo={MARKET.thali} sizes="(min-width: 1024px) 34vw, 100vw" className="size-full min-h-72" position="62% 50%" />
          </div>
          <div className={`${PANEL} lg:col-span-8`}>
            <h2 id="questions-heading" className={HEAD}>
              Before you buy
            </h2>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <div className="rounded-2xl bg-paper p-6 sm:col-span-2 sm:p-8">
                <dt className="font-semibold">{keeps.q}</dt>
                <dd className="font-display mt-3 max-w-[40ch] text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] leading-snug">{keeps.a}</dd>
              </div>
              {answers.map((f) => (
                <div key={f.q}>
                  <dt className="text-lg font-semibold">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-ink-muted">
              Something else?{' '}
              {settings.supportEmail ? (
                <a href={`mailto:${settings.supportEmail}`} className="font-medium text-ink underline underline-offset-4">
                  {settings.supportEmail}
                </a>
              ) : (
                <Link href="/contact" className="font-medium text-ink underline underline-offset-4">
                  Write to us
                </Link>
              )}
              , or read the{' '}
              <Link href="/refund-policy" className="font-medium text-ink underline underline-offset-4">
                returns policy
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── The dark band: real dates from today's order. ── */}
        <section id="delivery" aria-labelledby="delivery-heading" className="scroll-mt-24 rounded-3xl bg-scene p-7 text-on-scene sm:p-10 lg:p-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Photo photo={STOCK.originCity} sizes="160px" className="size-28 shrink-0 rounded-full lg:size-36" position="25% 70%" />
            <div className="flex-1">
              <h2 id="delivery-heading" className={HEAD}>
                If you order today
              </h2>
              <p className="mt-2 max-w-[52ch] text-lg text-on-scene-muted">
                Every jar leaves from Jodhpur. Put your pincode in the field at the top and we will tell you if the courier reaches you.
              </p>
            </div>
            <Link href="/track" className="inline-flex h-14 w-fit shrink-0 items-center rounded-full bg-act px-8 font-semibold text-on-act transition-colors hover:bg-glow">
              Track an order
            </Link>
          </div>

          <div aria-hidden className="mt-12 h-2 overflow-hidden rounded-full bg-on-scene/15 max-lg:hidden">
            <div data-fill className="h-full origin-left rounded-full bg-act" />
          </div>
          <ol className="mt-10 grid gap-8 lg:mt-7 lg:grid-cols-3">
            {stops.map((s) => (
              <li key={s.what}>
                <p className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] leading-tight text-glow">{s.date}</p>
                <h3 className="mt-2 text-xl">{s.what}</h3>
                <p className="mt-1 max-w-[34ch] text-on-scene-muted">{s.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.95rem] text-on-scene-muted">
            Sundays are not counted. Public holidays, the north-east, Jammu and Kashmir, the islands and remote pincodes take longer.
          </p>
        </section>

        {/* ── Four plain facts. ── */}
        <section aria-label="What you can count on" className={`${PANEL} !py-8`}>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
            <Service icon={<Truck />} title="Delivery" text={freeAt > 0 ? `Free from ${formatPrice(freeAt)}, ${formatPrice(shipping.flatShippingPaise)} below that` : `${formatPrice(shipping.flatShippingPaise)} anywhere in India`} />
            <Service icon={<PackageSearch />} title="Tracking" text="A live link on your order page" />
            <Service icon={<RefreshCw />} title="Broken jar" text="Replaced or refunded from a photograph" />
            <Service icon={<ShieldCheck />} title="Payment" text={shipping.codEnabled ? 'UPI, card, netbanking or cash' : 'UPI, card, netbanking or wallet'} />
          </ul>
        </section>

        <PhotoCredits photos={CREDITED} className="!px-0" />
      </main>

      <SiteFooter flush />
      <div aria-hidden className="h-20 bg-scene-2 sm:hidden" />
      <BuyBar product={smallest} />
      <MarketMotion />
    </div>
  );
}

const CREDITED: PhotoSlot[] = [
  MARKET.jharokha,
  ...MARKET_DISHES.map((d) => d.photo),
  ...STEPS.map((s) => s.photo),
  MARKET.gheePan,
  MARKET.thali,
  STOCK.originCity,
];

function Fact({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5 [&>svg]:size-5 [&>svg]:text-gold-text">
      {icon}
      {children}
    </li>
  );
}

function Service({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <li className="flex items-start gap-4 [&>svg]:mt-0.5 [&>svg]:size-7 [&>svg]:shrink-0 [&>svg]:text-gold-text">
      {icon}
      <p>
        <span className="block font-semibold">{title}</span>
        <span className="text-ink-muted">{text}</span>
      </p>
    </li>
  );
}

/** A pastel tile with a round photograph running off its corner. */
function Tile({
  href,
  tone,
  photo,
  position,
  title,
  cta,
  className = '',
}: {
  href: string;
  tone: string;
  photo: PhotoSlot;
  position: string;
  title: string;
  cta: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`group relative isolate flex min-h-60 flex-col justify-between overflow-hidden rounded-3xl p-7 lg:min-h-72 lg:p-9 ${tone} ${className}`}>
      <h2 className="max-w-[9.5ch] text-[clamp(1.6rem,1.2rem+1.1vw,2.125rem)] leading-[1.1]">{title}</h2>
      <span className="flex items-center gap-2 font-semibold">
        {cta}
        <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
      <span className="absolute -right-12 -bottom-12 -z-10 block size-60 lg:size-[17rem]">
        <Photo photo={{ ...photo, alt: '' }} sizes="300px" position={position} className="size-full rounded-full" imgClassName="transition-transform duration-700 ease-out group-hover:scale-105" />
      </span>
    </Link>
  );
}
