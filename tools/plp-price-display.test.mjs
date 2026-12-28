import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { Liquid } from 'liquidjs';

const read = (rel) => fs.readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
const priceListTpl = read('snippets/price-list.liquid');
const productBadgesTpl = read('snippets/product-badges.liquid');
const parseTemplateJson = (raw) => JSON.parse(raw.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));

const engine = new Liquid();
engine.registerFilter('money', (cents) => `$${(Number(cents || 0) / 100).toFixed(2)}`);
engine.registerFilter('money_with_currency', (cents) => `$${(Number(cents || 0) / 100).toFixed(2)} USD`);
engine.registerFilter('t', (key, ...args) => {
  const opts = Object.fromEntries(args);
  if (key === 'product.price.from_price_html') return `From ${opts.price_min}`;
  if (key === 'product.general.discount_badge_html') return `${opts.savings} OFF`;
  if (key === 'product.general.sold_out_badge') return 'Sold out';
  return key;
});

const a20Product = {
  price: 4999,
  compare_at_price: 6699,
  price_varies: true,
  available: true,
  selected_or_first_available_variant: {
    id: 51848503001383,
    title: '8000mAh / Red / 1 unit',
    price: 6099,
    compare_at_price: 6699,
    available: true,
  },
  variants: [
    { id: 51848503001383, title: '8000mAh / Red / 1 unit', price: 6099, compare_at_price: 6699, available: true },
    { id: 51847425032487, title: '8000mAh / Orange / 1 unit', price: 6099, compare_at_price: 6699, available: true },
    { id: 51864706285863, title: '12000mAh / Orange / 1 unit', price: 4999, compare_at_price: 6699, available: false },
    { id: 52569105039655, title: '8000mAh / Orange / 2 units', price: 11198, compare_at_price: 13398, available: true },
  ],
  metafields: { custom: { badges: { value: [] } } },
};

const g31Product = {
  price: 29999,
  compare_at_price: 65998,
  price_varies: true,
  available: true,
  selected_or_first_available_variant: {
    id: 1,
    title: '1 unit',
    price: 29999,
    compare_at_price: null,
    available: true,
  },
  variants: [
    { id: 1, title: '1 unit', price: 29999, compare_at_price: null, available: true },
    { id: 2, title: '2 units', price: 59998, compare_at_price: 65998, available: true },
    { id: 3, title: '4 units', price: 119996, compare_at_price: 131996, available: true },
  ],
  metafields: { custom: { badges: { value: [] } } },
};

const renderPrice = (product, settings = {}) =>
  engine.parseAndRenderSync(priceListTpl, {
    product,
    hide_unit_price: true,
    settings: {
      plp_show_compare_at_price: false,
      plp_show_discount_badge: false,
      plp_show_from_prefix: false,
      ...settings,
    },
  });

const renderBadges = (product, settings = {}) =>
  engine.parseAndRenderSync(productBadgesTpl, {
    product,
    context: 'card',
    class: 'product-card__badge-list',
    settings: {
      plp_show_compare_at_price: false,
      plp_show_discount_badge: false,
      plp_show_from_prefix: false,
      ...settings,
    },
  });

test('price-list card default shows single in-stock display price without From or compare-at', () => {
  const a20Html = renderPrice(a20Product);
  assert.match(a20Html, /\$60\.99/);
  assert.doesNotMatch(a20Html, /49\.99/);
  assert.doesNotMatch(a20Html, /66\.99/);
  assert.doesNotMatch(a20Html, /From /);
  assert.doesNotMatch(a20Html, /<compare-at-price/);

  const g31Html = renderPrice(g31Product);
  assert.match(g31Html, /\$299\.99/);
  assert.doesNotMatch(g31Html, /659\.98/);
  assert.doesNotMatch(g31Html, /From /);
  assert.doesNotMatch(g31Html, /<compare-at-price/);
});

test('price-list card with compare-at enabled uses active variant compare-at only', () => {
  const a20Html = renderPrice(a20Product, { plp_show_compare_at_price: true });
  assert.match(a20Html, /\$60\.99/);
  assert.match(a20Html, /\$66\.99/);
  assert.doesNotMatch(a20Html, /49\.99/);

  const g31Html = renderPrice(g31Product, { plp_show_compare_at_price: true });
  assert.match(g31Html, /\$299\.99/);
  assert.doesNotMatch(g31Html, /659\.98/);
  assert.doesNotMatch(g31Html, /<compare-at-price/);
});

test('price-list card with From enabled ignores out-of-stock variants', () => {
  const a20Html = renderPrice(a20Product, { plp_show_from_prefix: true });
  assert.match(a20Html, /From \$60\.99/);
  assert.doesNotMatch(a20Html, /49\.99/);
});

test('product-badges card hides % OFF by default and avoids cross-variant/OOS bugs when enabled', () => {
  assert.doesNotMatch(renderBadges(a20Product), /on-sale-badge/);
  assert.doesNotMatch(renderBadges(g31Product), /on-sale-badge/);

  const a20On = renderBadges(a20Product, { plp_show_discount_badge: true });
  assert.match(a20On, /9% OFF/);
  assert.doesNotMatch(a20On, /25% OFF/);

  const g31On = renderBadges(g31Product, { plp_show_discount_badge: true });
  assert.doesNotMatch(g31On, /on-sale-badge/);
  assert.doesNotMatch(g31On, /55% OFF/);
});

test('unlocked Shop and series collection JSON templates parse cleanly', () => {
  for (const rel of [
    'templates/page.shop.json',
    'templates/collection.series-rv.json',
    'templates/collection.series-jump.json',
    'templates/collection.series-home.json',
  ]) {
    const parsed = parseTemplateJson(read(rel));
    assert.ok(parsed.sections && Object.keys(parsed.sections).length > 0, `${rel} missing sections`);
    assert.ok(Array.isArray(parsed.order) && parsed.order.length > 0, `${rel} missing order`);
  }
});
