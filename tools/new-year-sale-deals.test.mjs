import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Liquid } from 'liquidjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(rootDir, rel), 'utf8');

const sectionRaw = read('sections/suntneew-bf-deals.liquid');
const schemaMatch = sectionRaw.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/);
assert.ok(schemaMatch, 'suntneew-bf-deals.liquid must declare a schema block');
const schema = JSON.parse(schemaMatch[1]);
const sectionTemplate = sectionRaw.replace(/{% schema %}[\s\S]*?{% endschema %}/, '');

const engine = new Liquid({
  root: [path.join(rootDir, 'snippets')],
  extname: '.liquid',
});

const fmtUsd = (cents, stripZero = false) => {
  const num = Number(cents || 0) / 100;
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: stripZero && Number.isInteger(num) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `$${formatted}`;
};

engine.registerFilter('asset_url', (name) => `/assets/${name}`);
engine.registerFilter('stylesheet_tag', (url) => `<link rel="stylesheet" href="${url}">`);
engine.registerFilter('image_url', (img) => (typeof img === 'string' ? img : img?.src || 'https://cdn.example/img.jpg'));
engine.registerFilter('money', (cents) => fmtUsd(cents, false));
engine.registerFilter('money_without_trailing_zeros', (cents) => fmtUsd(cents, true));
engine.registerFilter('date', (value, fmt) => {
  if (fmt === '%s') {
    const ms = value === 'now' ? Date.parse('2026-12-30T03:00:00Z') : Date.parse(value);
    return String(Math.floor(ms / 1000));
  }
  return String(value);
});

const makeProduct = ({ handle, title, variants }) => {
  const first = variants[0];
  return {
    handle,
    title,
    url: `/products/${handle}`,
    price: first.price,
    compare_at_price: first.compare_at_price,
    selected_or_first_available_variant: first,
    variants,
    featured_image: { src: `https://cdn.example/${handle}.jpg` },
  };
};

