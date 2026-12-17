import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Photo } from '@/components/photo';
import { PincodeCheck } from '@/components/pincode-check';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import type { ChooserProduct } from '@/components/jar-chooser';
import { dayMonth, deliveryDates, type CalendarDay } from '@/lib/delivery-dates';
import { MARKET, STOCK, type PhotoSlot } from '@/lib/photos';
import { formatPrice } from '@/lib/pricing';
import { BuyBar } from './buy-bar';
import { PhotoCredits, STEPS, deliveryLine } from './content';
import { CounterHero } from './counter-hero';
import { DishRail } from './dish-rail';
import { JarCut } from './jar-cut';
import { loadLanding, NothingOnSale } from './load';
import { MARKET_DISHES, PARATHA, marketFaq, spoons } from './market-content';
import { MarketMotion } from './market-motion';
import { QuickPress } from './quick-press';
import './market.css';

/**
 * v17: the same skeleton as v16, louder and built for a phone first. Bandhani pink and butter, one typeface for
 * Hindi and English, and a first screen you can buy from.
 */
const HEAD = 'text-[clamp(2.1rem,1.2rem+3.6vw,4.5rem)] leading-[0.96]';
const GAP = 'py-[clamp(4rem,8vw,7.5rem)]';
const DISHES = [MARKET_DISHES[2], MARKET_DISHES[0], PARATHA, MARKET_DISHES[4], MARKET_DISHES[3], MARKET_DISHES[7], MARKET_DISHES[6]];

