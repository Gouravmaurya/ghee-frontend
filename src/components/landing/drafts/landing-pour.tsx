import Link from 'next/link';
import { CartBar } from '@/components/cart-bar';
import { Photo } from '@/components/photo';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { DELIVERY, DISHES, FAQ, NEVER, PhotoCredits, STEPS, deliveryLine } from './content';
import { LevelChooser } from './level-chooser';
import { loadLanding, NothingOnSale } from './load';
import { Loupe } from './loupe';
import { ScrollVars } from './scroll-vars';
import { TempDial } from './temp-dial';
import './drafts.css';

/**
 * Draft B, "Pour" (/v12). The page is the ghee: lit through molten gold, the
 * headline fills like a jar, and the jar you buy fills as you choose it. The
 * drip and fills are CSS; a WebGL pour can replace the hero drip later without
 * touching anything else.
 */
const HEAD = 'f-instrument text-[clamp(2.8rem,1.6rem+3.8vw,5.5rem)] leading-[0.98] italic text-balance';
const DRIPS = [
  { x: 9, d: 0 },
  { x: 31, d: 1.1 },
  { x: 58, d: 0.5 },
  { x: 77, d: 1.7 },
];

export async function LandingPour() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, freeAt, shipping, settings } = data;

  return (
    <div data-theme="pour" className="f-inter flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="bg-act px-4 py-2.5 text-center text-[0.8125rem] font-medium text-on-act">
        {deliveryLine(freeAt, shipping.flatShippingPaise)} · Poured and packed in Jodhpur
      </p>
      <SiteHeader centered wordmark="/brand/wordmark-text-ink.png" />

      <main>
        {/* ── The pour ── */}
        <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[radial-gradient(120%_80%_at_75%_100%,#fff0c8_0,#fff_60%)]">
          <svg aria-hidden viewBox="0 0 1440 170" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-[clamp(5rem,11vw,10rem)] w-full">
            <defs>
              <linearGradient id="pour-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f7b21a" />
                <stop offset="1" stopColor="#e08a00" />
              </linearGradient>
            </defs>
            <path
              fill="url(#pour-gold)"
              d="M0 0H1440V52C1380 52 1356 64 1340 92 1326 118 1296 118 1288 90 1276 52 1228 50 1160 54 1120 56 1110 80 1108 130 1106 164 1084 164 1080 130 1074 74 1040 60 930 62 860 64 842 74 834 100 822 140 792 140 786 100 776 60 700 56 600 60 520 62 474 70 466 108 460 150 432 150 428 108 422 66 330 60 250 64 170 68 150 82 140 120 132 152 104 152 100 116 92 72 60 62 0 62Z"
            />
          </svg>
          {DRIPS.map((d) => (
            <span key={d.x} aria-hidden className="drop absolute top-[clamp(4rem,9vw,8.5rem)] -z-10 size-4" style={{ left: `${d.x}%`, '--d': `${d.d}s` } as React.CSSProperties} />
          ))}

          <div className="frame grid gap-10 pt-[clamp(8rem,16vw,13rem)] pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
            <div className="lg:col-span-7">
              <p className="inline-flex rounded-full border border-act/60 px-4 py-1.5 text-sm font-medium text-gold-text">Bilona ghee · Jodhpur</p>
              <h1 id="hero-heading" className="gold-fill f-instrument mt-6 text-[clamp(5rem,2.5rem+9vw,11rem)] leading-[0.86] italic">
                Poured slow.
              </h1>
              <p className="mt-7 max-w-[40ch] text-xl leading-relaxed">
                Curd set overnight, churned by hand, cooked on a low flame until it turns gold. Then poured warm into glass.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="#shop" className="inline-flex h-14 items-center rounded-full bg-ink px-8 text-lg font-semibold text-paper hover:opacity-90">
                  Fill my jar · from {formatPrice(smallest.pricePaise)}
                </Link>
                <Link href="#process" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
                  Look through the glass
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:col-span-5">
              <div aria-hidden className="absolute -inset-[20%] -z-10 bg-[radial-gradient(closest-side,rgb(255_194_61/0.55),transparent)]" />
              <Photo
                photo={smallest.photo ?? PHOTOS.jar500}
                sizes="(min-width: 1024px) 34vw, 90vw"
                priority
                grade={false}
                className="aspect-square w-full [mask-image:radial-gradient(closest-side,#000_78%,transparent)]"
                imgClassName="object-contain"
              />
            </div>
          </div>
        </section>

        {/* ── Fill your jar ── */}
        <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-24 bg-paper-2 py-[clamp(4rem,9vw,8rem)]">
          <div className="frame">
            <h2 id="shop-heading" className={`${HEAD} mb-12`}>
              Fill your jar
            </h2>
            <LevelChooser products={jars} freeAt={freeAt} />
          </div>
        </section>

        {/* ── Temperature dial ── */}
        <section aria-labelledby="temp-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="temp-heading" className={`${HEAD} mb-12 max-w-[16ch]`}>
            Grain in winter, gold in summer
          </h2>
          <TempDial />
        </section>

        {/* ── Reduction ── */}
        <section data-progress aria-labelledby="reduce-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 id="reduce-heading" className={HEAD}>
                A lot goes into a little
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg text-ink-muted">
                Milk becomes curd, curd gives up its butter, and the butter cooks down to ghee. By the end, a bucketful of milk fits in your hand.
              </p>
              <p className="mt-10 f-instrument text-[clamp(3.5rem,2.5rem+3vw,6rem)] leading-none italic">About 25 litres</p>
              <p className="text-lg text-ink-muted">of milk for one litre of ghee</p>
              <p className="mt-3 text-sm text-ink-muted">Ratio to be confirmed by the owner before launch.</p>
            </div>
            <div className="flex h-[26rem] items-end justify-center gap-6 lg:col-span-5 lg:col-start-8" aria-hidden>
              <div className="curd-col h-full w-28 origin-bottom rounded-t-[3rem] bg-[linear-gradient(180deg,#fffdf6,#f4ecd8)] shadow-[inset_0_0_0_2px_#efe2c4]" />
              <div className="h-[14%] w-20 rounded-[0.6rem_0.6rem_1rem_1rem] border-t-[6px] border-[#c99532] bg-[linear-gradient(180deg,#ffd45e,#e08a00)]" />
            </div>
          </div>
        </section>

        {/* ── Through the glass ── */}
        <section id="process" aria-labelledby="process-heading" className="mt-[clamp(5rem,10vw,9rem)] scroll-mt-24 bg-scene py-[clamp(4rem,9vw,8rem)] text-on-scene">
          <div className="frame">
            <h2 id="process-heading" className={HEAD}>
              Through the glass
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg text-on-scene-muted">Move over a photograph to look closer: two days, in four steps.</p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <article key={s.en} data-reveal style={{ '--i': i } as React.CSSProperties}>
                  <Loupe photo={s.photo} sizes="(min-width: 640px) 45vw, 92vw" className="aspect-[4/3] w-full cursor-crosshair rounded-[1.5rem]" lensClassName="ring-4 ring-[#ffc23d] sepia-[.35]" size={180} />
                  <p className="mt-5 text-sm text-on-scene-muted">{s.when}</p>
                  <h3 className="f-instrument mt-1 text-4xl italic">{s.title}</h3>
                  <p className="mt-2 max-w-[44ch] text-on-scene-muted">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── A drop on every dish ── */}
        <section aria-labelledby="kitchen-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="kitchen-heading" className={HEAD}>
            A drop on everything
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DISHES.map((d, i) => (
              <li key={d.name} data-reveal style={{ '--i': i } as React.CSSProperties}>
                <div className="relative">
                  <Photo photo={d.photo} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw" className="aspect-[4/5] w-full rounded-full" />
                  <span aria-hidden className="dish-drop absolute top-[38%] left-1/2 -ml-3 h-8 w-6" />
                  <span aria-hidden className="ripple absolute top-[42%] left-1/2 -ml-12 size-24 rounded-full border-4 border-[#ffc23d]" />
                </div>
                <h3 className="f-instrument mt-5 text-3xl italic">{d.name}</h3>
                <p className="mt-1 text-ink-muted">{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Clarified list ── */}
        <section aria-labelledby="label-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#ffd45e,#f2a007)] px-8 py-14 text-on-act sm:px-14 lg:py-20">
            <p className="font-medium">What is in it</p>
            <h2 id="label-heading" className="f-instrument mt-4 text-[clamp(4rem,2rem+8vw,10rem)] leading-[0.9] italic">
              Butter.
            </h2>
            <p className="mt-6 max-w-[46ch] text-lg">
              Cultured cow’s milk butter, cooked until it is clear. That is the whole list. Never in it: {NEVER.join(', ').toLowerCase()}.
            </p>
            <div aria-hidden className="cloud absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#fffaf0,#f7ecd0_60%,#efdcae)]" />
          </div>
        </section>

        {/* ── Packed to arrive ── */}
        <section aria-labelledby="delivery-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div data-reveal className="relative mx-auto aspect-square w-[min(24rem,80vw)] lg:col-span-5" aria-hidden>
              <div className="wrap-layer absolute inset-0 rounded-[1.5rem] bg-[#d9b98a]" style={{ '--i': 2 } as React.CSSProperties} />
              <div className="wrap-layer bubble absolute inset-[8%] rounded-[1.2rem]" style={{ '--i': 1 } as React.CSSProperties} />
              <Photo photo={smallest.photo ?? PHOTOS.jar500} sizes="20rem" grade={false} className="absolute inset-[16%] rounded-xl bg-studio" imgClassName="object-contain" />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 id="delivery-heading" className={HEAD}>
                Glass, packed to arrive whole
              </h2>
              <dl className="mt-10 space-y-6">
                {DELIVERY.map((d) => (
                  <div key={d.term}>
                    <dt className="text-xl font-semibold">{d.term}</dt>
                    <dd className="mt-1 text-ink-muted">{d.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Questions ── */}
        <section aria-labelledby="faq-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="faq-heading" className={`${HEAD} lg:col-span-4`}>
              Questions
            </h2>
            <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
              {FAQ.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium">
                    {f.q}
                    <span aria-hidden className="size-3 rounded-full bg-act transition-transform group-open:scale-150" />
                  </summary>
                  <p className="pb-6 text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          {settings.supportEmail && <p className="mt-6 text-ink-muted">Or write to {settings.supportEmail}.</p>}
        </section>

        {/* ── The last drop ── */}
        <section aria-labelledby="closing-heading" className="pt-[clamp(5rem,10vw,9rem)]">
          <div className="relative overflow-hidden bg-scene px-6 pt-10 pb-[clamp(4rem,8vw,7rem)] text-center text-on-scene">
            <div aria-hidden className="mx-auto h-24 w-1.5 rounded-b-full bg-[linear-gradient(#e08a00,#ffc23d)]" />
            <span aria-hidden className="last-drop mx-auto block h-7 w-5" />
            <h2 id="closing-heading" className="f-instrument mx-auto mt-6 max-w-[14ch] text-[clamp(3rem,1.6rem+5vw,6.5rem)] leading-[0.95] italic">
              The last drop is yours.
            </h2>
            <Link href="#shop" className="mt-10 inline-flex h-14 items-center rounded-full bg-act px-9 text-lg font-semibold text-on-act hover:opacity-90">
              Fill my jar · from {formatPrice(smallest.pricePaise)}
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
