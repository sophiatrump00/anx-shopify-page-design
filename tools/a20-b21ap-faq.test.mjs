import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { Liquid } from 'liquidjs';

const engine = new Liquid();

const read = (rel) => fs.readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
const parseTemplate = (rel) => JSON.parse(read(rel).replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));
const parseSchema = (liquidSrc) => {
  const match = liquidSrc.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/);
  assert.ok(match, 'missing schema block');
  return JSON.parse(match[1]);
};
const extractFaqPanel = (liquidSrc, panelId) => {
  const body = liquidSrc.split('{% schema %}')[0];
  const re = new RegExp(`<div class="pdp-tab-panel" id="${panelId}"[\\s\\S]*?<\\/section>\\s*<\\/div>`);
  const match = body.match(re);
  assert.ok(match, `missing FAQ panel #${panelId}`);
  return match[0];
};
const toOrderedBlocks = (sectionCfg) =>
  (sectionCfg.block_order || []).map((id) => ({
    id,
    type: sectionCfg.blocks[id].type,
    settings: sectionCfg.blocks[id].settings || {},
    shopify_attributes: `data-shopify-editor-block="${id}"`,
  }));

const CASES = [
  {
    name: 'A20',
    sectionPath: 'sections/suntneew-a20-v8.liquid',
    templatePath: 'templates/product.a20.json',
    panelId: 'a20-panel-faq',
    expectedCount: 9,
    expectedFirstQuestion: 'Which vehicles can the 8,000mAh A20 start?',
    expectedLastQuestion: 'Can A20 charge phones or run a flashlight?',
    expectedIntro: 'Quick vehicle compatibility, charging, and in-the-box checks for A20.',
    appBlockId: 'judge_me_reviews_review_widget_a20',
  },
  {
    name: 'B21AP',
    sectionPath: 'sections/suntneew-b21ap-v1.liquid',
    templatePath: 'templates/product.b21ap.json',
    panelId: 'b21ap-panel-faq',
    expectedCount: 6,
    expectedFirstQuestion: 'Will B21AP start a dead V8 truck or diesel SUV?',
    expectedLastQuestion: 'What accessories and warranty are included with B21AP?',
    expectedIntro: 'Quick checks on engine compatibility, 160 PSI inflation, clamp safety, and PD 45W recharging.',
    appBlockId: 'judge_me_reviews_review_widget_b21ap',
  },
];