const liveProducts = () => ({
  'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31': makeProduct({
    handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31',
    title: 'SuntNeew 12V 100Ah LiFePO4 Deep Cycle Lithium Battery - Group 31',
    variants: [
      { id: 51847422509351, title: '1 unit', price: 29999, compare_at_price: null, available: true },
      { id: 52569095766311, title: '2 units', price: 59998, compare_at_price: 65998, available: true },
      { id: 52569095799079, title: '4 units', price: 119996, compare_at_price: 131996, available: true },
    ],
  }),
  'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24': makeProduct({
    handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-24',
    title: 'SuntNeew 12V 100Ah LiFePO4 Deep Cycle Lithium Battery - Group 24',
    variants: [{ id: 51847424934183, title: 'Default Title', price: 28999, compare_at_price: 37999, available: true }],
  }),
  'suntneew-12-8v-230ah-lifepo4-rv-battery': makeProduct({
    handle: 'suntneew-12-8v-230ah-lifepo4-rv-battery',
    title: 'SuntNeew 12V 230Ah LiFePO4 Deep Cycle Lithium Battery',
    variants: [{ id: 51847424966951, title: 'Default Title', price: 56999, compare_at_price: 74999, available: true }],
  }),
  'suntneew-12-8v-314ah-lifepo4-rv-battery': makeProduct({
    handle: 'suntneew-12-8v-314ah-lifepo4-rv-battery',
    title: 'SuntNeew 12V 314Ah LiFePO4 Deep Cycle Lithium Battery',
    variants: [{ id: 51847424999719, title: 'Default Title', price: 67999, compare_at_price: 89999, available: true }],
  }),
  'suntneew-a20-jump-starter-8000mah': makeProduct({
    handle: 'suntneew-a20-jump-starter-8000mah',
    title: 'SuntNeew A20 Portable Car Jump Starter',
    variants: [
      { id: 51848503001383, title: '8000mAh / Red / 1 unit', price: 6099, compare_at_price: 6699, available: true },
      { id: 51847425032487, title: '8000mAh / Orange / 1 unit', price: 6099, compare_at_price: 6699, available: true },
      { id: 52569105137959, title: '8000mAh / Red / 2 units', price: 11198, compare_at_price: 13398, available: true },
      { id: 52569105170727, title: '8000mAh / Red / 4 units', price: 20396, compare_at_price: 26796, available: true },
    ],
  }),
  'suntneew-a3-jump-starter-16000mah': makeProduct({
    handle: 'suntneew-a3-jump-starter-16000mah',
    title: 'SuntNeew A3 Portable Car Jump Starter',
    variants: [{ id: 51847425130791, title: 'Default Title', price: 9999, compare_at_price: 9999, available: true }],
  }),
  'suntneew-u23-portable-car-jump-starter-8-000mah': makeProduct({
    handle: 'suntneew-u23-portable-car-jump-starter-8-000mah',
    title: 'SuntNeew U23 Portable Car Jump Starter - 8,000mAh',
    variants: [{ id: 51873252213031, title: 'Default Title', price: 6799, compare_at_price: 6999, available: true }],
  }),
  'suntneew-u32-portable-car-jump-starter-10-000mah': makeProduct({
    handle: 'suntneew-u32-portable-car-jump-starter-10-000mah',
    title: 'SuntNeew U32 Portable Car Jump Starter - 10,000mAh',
    variants: [{ id: 51873264828711, title: 'Default Title', price: 6999, compare_at_price: 7499, available: true }],
  }),
  'suntneew-kb700-fan-jump-starter-7-200mah': makeProduct({
    handle: 'suntneew-kb700-fan-jump-starter-7-200mah',
    title: 'SuntNeew KP700 Fan Portable Car Jump Starter - 7,200mAh',
    variants: [{ id: 51917631881511, title: 'Default Title', price: 10599, compare_at_price: 12499, available: true }],
  }),
  'suntneew-oj02-obd2-jump-starter': makeProduct({
    handle: 'suntneew-oj02-obd2-jump-starter',
    title: 'SuntNeew OJ02 OBD2 Portable Car Jump Starter',
    variants: [{ id: 52026696859943, title: 'Default Title', price: 9399, compare_at_price: 9799, available: true }],
  }),
  'suntneew-b21ap-5000a-jump-starter-air-compressor': makeProduct({
    handle: 'suntneew-b21ap-5000a-jump-starter-air-compressor',
    title: 'SuntNeew B21AP 5000A Jump Starter with 160 PSI Air Compressor',
    variants: [{ id: 52692977418535, title: 'Default Title', price: 13999, compare_at_price: 16999, available: true }],
  }),
  'suntneew-m7-4000a-jump-starter-air-compressor': makeProduct({
    handle: 'suntneew-m7-4000a-jump-starter-air-compressor',
    title: 'SuntNeew M7 4000A Jump Starter with 150 PSI Air Compressor',
    variants: [{ id: 52739174793511, title: 'Default Title', price: 8899, compare_at_price: 10999, available: true }],
  }),
});

const loadTemplate = () => JSON.parse(read('templates/page.member-drops.json'));

const renderDeals = (products, settingsOverrides = {}) => {
  const tpl = loadTemplate();
  const main = tpl.sections.main;
  const blocks = main.block_order.map((id) => {
    const raw = main.blocks[id];
    const resolvedSettings = { ...raw.settings };
    if (resolvedSettings.product && typeof resolvedSettings.product === 'string') {
      resolvedSettings.product = products[resolvedSettings.product];
    }
    return {
      id,
      type: raw.type,
      shopify_attributes: '',
      settings: resolvedSettings,
    };
  });

  const baseThemeSettings = JSON.parse(read('config/settings_data.json').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '')).current;

  return engine.parseAndRenderSync(sectionTemplate, {
    all_products: products,
    settings: {
      ...baseThemeSettings,
      ...settingsOverrides,
    },
    section: {
      id: 'main',
      settings: main.settings,
      blocks,
    },
  });
};

