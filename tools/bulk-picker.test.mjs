import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { Liquid } from 'liquidjs';

const read = (rel) => fs.readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
const bulkPickerTpl = read('snippets/suntneew-bulk-picker.liquid');
const bulkPickerJs = read('assets/suntneew-bulk-picker.js');
const bulkPickerCss = read('assets/suntneew-bulk-picker.css');

const engine = new Liquid();
engine.registerFilter('asset_url', (val) => `/cdn/shop/assets/${val}`);
engine.registerFilter('stylesheet_tag', (url) => `<link rel="stylesheet" href="${url}">`);

const ALL_12_HANDLES = [
  'suntneew-12-8v-230ah-lifepo4-rv-battery',
  'suntneew-a3-jump-starter-16000mah',
  'suntneew-m7-4000a-jump-starter-air-compressor',
  'suntneew-b21ap-5000a-jump-starter-air-compressor',
  'suntneew-oj02-obd2-jump-starter',
  'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24',
  'suntneew-a20-jump-starter-8000mah',
  'suntneew-kb700-fan-jump-starter-7-200mah',
  'suntneew-u32-portable-car-jump-starter-10-000mah',
  'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31',
  'suntneew-12-8v-314ah-lifepo4-rv-battery',
  'suntneew-u23-portable-car-jump-starter-8-000mah',
];

function renderPickerHtml(product, selectedVariant, settingsOverrides = {}) {
  return engine.parseAndRenderSync(bulkPickerTpl, {
    product,
    selected_variant: selectedVariant,
    cart: { currency: { iso_code: 'USD' } },
    shop: { currency: 'USD' },
    settings: {
      sn_promo_enabled: true,
      sn_promo_code: 'SN5',
      sn_promo_percent: 5,
      sn_promo_min_order: 45,
      sn_holiday_promo_enabled: true,
      sn_holiday_start_iso: '2026-12-17T05:00:00Z',
      sn_holiday_end_iso: '2027-01-04T04:59:59Z',
      sn_g31_1_off: 16,
      sn_g31_2_off: 49,
      sn_g31_4_off: 119,
      sn_holiday_a20_1_off: 14,
      sn_holiday_a20_2_off: 22,
      sn_holiday_a20_4_off: 42,
      sn_holiday_m7_off: 7,
      sn_holiday_g24_off: 20,
      ...settingsOverrides,
    },
    pdp_coupon_enabled: true,
    pdp_coupon_code: '',
    pdp_coupon_amount: 0,
    pdp_coupon_percent: 0,
    pdp_coupon_pack2_amount: 0,
    pdp_coupon_pack4_amount: 0,
  });
}

async function mountPicker({ pickerHtml, hostHtml, url = 'https://suntneew.com/products/test' }) {
  const dom = new JSDOM(
    `<!doctype html><html><body>${pickerHtml}${hostHtml}</body></html>`,
    { url, runScripts: 'outside-only' }
  );
  const events = [];
  dom.window.document.addEventListener('suntneew:bulk-change', (e) => {
    events.push(e.detail);
  });
  dom.window.eval(bulkPickerJs);
  await new Promise((resolve) => setTimeout(resolve, 90));
  return { dom, document: dom.window.document, events };
}

function assertCleanCards(document, expectedHeading) {
  assert.equal(document.querySelector('.sn-bp-label')?.textContent.trim(), expectedHeading);
  assert.equal(document.querySelector('[data-sn-bp-bulk-bar]'), null);
  assert.equal(document.querySelector('[data-sn-bp-panel]'), null);
  assert.equal(document.querySelector('[data-sn-bp-unit-inline]'), null);
  assert.doesNotMatch(document.querySelector('.sn-bp-root').textContent, /5\+\s*Bulk|Bulk Savings|Enter qty|coupon|\/ea|\/pack|\$/i);

  const cards = [...document.querySelectorAll('[data-sn-bp-card]')];
  assert.equal(cards.length, 3);
  assert.deepEqual(
    cards.map((c) => c.textContent.trim()),
    ['1 Pack', '2 Packs', '4 Packs']
  );
  for (const card of cards) {
    assert.equal(card.querySelectorAll('*').length, 1);
    assert.equal(card.firstElementChild?.className, 'sn-bp-card__title');
  }
  return cards;
}

