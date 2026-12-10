import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// npm install --prefix /tmp/suntneew-seo-tests liquidjs@10.29.0
// LIQUIDJS_MODULE=/tmp/suntneew-seo-tests/node_modules/liquidjs/dist/liquid.node.mjs node --test tools/seo-theme.test.mjs
const { Liquid } = await import(process.env.LIQUIDJS_MODULE || 'liquidjs');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engine = new Liquid({ root: path.join(root, 'snippets'), extname: '.liquid' });
engine.registerFilter('asset_url', name => `/cdn/shop/t/test/assets/${name}?v=test`);
const locales = ['en.default', 'de', 'es', 'fr', 'it', 'pt-BR', 'ja', 'ar'];
const descriptions = Object.fromEntries(locales.map(locale => {
  const raw = fs.readFileSync(path.join(root, `locales/${locale}.json`), 'utf8').replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
  return [locale, JSON.parse(raw).suntneew_seo];
}));
engine.registerFilter('t', function (key) {
  if (key === 'general.home') return 'Home';
  const locale = this.context.get(['test_locale']) || 'en.default';
  const value = descriptions[locale]?.[key.replace('suntneew_seo.', '')];
  assert.ok(value, `Missing translation ${locale}: ${key}`);
  return value;
});

test('all bundled variants referenced by rendered images exist, including tiny thumbnails', async () => {
  const sources = JSON.parse(fs.readFileSync(path.join(root, 'tools/seo-asset-sources.json')));
  for (const asset_name of sources) {
    for (const thumbnail of [false, true]) {
      const html = await engine.renderFile('suntneew-asset-image', { asset_name, thumbnail, alt: 'A & B "battery"' });
      const urls = [...html.matchAll(/\/assets\/([^?" ,]+)\?v=test/g)].map(m => m[1]);
      assert.ok(urls.length >= 2, asset_name);
      for (const name of urls) assert.ok(fs.existsSync(path.join(root, 'assets', name)), `Missing ${name}`);
      assert.match(html, /alt="A &amp; B (?:&quot;|&#34;)battery(?:&quot;|&#34;)"/);
      assert.match(html, /loading="lazy"/);
      if (thumbnail) assert.ok(urls.every(name => /-(160|320)\.webp$/.test(name)), asset_name);
    }
  }
});

test('new assets retain their source, hero loading priority and dimensions', async () => {
  const html = await engine.renderFile('suntneew-asset-image', { asset_name: 'new-battery.png', width: 500, height: 300, loading: 'eager', fetchpriority: 'high' });
  assert.match(html, /new-battery\.png/);
  assert.match(html, /width="500" height="300"/);
  assert.match(html, /loading="eager" fetchpriority="high"/);
});

test('local links preserve languages, queries and external destinations without double prefixes', async () => {
  const cases = [
    ['/fr', '/pages/contact-us', '/fr/pages/contact-us'],
    ['/pt', '/policies/shipping-policy', '/pt/policies/shipping-policy'],
    ['/', '/pages/contact-us', '/pages/contact-us'],
    ['/fr', '/fr/pages/contact-us', '/fr/pages/contact-us'],
    ['/ar', 'https://example.com/manual.pdf', 'https://example.com/manual.pdf'],
    ['/ja', '#manual', '#manual'],
    ['/de', '/pages/contact-us?a=1&b=2', '/de/pages/contact-us?a=1&amp;b=2'],
  ];
  for (const [root_url, url, expected] of cases) {
    assert.equal(await engine.renderFile('suntneew-local-url', { routes: { root_url }, url }), expected);
  }
});

test('SEO descriptions render in eight languages and normalize indexable lengths', async () => {
  for (const test_locale of locales) {
    const html = await engine.renderFile('suntneew-seo-head', { test_locale, page_title: 'Shipping Policy', page_description: 'Automatic body excerpt '.repeat(20), current_page: 1, request: { page_type: 'page', path: '/pages/shipping-policy' }, page: { handle: 'shipping-policy' } });
    assert.ok(html.includes(descriptions[test_locale].shipping), test_locale);
    assert.equal((html.match(/name="description"/g) || []).length, 1);
  }
  const native = '製品の仕様と対応機器をご確認ください。';
  const html = await engine.renderFile('suntneew-seo-head', { page_title: 'Battery', page_description: native, product: { metafields: { global: { description_tag: native } } }, current_page: 1, request: { page_type: 'product', path: '/ja/products/battery' } });
  assert.ok(html.includes(native));
  const normalized = html.match(/name="description" content="([^"]*)"/)[1];
  assert.ok(normalized.length >= 110, `short product description was not expanded: ${normalized.length}`);
  assert.ok(normalized.length <= 155, `short product description exceeded the cap: ${normalized.length}`);
  const excerpt = 'Compact power for RVs. ' + 'Product support and detailed specifications for planning your battery installation. '.repeat(5);
  const generated = await engine.renderFile('suntneew-seo-head', { page_title: 'Battery', page_description: excerpt, current_page: 1, request: { page_type: 'product', path: '/products/battery' } });
  const description = generated.match(/name="description" content="([^"]*)"/)[1];
  assert.ok(description.length >= 110, 'Long body excerpts should stay useful after normalization');
  assert.ok(description.length <= 155, 'Indexable descriptions should stay below the audit cap');
});

test('German-only 10 kWh landing page noindexes untranslated fallback URLs', async () => {
  const fallback = await engine.renderFile('suntneew-seo-head', {
    page_title: '10 kWh Battery Storage',
    page_description: 'English fallback content',
    current_page: 1,
    request: { page_type: 'page', path: '/fr/pages/10-kwh-battery-storage' },
    page: { handle: '10-kwh-battery-storage', metafields: { global: {} } },
  });
  assert.match(fallback, /<meta name="robots" content="noindex,follow">/);

  const german = await engine.renderFile('suntneew-seo-head', {
    page_title: 'Batteriespeicher 10 kWh',
    page_description: 'Deutsche Inhalte fuer den Batteriespeicher mit 10 kWh.',
    current_page: 1,
    request: { page_type: 'page', path: '/de/pages/batteriespeicher-10-kwh' },
    page: { handle: 'batteriespeicher-10-kwh', metafields: { global: {} } },
  });
  assert.doesNotMatch(german, /<meta name="robots" content="noindex,follow">/);
});

test('US homepage and power-calculator render upgraded SEO title and meta description', async () => {
  const homeHtml = await engine.renderFile('suntneew-seo-head', {
    page_title: 'suntneew | Power for Life on the Road and Beyond',
    page_description: 'Reliable power for life on the road and beyond',
    current_page: 1,
    request: { page_type: 'index', path: '/', locale: { iso_code: 'en' } },
  });
  assert.match(homeHtml, /<title>SuntNeew \| 12V LiFePO4 RV Batteries &amp; Portable Car Jump Starters<\/title>/);
  const homeDesc = homeHtml.match(/name="description" content="([^"]*)"/)[1];
  assert.equal(homeDesc.length, 153);

  const calcFallbackHtml = await engine.renderFile('suntneew-seo-head', {
    page_title: 'SuntNeew Power Planner',
    page_description: '',
    current_page: 1,
    request: { page_type: 'page', path: '/pages/power-calculator', locale: { iso_code: 'en' } },
    page: { handle: 'power-calculator', metafields: { global: {} } },
  });
  assert.match(calcFallbackHtml, /<title>RV Battery Size &amp; Watt-Hour Calculator \| SuntNeew Power Planner<\/title>/);

  const calcCustomTitle = 'RV Battery Size &amp; Watt-Hour Calculator | SuntNeew Power Planner';
  const calcCustomDesc = 'Calculate RV daily watt-hours, inverter draw, and ideal 12V LiFePO4 battery capacity (100Ah, 230Ah, 314Ah). Free tool for campers & off-grid systems.';
  const calcCustomHtml = await engine.renderFile('suntneew-seo-head', {
    page_title: 'RV Battery Size & Watt-Hour Calculator | SuntNeew Power Planner',
    page_description: calcCustomDesc,
    current_page: 1,
    request: { page_type: 'page', path: '/pages/power-calculator', locale: { iso_code: 'en' } },
    page: {
      handle: 'power-calculator',
      metafields: { global: { title_tag: 'RV Battery Size & Watt-Hour Calculator | SuntNeew Power Planner', description_tag: calcCustomDesc } },
    },
  });
  assert.ok(calcCustomHtml.includes(`<title>${calcCustomTitle}</title>`));
  assert.equal(calcCustomHtml.match(/name="description" content="([^"]*)"/)[1], calcCustomDesc.replace(/&/g, '&amp;'));

  const preEscapedHtml = await engine.renderFile('suntneew-seo-head', {
    page_title: 'RV Battery Size &amp; Watt-Hour Calculator | SuntNeew Power Planner',
    page_description: 'Free tool for campers &amp; off-grid systems.',
    current_page: 1,
    request: { page_type: 'page', path: '/pages/power-calculator', locale: { iso_code: 'en' } },
    page: {
      handle: 'power-calculator',
      metafields: {
        global: {
          title_tag: 'RV Battery Size &amp; Watt-Hour Calculator | SuntNeew Power Planner',
          description_tag: 'Free tool for campers &amp; off-grid systems.'
        }
      }
    }
  });
  assert.ok(preEscapedHtml.includes(`<title>${calcCustomTitle}</title>`));
  assert.ok(!preEscapedHtml.includes('&amp;amp;'));
});

test('US homepage microdata renders valid WebSite and Organization JSON-LD with Trustpilot sameAs support', async () => {
  const extractJsonLd = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));

  const htmlWithSocials = await engine.renderFile('microdata-schema', {
    request: { page_type: 'index', origin: 'https://www.suntneew.com', locale: { iso_code: 'en' } },
    routes: { search_url: '/search' },
    shop: {
      url: 'https://www.suntneew.com',
      brand: {
        short_description: 'Old generic desc',
        slogan: 'Power for Life on the Road and Beyond',
        metafields: {
          social_links: {
            youtube: { value: 'https://www.youtube.com/@SuntNeew' },
          },
        },
      },
    },
    settings: {
      social_youtube: 'https://www.youtube.com/@SuntNeew',
      social_trustpilot: 'https://www.trustpilot.com/review/www.suntneew.com',
    },
  });

  const blocks = extractJsonLd(htmlWithSocials);
  assert.equal(blocks.length, 2);
  const [website, org] = blocks[1];
  assert.equal(website['@type'], 'WebSite');
  assert.equal(website['@id'], 'https://www.suntneew.com/#website');
  assert.equal(website.publisher['@id'], 'https://www.suntneew.com/#organization');

  assert.equal(org['@type'], 'Organization');
  assert.equal(org['@id'], 'https://www.suntneew.com/#organization');
  assert.match(org.description, /12V LiFePO4 RV batteries/);
  assert.match(org.description, /portable 12V car jump starters/);
  assert.equal(org.email, 'info@suntneew.com');
  assert.equal(org.areaServed.name, 'United States');
  assert.equal(org.contactPoint[0].url, 'https://www.suntneew.com/pages/contact-us');
  assert.equal(org.knowsAbout.length, 4);
  assert.deepEqual(org.sameAs, [
    'https://www.youtube.com/@SuntNeew',
    'https://www.trustpilot.com/review/www.suntneew.com',
  ]);

  const htmlEmptySocials = await engine.renderFile('microdata-schema', {
    request: { page_type: 'index', origin: 'https://www.suntneew.com', locale: { iso_code: 'en' } },
    routes: { search_url: '/search' },
    shop: {
      url: 'https://www.suntneew.com',
      brand: {
        short_description: 'Old generic desc',
        slogan: 'Power for Life on the Road and Beyond',
        metafields: { social_links: {} },
      },
    },
    settings: {},
  });

  const emptyBlocks = extractJsonLd(htmlEmptySocials);
  assert.equal(emptyBlocks.length, 2);
  assert.equal(emptyBlocks[1][1].sameAs, undefined);
});
