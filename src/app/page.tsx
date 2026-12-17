import '@/components/landing/drafts/market.css';
import Image from 'next/image';
import Link from 'next/link';
import { VERSIONS } from '@/lib/versions';

/** The way in: every design, one click away. */
export default function Index() {
  return (
    <main data-theme="market" className="bg-paper text-ink">
      <div className="frame py-12 lg:py-16">
        <h1 className="text-[clamp(2.2rem,1.4rem+3vw,4rem)] leading-tight">Rajghar Ghee: seven landing pages</h1>
        <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">
          The same two jars, designed seven ways. Open each one on a phone as well as a computer.
        </p>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {VERSIONS.map((v) => (
            <li key={v.slug}>
              <Link href={`/${v.slug}`} className="group block">
                <span className="block overflow-hidden rounded-2xl">
                  <Image
                    src={v.shot}
                    alt={`The first screen of ${v.name}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </span>
                <span className="font-display mt-4 block text-2xl">
                  {v.slug}. {v.name}
                </span>
                <span className="mt-1 block text-ink-muted">{v.idea}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