test('A20 multi-variant JS renders only 1/2/4 Pack labels and syncs radios, prices, and events', async () => {
  const variants = [
    { id: 51848503001383, title: '8000mAh / Red / 1 unit', option1: '8000mAh', option2: 'Red', option3: '1 unit', price: 4999, compare_at_price: 6699, available: true, inventory_quantity: 100, inventory_policy: 'deny' },
    { id: 52569105137959, title: '8000mAh / Red / 2 units', option1: '8000mAh', option2: 'Red', option3: '2 units', price: 9198, compare_at_price: 13398, available: true, inventory_quantity: 100, inventory_policy: 'deny' },
    { id: 52569105170727, title: '8000mAh / Red / 4 units', option1: '8000mAh', option2: 'Red', option3: '4 units', price: 17796, compare_at_price: 26796, available: true, inventory_quantity: 100, inventory_policy: 'deny' },
  ];
  const product = { handle: 'suntneew-a20-jump-starter-8000mah', variants };
  const pickerHtml = renderPickerHtml(product, variants[0]);
  const hostHtml = `
    <div id="pack-choices">
      <input type="radio" name="pack" value="1 unit" checked>
      <input type="radio" name="pack" value="2 units">
      <input type="radio" name="pack" value="4 units">
    </div>
    <form>
      <input id="selected-variant" value="51848503001383">
      <input id="quantity" value="1">
      <button id="purchase-button"><span id="purchase-label">Add to cart</span></button>
    </form>
    <div id="total-price"></div>
    <div id="compare-price"></div>
    <div id="discount-badge"></div>
    <div id="sticky-total"></div>
    <div id="sticky-options"></div>
    <span id="sticky-purchase-label"></span>
  `;

  const { document, events } = await mountPicker({ pickerHtml, hostHtml });
  assert.ok(document.body.classList.contains('sn-has-bulk-picker'));
  let cards = assertCleanCards(document, 'Choose Quantity');
  assert.equal(cards[0].getAttribute('aria-pressed'), 'true');
  assert.equal(document.getElementById('total-price').textContent, '$49.99');
  assert.equal(events.at(-1).isBulk, false);
  assert.equal(events.at(-1).variantId, '51848503001383');
  assert.equal(events.at(-1).total, 4999);

  // Switch to 2 Pack
  cards[1].click();
  cards = assertCleanCards(document, 'Choose Quantity');
  assert.equal(cards[1].getAttribute('aria-pressed'), 'true');
  assert.equal(document.querySelector('#pack-choices input[value="2 units"]').checked, true);
  assert.equal(document.getElementById('total-price').textContent, '$91.98');
  assert.equal(document.getElementById('purchase-label').textContent, 'Add 2 Units to Cart');
  assert.equal(document.getElementById('sticky-purchase-label').textContent, 'Add 2 Units to Cart');
  assert.equal(events.at(-1).variantId, '52569105137959');
  assert.equal(events.at(-1).packQty, 2);
  assert.equal(events.at(-1).total, 9198);
  assert.equal(events.at(-1).isBulk, false);
  assert.equal(events.at(-1).isVariantPriced, true);

  // Switch to 4 Pack
  cards[2].click();
  cards = assertCleanCards(document, 'Choose Quantity');
  assert.equal(cards[2].getAttribute('aria-pressed'), 'true');
  assert.equal(document.querySelector('#pack-choices input[value="4 units"]').checked, true);
  assert.equal(document.getElementById('total-price').textContent, '$177.96');
  assert.equal(document.getElementById('purchase-label').textContent, 'Add 4 Units to Cart');
  assert.equal(document.getElementById('sticky-purchase-label').textContent, 'Add 4 Units to Cart');
  assert.equal(events.at(-1).variantId, '52569105170727');
  assert.equal(events.at(-1).packQty, 4);
  assert.equal(events.at(-1).total, 17796);
  assert.equal(events.at(-1).isBulk, false);
});