for (const cfg of CASES) {
  test(`${cfg.name} schema and template expose editable FAQ blocks`, () => {
    const schema = parseSchema(read(cfg.sectionPath));
    assert.ok(schema.max_blocks >= 40, `${cfg.name} max_blocks should be >= 40`);
    assert.equal(schema.presets, undefined, `${cfg.name} must not expose presets`);

    const settingIds = schema.settings.filter((s) => s.id).map((s) => s.id);
    for (const id of ['faq_eyebrow', 'faq_heading', 'faq_intro']) {
      assert.ok(settingIds.includes(id), `${cfg.name} missing setting ${id}`);
    }

    const faqBlock = schema.blocks.find((b) => b.type === 'faq_item');
    assert.ok(faqBlock, `${cfg.name} missing faq_item block`);
    assert.deepEqual(
      faqBlock.settings.map((s) => [s.id, s.type]),
      [
        ['question', 'text'],
        ['answer', 'richtext'],
      ]
    );

    const tpl = parseTemplate(cfg.templatePath);
    const main = tpl.sections.main;
    assert.ok(main.blocks[cfg.appBlockId], `${cfg.name} lost Judge.me app block`);
    assert.ok(main.block_order.includes(cfg.appBlockId), `${cfg.name} block_order lost Judge.me app block`);
    assert.ok(main.block_order.length <= schema.max_blocks, `${cfg.name} exceeds max_blocks`);

    const faqIds = Array.from({ length: cfg.expectedCount }, (_, i) => `faq_${String(i + 1).padStart(2, '0')}`);
    for (const id of faqIds) {
      assert.equal(main.blocks[id]?.type, 'faq_item', `${cfg.name} missing ${id}`);
      assert.ok(main.block_order.includes(id), `${cfg.name} block_order missing ${id}`);
      const ans = main.blocks[id].settings.answer;
      assert.ok(ans.startsWith('<p>') && ans.endsWith('</p>'), `${cfg.name} ${id} answer must be wrapped in <p>...</p>`);
    }
    assert.equal(main.settings.faq_intro, cfg.expectedIntro);
  });

  test(`${cfg.name} FAQ panel renders template blocks and reacts to edit/add/delete`, () => {
    const liquidSrc = read(cfg.sectionPath);
    const panelTpl = extractFaqPanel(liquidSrc, cfg.panelId);
    const main = parseTemplate(cfg.templatePath).sections.main;
    const baseBlocks = toOrderedBlocks(main);

    const renderDom = (settings, blocks) => {
      const html = engine.parseAndRenderSync(panelTpl, { section: { settings, blocks } });
      return new JSDOM(html).window.document;
    };

    const doc = renderDom(main.settings, baseBlocks);
    const items = [...doc.querySelectorAll('#faq .sn-faq-list-wrap .faq-group > details')];
    assert.equal(items.length, cfg.expectedCount);
    assert.equal(doc.querySelector('#faq .sn-faq-head .eyebrow').textContent.trim(), 'BEFORE YOU GO');
    assert.equal(doc.querySelector('#faq .sn-faq-head h2').textContent.trim(), 'Questions before you order.');
    assert.equal(doc.querySelector('#faq .sn-faq-head .section-intro').textContent.trim(), cfg.expectedIntro);
    assert.equal(items[0].querySelector('summary').textContent.trim(), cfg.expectedFirstQuestion);
    assert.equal(items.at(-1).querySelector('summary').textContent.trim(), cfg.expectedLastQuestion);
    for (const item of items) {
      assert.match(item.getAttribute('data-shopify-editor-block') || '', /^faq_\d{2}$/);
      assert.ok(item.querySelector('.faq-answer p')?.textContent.trim().length > 0);
    }

    // Edit first item, append one new item, customize intro
    const editedBlocks = structuredClone(baseBlocks);
    const firstFaq = editedBlocks.find((b) => b.type === 'faq_item');
    firstFaq.settings.question = 'Updated question?';
    firstFaq.settings.answer = '<p>Updated answer.</p>';
    editedBlocks.push({
      id: 'faq_new',
      type: 'faq_item',
      settings: { question: 'Added question?', answer: '<p>Added answer.</p>' },
      shopify_attributes: 'data-shopify-editor-block="faq_new"',
    });
    const editedDoc = renderDom({ ...main.settings, faq_intro: 'Custom intro text.' }, editedBlocks);
    const editedItems = [...editedDoc.querySelectorAll('#faq .sn-faq-list-wrap .faq-group > details')];
    assert.equal(editedItems.length, cfg.expectedCount + 1);
    assert.equal(editedDoc.querySelector('#faq .sn-faq-head .section-intro').textContent.trim(), 'Custom intro text.');
    assert.equal(editedItems[0].querySelector('summary').textContent.trim(), 'Updated question?');
    assert.equal(editedItems[0].querySelector('.faq-answer').innerHTML.trim(), '<p>Updated answer.</p>');
    assert.equal(editedItems.at(-1).querySelector('summary').textContent.trim(), 'Added question?');

    // Delete all faq_item blocks (leave non-FAQ app block)
    const emptyDoc = renderDom(main.settings, baseBlocks.filter((b) => b.type !== 'faq_item'));
    assert.equal(emptyDoc.querySelectorAll('#faq .sn-faq-list-wrap .faq-group > details').length, 0);
  });
}
