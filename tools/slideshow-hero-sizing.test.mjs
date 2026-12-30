import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { Liquid } from 'liquidjs';

const rawSection = fs.readFileSync(new URL('../sections/slideshow.liquid', import.meta.url), 'utf8');
const schemaMatch = rawSection.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/);
assert.ok(schemaMatch, 'slideshow.liquid should define a schema block');
const schema = JSON.parse(schemaMatch[1]);
const liquidTemplate = rawSection.replace(/{% schema %}[\s\S]*?{% endschema %}/, '');

const engine = new Liquid();
engine.registerFilter('asset_url', (name) => `/assets/${name}`);
engine.registerFilter('image_url', (img) => (typeof img === 'string' ? img : img?.src || 'https://cdn.example/image.jpg'));
engine.registerFilter('image_tag', (src, ...args) => {
  const attrs = Object.fromEntries(args);
  return `<img src="${src}" loading="${attrs.loading || 'lazy'}">`;
});
engine.registerFilter('placeholder_svg_tag', (name, cls) => `<svg data-placeholder="${name}" class="${cls || ''}"></svg>`);
engine.registerFilter('video_tag', () => '<video></video>');
engine.registerFilter('t', (key) => key);
engine.registerFilter('date', (value, fmt) => {
  if (fmt === '%s') {
    const ms = value === 'now' ? Date.parse('2026-12-28T09:00:00Z') : Date.parse(value);
    return String(Math.floor(ms / 1000));
  }
  return String(value);
});
engine.registerTag('render', {
  parse(token) {
    this.rawArgs = token.args;
  },
  render() {
    return '';
  },
});

const baseBlockSettings = (overrides = {}) => ({
  image: null,
  image_asset: '',
  mobile_image: null,
  mobile_image_asset: '',
  image_focal_x: 50,
  image_focal_y: 50,
  content_max_width: 560,
  mobile_text_position: 'place-self-start text-start',
  desktop_text_position: 'sm:place-self-start sm:text-start',
  subheading: '',
  title: '',
  heading_tag: 'h2',
  button_text: '',
  button_link: '/collections/all',
  text_color: { rgb: '255 255 255' },
  button_background: { rgb: '255 255 255' },
  button_text_color: { rgb: '27 36 51' },
  overlay_color: { rgb: '15 28 46' },
  overlay_opacity: 0,
  background: '#0a1b33',
  background_gradient: '',
  ...overrides,
});

const renderSlideshow = (sectionSettings = {}, blocks = null) => {
  const slideBlocks = blocks || [
    {
      id: 'rv_slide',
      type: 'image',
      shopify_attributes: '',
      settings: baseBlockSettings({
        image: { src: 'https://cdn.example/2.4.jpg', width: 1600, height: 800, aspect_ratio: 2.0 },
        mobile_image: { src: 'https://cdn.example/2.5.jpg', width: 900, height: 1125, aspect_ratio: 0.8 },
        image_asset: 'suntneew-xmas-2026-g31-desktop-wide.webp',
        mobile_image_asset: 'suntneew-xmas-2026-g31-mobile.webp',
      }),
    },
    {
      id: 'jump_slide',
      type: 'image',
      shopify_attributes: '',
      settings: baseBlockSettings({
        image_asset: 'suntneew-xmas-2026-a20-desktop-wide.webp',
        mobile_image_asset: 'suntneew-xmas-2026-a20-mobile.webp',
      }),
    },
  ];

  return engine.parseAndRenderSync(liquidTemplate, {
    all_products: {},
    settings: {
      sn_holiday_start_iso: '2026-12-17T05:00:00Z',
      sn_holiday_end_iso: '2027-01-11T04:59:59Z',
    },
    section: {
      id: 'main_slideshow',
      settings: {
        full_width: true,
        allow_transparent_header: false,
        show_initial_transition: false,
        show_holiday_promo_strip: false,
        image_size: 'lg',
        controls_type: 'numbers',
        transition_type: 'fade',
        autoplay: true,
        cycle_speed: 7,
        background: '#f7faff',
        background_gradient: '',
        poster_desktop_max_width: 0,
        ...sectionSettings,
      },
      blocks: slideBlocks,
    },
  });
};

