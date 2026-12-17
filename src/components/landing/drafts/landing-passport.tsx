import Link from 'next/link';
import { CartBar } from '@/components/cart-bar';
import { Photo } from '@/components/photo';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { DISHES, FAQ, NEVER, PhotoCredits, STEPS, deliveryLine } from './content';
import { loadLanding, NothingOnSale } from './load';
import { Loupe } from './loupe';
import { PassportLookup } from './passport-lookup';
import { ScaleConfigurator } from './scale-configurator';
import { ScrollVars } from './scroll-vars';
import './drafts.css';

/**
 * Draft D, "Batch Passport" (/v14). A jar of ghee treated like a fine watch:
 * one family of type doing all the work through scale, the jar taken apart
 * like a movement, and every batch with a passport. Warmth comes from the
 * photographs; trust from the precision.
 */
const HEAD = 'text-[clamp(2.4rem,1.4rem+3.4vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-balance';

/* The process on one clock, in hours from the milk going on: typical, per the owner's two-day process. */
const SPAN = 28;
const RULER = [
  { ...STEPS[0], from: 0, to: 13 },
  { ...STEPS[1], from: 12, to: 15 },
  { ...STEPS[2], from: 16, to: 21 },
  { ...STEPS[3], from: 21, to: 23 },
];
const TICKS = [
  { h: 0, label: '6 pm, day one' },
  { h: 6, label: 'Midnight' },
  { h: 12, label: '6 am' },
  { h: 18, label: 'Noon' },
  { h: 24, label: '6 pm, day two' },
];

