import Link from 'next/link';
import { CartBar } from '@/components/cart-bar';
import { PincodeCheck } from '@/components/pincode-check';
import { Photo } from '@/components/photo';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { formatPrice } from '@/lib/pricing';
import { PHOTOS } from '@/lib/photos';
import { DELIVERY, DISHES, FAQ, NEVER, PhotoCredits, STEPS, deliveryLine } from './content';
import { JarOrder } from './jar-order';
import { loadLanding, NothingOnSale } from './load';
import { ChurnScene, FlameScene, FortScene, HerdScene, JarScene, MatkaScene, Plate, RoadScene } from './phad-art';
import { ScrollVars } from './scroll-vars';
import './drafts.css';

/**
 * Draft C, "The Painted Scroll" (/v13). Rajasthan has told its stories on
 * long painted cloth scrolls, phad, for centuries; Rajghar's story becomes a
 * new one, travelled sideways. The scenes are drawn stand-ins for a painting
 * commissioned from a phad artist, at the same crops.
 */
const HEAD = 'f-yatra text-[clamp(2.3rem,1.5rem+2.8vw,4.25rem)] leading-[1.05] text-balance';

const PANELS = [
  { Art: HerdScene, title: 'The herd at dawn', hi: 'गाय', body: 'It starts with cows near Jodhpur and their morning milk, boiled and cooled the same day.' },
  { Art: MatkaScene, title: STEPS[0].title, hi: STEPS[0].hi, body: STEPS[0].body },
  { Art: ChurnScene, title: STEPS[1].title, hi: STEPS[1].hi, body: STEPS[1].body },
  { Art: FlameScene, title: STEPS[2].title, hi: STEPS[2].hi, body: STEPS[2].body },
  { Art: JarScene, title: STEPS[3].title, hi: STEPS[3].hi, body: STEPS[3].body, photo: true },
];

