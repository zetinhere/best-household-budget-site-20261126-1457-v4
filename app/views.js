// HTML for each page of the leak report, built from the data. Every value is
// escaped before it goes into the page. Charts are hand-built SVG and div
// bars — no library, no network.

import { categories, drip, leaks, month, money, subscriptions, yearly } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function totalLeaks() {
  return leaks.reduce((s, l) => s + l.monthly, 0);
}

export function waterfall() {
  const W = 960;
  const H = 240;
  const top = 20;
  const base = H - 26;
  const scale = (H - top - 26) / month.income;
  const steps = [{ name: 'Income', value: month.income, from: month.income, to: month.income }];
  let running = month.income;
  for (const c of categories) {
    const next = running - c.amount;
    steps.push({ name: c.name, value: c.amount, from: running, to: next });
    running = next;
  }
  steps.push({ name: 'Left over', value: running, from: running, to: running });
  const bw = W / steps.length;
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Waterfall from income to savings" style="width:100%;height:auto">`;
  steps.forEach((s, i) => {
    const x = i * bw + 4;
    const w = bw - 8;
    // First and last bars stand on the baseline (full columns); the middle
    // bars float, stepping down from the previous level to the next.
    const isColumn = i === 0 || i === steps.length - 1;
    const yTop = isColumn ? base - s.to * scale : base - Math.max(s.from, s.to) * scale;
    const h = Math.max(2, (isColumn ? s.to : Math.abs(s.from - s.to)) * scale);
    const fill = i === 0 || i === steps.length - 1 ? '#0f766e' : '#b91c1c';
    out += `<rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" rx="2"/>`;
    if (i > 0 && !isColumn) {
      const y = base - s.from * scale;
      out += `<line x1="${(x - 4).toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#a8a29e" stroke-dasharray="3 3"/>`;
    }
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${(base + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="#57534e">${escape(s.name)}</text>`;
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${(yTop - 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="bold" fill="#1c1917">${money(s.value)}</text>`;
  });
  out += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#1c1917"/>`;
  out += '</svg>';
  return out;
}

export function dashboard() {
  const leakTotal = totalLeaks();
  const bars = categories
    .map((c) => {
      const pct = Math.round((c.amount / month.spent) * 100);
      const w = Math.round((c.amount / 1850) * 100);
      return `<div class="bar-row"><span class="name">${escape(c.name)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${w}%"></span></span><span class="num">${money(c.amount)} · ${pct}%</span></div>`;
    })
    .join('');
  const incomeRows = month.incomeParts
    .map((p) => `<tr><td>${escape(p.name)}</td><td class="num">${money(p.amount)}</td></tr>`)
    .join('');
  return `<h1>November 2026: ${money(month.spent)} went out. ${money(month.saved)} stayed.</h1>
<p class="lede">${escape(month.household)}. The family earned ${money(month.income)} and spent ${money(month.spent)} — a ${month.savingsRate}% savings rate. Inside that spending, ${money(leakTotal)} a month buys nothing they would miss. This report finds it.</p>
<div class="cards">
  <div class="card keep"><div class="label">Money in</div><div class="big">${money(month.income)}</div><div class="sub">Salaries, weekend work, refund</div></div>
  <div class="card"><div class="label">Money out</div><div class="big">${money(month.spent)}</div><div class="sub">Ten categories, all accounted</div></div>
  <div class="card keep"><div class="label">Saved</div><div class="big">${money(month.saved)}</div><div class="sub">${month.savingsRate}% of income</div></div>
  <div class="card leak"><div class="label">Leaking</div><div class="big">${money(leakTotal)}/mo</div><div class="sub">${money(yearly(leakTotal))} a year, recoverable</div></div>
</div>
<h2>Where the money went</h2>
<p class="note">Every dollar of income, followed to the last one left. The final bar is what stayed.</p>
${waterfall()}
<h2>By category</h2>
${bars}
<h2>Money in</h2>
<table><tr><th>Source</th><th class="num">November</th></tr>${incomeRows}<tr class="total"><td>Total income</td><td class="num">${money(month.income)}</td></tr></table>
<div class="callout"><strong>Headline finding:</strong> ${money(leakTotal)} a month — ${money(yearly(leakTotal))} a year — leaks out through six small habits. <a href="#/leaks">See the six leaks →</a></div>`;
}

export function leaksPage(plugged) {
  const leakTotal = totalLeaks();
  const pluggedTotal = leaks.filter((l) => plugged.has(l.id)).reduce((s, l) => s + l.monthly, 0);
  const items = leaks
    .map((l) => {
      const on = plugged.has(l.id);
      return `<div class="leak-item${on ? ' plugged' : ''}">
  <div><h3>${escape(l.name)}</h3><p>${escape(l.detail)}</p><p class="note">Evidence: ${escape(l.evidence)} · Inside ${escape(l.category)}</p></div>
  <div><div class="cost">${money(l.monthly)}/mo</div><div class="per">${money(yearly(l.monthly))} a year</div></div>
  <label class="switch"><input type="checkbox" data-leak="${l.id}"${on ? ' checked' : ''}> ${on ? 'Plugged — saving it' : 'Plug this leak'}</label>
</div>`;
    })
    .join('');
  return `<h1>Six leaks, ${money(leakTotal)} a month</h1>
<p class="lede">None of these is a big purchase. That is the point: small, repeated, forgettable. Flip a switch and the total at the bottom moves — that is the money back in the family's pocket.</p>
<div class="leak-list">${items}</div>
<div class="callout"><strong>Plugged so far: ${money(pluggedTotal)} a month — ${money(yearly(pluggedTotal))} a year.</strong> ${pluggedTotal === 0 ? 'Flip a switch above to start.' : `New monthly savings would be ${money(month.saved + pluggedTotal)} instead of ${money(month.saved)}.`} <a href="#/plan">Build the full plug-it plan →</a></div>`;
}

export function subscriptionsPage() {
  const total = subscriptions.reduce((s, x) => s + x.monthly, 0);
  const cancel = subscriptions.filter((x) => x.verdict === 'cancel').reduce((s, x) => s + x.monthly, 0);
  const trim = 12.99 + 6.99; // car wash pay-per-use + language app free tier
  const rows = subscriptions
    .map(
      (x) => `<tr><td>${escape(x.name)}</td><td class="num">$${x.monthly.toFixed(2)}</td><td><span class="verdict ${x.verdict}">${x.verdict}</span></td><td>${escape(x.why)}</td></tr>`,
    )
    .join('');
  return `<h1>Subscription audit: 12 charges, ${money(total)} a month</h1>
<p class="lede">Every recurring charge on the November statements, judged one by one: keep it, cancel it, or trim it. Four fail the test — they cost ${money(cancel)} a month and are barely used.</p>
<table>
<tr><th>Charge</th><th class="num">Monthly</th><th>Verdict</th><th>Why</th></tr>
${rows}
<tr class="total"><td>Total</td><td class="num">$${total.toFixed(2)}</td><td></td><td>${money(yearly(total))} a year</td></tr>
</table>
<div class="callout"><strong>Cancel the four:</strong> save ${money(cancel)} a month (${money(yearly(cancel))} a year). <strong>Trim the two:</strong> save about ${money(trim)} more a month. Together that is ${money(cancel + trim)} a month back — a quarter of the ${money(totalLeaks())} leak total; the rest is habits, not contracts.</div>`;
}

export function dripPage() {
  const chart = (values, max) =>
    `<div class="drip-chart">${values.map((v) => `<div class="d ${v === 0 ? 'zero' : ''}" style="height:${Math.max(2, Math.round((v / max) * 100))}%" title="$${v.toFixed(2)}"></div>`).join('')}</div>`;
  const coffeeTotal = drip.coffee.reduce((s, v) => s + v, 0);
  const deliveryTotal = drip.delivery.reduce((s, v) => s + v, 0);
  return `<h1>The daily drip</h1>
<p class="lede">Big leaks are easy to see. These are not: a few dollars a day, every day, until the month is gone. Each bar is one day of November.</p>
<h2>Coffee — ${money(coffeeTotal)} in November</h2>
<p class="note">$3.40 on workdays, $5.20 at the Saturday café, nothing on Sundays at home. 25 café visits.</p>
${chart(drip.coffee, 5.2)}
<h2>Delivery fees — ${money(deliveryTotal)} in November</h2>
<p class="note">$4.80 per order, $9.60 on the three double-order days. 20 orders, 14 single and 3 double.</p>
${chart(drip.delivery, 9.6)}
<div class="callout"><strong>Together the drip is ${money(coffeeTotal + deliveryTotal)} a month — ${money(yearly(coffeeTotal + deliveryTotal))} a year.</strong> A home coffee setup pays for itself in nine days; cooking two of those delivery nights a week saves about ${money(38)} a month.</div>`;
}

export function planPage(plugged) {
  const pluggedTotal = leaks.filter((l) => plugged.has(l.id)).reduce((s, l) => s + l.monthly, 0);
  const newSaved = month.saved + pluggedTotal;
  const newRate = ((newSaved / month.income) * 100).toFixed(1);
  const monthsNow = (month.fundGoal / month.saved).toFixed(1);
  const monthsNew = (month.fundGoal / newSaved).toFixed(1);
  const checks = leaks
    .map(
      (l) => `<label class="switch" style="display:flex;padding:10px 0;border-bottom:1px solid #f0eeeb"><input type="checkbox" data-leak="${l.id}"${plugged.has(l.id) ? ' checked' : ''}> ${escape(l.name)} — save ${money(l.monthly)}/mo</label>`,
    )
    .join('');
  return `<h1>The plug-it plan</h1>
<p class="lede">Tick the leaks the family will plug in December. The result updates live. The goal: a ${money(month.fundGoal)} emergency fund — three months of rent and groceries if work dries up.</p>
<div class="plan-grid">
<div>${checks}
<p class="note">The easy two are the gym and the three streamers: ${money(80)} a month for one phone call and three taps. Delivery fees need a habit, not a call: cook two delivery nights a week.</p></div>
<div class="plan-result">
<div class="label">New monthly savings</div>
<div class="big">${money(newSaved)}</div>
<div class="sub">was ${money(month.saved)} — savings rate ${newRate}% (was ${month.savingsRate}%)</div>
<div class="gauge-track"><div class="gauge-fill" style="width:${Math.min(100, Math.round((newSaved / 1200) * 100))}%"></div></div>
<p><strong>Emergency fund in ${monthsNew} months</strong> instead of ${monthsNow}.</p>
<p><strong>A year from now:</strong> ${money(yearly(newSaved))} saved instead of ${money(yearly(month.saved))} — ${money(yearly(pluggedTotal))} of it is the leaks, back in the family's pocket.</p>
</div>
</div>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