export async function LandingCounter() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, largest, freeAt, shipping, settings } = data;
  const dates = deliveryDates();
  const faq = marketFaq(shipping.codEnabled);

  return (
    <div data-theme="bandhani" className="flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="bg-scene-2 px-4 py-2 text-center text-[0.95rem] font-semibold text-glow">{deliveryLine(freeAt, shipping.flatShippingPaise)}</p>
      <SiteHeader centered wordmark="/brand/wordmark-text-maroon.png" />

      <main>
        <section id="shop" aria-labelledby="hero-heading" className="awning scroll-mt-20 bg-field [--awning:var(--field)]">
          <CounterHero
            products={jars}
            arrives={`Order today, at your door ${dayMonth(dates.earliest)} to ${dayMonth(dates.latest)}`}
            freeLine={`${deliveryLine(freeAt, shipping.flatShippingPaise)}. Sent from Jodhpur.`}
          />
        </section>

        {/* ── Dishes: a rail for the thumb. ── */}
        <section aria-labelledby="cook-heading" className={GAP}>
          <DishRail dishes={DISHES} heading="Where the spoon goes" />
        </section>

        {/* ── Small or tall: the two jars at their true sizes, on one floor. ── */}
        {jars.length > 1 && (
          <section aria-labelledby="size-heading" className="relative isolate overflow-hidden">
            <h2 id="size-heading" className={`${HEAD} frame pb-8 lg:pb-12`}>
              Small jar or tall jar?
            </h2>
            <div className="grid sm:grid-cols-2">
              <Side jar={smallest} note="For one or two people, or to try it first." className="bg-field" button="bg-scene text-on-scene" />
              <Side
                jar={largest}
                note={twoForOne(smallest, largest) ?? 'For a family, or for the festival weeks.'}
                className="bandhani bg-scene text-on-scene"
                button="bg-act text-on-act [--press:#b08a1c]"
              />
            </div>
          </section>
        )}

        {/* ── Three reasons, photographs to the edge. ── */}
        <section aria-label="Why people keep a jar" className={`frame grid gap-4 ${GAP} lg:h-[60rem] lg:grid-cols-12 lg:grid-rows-2`}>
          <Sign photo={MARKET.rotiTava} position="50% 42%" href="#shop" title="Every roti, every day" cta={`Get the ${smallest.size}`} tab="bg-field text-ink" className="h-[30rem] lg:col-span-7 lg:row-span-2 lg:h-auto" />
          <Sign photo={MARKET.ladduChurma} position="50% 22%" href="#shop" title="Laddus for the festival" cta={`Get the ${largest.size}`} tab="bg-scene text-on-scene" className="h-72 lg:col-span-5 lg:h-auto" />
          <Sign photo={STOCK.originChurns} position="50% 32%" href="#process" title="Churned from curd" cta="See it made" tab="bg-scene-2 text-on-scene" className="h-72 lg:col-span-5 lg:h-auto" />
        </section>

        {/* ── Making of: one screen, four scenes, each wiping over the last. ── */}
        <section id="process" data-wipes aria-labelledby="process-heading" className="bg-scene-2 text-white">
          <h2 id="process-heading" className="sr-only">
            How the ghee is made
          </h2>
          <ol data-wipe-stage>
            {STEPS.map((s, i) => (
              <li key={s.en} data-wipe className="relative isolate flex h-[85svh] items-end overflow-hidden bg-scene-2">
                <Photo photo={s.photo} sizes="100vw" className="!absolute inset-0 -z-10" position={['50% 40%', '55% 45%', '60% 50%', '72% 50%'][i]} />
                <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#2a0d1c_2%,rgb(42_13_28/0.8)_32%,rgb(42_13_28/0)_72%)]" />
                <div className="frame grid gap-x-6 pb-24 sm:pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
                  <p lang="hi" aria-hidden className="hindi text-[clamp(5.5rem,3rem+14vw,17rem)] leading-[0.95] font-extrabold text-glow lg:col-span-7">
                    {s.hi}
                  </p>
                  <div className="lg:col-span-5 lg:pb-6">
                    <h3 className="mt-3 text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-tight">{s.title}</h3>
                    <p className="mt-3 max-w-[42ch] text-lg leading-relaxed">{s.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Questions, asked out loud. ── */}
        <section aria-labelledby="questions-heading" className={`frame grid gap-10 ${GAP} lg:grid-cols-12 lg:gap-6`}>
          <div className="lg:col-span-5">
            <p lang="hi" aria-hidden className="hindi text-[clamp(3.5rem,2rem+6vw,7rem)] leading-[1.05] font-extrabold text-scene">
              पूछ लीजिए
            </p>
            <h2 id="questions-heading" className="mt-2 text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-tight">
              Ask before you buy
            </h2>
            {(settings.supportEmail || settings.supportPhone) && (
              <p className="mt-5 max-w-[34ch] text-lg text-ink-muted">
                Anything that is not here, ask us:{' '}
                <a
                  href={settings.supportPhone ? `tel:${settings.supportPhone.replace(/\s/g, '')}` : `mailto:${settings.supportEmail}`}
                  className="font-bold text-ink underline decoration-scene decoration-2 underline-offset-4"
                >
                  {settings.supportPhone || settings.supportEmail}
                </a>
              </p>
            )}
          </div>
          <div className="space-y-2 lg:col-span-7">
            {faq.map((f, i) => (
              <details key={f.q} name="counter-faq" open={i === 0} className="group rounded-3xl bg-paper-2 px-5 transition-colors open:bg-field sm:px-8">
                <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[clamp(1.15rem,1rem+0.7vw,1.6rem)] leading-tight font-extrabold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="relative size-5 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-1 before:-translate-y-1/2 before:rounded-full before:bg-scene after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-scene after:transition-transform group-open:after:scale-y-0" />
                </summary>
                <p className="max-w-[56ch] pb-7 text-lg leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Delivery, as pages off a wall calendar. ── */}
        <section id="delivery" aria-labelledby="delivery-heading" className={`bandhani bg-scene text-on-scene ${GAP}`}>
          <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
            <div className="lg:col-span-5 xl:col-span-4">
              <h2 id="delivery-heading" className={HEAD}>
                From Jodhpur to your door
              </h2>
              <p className="mt-5 max-w-[40ch] text-lg">
                If you order today. Sundays are not counted, and public holidays, the north-east, Jammu and Kashmir, the islands and remote pincodes take longer.
              </p>
              <div className="mt-8 max-w-md rounded-3xl bg-scene-2 p-5 pb-3">
                <PincodeCheck tone="dark" />
              </div>
            </div>
            <ol className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 lg:col-span-7 xl:col-start-6">
              <Page date={dates.today} label="You order" />
              <Page date={dates.dispatchBy} label="Packed and gone by" />
              <Page date={dates.earliest} label="At your door from" strong />
              <Page date={dates.latest} label="and at the latest" strong />
            </ol>
          </div>
        </section>

        {/* ── Four facts, said plainly. ── */}
        <section aria-label="What you can count on" className="bg-field">
          <ul className="frame grid gap-x-8 gap-y-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
            {[
              ['Broken jar?', 'Send a photograph. We replace it or refund it.'],
              ['No account', 'The link in your email opens your order.'],
              [shipping.codEnabled ? 'UPI, card or cash' : 'UPI or card', 'Online payments go through Razorpay.'],
              freeAt > 0 ? [`Free over ${formatPrice(freeAt)}`, `Below that, delivery is ${formatPrice(shipping.flatShippingPaise)}.`] : [`${formatPrice(shipping.flatShippingPaise)} delivery`, 'The same anywhere in India.'],
            ].map(([title, text]) => (
              <li key={title}>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-1 max-w-[30ch]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <PhotoCredits photos={CREDITED} className="pb-6" />
      </main>

      <SiteFooter flush />
      <div aria-hidden className="h-20 bg-scene-2 sm:hidden" />
      <BuyBar product={smallest} />
      <MarketMotion />
    </div>
  );
}

const CREDITED: PhotoSlot[] = [...DISHES.map((d) => d.photo), MARKET.rotiTava, MARKET.ladduChurma, STOCK.originChurns, ...STEPS.map((s) => s.photo)];

/** "Two small jars' worth, for ₹99 less", only when that is exactly true. */
function twoForOne(small: ChooserProduct, large: ChooserProduct): string | null {
  const less = small.pricePaise * 2 - large.pricePaise;
  return small.volumeMl && large.volumeMl === small.volumeMl * 2 && less > 0 ? `Two small jars’ worth, for ${formatPrice(less)} less.` : null;
}

function Side({ jar, note, className, button }: { jar: ChooserProduct; note: string; className: string; button: string }) {
  return (
    <div className={`flex items-end gap-5 px-[clamp(1rem,2.2vw,2rem)] pt-12 pb-10 sm:flex-col sm:items-stretch lg:flex-row lg:items-end lg:gap-10 lg:pt-16 lg:pb-14 ${className}`}>
      <div className="flex h-[19rem] w-[38%] shrink-0 items-end justify-center sm:h-96 sm:w-full lg:h-[32rem] lg:w-[46%]">
        <JarCut jar={jar} sizes="(min-width: 1024px) 260px, 170px" />
      </div>
      <div className="flex-1 pb-2">
        <h3 className="text-[clamp(2.4rem,1.4rem+3.4vw,4.75rem)] leading-[0.95]">{jar.size}</h3>
        <p className="mt-3 text-2xl font-extrabold tabular-nums">{formatPrice(jar.pricePaise)}</p>
        {jar.volumeMl && (
          <p className="mt-1 tabular-nums">
            {formatPrice(Math.round((jar.pricePaise * 100) / jar.volumeMl))} per 100 ml, about {spoons(jar.volumeMl)} tablespoons
          </p>
        )}
        <p className="mt-3 max-w-[26ch] text-lg leading-snug font-semibold">{note}</p>
        <QuickPress jar={jar} className={button} />
      </div>
    </div>
  );
}

function Sign({
  photo,
  position,
  href,
  title,
  cta,
  tab,
  className,
}: {
  photo: PhotoSlot;
  position: string;
  href: string;
  title: string;
  cta: string;
  tab: string;
  className: string;
}) {
  return (
    <Link href={href} data-drift className={`group relative block overflow-hidden rounded-[1.75rem] ${className}`}>
      <Photo photo={{ ...photo, alt: '' }} sizes="(min-width: 1024px) 58vw, 100vw" position={position} className="!absolute inset-0" />
      <span className={`absolute bottom-0 left-0 block max-w-[85%] rounded-tr-[1.75rem] px-6 pt-5 pb-6 lg:px-8 lg:pt-6 lg:pb-7 ${tab}`}>
        <span className="font-display block text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-none">{title}</span>
        <span className="mt-3 flex items-center gap-2 font-bold">
          {cta} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
}

/** One page of a wall calendar, pinned at the top. */
function Page({ date, label, strong = false }: { date: CalendarDay; label: string; strong?: boolean }) {
  return (
    <li>
      <p className={`rounded-2xl text-center leading-none ${strong ? 'bg-field text-on-field' : 'bg-paper text-ink'}`}>
        <span className="block rounded-t-2xl bg-scene-2 py-2.5 font-bold text-on-scene">{date.month}</span>
        <span className="font-display block pt-5 text-[clamp(3.75rem,2.5rem+3.6vw,6rem)] tabular-nums">{date.day}</span>
        <span className="block pt-2 pb-5 text-lg font-bold">{date.weekday}</span>
      </p>
      <p className="mt-3 text-center text-lg leading-tight font-bold">{label}</p>
    </li>
  );
}