test('slideshow schema defines valid Theme Editor hero sizing and crop controls', () => {
  const sectionSettingsById = new Map(
    schema.settings.filter((s) => s.id).map((s) => [s.id, s]),
  );

  assert.equal(sectionSettingsById.get('poster_size_mode')?.type, 'select');
  assert.equal(sectionSettingsById.get('poster_size_mode')?.default, 'auto');
  assert.deepEqual(
    sectionSettingsById.get('poster_size_mode')?.options.map((o) => o.value),
    ['auto', 'aspect_ratio', 'fixed_height'],
  );

  assert.equal(sectionSettingsById.get('poster_desktop_ratio')?.default, '2.8');
  assert.equal(sectionSettingsById.get('poster_mobile_ratio')?.default, '0.8');
  assert.equal(sectionSettingsById.get('poster_desktop_height')?.default, 540);
  assert.equal(sectionSettingsById.get('poster_mobile_height')?.default, 460);
  assert.equal(sectionSettingsById.get('poster_desktop_max_width')?.default, 0);
  assert.equal(sectionSettingsById.get('poster_desktop_max_height')?.default, 0);
  assert.equal(sectionSettingsById.get('poster_image_fit')?.default, 'cover');
  assert.deepEqual(
    sectionSettingsById.get('poster_image_fit')?.options.map((o) => o.value),
    ['cover', 'contain'],
  );
  assert.equal(sectionSettingsById.get('poster_backdrop_style')?.type, 'select');
  assert.equal(sectionSettingsById.get('poster_backdrop_style')?.default, 'ambient_blur');
  assert.deepEqual(
    sectionSettingsById.get('poster_backdrop_style')?.options.map((o) => o.value),
    ['ambient_blur', 'light_surface', 'slide_color'],
  );

  const imageBlock = schema.blocks.find((b) => b.type === 'image');
  assert.ok(imageBlock, 'image block must exist');
  const imageSettingsById = new Map(
    imageBlock.settings.filter((s) => s.id).map((s) => [s.id, s]),
  );
  assert.equal(imageSettingsById.get('image_focal_x')?.default, 50);
  assert.equal(imageSettingsById.get('image_focal_y')?.default, 50);
  assert.equal(imageSettingsById.get('image_alt')?.type, 'text');

  const rangesToCheck = [
    sectionSettingsById.get('poster_desktop_height'),
    sectionSettingsById.get('poster_mobile_height'),
    sectionSettingsById.get('poster_desktop_max_width'),
    sectionSettingsById.get('poster_desktop_max_height'),
    imageSettingsById.get('image_focal_x'),
    imageSettingsById.get('image_focal_y'),
  ];
  for (const r of rangesToCheck) {
    assert.equal(r?.type, 'range', `${r?.id} must be range`);
    const steps = (r.max - r.min) / r.step;
    assert.ok(Number.isInteger(steps) && steps <= 100, `${r.id} has invalid step count: ${steps}`);
    assert.equal((r.default - r.min) % r.step, 0, `${r.id} default must align with step`);
  }
});

test('auto mode preserves existing min-ratio behavior, cover fit, no max-height, and no !important focal override', () => {
  const html = renderSlideshow();
  assert.match(html, /--sn-poster-ratio:\s*2(?:\.0)?;\s*--sn-poster-mobile-ratio:\s*0\.8;/);
  assert.match(html, /max-height:\s*none;/);
  assert.match(html, /object-fit:\s*cover;/);
  assert.doesNotMatch(html, /object-position:[^;]*!important;/);
});

