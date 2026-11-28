// check-numbers.js — re-checks every figure the site prints against the
// data it is built from. Run: node check-numbers.js (exit 0 = all pass).
// Figures: income 5,850, spent 5,412, saved 438; leaks 364/mo ($4,368/yr);
// subscriptions $217.41/mo, cancel $79.47/mo; drip coffee $92.20, delivery
// $96.00; all plugged: $802/mo, 13.7%, fund in 6.2 months.

import { categories, drip, leaks, month, subscriptions } from './app/data.js';

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
let failed = 0;
let total = 0;
function check(name, got, want) {
  total++;
  const ok = Math.abs(got - want) < 0.005;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: got ${got}, want ${want}`);
  if (!ok) failed++;
}

check('categories sum = spent', sum(categories.map((c) => c.amount)), month.spent);
check('income - spent = saved', month.income - month.spent, month.saved);
check('income parts sum', sum(month.incomeParts.map((p) => p.amount)), month.income);
check('leaks monthly', sum(leaks.map((l) => l.monthly)), 364);
check('leaks annual', sum(leaks.map((l) => l.monthly)) * 12, 4368);
check('subscriptions monthly', sum(subscriptions.map((s) => s.monthly)), 217.41);
check('cancel monthly', sum(subscriptions.filter((s) => s.verdict === 'cancel').map((s) => s.monthly)), 79.47);
check('coffee drip', sum(drip.coffee), 92.2);
check('delivery drip', sum(drip.delivery), 96.0);
check('coffee days', drip.coffee.length, 30);
check('delivery days', drip.delivery.length, 30);
check('all-plugged savings', month.saved + sum(leaks.map((l) => l.monthly)), 802);
check('fund months, all plugged', +(month.fundGoal / (month.saved + sum(leaks.map((l) => l.monthly)))).toFixed(1), 6.2);
check('fund months, now', +(month.fundGoal / month.saved).toFixed(1), 11.4);
check('savings rate, all plugged', +(((month.saved + sum(leaks.map((l) => l.monthly))) / month.income) * 100).toFixed(1), 13.7);

if (failed > 0) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log(`${total - failed}/${total} checks passed`);