export async function LandingPassport() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, largest, freeAt, shipping } = data;
  const jarPhoto = smallest.photo ?? PHOTOS.jar500;

  const SPEC = [
    ['Ingredient', 'Cultured cow’s milk butter. Nothing else.'],
    ['Method', 'Bilona: curd set overnight, churned by hand, cooked on a low flame'],
    ['Made in', 'Jodhpur, Rajasthan, in small batches'],
    ['Pack', `Glass jar with a food-grade lid · ${jars.map((j) => j.size).join(' or ')}`],
    ['Keeps', 'Nine months unopened; three months open, with a dry spoon'],
    ['Store', 'At room temperature. It grains in winter and loosens in summer'],
    ['Never added', NEVER.join(', ')],
    ['Lab report', 'Published here when it is in'],
  ];

  return (
    <div data-theme="passport" className="f-inter flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="bg-ink px-4 py-2.5 text-center text-[0.8125rem] text-paper">
        {deliveryLine(freeAt, shipping.flatShippingPaise)}
        <span className="opacity-60"> · Every jar carries its batch number</span>
      </p>
      <SiteHeader centered wordmark="/brand/wordmark-text-ink.png" />

      <main>
        {/* ── Batch, exploded ── */}
        <section data-progress aria-labelledby="hero-heading" className="frame grid gap-12 pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(3rem,6vw,5rem)] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-ink-muted">Rajghar bilona ghee · Jodhpur</p>
            <h1 id="hero-heading" className="mt-4 text-[clamp(5rem,2rem+11vw,12rem)] leading-[0.82] font-extrabold tracking-[-0.06em]">
              Batch
              <br />
              047<span className="text-gold-text">.</span>
            </h1>
            <p className="mt-8 max-w-[34ch] text-xl font-light leading-snug">
              Churned by hand on 12 December in Jodhpur. Fifty jars filled, each one with this number on its label.
            </p>
            <p className="mt-2 text-sm text-ink-muted">Sample batch for this preview.</p>
            <div className="mt-8 max-w-md">
              <PassportLookup />
            </div>
            <Link href="#shop" className="mt-6 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
              Choose your jar · from {formatPrice(smallest.pricePaise)}
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6" aria-hidden>
            <div className="explode relative aspect-square w-[68%]">
              <div className="ex-body absolute inset-0">
                <Photo photo={jarPhoto} sizes="(min-width: 1024px) 40vw, 90vw" priority grade={false} className="size-full" imgClassName="object-contain" />
              </div>
              <div className="ex-seal absolute top-[19%] left-[21%] h-[1.5%] w-[58%] rounded-full bg-[#d9c48a]" />
              <div className="ex-lid absolute inset-0">
                <Photo photo={jarPhoto} sizes="(min-width: 1024px) 40vw, 90vw" grade={false} className="size-full" imgClassName="object-contain" />
              </div>
            </div>
            {[
              { top: '8%', text: 'Gold lid, heat-sealed' },
              { top: '17%', text: 'Inner seal' },
              { top: '48%', text: 'Glass, batch-dated label' },
              { top: '80%', text: 'Danedar ghee, one ingredient' },
            ].map((l) => (
              <p key={l.text} className="ex-label absolute right-0 flex w-[30%] items-center gap-2 text-sm font-medium" style={{ top: l.top }}>
                <span className="h-px flex-1 bg-ink" />
                <span className="w-max max-w-[9rem] text-right">{l.text}</span>
              </p>
            ))}
          </div>
        </section>

        {/* ── The process, to scale ── */}
        <section id="process" aria-labelledby="process-heading" className="scroll-mt-24 bg-scene py-[clamp(4rem,8vw,7rem)] text-on-scene">
          <div className="frame">
            <h2 id="process-heading" className={HEAD}>
              One evening to the next dusk, to scale
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-on-scene-muted">The long night is long and the filling is short. Typical hours for one batch.</p>
            <div className="mt-14">
              <div className="relative h-8 text-sm text-on-scene-muted">
                {TICKS.map((t) => (
                  <span key={t.h} className={`absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full ${t.h % 12 ? 'hidden sm:block' : ''}`} style={{ left: `${(t.h / SPAN) * 100}%` }}>
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="relative h-3 bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_calc(100%/28))] opacity-50" />
              <ol className="mt-6 space-y-5">
                {RULER.map((r, i) => (
                  <li key={r.en} data-reveal style={{ '--i': i } as React.CSSProperties}>
                    <div className="relative h-11 rounded-sm bg-on-scene/5">
                      <div
                        className="ruler-bar absolute inset-y-0 rounded-sm bg-on-scene"
                        style={{ left: `${(r.from / SPAN) * 100}%`, width: `${((r.to - r.from) / SPAN) * 100}%` }}
                      />
                    </div>
                    <p className="mt-2 flex flex-wrap items-baseline gap-x-4">
                      <span className="text-xl font-semibold">{r.title}</span>
                      <span className="text-glow tabular-nums">{r.to - r.from} h</span>
                      <span className="text-on-scene-muted">{r.body}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Grain loupe ── */}
        <section aria-labelledby="grain-heading" className="frame grid gap-12 pt-[clamp(5rem,10vw,9rem)] lg:grid-cols-12 lg:items-center">
          <Loupe
            photo={jarPhoto}
            sizes="(min-width: 1024px) 50vw, 92vw"
            zoom={3.2}
            size={170}
            grade={false}
            className="aspect-square cursor-zoom-in rounded-2xl bg-studio lg:col-span-6"
            imgClassName="object-contain"
            lensClassName="ring-[3px] ring-ink"
          />
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="grain-heading" className={HEAD}>
              Look at the grain
            </h2>
            <p className="mt-6 max-w-[40ch] text-lg text-ink-muted">
              Move over the jar. That texture is danedar: the grain slow-cooked ghee forms as it cools. Factory ghee rarely has it.
            </p>
          </div>
        </section>

        {/* ── Specification ── */}
        <section aria-labelledby="spec-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="spec-heading" className={`${HEAD} lg:col-span-4`}>
              Specification
            </h2>
            <dl className="border-t-[1.5px] border-ink lg:col-span-8">
              {SPEC.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── To-scale configurator ── */}
        <section id="shop" aria-labelledby="shop-heading" className="frame scroll-mt-24 pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="shop-heading" className={`${HEAD} mb-12`}>
            Two sizes, at their true size
          </h2>
          <ScaleConfigurator products={jars} freeAt={freeAt} />
        </section>

        {/* ── Index of uses ── */}
        <section aria-labelledby="uses-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="uses-heading" className={HEAD}>
            Index of uses
          </h2>
          <ul className="mt-10 border-t-[1.5px] border-ink">
            {DISHES.map((d, i) => (
              <li key={d.name} data-reveal style={{ '--i': i } as React.CSSProperties} className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-5 border-b border-ink/15 py-5 sm:grid-cols-[7rem_minmax(0,1fr)_auto]">
                <Photo photo={d.photo} sizes="7rem" className="aspect-square w-full rounded-lg" />
                <div>
                  <p className="text-[clamp(1.75rem,1.3rem+1.4vw,2.75rem)] leading-none font-extrabold tracking-tight">{d.name}</p>
                  <p className="mt-2 text-ink-muted">{d.body}</p>
                </div>
                <p className="col-span-2 text-sm font-medium text-gold-text sm:col-span-1 sm:text-right">{d.spoons}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Seasons ── */}
        <section aria-labelledby="seasons-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="seasons-heading" className={`${HEAD} sr-only`}>
            Winter and summer
          </h2>
          <div className="grid overflow-hidden rounded-2xl sm:grid-cols-2">
            <div className="bg-paper-2 p-8 sm:p-12">
              <p className="text-ink-muted">December</p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight">Firm, grainy</p>
              <p className="mt-4 max-w-[34ch] text-ink-muted">Sets solid with a fine grain. Scoop with a dry spoon; it melts the moment it meets hot food.</p>
            </div>
            <div className="bg-[linear-gradient(160deg,#ffd45e,#f2a007)] p-8 sm:p-12">
              <p className="opacity-70">May</p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight">Loose, gold</p>
              <p className="mt-4 max-w-[34ch]">Can turn fully liquid in a hot kitchen. Same ghee, same batch. Real ghee does both.</p>
            </div>
          </div>
        </section>

        {/* ── Questions ── */}
        <section aria-labelledby="faq-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="faq-heading" className={`${HEAD} lg:col-span-4`}>
              Questions
            </h2>
            <div className="border-t-[1.5px] border-ink lg:col-span-8">
              {FAQ.map((f) => (
                <details key={f.q} className="group border-b border-ink/15">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium">
                    {f.q}
                    <span aria-hidden className="text-2xl font-light transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Settle ── */}
        <section aria-labelledby="closing-heading" className="mt-[clamp(5rem,10vw,9rem)] bg-scene py-[clamp(4rem,8vw,7rem)] text-on-scene">
          <div className="frame grid gap-10 lg:grid-cols-12 lg:items-center">
            <div data-reveal className="settle mx-auto w-[min(22rem,70vw)] lg:col-span-4">
              <Photo photo={largest.photo ?? jarPhoto} sizes="22rem" grade={false} className="aspect-square w-full rounded-full bg-studio" imgClassName="object-contain" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 id="closing-heading" className="text-[clamp(2.8rem,1.4rem+4.6vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
                Your jar, your batch number.
              </h2>
              <p className="mt-5 max-w-[40ch] text-lg text-on-scene-muted">Order today and it comes from the batch on the stove now.</p>
              <Link href="#shop" className="mt-8 inline-flex h-14 items-center rounded-lg bg-glow px-8 text-lg font-medium text-scene hover:opacity-90">
                Choose your jar · from {formatPrice(smallest.pricePaise)}
              </Link>
            </div>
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
