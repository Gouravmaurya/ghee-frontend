# Rajghar Ghee: seven landing pages

Seven landing page designs for Rajghar Ghee, a desi ghee brand from Jodhpur. Every page sells the same two jars, 500 ml and 1 litre. Each one looks and works differently.

This repo holds only the front end. It runs on sample data, so it needs no database, keys or `.env` file.

## Run it

You need Node 20.9 or newer, and pnpm.

```bash
git clone https://github.com/Gouravmaurya/ghee-frontend.git
cd ghee-frontend
pnpm install
pnpm dev
```

Open http://localhost:3000 for a page that links to all seven.

To look at them on a phone, connect it to the same Wi-Fi and open the **Network** address that `pnpm dev` prints.

## The seven versions

| | Version | Look | Main colours |
| --- | --- | --- | --- |
| [v11](#v11-the-ledger) | The Ledger | A merchant's account book | Deep red, turmeric |
| [v12](#v12-pour) | Pour | Molten gold on white | White, gold |
| [v13](#v13-the-painted-scroll) | The Painted Scroll | A Rajasthani phad painting | Indigo, vermilion, ochre |
| [v14](#v14-batch-passport) | Batch Passport | A jar documented like a fine watch | Porcelain, graphite, saffron |
| [v15](#v15-churn-the-blue-city) | Churn the Blue City | Jodhpur's blue lanes | Blue, saffron |
| [v16](#v16-the-marketplace) | The Marketplace | A calm, light online shop | Maroon, saffron |
| [v17](#v17-the-counter) | The Counter | A festive shop counter | Rani pink, butter yellow |

### v11: The Ledger

`/v11`

![The first screen of v11](public/screenshots/v11.webp)

Marwari merchants kept their accounts in a red cloth book. This page is that book: the batch, the hours and the price are all written down.

Try: fill in the order slip and add a jar, which tears off the stub. The questions are tabs cut into the edge of the page.

### v12: Pour

`/v12`

![The first screen of v12](public/screenshots/v12.webp)

The page behaves like ghee. Gold drips through the first screen and the headline fills like a jar.

Try: drag the ghee up the glass to choose a size. Turn the temperature dial to see why ghee is grainy in winter and runny in summer.

### v13: The Painted Scroll

`/v13`

![The first screen of v13](public/screenshots/v13.webp)

Rajasthan has long told stories on painted cloth scrolls called phad. Here the journey from herd to jar is one, and you travel along it sideways.

Try: scroll through the painted journey on a computer, then swipe it on a phone. The drawings stand in for a painting by a phad artist.

### v14: Batch Passport

`/v14`

![The first screen of v14](public/screenshots/v14.webp)

A precise, quiet page that treats every batch as something you can look up.

Try: type batch number `047` to open its passport. Move the round lens over the ghee to see the grain. Compare the two jars side by side.

### v15: Churn the Blue City

`/v15`

![The first screen of v15](public/screenshots/v15.webp)

The only one that lets you make the ghee. The first screen is a churn, set against Jodhpur's blue houses.

Try: drag round the pot to churn, or press Space. Tap a bowl on the thali. Choose a jar and watch the lid twist shut.

### v16: The Marketplace

`/v16`

![The first screen of v16](public/screenshots/v16.webp)

The layout of a big online shop, rebuilt for two jars. The search bar is a pincode check, and the categories are dishes.

Try: tap the round dish photos to see how ghee goes into each one. Add a jar from "Two sizes, the same ghee".

### v17: The Counter

`/v17`

![The first screen of v17](public/screenshots/v17.webp)

The same structure as v16, but bolder and made for phones first. You can pick a size and buy from the first screen.

Try: switch between 500 ml and 1 litre and watch the jar and the total change. Scroll slowly through the making-of photos.

## What is sample data

- **Products, prices and delivery charges** are in `src/db/services/catalog.ts`.
- **The pincode check** knows five pincodes. Try `342001` (delivers), `411001` (confirmed at checkout) or `194101` (does not deliver).
- **The cart** works and adds up correctly, but there is no checkout. Links to checkout, tracking, accounts and policies open a "not in the preview" page.
- **The batch records** in v11 and v14, and the price breakdown in v11, are made up and labelled as samples on the page.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app/v11` to `src/app/v17` | One route per design |
| `src/components/landing/drafts` | The designs. Each starts at `landing-*.tsx` |
| `src/components` | Parts they share: header, footer, cart drawer, pincode check |
| `src/lib/photos.ts` | Every photo, with its credit. Change one line to replace a photo |

Built with Next.js 16, React 19, Tailwind CSS 4, GSAP and Lenis.

## Photos and brand

Food and place photos come from Wikimedia Commons under Creative Commons licences or the public domain. They are cropped and some are colour-corrected. The photographer, licence and source of each are listed in `src/lib/photos.ts`. They are placeholders until the brand has its own.

The Rajghar name, logo and jar photos belong to Rajghar and are not free to reuse.
