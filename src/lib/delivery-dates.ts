/**
 * The shipping policy as dates: packed within two working days, then three to
 * seven working days with the courier. Sundays are skipped because the policy
 * says so. Public holidays are not known here, so any page showing these dates
 * must say that holidays and remote pincodes take longer.
 */
const DAY = 86_400_000;

export type CalendarDay = { weekday: string; day: string; month: string };

function addWorkingDays(from: number, days: number): number {
  let at = from;
  for (let left = days; left > 0; ) {
    at += DAY;
    if (new Date(at).getUTCDay() !== 0) left--;
  }
  return at;
}

function parts(at: number): CalendarDay {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' }).format(at);
  return { weekday: f({ weekday: 'short' }), day: f({ day: 'numeric' }), month: f({ month: 'short' }) };
}

export function deliveryDates(now: Date = new Date()) {
  // The shop's calendar day, whatever timezone the server runs in.
  const today = Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now));
  const dispatch = addWorkingDays(today, 2);
  return {
    today: parts(today),
    dispatchBy: parts(dispatch),
    earliest: parts(addWorkingDays(dispatch, 3)),
    latest: parts(addWorkingDays(dispatch, 7)),
  };
}

export const dayMonth = (d: CalendarDay) => `${d.day} ${d.month}`;
