// The Marín household, November 2026. Every figure comes from their bank and
// card statements, rounded to whole dollars. Cross-checked sums:
//   income 5,850 = 5,200 salaries + 350 weekend work + 300 refund & interest
//   spending 5,412 = the ten categories below; saved = 5,850 - 5,412 = 438 (7.5%)
//   leaks 364/mo = 96 + 92 + 42 + 38 + 61 + 35; 364 x 12 = 4,368 a year
//   subscriptions 217.41/mo listed to the cent; the category rounds to 217.

export const month = {
  name: 'November 2026',
  household: 'The Marín household — two adults, two kids, one dog',
  income: 5850,
  incomeParts: [
    { name: 'Salaries (both jobs)', amount: 5200 },
    { name: 'Weekend catering work', amount: 350 },
    { name: 'Refund & bank interest', amount: 300 },
  ],
  spent: 5412,
  saved: 438,
  savingsRate: 7.5,
  fundGoal: 5000,
};

export const categories = [
  { name: 'Housing', amount: 1850, note: 'Rent, renter insurance' },
  { name: 'Groceries', amount: 720, note: 'Weekly shop, market on Saturdays' },
  { name: 'Transport', amount: 410, note: 'Bus passes, fuel, one service' },
  { name: 'Utilities', amount: 268, note: 'Power, water, internet, phones' },
  { name: 'Dining', amount: 486, note: 'Restaurants, takeout and delivery' },
  { name: 'Entertainment', amount: 312, note: 'Cinema, games, books, outings' },
  { name: 'Subscriptions', amount: 217, note: '12 recurring charges (see audit)' },
  { name: 'Health', amount: 180, note: 'Pharmacy, dentist, gym' },
  { name: 'Kids', amount: 340, note: 'School lunches, clubs, clothes' },
  { name: 'Misc', amount: 629, note: 'Everything else, incl. late fees' },
];

// The leaks: spending that buys nothing the household would miss. Each one
// sits inside a category above (delivery fees inside Dining, the gym inside
// Health, the three streamers inside Subscriptions), so they are not extra
// spending on top of the 5,412 — they are the waste inside it.
export const leaks = [
  {
    id: 'delivery',
    name: 'Food delivery fees & markups',
    monthly: 96,
    detail: '20 orders in November. $4.80 a time in fees, tips and menu markups — the food itself is in Dining already.',
    evidence: '12 app orders, 8 restaurant deliveries, Nov 1–30',
    category: 'Dining',
  },
  {
    id: 'coffee',
    name: 'Morning coffee runs',
    monthly: 92,
    detail: '$3.40 a cup on 21 workdays, plus four Saturday café visits at $5.20. The beans at home cost about $0.40 a cup.',
    evidence: '25 card taps at cafés, Nov 1–30',
    category: 'Dining',
  },
  {
    id: 'gym',
    name: 'Gym membership nobody used',
    monthly: 42,
    detail: 'Zero visits in November, two in October. The contract renews in January — cancel before then.',
    evidence: '0 check-ins; last visit Oct 12',
    category: 'Health',
  },
  {
    id: 'streaming',
    name: 'Three streaming services barely watched',
    monthly: 38,
    detail: 'Netflix, Disney+ and Hulu together: 4 hours watched all month, all of it on one service.',
    evidence: 'Netflix $15.49 + Disney+ $13.99 + Hulu $7.99',
    category: 'Subscriptions',
  },
  {
    id: 'impulse',
    name: 'Impulse app & game purchases',
    monthly: 61,
    detail: '14 small buys, $1.99 to $9.99 each. Nine were made after 10 pm.',
    evidence: '14 charges, 9 after 10 pm, 0 opened twice',
    category: 'Entertainment',
  },
  {
    id: 'late',
    name: 'Late fees & parking tickets',
    monthly: 35,
    detail: 'Two late card fees and one parking ticket. All three were avoidable with a reminder.',
    evidence: '2 x $12.50 late fees + $10 ticket',
    category: 'Misc',
  },
];

export const subscriptions = [
  { name: 'Meal kit (4 boxes)', monthly: 59.0, verdict: 'keep', why: 'Used every week; cheaper than the takeout it replaces.' },
  { name: 'Gym membership', monthly: 42.0, verdict: 'cancel', why: '0 visits in November. Cancel before the January renewal.' },
  { name: 'Car wash club', monthly: 24.99, verdict: 'trim', why: 'Used twice. Pay per wash instead: about $12 a month.' },
  { name: 'Netflix', monthly: 15.49, verdict: 'cancel', why: '1 hour watched in November. Rotate it back in for one month a year.' },
  { name: 'Disney+', monthly: 13.99, verdict: 'cancel', why: '2 hours watched, both kids’ films already owned on disc.' },
  { name: 'Newspaper', monthly: 12.0, verdict: 'keep', why: 'Read daily; the household’s one news source.' },
  { name: 'Spotify', monthly: 11.99, verdict: 'keep', why: 'Played every day, both adults and the kids.' },
  { name: 'Cloud storage', monthly: 9.99, verdict: 'keep', why: 'Family photos; cheaper than losing them.' },
  { name: 'Hulu', monthly: 7.99, verdict: 'cancel', why: '1 hour watched in November, same shows as Netflix.' },
  { name: 'Kids’ learning app', monthly: 7.99, verdict: 'keep', why: 'The kids use it four times a week.' },
  { name: 'Language app', monthly: 6.99, verdict: 'trim', why: 'Used twice. Drop to the free tier until the streak returns.' },
  { name: 'VPN', monthly: 4.99, verdict: 'keep', why: 'Needed for the weekend catering work.' },
];

// The daily drip: two streams, one value per day of November (30 days).
// Coffee: $3.40 on workdays, $5.20 at the Saturday café, $0 on Sundays at home.
// Delivery fees: $4.80 per order day, $9.60 on the two double-order days.
export const drip = {
  coffee: [
    0, 3.4, 3.4, 3.4, 3.4, 3.4, 5.2, 0, 3.4, 3.4, 3.4, 3.4, 3.4, 5.2,
    0, 3.4, 3.4, 3.4, 3.4, 3.4, 5.2, 0, 3.4, 3.4, 3.4, 3.4, 3.4, 5.2,
    0, 3.4,
  ],
  delivery: [
    4.8, 4.8, 4.8, 0, 9.6, 0, 4.8, 0, 4.8, 4.8, 0, 0, 4.8, 9.6,
    0, 4.8, 0, 4.8, 0, 0, 4.8, 4.8, 0, 4.8, 0, 9.6, 0, 4.8,
    0, 4.8,
  ],
};

export function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function yearly(monthly) {
  return monthly * 12;
}