function Cartouche({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-block border-[3px] border-[#f2c14a] bg-act px-4 py-1.5 text-on-act ${className}`}>{children}</span>;
}

export async function LandingPhad() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, freeAt, shipping } = data;

  return (
    <div data-theme="phad" className="f-martel flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="bg-act px-4 py-2.5 text-center text-[0.8125rem] text-on-act">
        {deliveryLine(freeAt, shipping.flatShippingPaise)} · Sent from Jodhpur, Rajasthan
      </p>
      <SiteHeader centered wordmark="/brand/wordmark-text-maroon.png" />

      <main>
        {/* ── The scroll unrolls ── */}
        <section aria-labelledby="hero-heading" className="px-2 py-6 sm:px-4 sm:py-10">
          <div className="relative mx-auto flex max-w-[90rem] items-stretch">
            <div className="phad-rod phad-rod-l z-10 w-4 shrink-0 sm:w-7" aria-hidden />
            <div className="phad-cloth relative flex-1 border-[6px] border-act bg-paper-2 p-3 sm:p-5">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="order-2 px-3 pb-6 lg:order-1 lg:col-span-5 lg:px-8 lg:pb-0">
                  <Cartouche className="f-yatra text-2xl">राजघर · Rajghar</Cartouche>
                  <h1 id="hero-heading" className="f-yatra mt-6 text-[clamp(2.8rem,1.6rem+4vw,5.5rem)] leading-[1.02]">
                    A ghee told the old way.
                  </h1>
                  <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-muted">
                    For centuries Rajasthan has told its stories on long painted scrolls called phad. This is ours: from the herd at dawn to the jar at your door.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href="#shop" className="inline-flex h-14 items-center bg-act px-8 text-lg font-semibold text-on-act shadow-[4px_4px_0_#1a0d08] hover:opacity-90">
                      Choose your jar · from {formatPrice(smallest.pricePaise)}
                    </Link>
                    <Link href="#process" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                      Unroll the story
                    </Link>
                  </div>
                </div>
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <FortScene />
                </div>
              </div>
            </div>
            <div className="phad-rod phad-rod-r z-10 w-4 shrink-0 sm:w-7" aria-hidden />
          </div>
        </section>

        {/* ── The painted journey: pinned and sideways on desktop, a swipe on phones ── */}
        <section
          id="process"
          data-progress="pin"
          aria-labelledby="process-heading"
          className="phad-pin scroll-mt-24 bg-scene text-on-scene"
          style={{ '--n': PANELS.length } as React.CSSProperties}
        >
          <div className="phad-sticky py-[clamp(3rem,6vw,5rem)]">
            <div className="frame flex flex-wrap items-end justify-between gap-4">
              <h2 id="process-heading" className={HEAD}>
                Two days, painted
              </h2>
              <div className="flex w-[min(20rem,100%)] items-center gap-0" aria-hidden>
                <span className="phad-rod h-8 w-3" />
                <span className="relative h-5 flex-1 bg-on-scene/15">
                  <span className="phad-progress absolute inset-y-0 left-0 bg-[#f2c14a]" />
                </span>
                <span className="phad-rod h-8 w-3" />
              </div>
            </div>
            <ol className="phad-track mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,5vw)] pb-4 lg:gap-8">
              {PANELS.map((p, i) => (
                <li key={p.title} className="w-[85vw] shrink-0 snap-center sm:w-[60vw] lg:w-[62vw]">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-8">
                    <div className="relative" data-reveal={p.photo ? true : undefined}>
                      <p.Art />
                      {p.photo && (
                        <div className="phad-photo absolute inset-[3.5%] overflow-hidden">
                          <Photo photo={smallest.photo ?? PHOTOS.jar500} sizes="40vw" grade={false} className="size-full bg-studio" imgClassName="object-contain" />
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-on-scene-muted">Panel {i + 1} of {PANELS.length}</p>
                      <p lang="hi" className="f-yatra mt-2 text-5xl text-[#f2c14a]">
                        {p.hi}
                      </p>
                      <h3 className="f-yatra mt-2 text-3xl">{p.title}</h3>
                      <p className="mt-3 max-w-[38ch] text-on-scene-muted">{p.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="frame mt-2 text-sm text-on-scene-muted lg:hidden">Swipe along the scroll.</p>
          </div>
        </section>

        {/* ── The hatti: a painted shop counter ── */}
        <section id="shop" aria-labelledby="shop-heading" className="frame scroll-mt-24 pt-[clamp(5rem,10vw,9rem)]">
          <div className="overflow-hidden border-[6px] border-act bg-paper-2">
            <div className="phad-awning h-14" aria-hidden />
            <div className="grid gap-10 p-5 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="shop-heading" className={HEAD}>
                  At the hatti
                </h2>
                <p className="mt-4 text-ink-muted">The counter of a Marwari shop: two jars on the shelf, the same ghee in each.</p>
                <div className="mt-8 flex items-end gap-4 border-b-[10px] border-[#8a2412] pb-1">
                  {jars.map((j) => (
                    <Photo
                      key={j.id}
                      photo={j.photo ?? PHOTOS.jar500}
                      sizes="12rem"
                      grade={false}
                      className={`${(j.volumeMl ?? 0) >= 1000 ? 'w-[52%]' : 'w-[42%]'} aspect-square`}
                      imgClassName="object-contain object-bottom"
                    />
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <JarOrder products={jars} freeAt={freeAt} name="phad-size" display="f-yatra" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Never in it ── */}
        <section aria-labelledby="never-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <h2 id="never-heading" className={`${HEAD} lg:col-span-5`}>
              One ingredient, and a list of what stays out
            </h2>
            <ul className="flex flex-wrap gap-3 lg:col-span-6 lg:col-start-7">
              {NEVER.map((n, i) => (
                <li key={n} data-reveal style={{ '--i': i } as React.CSSProperties} className="border-2 border-ink bg-paper-2 px-4 py-2 text-lg line-through decoration-act decoration-[3px]">
                  {n}
                </li>
              ))}
              <li data-reveal className="bg-ink px-4 py-2 text-lg font-semibold text-paper">Only cultured cow’s milk butter</li>
            </ul>
          </div>
        </section>

        {/* ── The road to your door ── */}
        <section aria-labelledby="road-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="border-[6px] border-act lg:col-span-7">
              <RoadScene />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 id="road-heading" className={HEAD}>
                From the fort to your door
              </h2>
              <dl className="mt-8 space-y-5">
                {DELIVERY.map((d) => (
                  <div key={d.term}>
                    <dt className="f-yatra text-xl">{d.term}</dt>
                    <dd className="text-ink-muted">{d.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-2 border-ink bg-paper-2 p-4 pb-2">
                <PincodeCheck />
              </div>
            </div>
          </div>
        </section>

        {/* ── The feast panel ── */}
        <section aria-labelledby="feast-heading" className="mt-[clamp(5rem,10vw,9rem)] bg-field py-[clamp(4rem,8vw,7rem)] text-on-field">
          <div className="frame">
            <h2 id="feast-heading" className={HEAD}>
              The feast
            </h2>
            <p className="mt-4 max-w-[44ch]">Tap a plate to see the dish.</p>
            <ul className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {DISHES.map((d) => (
                <li key={d.name}>
                  <button type="button" className="group relative block aspect-square w-full overflow-hidden rounded-full focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink" aria-label={`${d.name}: show the photograph`}>
                    <Plate dish={d.name} />
                    <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100">
                      <Photo photo={d.photo} sizes="(min-width: 1024px) 22vw, 45vw" className="size-full" />
                    </span>
                  </button>
                  <p lang="hi" className="f-yatra mt-4 text-center text-3xl">
                    {d.hi}
                  </p>
                  <p className="text-center font-semibold">{d.name}</p>
                  <p className="mt-1 text-center text-sm">{d.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── On the reverse: the questions ── */}
        <section aria-labelledby="faq-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="faq-heading" className={HEAD}>
                On the back of the scroll
              </h2>
              <p className="mt-4 text-ink-muted">The plain answers, written on the reverse.</p>
            </div>
            <div className="space-y-3 lg:col-span-7 lg:col-start-6">
              {FAQ.map((f) => (
                <details key={f.q} className="group border-2 border-ink bg-paper-2 px-5">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold">
                    {f.q}
                    <span aria-hidden className="f-yatra text-2xl text-act transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Rolled up ── */}
        <section aria-labelledby="closing-heading" className="frame pt-[clamp(5rem,10vw,9rem)] pb-10 text-center">
          <div className="mx-auto flex max-w-xl items-center" aria-hidden>
            <span className="phad-rod h-24 w-6" />
            <span className="h-20 flex-1 border-y-[6px] border-act bg-[repeating-linear-gradient(90deg,#f8eeda_0_14px,#efe0bd_14px_18px)]" />
            <span className="phad-rod h-24 w-6" />
          </div>
          <h2 id="closing-heading" className="f-yatra mx-auto mt-10 max-w-[16ch] text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-[1.02]">
            The story ends in your kitchen.
          </h2>
          <Link href="#shop" className="mt-8 inline-flex h-14 items-center bg-act px-9 text-lg font-semibold text-on-act shadow-[4px_4px_0_#1a0d08] hover:opacity-90">
            Choose your jar · from {formatPrice(smallest.pricePaise)}
          </Link>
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
