import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { Liquid } from 'liquidjs';

const ROOT = process.cwd();
const atcScript = fs.readFileSync(path.join(ROOT, 'assets/suntneew-atc-context.js'), 'utf8');
const headSnippet = fs.readFileSync(path.join(ROOT, 'snippets/suntneew-analytics-head.liquid'), 'utf8');

function createPdpDom(url = 'https://www.suntneew.com/products/suntneew-a20-jump-starter-8000mah') {
  const html = `<!doctype html>
  <html>
    <head></head>
    <body>
      <main id="main">
        <section id="gallery" class="product-hero">
          <div id="sales-summary">
            <button type="button" data-colour="orange">Orange</button>
            <button type="button" data-coupon>Apply</button>
            <form action="/cart/add" method="post">
              <button id="purchase-button" type="submit">Add to cart</button>
              <button type="button" data-suntneew-buy-now>Buy now</button>
            </form>
          </div>
        </section>
        <div role="tablist">
          <button id="a20-tab-features" role="tab" aria-selected="true" aria-controls="a20-panel-features">Features</button>
          <button id="a20-tab-specs" role="tab" aria-selected="false" aria-controls="a20-panel-specs">Specs</button>
        </div>
        <div id="a20-panel-features" class="pdp-tab-panel">
          <section id="feature-01"></section>
          <section id="a20-cases"></section>
        </div>
        <div id="a20-panel-specs" class="pdp-tab-panel" hidden>
          <section id="specs"></section>
        </div>
        <aside id="sticky-buy">
          <button id="sticky-purchase-button" type="submit">Add to cart</button>
          <button id="sticky-buy-now" type="button" data-suntneew-buy-now>Buy now</button>
        </aside>
      </main>
    </body>
  </html>`;

  const dom = new JSDOM(html, { url, pretendToBeVisual: true, runScripts: 'outside-only' });
  const w = dom.window;
  w.HTMLFormElement.prototype.requestSubmit = function () {};
  w.HTMLFormElement.prototype.submit = function () {};

  const clarityCalls = [];
  const beacons = [];
  const gtagCalls = [];

  w.clarity = (...args) => clarityCalls.push(args);
  Object.defineProperty(w.navigator, 'sendBeacon', {
    configurable: true,
    value: (targetUrl) => {
      beacons.push(targetUrl);
      return true;
    },
  });

  // Mock document dimensions and scroll
  let scrollY = 0;
  Object.defineProperty(w, 'innerHeight', { configurable: true, value: 800 });
  Object.defineProperty(w, 'scrollY', { configurable: true, get: () => scrollY });
  Object.defineProperty(w.document.documentElement, 'scrollHeight', { configurable: true, value: 5000 });
  w.document.cookie = '_ga=GA1.2.123456789.987654321';
  w.document.cookie = '_ga_X7ZGZXJPHK=GS2.1.s1765332000$o1';

  // Deterministic bounding rects driven by scrollY
  const sectionLayout = {
    gallery: { top: 0, height: 700 },
    'sales-summary': { top: 120, height: 520 },
    'a20-panel-features': { top: 750, height: 2200 },
    'feature-01': { top: 760, height: 500 },
    'a20-cases': { top: 1300, height: 700 },
    'a20-panel-specs': { top: 750, height: 800 },
    specs: { top: 760, height: 780 },
  };
  for (const [id, box] of Object.entries(sectionLayout)) {
    const el = w.document.getElementById(id);
    if (el) {
      el.getBoundingClientRect = () => ({
        top: box.top - scrollY,
        bottom: box.top + box.height - scrollY,
        left: 0,
        right: 390,
        width: 390,
        height: box.height,
      });
    }
  }

  // Inject script tag with dataset so document.currentScript works
  const scriptEl = w.document.createElement('script');
  scriptEl.dataset.pageType = 'product';
  scriptEl.dataset.productHandle = 'suntneew-a20-jump-starter-8000mah';
  scriptEl.dataset.ga4Id = 'G-X7ZGZXJPHK';
  scriptEl.textContent = atcScript;
  w.document.head.appendChild(scriptEl);
  w.eval(atcScript);

  return {
    dom,
    w,
    clarityCalls,
    beacons,
    gtagCalls,
    setScrollY: (y) => {
      scrollY = y;
      w.dispatchEvent(new w.Event('scroll'));
    },
  };
}

test('Hero ATC click inside #sales-summary emits sales-summary, hero_atc, Clarity tags, and GA4 sn_atc_context beacon without duplicate add_to_cart', (t) => {
  const { dom, w, clarityCalls, beacons } = createPdpDom();
  t.after(() => dom.window.close());

  const pb = w.document.getElementById('purchase-button');
  pb.addEventListener('click', (e) => e.preventDefault());
  pb.click();
  w.document.dispatchEvent(new w.CustomEvent('variant:add', { bubbles: true }));

  const sets = Object.fromEntries(clarityCalls.filter((c) => c[0] === 'set').map((c) => [c[1], c[2]]));
  const events = clarityCalls.filter((c) => c[0] === 'event').map((c) => c[1]);

  assert.equal(sets.atc_visible_section, 'sales-summary');
  assert.equal(sets.atc_button_source, 'hero_atc');
  assert.equal(sets.atc_scroll_bucket, '16-20%'); // (0 + 800) / 5000 = 16%
  assert.equal(sets.atc_active_tab, 'features');
  assert.deepEqual(events, ['atc_at_sales-summary']);

  assert.equal(beacons.length, 1);
  const qs = new URL(beacons[0]).searchParams;
  assert.equal(qs.get('tid'), 'G-X7ZGZXJPHK');
  assert.equal(qs.get('cid'), '123456789.987654321');
  assert.equal(qs.get('sid'), '1765332000');
  assert.equal(qs.get('en'), 'sn_atc_context');
  assert.equal(qs.get('ep.atc_visible_section'), 'sales-summary');
  assert.equal(qs.get('ep.atc_button_source'), 'hero_atc');
  assert.equal(qs.get('epn.atc_scroll_pct'), '16');
});

