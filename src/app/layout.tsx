import type { Metadata, Viewport } from 'next';
import {
  Anek_Devanagari,
  Anek_Latin,
  Archivo,
  DM_Sans,
  DM_Serif_Display,
  Figtree,
  Gloock,
  Instrument_Serif,
  Inter_Tight,
  Kalam,
  Martel_Sans,
  Mukta,
  Newsreader,
  Rozha_One,
  Source_Serif_4,
  Tiro_Devanagari_Hindi,
  Yatra_One,
  Young_Serif,
} from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

/**
 * Two faces, both self-hosted by next/font so there is no third-party request
 * and no layout shift when they swap in. Young Serif is sturdy enough to sit on
 * a photograph and only ships one weight; DM Sans is variable, so every text
 * weight is one file.
 */
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const youngSerif = Young_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-young-serif',
  display: 'swap',
});

/* Hindi lines (the hero's second headline, the process step names). Only the
   Devanagari subset ships; Latin text never falls through to it. */
const tiro = Tiro_Devanagari_Hindi({
  subsets: ['devanagari'],
  weight: '400',
  variable: '--font-tiro',
  display: 'swap',
});

/* The v3 landing page's own type voice: an editorial serif with optical
   sizes, and a plain humanist sans. Not preloaded, so the other pages do not
   pay for faces they never use. */
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  preload: false,
});
const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
  preload: false,
});

/* The v2 landing page ("Sandstone & Saffron"): a high-contrast display serif,
   an Indian display face for the big Hindi words, and Ek Type's Mukta for
   text. Not preloaded, for the same reason as above. */
const gloock = Gloock({ subsets: ['latin'], weight: '400', variable: '--font-gloock', display: 'swap', preload: false });
const rozha = Rozha_One({ subsets: ['devanagari'], weight: '400', variable: '--font-rozha', display: 'swap', preload: false });
const mukta = Mukta({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mukta',
  display: 'swap',
  preload: false,
});

/* The five design drafts at /v11–/v15, one voice each. Not preloaded: only
   the draft that uses a face downloads it. */
const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-kalam', display: 'swap', preload: false });
const rozhaLatin = Rozha_One({ subsets: ['latin'], weight: '400', variable: '--font-rozha-latin', display: 'swap', preload: false });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap', preload: false });
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap', preload: false });
const yatra = Yatra_One({ subsets: ['latin', 'devanagari'], weight: '400', variable: '--font-yatra', display: 'swap', preload: false });
const martel = Martel_Sans({ subsets: ['latin'], weight: ['400', '600', '800'], variable: '--font-martel', display: 'swap', preload: false });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-dm-serif', display: 'swap', preload: false });
const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap', preload: false });
const draftFonts = [kalam, rozhaLatin, instrument, interTight, yatra, martel, dmSerif, archivo].map((f) => f.variable).join(' ');

/* /v16 reads in Source Serif 4 (with Figtree above); /v17 in Anek, one family
   drawn for both scripts, with a width axis for the big shop-sign lines. */
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-source-serif', display: 'swap', preload: false });
const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek', display: 'swap', preload: false });
const anekHindi = Anek_Devanagari({ subsets: ['devanagari'], axes: ['wdth'], variable: '--font-anek-hindi', display: 'swap', preload: false });
const marketFonts = [sourceSerif, anek, anekHindi].map((f) => f.variable).join(' ');

export const metadata: Metadata = {
  title: 'Rajghar Ghee: landing page designs',
  description: 'Seven landing page designs for Rajghar Ghee, Jodhpur.',
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // maximumScale and userScalable are deliberately left alone: capping zoom
  // is an accessibility failure, and it is the usual reason mobile forms
  // become unusable for anyone who needs to magnify a field.
  themeColor: '#1F4D3A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${youngSerif.variable} ${tiro.variable} ${newsreader.variable} ${figtree.variable} ${gloock.variable} ${rozha.variable} ${mukta.variable} ${draftFonts} ${marketFonts}`}>
      <body className="flex min-h-dvh flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