test('G31 multi-variant RV renders System Configuration without Bulk Savings and clicks matching variant button', async () => {
  const variants = [
    { id: 51847422509351, title: '1 unit', option1: '1 unit', option2: null, option3: null, price: 21500, compare_at_price: 25900, available: true, inventory_quantity: 50, inventory_policy: 'deny' },
    { id: 52569095766311, title: '2 units', option1: '2 units', option2: null, option3: null, price: 39800, compare_at_price: 51800, available: true, inventory_quantity: 50, inventory_policy: 'deny' },
    { id: 52569095799079, title: '4 units', option1: '4 units', option2: null, option3: null, price: 77300, compare_at_price: 103600, available: true, inventory_quantity: 50, inventory_policy: 'deny' },
  ];
  const product = { handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31', variants };
  const pickerHtml = renderPickerHtml(product, variants[0]);
  const clickedVariantIds = [];
  const hostHtml = `
    <div data-sn-rv-pack-picker>
      <button type="button" data-sn-variant-id="51847422509351"></button>
      <button type="button" data-sn-variant-id="52569095766311"></button>
      <button type="button" data-sn-variant-id="52569095799079"></button>
    </div>
    <form>
      <input id="selected-variant" value="51847422509351">
      <input id="quantity" value="1">
      <button id="purchase-button"><span id="purchase-label">Add to cart</span></button>
    </form>
    <div id="total-price"></div>
  `;

  const { document, events } = await mountPicker({ pickerHtml, hostHtml });
  for (const btn of document.querySelectorAll('[data-sn-variant-id]')) {
    btn.addEventListener('click', () => {
      clickedVariantIds.push(btn.dataset.snVariantId);
      document.getElementById('selected-variant').value = btn.dataset.snVariantId;
    });
  }

  let cards = assertCleanCards(document, 'System Configuration');
  cards[1].click();
  cards = assertCleanCards(document, 'System Configuration');
  assert.deepEqual(clickedVariantIds, ['52569095766311']);
  assert.equal(document.getElementById('total-price').textContent, '$398.00');
  assert.equal(events.at(-1).variantId, '52569095766311');
  assert.equal(events.at(-1).total, 39800);
  assert.equal(events.at(-1).isBulk, false);
});

test('single-variant SKU (B21AP) applies 8% / 11% pack pricing and updates quantity', async () => {
  const variants = [
    { id: 900001, title: 'Default Title', option1: 'Default Title', option2: null, option3: null, price: 10000, compare_at_price: 12000, available: true, inventory_quantity: 50, inventory_policy: 'deny' },
  ];
  const product = { handle: 'suntneew-b21ap-5000a-jump-starter-air-compressor', variants };
  const pickerHtml = renderPickerHtml(product, variants[0]);
  const hostHtml = `
    <form>
      <input id="selected-variant" value="900001">
      <input id="quantity" value="1">
      <button id="purchase-button"><span id="purchase-label">Add to cart</span></button>
    </form>
    <div id="total-price"></div>
  `;

  const { document, events } = await mountPicker({ pickerHtml, hostHtml });
  let cards = assertCleanCards(document, 'Choose Quantity');

  cards[1].click();
  cards = assertCleanCards(document, 'Choose Quantity');
  assert.equal(document.getElementById('quantity').value, '2');
  assert.equal(document.getElementById('total-price').textContent, '$184.00');
  assert.equal(document.getElementById('purchase-label').textContent, 'Add 2 Units to Cart');
  assert.equal(events.at(-1).qty, 2);
  assert.equal(events.at(-1).total, 18400);
  assert.equal(events.at(-1).pct, 8);
  assert.equal(events.at(-1).isBulk, false);

  cards[2].click();
  assert.equal(document.getElementById('quantity').value, '4');
  assert.equal(document.getElementById('total-price').textContent, '$356.00');
  assert.equal(document.getElementById('purchase-label').textContent, 'Add 4 Units to Cart');
  assert.equal(events.at(-1).qty, 4);
  assert.equal(events.at(-1).total, 35600);
  assert.equal(events.at(-1).pct, 11);
  assert.equal(events.at(-1).isBulk, false);
});

test('all 12 US SKU handles render clean SSR 1/2/4 Pack markup without bulk bar or panel', () => {
  for (const handle of ALL_12_HANDLES) {
    const variant = { id: 1, title: '1 unit', option1: '1 unit', option2: null, option3: '1 unit', price: 10000, compare_at_price: 0, available: true, inventory_quantity: 50, inventory_policy: 'deny' };
    const html = renderPickerHtml({ handle, variants: [variant] }, variant);
    const doc = new JSDOM(html).window.document;
    const isRv = handle.includes('rv-battery');
    assert.ok(doc.querySelector('.sn-bp-root'), `missing .sn-bp-root for ${handle}`);
    assertCleanCards(doc, isRv ? 'System Configuration' : 'Choose Quantity');
  }
  assert.doesNotMatch(bulkPickerCss, /\.sn-bp-bulk-bar|\.sn-bp-panel|\.sn-bp-card__deal|\.sn-bp-card__price/);
});