test('member-drops uses editable JSON template and removes legacy liquid/core files', () => {
  assert.ok(fs.existsSync(path.join(rootDir, 'templates/page.member-drops.json')));
  assert.equal(fs.existsSync(path.join(rootDir, 'templates/page.member-drops.liquid')), false);
  assert.equal(fs.existsSync(path.join(rootDir, 'snippets/sn-core-bf-deals.liquid')), false);

  const tpl = loadTemplate();
  assert.equal(tpl.sections.main.type, 'suntneew-bf-deals');
  assert.equal(tpl.sections.main.block_order.length, 24);
  assert.equal(schema.presets, undefined, 'section must not expose presets outside allowlist');
  assert.ok(schema.max_blocks >= 24, 'max_blocks must accommodate default template blocks');

  const checkIds = (items, scope) => {
    const seen = new Set();
    for (const s of items || []) {
      if (!s.id) continue;
      assert.equal(seen.has(s.id), false, `duplicate setting id ${s.id} in ${scope}`);
      seen.add(s.id);
      if (s.type === 'range') {
        const steps = (s.max - s.min) / s.step;
        assert.ok(Number.isInteger(steps) && steps <= 100, `${s.id} invalid range step count: ${steps}`);
        assert.equal((s.default - s.min) % s.step, 0, `${s.id} default must align with step`);
      }
    }
  };
  checkIds(schema.settings, 'section');
  const seenBlockTypes = new Set();
  for (const b of schema.blocks) {
    assert.equal(seenBlockTypes.has(b.type), false, `duplicate block type ${b.type}`);
    seenBlockTypes.add(b.type);
    checkIds(b.settings, `block:${b.type}`);
  }
});

test('Scenario A: renders live 2026-12-30 US Shopify prices, Jan 10 EST end date, and zero stale Christmas copy', () => {
  const html = renderDeals(liveProducts());

  assert.match(html, /New Year Sale/);
  assert.match(html, /Up to 50%/);
  assert.match(html, /2027-01-11T04:59:59Z/);
  assert.match(html, /Ends Jan 10/);
  assert.match(html, /\$283\.99/);
  assert.match(html, /\$550\.98/);
  assert.match(html, /\$1,080\.96/);
  assert.match(html, /\$49\.99/);
  assert.match(html, /\$91\.98/);
  assert.match(html, /\$163\.96/);
  assert.match(html, /\$81\.99/);
  assert.match(html, /\$269\.99/);
  assert.match(html, /\$105\.99/);
  assert.match(html, /\$64\.59/);

  assert.doesNotMatch(html, /\$189\.00/);
  assert.doesNotMatch(html, /\$35\.99/);
  assert.doesNotMatch(html, /\$62\.99/);
  assert.doesNotMatch(html, /\$229\.99/);
  assert.doesNotMatch(html, /\$79\.99/);
  assert.doesNotMatch(html, /Ends Jan 3/);
  assert.doesNotMatch(html, /Merry Christmas/);
  assert.doesNotMatch(html, /suntneew-holiday-2026-hero-desktop\.webp/);
});

test('Scenario B: mutating PDP prices and Theme Settings immediately updates deal prices and % OFF badges', () => {
  const mutated = liveProducts();
  mutated['suntneew-12-8v-100ah-lifepo4-rv-battery-group-31'] = makeProduct({
    handle: 'suntneew-12-8v-100ah-lifepo4-rv-battery-group-31',
    title: 'SuntNeew 12V 100Ah LiFePO4 Deep Cycle Lithium Battery - Group 31',
    variants: [
      { id: 51847422509351, title: '1 unit', price: 20500, compare_at_price: 32999, available: true },
      { id: 52569095766311, title: '2 units', price: 39899, compare_at_price: 65998, available: true },
      { id: 52569095799079, title: '4 units', price: 79899, compare_at_price: 131996, available: true },
    ],
  });
  mutated['suntneew-a20-jump-starter-8000mah'] = makeProduct({
    handle: 'suntneew-a20-jump-starter-8000mah',
    title: 'SuntNeew A20 Portable Car Jump Starter',
    variants: [
      { id: 51847425032487, title: '8000mAh / Orange / 1 unit', price: 4999, compare_at_price: 6699, available: true },
      { id: 52569105137959, title: '8000mAh / Red / 2 units', price: 9198, compare_at_price: 13398, available: true },
      { id: 52569105170727, title: '8000mAh / Red / 4 units', price: 17796, compare_at_price: 26796, available: true },
    ],
  });

  const html = renderDeals(mutated, {
    sn_holiday_a20_1_off: 14,
  });

  assert.match(html, /\$189\.00/);
  assert.match(html, /43% OFF/);
  assert.match(html, /\$35\.99/);
  assert.match(html, /46% OFF/);
});