test('aspect_ratio mode overrides ratios and applies optional desktop max-height limit', () => {
  const html = renderSlideshow({
    poster_size_mode: 'aspect_ratio',
    poster_desktop_ratio: '2.5',
    poster_mobile_ratio: '1.0',
    poster_desktop_max_height: 580,
  });
  assert.match(html, /--sn-poster-ratio:\s*2\.5;\s*--sn-poster-mobile-ratio:\s*1(?:\.0)?;/);
  assert.match(html, /max-height:\s*580px;/);
});

test('fixed_height mode sets explicit mobile and desktop heights for poster and non-poster slides', () => {
  const html = renderSlideshow(
    {
      poster_size_mode: 'fixed_height',
      poster_mobile_height: 440,
      poster_desktop_height: 520,
    },
    [
      {
        id: 'poster_1',
        type: 'image',
        shopify_attributes: '',
        settings: baseBlockSettings({ image_asset: 'suntneew-xmas-2026-g31-desktop-wide.webp' }),
      },
      {
        id: 'text_2',
        type: 'image',
        shopify_attributes: '',
        settings: baseBlockSettings({
          subheading: 'NEW',
          title: 'RV Power',
          image_asset: 'suntneew-xmas-2026-a20-desktop-wide.webp',
        }),
      },
    ],
  );
  assert.match(html, /\.slideshow__slide:not\(\.slideshow__slide--poster\)\s*\.content-over-media\s*\{\s*--content-over-media-height:\s*440px;/);
  assert.match(html, /@media screen and \(min-width: 700px\)\s*\{\s*#shopify-section-main_slideshow \.slideshow__slide:not\(\.slideshow__slide--poster\)\s*\.content-over-media\s*\{\s*--content-over-media-height:\s*520px;/);
  assert.match(html, /\.slideshow__slide--poster\s*\.content-over-media\s*\{[\s\S]*?aspect-ratio:\s*auto;\s*height:\s*440px;/);
  assert.match(html, /@media screen and \(min-width: 700px\)\s*\{[\s\S]*?\.slideshow__slide--poster\s*\.content-over-media\s*\{[\s\S]*?aspect-ratio:\s*auto;\s*height:\s*520px;\s*max-height:\s*none;/);
});

test('contain fit mode applies to poster and non-poster slides', () => {
  const html = renderSlideshow({ poster_image_fit: 'contain' });
  assert.match(html, /\.slideshow__slide:not\(\.slideshow__slide--poster\)\s*\.content-over-media\s*>\s*picture\s*>\s*img\s*\{\s*object-fit:\s*contain;/);
  assert.match(html, /\.slideshow__slide--poster\s*\.content-over-media\s*>\s*picture\s*>\s*img\s*\{[\s\S]*?object-fit:\s*contain;/);
});

test('per-slide focal overrides emit !important object-position only when changed from 50/50', () => {
  const html = renderSlideshow({}, [
    {
      id: 'rv_slide',
      type: 'image',
      shopify_attributes: '',
      settings: baseBlockSettings({
        image_asset: 'suntneew-xmas-2026-g31-desktop-wide.webp',
        image_focal_x: 30,
        image_focal_y: 70,
      }),
    },
    {
      id: 'jump_slide',
      type: 'image',
      shopify_attributes: '',
      settings: baseBlockSettings({
        image_asset: 'suntneew-xmas-2026-a20-desktop-wide.webp',
        image_focal_x: 50,
        image_focal_y: 50,
      }),
    },
  ]);

  assert.match(
    html,
    /#shopify-section-main_slideshow #block-rv_slide \.content-over-media > picture > img\s*\{\s*object-position:\s*30% 70% !important;/,
  );
  assert.doesNotMatch(html, /#block-jump_slide \.content-over-media > picture > img/);
});

test('poster_desktop_max_width supports boxed and full-width desktop sizing without cropping', () => {
  const boxedHtml = renderSlideshow({ full_width: false, poster_desktop_max_width: 1200 });
  assert.match(boxedHtml, /\.slideshow--poster-deck\s*\{\s*background:\s*var\(--slideshow-background\);\s*padding:\s*14px 20px 0;/);
  assert.match(boxedHtml, /\.slideshow--poster-deck \.slideshow__carousel\s*\{[\s\S]*?max-width:\s*1200px;\s*margin-inline:\s*auto;\s*border-radius:\s*16px;/);

  const fullWithMaxWidth = renderSlideshow({ full_width: true, poster_desktop_max_width: 1280 });
  assert.match(fullWithMaxWidth, /\.slideshow--poster-deck \.slideshow__carousel\s*\{[\s\S]*?max-width:\s*none;\s*margin-inline:\s*0;\s*border-radius:\s*0;/);
  assert.match(fullWithMaxWidth, /\.slideshow__slide--poster \.content-over-media\s*\{[\s\S]*?max-width:\s*1280px;\s*margin-inline:\s*auto;/);

  const fullDefault = renderSlideshow({ full_width: true, poster_desktop_max_width: 0 });
  assert.match(fullDefault, /\.slideshow--poster-deck \.slideshow__carousel\s*\{[\s\S]*?max-width:\s*none;\s*margin-inline:\s*0;\s*border-radius:\s*0;/);
  assert.doesNotMatch(fullDefault, /\.slideshow__slide--poster \.content-over-media\s*\{[\s\S]*?max-width:\s*0px;/);
});

test('poster_backdrop_style supports ambient_blur, light_surface, slide_color, and skips ambient on edge-to-edge full width', () => {
  const ambientBoxed = renderSlideshow({
    full_width: false,
    poster_desktop_max_width: 1200,
    poster_backdrop_style: 'ambient_blur',
    background: '#f6f8fa',
  });
  assert.match(ambientBoxed, /class="[^"]*\bslideshow--backdrop-ambient\b/);
  assert.match(ambientBoxed, /class="sn-hero-ambient"/);
  assert.equal((ambientBoxed.match(/class="sn-hero-ambient__layer\b/g) || []).length, 2);
  assert.match(ambientBoxed, /class="sn-hero-ambient__layer is-active"\s+data-ambient-for="block-rv_slide"/);
  assert.match(ambientBoxed, /data-ambient-for="block-jump_slide"/);
  assert.match(ambientBoxed, />\s*\.slideshow__slide-background[\s\S]*?visibility:\s*hidden !important;/);
  assert.match(ambientBoxed, /padding:\s*20px 24px 28px;/);
  assert.match(ambientBoxed, /class="slideshow__slide-background"/);

  const ambientFullMaxWidth = renderSlideshow({
    full_width: true,
    poster_desktop_max_width: 1280,
    poster_backdrop_style: 'ambient_blur',
  });
  assert.match(ambientFullMaxWidth, /class="[^"]*\bslideshow--backdrop-ambient\b/);
  assert.match(ambientFullMaxWidth, /class="sn-hero-ambient"/);
  assert.equal((ambientFullMaxWidth.match(/class="sn-hero-ambient__layer\b/g) || []).length, 2);

  const lightSurface = renderSlideshow({
    full_width: false,
    poster_desktop_max_width: 1200,
    poster_backdrop_style: 'light_surface',
  });
  assert.match(lightSurface, /class="[^"]*\bslideshow--backdrop-light\b/);
  assert.doesNotMatch(lightSurface, /class="sn-hero-ambient"/);
  assert.match(lightSurface, />\s*\.slideshow__slide-background[\s\S]*?visibility:\s*hidden !important;/);

  const legacyColor = renderSlideshow({
    full_width: false,
    poster_desktop_max_width: 1200,
    poster_backdrop_style: 'slide_color',
  });
  assert.doesNotMatch(legacyColor, /class="[^"]*\bslideshow--backdrop-(?:ambient|light)\b/);
  assert.doesNotMatch(legacyColor, /class="sn-hero-ambient"/);

  const trueFullWidth = renderSlideshow({
    full_width: true,
    poster_desktop_max_width: 0,
    poster_backdrop_style: 'ambient_blur',
  });
  assert.doesNotMatch(trueFullWidth, /class="[^"]*\bslideshow--backdrop-ambient\b/);
  assert.doesNotMatch(trueFullWidth, /class="sn-hero-ambient"/);
});

test('ambient backdrop script toggles is-active layer on carousel:select', () => {
  const html = renderSlideshow({
    full_width: false,
    poster_desktop_max_width: 1200,
    poster_backdrop_style: 'ambient_blur',
  });
  const dom = new JSDOM(`<!doctype html><html><body><section id="shopify-section-main_slideshow">${html}</section></body></html>`, {
    runScripts: 'dangerously',
  });
  const { window } = dom;
  const { document } = window;
  const carousel = document.querySelector('slideshow-carousel');
  const slide2 = document.getElementById('block-jump_slide');
  const layer0 = document.querySelector('.sn-hero-ambient__layer[data-ambient-for="block-rv_slide"]');
  const layer1 = document.querySelector('.sn-hero-ambient__layer[data-ambient-for="block-jump_slide"]');
  assert.ok(carousel && slide2 && layer0 && layer1, 'carousel, slide, and ambient layers must exist');
  assert.equal(layer0.classList.contains('is-active'), true);
  assert.equal(layer1.classList.contains('is-active'), false);

  carousel.dispatchEvent(new window.CustomEvent('carousel:select', {
    bubbles: true,
    detail: { slide: slide2, index: 1 },
  }));

  assert.equal(layer0.classList.contains('is-active'), false);
  assert.equal(layer1.classList.contains('is-active'), true);
  dom.window.close();
});

test('allow_transparent_header scopes negative pull and top scrim to desktop only', () => {
  const html = renderSlideshow({
    full_width: true,
    allow_transparent_header: true,
    poster_desktop_max_width: 0,
    poster_desktop_max_height: 740,
  });
  assert.match(html, /@media screen and \(min-width: 700px\)\s*\{\s*#shopify-section-main_slideshow\s*\{\s*margin-block-start:\s*calc\(-1 \* var\(--header-height\) \* var\(--section-is-first\)\);/);
  assert.match(html, /\.slideshow--poster-deck\[allow-transparent-header\] \.slideshow__carousel::before\s*\{[\s\S]*?height:\s*140px;[\s\S]*?z-index:\s*3;[\s\S]*?pointer-events:\s*none;/);
  assert.match(html, /allow-transparent-header/);
});

test('image_asset slide prefers uploaded mobile_image over mobile_image_asset on mobile', () => {
  const html = renderSlideshow(
    {
      full_width: true,
      poster_desktop_max_width: 0,
    },
    [
      {
        id: 'sale_slide',
        type: 'image',
        shopify_attributes: '',
        settings: baseBlockSettings({
          image: null,
          image_asset: 'suntneew-hero-2027-sale-desktop-wide.webp',
          mobile_image: { src: 'https://cdn.example/sale-mob.jpg', width: 800, height: 1000, aspect_ratio: 0.8 },
          mobile_image_asset: 'suntneew-xmas-2026-main-mobile.webp',
        }),
      },
    ],
  );
  assert.match(html, /<source\s+media="\(max-width: 699px\)"\s+srcset="https:\/\/cdn\.example\/sale-mob\.jpg 400w,/);
  assert.doesNotMatch(html, /suntneew-xmas-2026-main-mobile\.webp/);
  assert.match(html, /width="2400"\s+height="960"/);
});

test('templates/index.json renders 3 active full-bleed 2.5:1 slides with transparent desktop header and numbered controls', () => {
  const rawIndex = fs.readFileSync(new URL('../templates/index.json', import.meta.url), 'utf8');
  const indexData = JSON.parse(rawIndex.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));
  const slideshow = indexData.sections.main_slideshow;
  assert.ok(slideshow, 'main_slideshow must exist in templates/index.json');
  assert.deepEqual(slideshow.block_order, ['holiday_slide', 'rv_slide', 'jump_slide']);
  assert.equal(Boolean(slideshow.blocks.holiday_slide.disabled), false, 'holiday_slide should be active');
  assert.equal(slideshow.blocks.holiday_slide.settings.heading_tag, 'h1', 'holiday_slide should be h1 as first slide');
  assert.equal(slideshow.blocks.rv_slide.settings.heading_tag, 'h2', 'rv_slide should be h2');
  assert.equal(slideshow.settings.full_width, true);
  assert.equal(slideshow.settings.allow_transparent_header, true);
  assert.equal(slideshow.settings.poster_desktop_max_width, 0);
  assert.equal(slideshow.settings.poster_desktop_max_height, 740);
  assert.equal(slideshow.settings.controls_type, 'numbers');
  assert.equal(slideshow.settings.background, '#f6f8fa');
  assert.equal(slideshow.blocks.holiday_slide.settings.image, undefined);
  assert.equal(slideshow.blocks.holiday_slide.settings.image_asset, 'suntneew-hero-2027-sale-desktop-wide.webp');
  assert.equal(slideshow.blocks.holiday_slide.settings.mobile_image, 'shopify://shop_images/2_0e4d0ee7-a964-40b2-8b01-c79e8a7fb991.jpg');
  assert.equal(slideshow.blocks.rv_slide.settings.image, undefined);
  assert.equal(slideshow.blocks.rv_slide.settings.image_asset, 'suntneew-hero-2027-g31-ny-desktop-wide.webp');
  assert.equal(slideshow.blocks.rv_slide.settings.mobile_image, 'shopify://shop_images/2-2.jpg');
  assert.equal(slideshow.blocks.jump_slide.settings.image_asset, 'suntneew-hero-2027-a20-desktop-wide.webp');

  const blocks = slideshow.block_order
    .filter((id) => !slideshow.blocks[id].disabled)
    .map((id) => ({
      id,
      type: slideshow.blocks[id].type,
      shopify_attributes: '',
      settings: baseBlockSettings({
        ...slideshow.blocks[id].settings,
        image: slideshow.blocks[id].settings.image
          ? { src: `https://cdn.example/${id}.jpg`, width: 2400, height: 960, aspect_ratio: 2.5 }
          : null,
        mobile_image: slideshow.blocks[id].settings.mobile_image
          ? { src: `https://cdn.example/${id}-mob.jpg`, width: 800, height: 1000, aspect_ratio: 0.8 }
          : null,
      }),
    }));
  assert.equal(blocks.length, 3);

  const html = renderSlideshow(slideshow.settings, blocks);
  assert.match(html, /--sn-poster-ratio:\s*2\.5;\s*--sn-poster-mobile-ratio:\s*0\.8;/);
  assert.match(html, /max-height:\s*740px;/);
  assert.match(html, /allow-transparent-header/);
  assert.equal((html.match(/class="numbered-dots__item"/g) || []).length, 3);
  assert.equal((html.match(/class="sn-hero-ambient__layer\b/g) || []).length, 0);
  assert.doesNotMatch(html, /class="sn-hero-ambient"/);
  assert.equal((html.match(/width="2400"\s+height="960"/g) || []).length, 3);
  assert.match(html, /suntneew-hero-2027-sale-desktop-wide\.webp/);
  assert.match(html, /suntneew-hero-2027-g31-ny-desktop-wide\.webp/);
  assert.match(html, /suntneew-hero-2027-a20-desktop-wide\.webp/);
  assert.match(html, /<h1 class="sr-only">SuntNeew New Year Sale 2027 — Save Up to 50% on LiFePO4 Batteries &amp; Jump Starters<\/h1>/);
  assert.match(html, /New Year, New Power — SuntNeew 12\.8V 100Ah Group 31 LiFePO4 RV Battery/);
  assert.match(html, /Start 2027 with Confidence — SuntNeew A20 1500A 8000mAh Portable Jump Starter/);
  assert.doesNotMatch(html, /Merry Christmas Sale/);
});
