import { MARKET, STOCK, type PhotoSlot } from '@/lib/photos';

/** Copy shared by /v16 and /v17. */

export type MarketDish = {
  hi: string;
  name: string;
  /** What to do with the ghee, and when. */
  how: string;
  amount: string;
  photo: PhotoSlot;
  /** Where the food is in the frame, for round and tall crops. */
  position?: string;
};

export const MARKET_DISHES: MarketDish[] = [
  { hi: 'दाल', name: 'Dal', how: 'Heat the ghee until it shimmers, drop in cumin, hing and a dried red chilli, and pour it over the dal while it still crackles.', amount: 'Two spoons for a family bowl', photo: STOCK.dishDal, position: '52% 50%' },
  { hi: 'रोटी', name: 'Roti', how: 'Brush it on the moment the roti leaves the tava, while the steam is still coming out.', amount: 'Half a spoon a roti', photo: MARKET.rotiTava, position: '50% 50%' },
  { hi: 'बाटी', name: 'Baati', how: 'Crack the baati open while it is hot and spoon ghee into the middle until it stops soaking in.', amount: 'A spoon each, or more', photo: MARKET.dishBaati, position: '55% 50%' },
  { hi: 'खिचड़ी', name: 'Khichdi', how: 'Stir it in at the very end, off the heat, so the smell stays in the bowl.', amount: 'One spoon a bowl', photo: STOCK.dishKhichdi, position: '50% 50%' },
  { hi: 'बेसन लड्डू', name: 'Besan laddu', how: 'Roast the besan in ghee on a low flame until the kitchen smells of nuts. This is the step you cannot hurry.', amount: 'Half as much ghee as besan', photo: MARKET.ladduBesan, position: '50% 46%' },
  { hi: 'चूरमा', name: 'Churma', how: 'Crush the baati, add jaggery and warm ghee, and press while the mix still holds the shape of your palm.', amount: 'Enough to bind it', photo: MARKET.ladduChurma, position: '50% 45%' },
  { hi: 'सूजी हलवा', name: 'Sooji halwa', how: 'Roast the sooji in ghee until it turns the colour of sand, before any water goes in.', amount: 'As much ghee as sooji', photo: STOCK.dishHalwa, position: '38% 40%' },
  { hi: 'गाजर हलवा', name: 'Gajar halwa', how: 'Add the ghee after the milk has cooked away, then keep stirring until the carrot shines.', amount: 'Three spoons for a kilo of carrots', photo: MARKET.dishGajar, position: '50% 50%' },
];

export const PARATHA: MarketDish = {
  hi: 'पराठा', name: 'Paratha', how: 'Ghee on the pan, then ghee on the paratha. Turn it when the edges start to crisp.', amount: 'A spoon a side', photo: MARKET.paratha, position: '45% 45%',
};

/** A tablespoon is 15 ml. */
export const spoons = (ml: number) => Math.floor(ml / 15);

export function marketFaq(codEnabled: boolean) {
  return [
    { q: 'How long does it keep?', a: 'Nine months sealed, three months once opened, as long as the spoon is dry. The batch date is on the label.' },
    { q: 'What if the glass breaks on the way?', a: 'Send us a photograph. We replace the jar or refund it, and we pay for the return if one is needed.' },
    { q: 'Why does it look grainy?', a: 'It was filled warm and cooled slowly, and the grains form as it sets. Stand the jar in warm water if you want it to pour.' },
    { q: 'How can I pay?', a: `UPI, cards, netbanking or a wallet, through Razorpay.${codEnabled ? ' Cash on delivery too.' : ''}` },
    { q: 'Do I need an account?', a: 'No. Your confirmation email has a link to the order, the tracking and a GST invoice.' },
  ];
}
