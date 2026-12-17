import { expect, test } from 'vitest';
import { dayMonth, deliveryDates } from './delivery-dates';

test('skips Sundays across dispatch and transit', () => {
  // Thursday. Sunday 20 and Sunday 27 December do not count.
  const d = deliveryDates(new Date('2026-12-17T06:00:00Z'));
  expect([d.today, d.dispatchBy, d.earliest, d.latest].map(dayMonth)).toEqual(['17 Dec', '19 Dec', '23 Dec', '28 Dec']);
  expect(d.dispatchBy.weekday).toBe('Sat');
});

test('uses the date in Jodhpur, not on the server', () => {
  // 20:00 UTC on the 17th is already the 18th in India.
  expect(dayMonth(deliveryDates(new Date('2026-12-17T20:00:00Z')).today)).toBe('18 Dec');
});
