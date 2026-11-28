// Where Did It Go? — hash router plus the plug-it state. The plugged set
// lives in memory for the visit; flipping a switch re-renders the page.
//
//   #/                dashboard: the waterfall and the categories
//   #/leaks           the six leaks, each with a plug-it switch
//   #/subscriptions   the 12-charge audit with keep / cancel / trim
//   #/drip            the two daily-drip charts, one bar per day
//   #/plan            the plug-it simulator: tick leaks, watch savings move
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboard, dripPage, leaksPage, missing, planPage, subscriptionsPage } from './views.js';

const app = document.getElementById('app');
const plugged = new Set();

function render() {
  window.__shotReady = false;
  const route = (location.hash || '#/').replace(/^#/, '');
  const nav = document.querySelectorAll('[data-nav]');
  nav.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + route || (route === '/' && a.getAttribute('href') === '#/')));
  if (route === '/' || route === '') {
    document.title = 'Where Did It Go? — The Marín Household Leak Report';
    app.innerHTML = dashboard();
  } else if (route === '/leaks') {
    document.title = 'Six leaks — Where Did It Go?';
    app.innerHTML = leaksPage(plugged);
  } else if (route === '/subscriptions') {
    document.title = 'Subscription audit — Where Did It Go?';
    app.innerHTML = subscriptionsPage();
  } else if (route === '/drip') {
    document.title = 'The daily drip — Where Did It Go?';
    app.innerHTML = dripPage();
  } else if (route === '/plan') {
    document.title = 'The plug-it plan — Where Did It Go?';
    app.innerHTML = planPage(plugged);
  } else {
    document.title = 'Not found — Where Did It Go?';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('change', (event) => {
  const box = event.target.closest('input[data-leak]');
  if (!box) return;
  if (box.checked) plugged.add(box.dataset.leak);
  else plugged.delete(box.dataset.leak);
  render();
});

window.addEventListener('hashchange', render);
render();