test('Sticky ATC at #a20-cases preserves click-moment section and pre-click deepest scroll even if page scrolls afterward', (t) => {
  const { dom, w, clarityCalls, setScrollY } = createPdpDom();
  t.after(() => dom.window.close());

  setScrollY(1200); // viewport 1200..2000 -> #a20-cases (1300..2000), scroll = 2000/5000 = 40%
  w.document.getElementById('sticky-purchase-button').click();

  // Simulate post-click jump/scroll before async variant:add resolves
  setScrollY(3600);
  w.document.dispatchEvent(new w.CustomEvent('variant:add', { bubbles: true }));

  const sets = Object.fromEntries(clarityCalls.filter((c) => c[0] === 'set').map((c) => [c[1], c[2]]));
  const events = clarityCalls.filter((c) => c[0] === 'event').map((c) => c[1]);

  assert.equal(sets.atc_visible_section, 'a20-cases');
  assert.equal(sets.atc_button_source, 'sticky_atc');
  assert.equal(sets.atc_scroll_bucket, '31-50%');
  assert.equal(sets.atc_max_bucket_before, '31-50%');
  assert.deepEqual(events, ['atc_at_a20-cases']);
});

test('Pre-ATC coupon, colour switch, and Specs tab update atc_active_tab and atc_last_action', (t) => {
  const { dom, w, clarityCalls, setScrollY } = createPdpDom();
  t.after(() => dom.window.close());

  w.document.querySelector('[data-coupon]').click();
  w.document.querySelector('[data-colour="orange"]').click();

  const featuresTab = w.document.getElementById('a20-tab-features');
  const specsTab = w.document.getElementById('a20-tab-specs');
  featuresTab.setAttribute('aria-selected', 'false');
  specsTab.setAttribute('aria-selected', 'true');
  w.document.getElementById('a20-panel-features').hidden = true;
  w.document.getElementById('a20-panel-specs').hidden = false;
  specsTab.click();

  setScrollY(700); // viewport 700..1500 -> #specs visible (760..1540)
  w.document.getElementById('sticky-purchase-button').click();
  w.document.dispatchEvent(new w.CustomEvent('variant:add', { bubbles: true }));

  const sets = Object.fromEntries(clarityCalls.filter((c) => c[0] === 'set').map((c) => [c[1], c[2]]));
  assert.equal(sets.atc_active_tab, 'specs');
  assert.equal(sets.atc_visible_section, 'specs');
  assert.equal(sets.atc_last_action, 'tab_specs');
});

test('Sticky buy-now event emits sticky_buy_now and routes to window.gtag when available', (t) => {
  const { dom, w, clarityCalls, beacons, setScrollY } = createPdpDom();
  t.after(() => dom.window.close());

  const gtagEvents = [];
  w.gtag = (...args) => gtagEvents.push(args);

  setScrollY(1300);
  w.document.getElementById('sticky-buy-now').click();
  w.document.dispatchEvent(new w.CustomEvent('suntneew:buy-now', { bubbles: true }));

  const sets = Object.fromEntries(clarityCalls.filter((c) => c[0] === 'set').map((c) => [c[1], c[2]]));
  assert.equal(sets.atc_button_source, 'sticky_buy_now');
  assert.equal(sets.atc_visible_section, 'a20-cases');
  assert.equal(beacons.length, 0);
  assert.equal(gtagEvents.length, 1);
  assert.equal(gtagEvents[0][0], 'event');
  assert.equal(gtagEvents[0][1], 'sn_atc_context');
  assert.equal(gtagEvents[0][2].atc_button_source, 'sticky_buy_now');
  assert.equal(gtagEvents[0][2].atc_event_type, 'buy_now');
});

test('suntneew-analytics-head classifies Meta paid traffic separately from Google paid traffic', async (t) => {
  const liquid = new Liquid();
  const rendered = await liquid.parseAndRender(headSnippet, {
    request: { page_type: 'product' },
    template: { suffix: 'a20' },
    product: { handle: 'suntneew-a20-jump-starter-8000mah' },
  });

  const cases = [
    ['https://www.suntneew.com/products/a20?fbclid=IwZX&utm_source=facebook&utm_medium=paid', 'meta_paid'],
    ['https://www.suntneew.com/products/a20?gad_source=1&gclid=CjwK', 'google_paid'],
    ['https://www.suntneew.com/products/a20', 'organic_or_direct'],
  ];

  for (const [url, expectedBucket] of cases) {
    const dom = new JSDOM(`<!doctype html><html><head>${rendered}</head><body></body></html>`, {
      url,
      runScripts: 'dangerously',
    });
    t.after(() => dom.window.close());
    const q = dom.window.clarity.q || [];
    const bucketCall = q.find((args) => args[0] === 'set' && args[1] === 'traffic_bucket');
    assert.ok(bucketCall, `expected traffic_bucket for ${url}`);
    assert.equal(bucketCall[2], expectedBucket);
  }
});
