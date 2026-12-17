import { formatPrice } from '@/lib/pricing';
import { STOCK, type PhotoSlot } from '@/lib/photos';

/** The copy all five drafts share: the same true things, dressed five ways. */

export const STEPS = [
  { hi: 'दही', en: 'Curd', title: 'The milk becomes curd', when: 'Day one, evening', body: 'Whole cow’s milk is boiled, cooled and left overnight in clay pots to set.', photo: STOCK.dayCurd, hours: 12 },
  { hi: 'बिलोना', en: 'Churn', title: 'Churned by hand', when: 'Day two, dawn', body: 'Before the heat of the day, the curd is churned until the butter rises and gathers on top.', photo: STOCK.dayChurn, hours: 3 },
  { hi: 'आँच', en: 'Flame', title: 'A low flame, for hours', when: 'Day two, noon', body: 'The butter cooks down slowly. Rush it and the ghee tastes flat; give it time and it turns gold.', photo: STOCK.dayFlame, hours: 5 },
  { hi: 'घी', en: 'Ghee', title: 'Filled warm, sealed in glass', when: 'Day two, dusk', body: 'Into the jar while still warm, sealed and labelled with the batch date. It grains as it cools, the way real ghee does.', photo: STOCK.dayLamp, hours: 1 },
];

export const NEVER = ['Vanaspati', 'Palm oil', 'Added colour', 'Flavouring', 'Blended dairy fat'];

export const DISHES = [
  { hi: 'दाल', name: 'Dal', body: 'A spoon on hot dal, just before it reaches the table.', photo: STOCK.dishDal, spoons: 'one spoon', day: 'Monday' },
  { hi: 'रोटी', name: 'Roti', body: 'Brushed on a roti straight off the tava.', photo: STOCK.dishRoti, spoons: 'a brush each', day: 'Every day' },
  { hi: 'हलवा', name: 'Halwa', body: 'Sooji roasted in ghee until it turns the colour of sand.', photo: STOCK.dishHalwa, spoons: 'three spoons', day: 'Sunday' },
  { hi: 'खिचड़ी', name: 'Khichdi', body: 'Stirred in at the end, for a sick day or a Sunday.', photo: STOCK.dishKhichdi, spoons: 'one spoon', day: 'A sick day' },
];

export const DELIVERY = [
  { term: 'Packed in two working days', detail: 'Sundays and public holidays excepted.' },
  { term: 'Three to seven days to you', detail: 'After dispatch, for most of India. Longer for the north-east.' },
  { term: 'Tracked from your order page', detail: 'No account needed, just the link in your email.' },
];

export const FAQ = [
  { tab: 'Keeping', q: 'How long does it keep?', a: 'Nine months unopened, and three months after opening if you always use a dry spoon. The batch date is on the label.' },
  { tab: 'Glass', q: 'Is the jar glass?', a: 'Yes, with a food-grade lid, boxed with filler. If a jar still arrives broken, send a photograph and we replace or refund it.' },
  { tab: 'Delivery', q: 'Do you deliver to my pincode?', a: 'We ship across India through our courier partners. Check your pincode above, or at checkout before you pay.' },
  { tab: 'Paying', q: 'How do I pay?', a: 'UPI, cards, netbanking and wallets through Razorpay. Cash on delivery is offered when it is switched on for your area.' },
  { tab: 'Invoice', q: 'Can I get an invoice?', a: 'Yes. There is a printable invoice on your order page, with HSN and GST on every line.' },
];

/** The stock photographs a draft shows, for its credit line. */
export const ALL_STOCK = Object.values(STOCK);

/** CC BY and CC BY-SA ask for the author, the licence and a link: all three, on the page. */
export function PhotoCredits({ photos = ALL_STOCK, className = '' }: { photos?: PhotoSlot[]; className?: string }) {
  return (
    <details className={`frame pt-6 text-sm text-ink-muted ${className}`}>
      <summary className="inline-flex min-h-11 cursor-pointer items-center">Photo credits</summary>
      <p className="mt-2 max-w-[90ch]">
        Mood photographs from Wikimedia Commons, cropped and colour-corrected to fit; the jars are Rajghar’s own.{' '}
        {photos.map((p, i) => (
          <span key={p.src}>
            {i > 0 && '; '}
            <a href={p.credit!.page} className="underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              {p.alt}
            </a>{' '}
            by {p.credit!.by}, {p.credit!.license}
          </span>
        ))}
        .
      </p>
    </details>
  );
}

export const deliveryLine = (freeAt: number, flat: number) =>
  freeAt > 0 ? `Free delivery on orders over ${formatPrice(freeAt)}` : `Delivery ${formatPrice(flat)} anywhere in India`;
