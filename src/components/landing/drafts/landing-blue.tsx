import Link from 'next/link';
import { CartBar } from '@/components/cart-bar';
import { PincodeCheck } from '@/components/pincode-check';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { formatPrice } from '@/lib/pricing';
import { ChurnHero } from './churn-hero';
import { DELIVERY, DISHES, FAQ, NEVER, PhotoCredits, STEPS, deliveryLine } from './content';
import { loadLanding, NothingOnSale } from './load';
import { ScrollVars } from './scroll-vars';
import { SealJar } from './seal-jar';
import { Thali } from './thali';
import './drafts.css';

/**
 * Draft E, "Churn the Blue City" (/v15). The only ghee page that lets you make
 * it: the hero is a churn you spin. Set against Jodhpur's blue, which no food
 * brand in India owns. Play never stands between anyone and buying.
 */
const HEAD = 'f-dmserif text-[clamp(2.4rem,1.5rem+3vw,4.5rem)] leading-[1.02] text-balance';
const ROOFS = ['#5b86d6', '#88a9e6', '#2f5fb8', '#a9c3ee'];
const LANE = 'M20 60 C140 60 140 180 260 180 S420 60 540 80 S700 220 820 200 S960 120 1000 140';

export async function LandingBlue() {
  const data = await loadLanding();
  if (!data) return <NothingOnSale />;
  const { jars, smallest, freeAt, shipping } = data;

  return (
    <div data-theme="blue" className="f-archivo flex min-h-dvh flex-col bg-paper text-[1.0625rem] text-ink">
      <p className="bg-act px-4 py-2.5 text-center text-[0.8125rem] font-medium text-on-act">
        {deliveryLine(freeAt, shipping.flatShippingPaise)} · From the blue city, Jodhpur
      </p>
      <SiteHeader centered wordmark="/brand/wordmark-text-ink.png" />

      <main>
        <ChurnHero fromPrice={formatPrice(smallest.pricePaise)} />

        {/* ── Rooftop descent: the four steps, one per roof ── */}
        <section id="process" data-progress aria-labelledby="process-heading" className="scroll-mt-24 bg-[linear-gradient(#1d3d86,#2f5fb8_60%,#eaf0fa)] pt-[clamp(4rem,8vw,7rem)] text-on-scene">
          <div className="frame">
            <h2 id="process-heading" className={HEAD}>
              Down through the city, step by step
            </h2>
          </div>
          <ol className="frame mt-14 grid grid-cols-1 items-end gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.en} className="roof" style={{ '--k': [30, -20, 45, -10][i] } as React.CSSProperties}>
                <div className="rounded-t-lg bg-[#152e68]/60 px-5 pt-5 pb-4">
                  <p className="text-sm text-on-scene-muted">{s.when}</p>
                  <p lang="hi" className="f-dmserif mt-1 text-4xl text-glow">
                    {s.hi}
                  </p>
                  <h3 className="f-dmserif mt-1 text-2xl">{s.title}</h3>
                  <p className="mt-2 text-on-scene/80">{s.body}</p>
                </div>
                <div className="relative h-28 lg:h-[var(--h)]" style={{ "--h": `${[11, 15, 9, 13][i]}rem`, background: ROOFS[i] } as React.CSSProperties} aria-hidden>
                  <span className="absolute top-6 left-[18%] h-12 w-[18%] rounded-t-full bg-[#1d3d86]" />
                  <span className="absolute top-6 right-[18%] h-12 w-[18%] rounded-t-full bg-[#1d3d86]" />
                  <span className="absolute bottom-0 left-1/2 h-16 w-[22%] -translate-x-1/2 rounded-t-full bg-[#0f1e44]" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── The thali ── */}
        <section aria-labelledby="thali-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="thali-heading" className={HEAD}>
            Tap a katori
          </h2>
          <p className="mt-4 mb-12 max-w-[44ch] text-lg text-ink-muted">A spoon of ghee goes into each one. Here is where, and how much.</p>
          <Thali dishes={DISHES} />
        </section>

        {/* ── Seal your jar ── */}
        <section id="shop" aria-labelledby="shop-heading" className="mt-[clamp(5rem,10vw,9rem)] scroll-mt-24 bg-paper-2 py-[clamp(4rem,8vw,7rem)]">
          <div className="frame">
            <h2 id="shop-heading" className={`${HEAD} mb-12`}>
              Seal your jar
            </h2>
            <SealJar products={jars} freeAt={freeAt} />
          </div>
        </section>

        {/* ── Thrown out of the pot ── */}
        <section aria-labelledby="never-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 id="never-heading" className={HEAD}>
                Thrown out of the pot
              </h2>
              <p className="mt-5 text-lg text-ink-muted">One thing stays in: cultured cow’s milk butter. These never get near it.</p>
            </div>
            <div data-reveal className="relative h-[22rem] lg:col-span-6 lg:col-start-7" aria-label={`Never in it: ${NEVER.join(', ')}`} role="img">
              <div className="absolute bottom-0 left-1/2 h-32 w-48 -translate-x-1/2 rounded-[45%_45%_50%_50%] bg-[#d9692a] shadow-[inset_0_-1rem_0_#c05520]" />
              <div className="absolute bottom-[7.2rem] left-1/2 h-6 w-32 -translate-x-1/2 rounded-full bg-[#ffd04a]" />
              {NEVER.map((n, i) => (
                <span
                  key={n}
                  className="flung absolute bottom-24 left-1/2 rounded-full border-2 border-ink bg-paper-2 px-4 py-2 font-semibold whitespace-nowrap line-through decoration-act decoration-2"
                  style={{ '--tx': `${[-150, 40, -60, 120, -170][i]}%`, '--ty': `${[-15, -9, -3, -14, -6][i]}rem`, '--r': `${[-14, 10, -6, 16, 8][i]}deg`, '--i': i } as React.CSSProperties}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Lanes to your door ── */}
        <section data-progress aria-labelledby="lanes-heading" className="mt-[clamp(5rem,10vw,9rem)] bg-scene py-[clamp(4rem,8vw,7rem)] text-on-scene">
          <div className="frame">
            <h2 id="lanes-heading" className={HEAD}>
              Out of the blue lanes, to your door
            </h2>
            <svg viewBox="0 0 1020 240" className="mt-10 h-auto w-full" aria-hidden>
              <path d={LANE} fill="none" stroke="#152e68" strokeWidth="26" strokeLinecap="round" />
              <path d={LANE} pathLength={1} className="lane-draw" fill="none" stroke="#f39a1e" strokeWidth="6" strokeLinecap="round" />
              <circle cx="20" cy="60" r="14" fill="#dce7f8" />
              <circle cx="1000" cy="140" r="16" fill="#f39a1e" />
            </svg>
            <div className="mt-6 flex justify-between text-sm text-on-scene-muted">
              <span>Jodhpur</span>
              <span>Your door</span>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                {DELIVERY.map((d) => (
                  <div key={d.term}>
                    <dt className="f-dmserif text-2xl">{d.term}</dt>
                    <dd className="mt-1 text-on-scene-muted">{d.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="rounded-2xl bg-on-scene/10 p-5 pb-2 lg:col-span-4">
                <PincodeCheck tone="dark" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Blue doors ── */}
        <section aria-labelledby="faq-heading" className="frame pt-[clamp(5rem,10vw,9rem)]">
          <h2 id="faq-heading" className={HEAD}>
            Knock on a door
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FAQ.map((f) => (
              <details key={f.q} className="door group">
                <summary className="flex min-h-56 cursor-pointer list-none flex-col items-center justify-end rounded-t-full border-[6px] border-[#152e68] bg-[repeating-linear-gradient(90deg,#2f5fb8_0_22%,#2a56a8_22%_25%)] p-5 pb-6 text-center font-semibold text-on-scene group-open:bg-[#152e68]">
                  <span aria-hidden className="mb-auto mt-8 size-3 rounded-full bg-act" />
                  {f.q}
                </summary>
                <p className="rounded-b-xl bg-paper-2 p-5 text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Dusk and diyas ── */}
        <section aria-labelledby="closing-heading" className="mt-[clamp(5rem,10vw,9rem)] bg-[linear-gradient(#1d3d86,#3b4fa0_45%,#c76a3a_85%,#f39a1e)] pt-[clamp(4rem,8vw,7rem)] text-center text-on-scene">
          <h2 id="closing-heading" className="f-dmserif mx-auto max-w-[15ch] px-4 text-[clamp(2.8rem,1.4rem+4.6vw,6rem)] leading-[0.98]">
            The city lights up. So does the dal.
          </h2>
          <Link href="#shop" className="mt-10 inline-flex h-14 items-center rounded-full bg-act px-9 text-lg font-semibold text-on-act hover:opacity-90">
            Choose your jar · from {formatPrice(smallest.pricePaise)}
          </Link>
          <div className="mt-16 flex items-end justify-center gap-[4vw] pb-10" aria-hidden>
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="relative block h-6 w-12 rounded-b-full bg-[#b8502e]">
                <span className="diya absolute -top-5 left-1/2 h-6 w-3 -translate-x-1/2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[linear-gradient(#fff4c2,#f39a1e)]" style={{ animationDelay: `${i * 0.23}s` }} />
              </span>
            ))}
          </div>
        </section>

        <PhotoCredits photos={DISHES.map((d) => d.photo)} />
        <div aria-hidden className="h-20 sm:hidden" />
      </main>

      <SiteFooter flush />
      <CartBar />
      <ScrollVars />
    </div>
  );
}
