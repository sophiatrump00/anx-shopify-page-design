import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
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
  assert.equal(sectionSettingsById.get('poster_desktop_max_height')?.default, 0);
  assert.equal(sectionSettingsById.get('poster_image_fit')?.default, 'cover');
  assert.deepEqual(
    sectionSettingsById.get('poster_image_fit')?.options.map((o) => o.value),
    ['cover', 'contain'],
  );

  const imageBlock = schema.blocks.find((b) => b.type === 'image');
  assert.ok(imageBlock, 'image block must exist');
  const imageSettingsById = new Map(
    imageBlock.settings.filter((s) => s.id).map((s) => [s.id, s]),
  );
  assert.equal(imageSettingsById.get('image_focal_x')?.default, 50);
  assert.equal(imageSettingsById.get('image_focal_y')?.default, 50);

  const rangesToCheck = [
    sectionSettingsById.get('poster_desktop_height'),
    sectionSettingsById.get('poster_mobile_height'),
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

test('templates/index.json hides holiday_slide and renders 2 active poster slides unified at 2.6446:1 desktop and 0.8 mobile', () => {
  const rawIndex = fs.readFileSync(new URL('../templates/index.json', import.meta.url), 'utf8');
  const indexData = JSON.parse(rawIndex.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));
  const slideshow = indexData.sections.main_slideshow;
  assert.ok(slideshow, 'main_slideshow must exist in templates/index.json');
  assert.deepEqual(slideshow.block_order, ['holiday_slide', 'rv_slide', 'jump_slide']);
  assert.equal(slideshow.blocks.holiday_slide.disabled, true, 'holiday_slide should be hidden');
  assert.equal(slideshow.blocks.rv_slide.settings.heading_tag, 'h1', 'rv_slide should be h1 as first active slide');

  // Mirror Shopify runtime behavior: disabled blocks are omitted from section.blocks
  const blocks = slideshow.block_order
    .filter((id) => !slideshow.blocks[id].disabled)
    .map((id) => ({
      id,
      type: slideshow.blocks[id].type,
      shopify_attributes: '',
      settings: baseBlockSettings(slideshow.blocks[id].settings),
    }));
  assert.equal(blocks.length, 2);

  const html = renderSlideshow(slideshow.settings, blocks);
  assert.match(html, /--sn-poster-ratio:\s*2\.6446;\s*--sn-poster-mobile-ratio:\s*0\.8;/);
  assert.equal((html.match(/class="numbered-dots__item"/g) || []).length, 2);
  assert.equal((html.match(/width="1600"\s+height="605"/g) || []).length, 2);
  assert.doesNotMatch(html, /suntneew-xmas-2026-main/);
  assert.match(html, /suntneew-hero-2027-g31-desktop-wide\.webp/);
  assert.match(html, /suntneew-hero-2027-a20-desktop-wide\.webp/);
  assert.match(html, /suntneew-hero-2027-g31-mobile\.webp/);
  assert.match(html, /suntneew-hero-2027-a20-mobile\.webp/);
  assert.match(html, /href="shopify:\/\/products\/suntneew-12-8v-100ah-lifepo4-rv-battery-group-31"/);
  assert.match(html, /href="shopify:\/\/products\/suntneew-a20-jump-starter-8000mah"/);
  assert.match(html, /SuntNeew 12\.8V 100Ah LiFePO4 Battery — Group 31 for RV and Off-Grid Power/);
  assert.match(html, /Start 2027 with Confidence — SuntNeew A20 1500A 8000mAh Portable Jump Starter/);
  assert.match(html, /<h1 class="sr-only">SuntNeew — 12V LiFePO4 RV Batteries &amp; Portable Car Jump Starters<\/h1>/);
});
