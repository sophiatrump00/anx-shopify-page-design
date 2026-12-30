import fs from 'node:fs';
import path from 'node:path';
import { Liquid } from 'liquidjs';

const theme = path.resolve(process.argv[2] || '.');
const errors = [];
const warnings = [];
const engine = new Liquid();
engine.registerTag('section', {
  parse(token) {
    this.name = token.args.trim().replace(/^['"]|['"]$/g, '');
  },
  render() {},
});
engine.registerTag('form', {
  parse(tagToken, remainTokens) {
    this.tpls = [];
    const stream = this.liquid.parser.parseStream(remainTokens);
    stream.on('tag:endform', () => stream.stop());
    stream.on('template', (t) => this.tpls.push(t));
    stream.start();
  },
  *render(ctx, emitter) {
    yield this.liquid.renderer.renderTemplates(this.tpls, ctx, emitter);
  },
});
engine.registerTag('paginate', {
  parse(tagToken, remainTokens) {
    this.tpls = [];
    const stream = this.liquid.parser.parseStream(remainTokens);
    stream.on('tag:endpaginate', () => stream.stop());
    stream.on('template', (t) => this.tpls.push(t));
    stream.start();
  },
  *render(ctx, emitter) {
    yield this.liquid.renderer.renderTemplates(this.tpls, ctx, emitter);
  },
});

const ALLOWED_JSON_TEMPLATES = new Set([
  // Homepage & standard marketing
  'templates/index.json',
  'templates/page.json',
  'templates/page.contact.json',
  'templates/page.faq.json',
  'templates/blog.json',
  'templates/article.json',
  'templates/collection.json',
  'templates/collection.series-rv.json',
  'templates/collection.series-jump.json',
  'templates/collection.series-home.json',
  'templates/page.shop.json',
  'templates/page.member-drops.json',
  // All product templates
  'templates/product.json',
  'templates/product.rv-g31.json',
  'templates/product.rv-g24.json',
  'templates/product.rv-230ah.json',
  'templates/product.rv-314ah.json',
  'templates/product.a3.json',
  'templates/product.a20.json',
  'templates/product.b21ap.json',
  'templates/product.kb700.json',
  'templates/product.m7.json',
  'templates/product.oj02.json',
  'templates/product.u23.json',
  'templates/product.u32.json',
  'templates/product.home-vh.json',
  'templates/product.home-wl10b.json',
  'templates/product.home-wl5a.json',
  'templates/product.ad19.json',
  'templates/product.pre-order.json',
  'templates/product.g31-selected-preview.json',
  // Technical compliance & after-sales support pages
  'templates/page.support.json',
  'templates/page.manuals-certifications.json',
  'templates/page.technology.json',
  'templates/page.qr-support.json',
  'templates/page.support-a20.json',
  'templates/page.support-a3.json',
  'templates/page.support-b21ap.json',
  'templates/page.support-c2.json',
  'templates/page.support-kb700.json',
  'templates/page.support-m7.json',
  'templates/page.support-oj02.json',
  'templates/page.support-rv-230ah.json',
  'templates/page.support-rv-314ah.json',
  'templates/page.support-rv-g24.json',
  'templates/page.support-rv-g31.json',
  'templates/page.support-u23.json',
  'templates/page.support-u32.json',
  'templates/page.support-vh.json',
  'templates/page.support-wl10b.json',
  'templates/page.support-wl5a.json',
]);

const ALLOWED_PRESET_SECTIONS = new Set([
  'slideshow.liquid',
  'faq.liquid',
  'newsletter.liquid',
  'sn-home-newsletter.liquid',
  'suntneew-path-grid.liquid',
  'suntneew-calculator-entry.liquid',
  'suntneew-rv-hotspots.liquid',
  'suntneew-proof.liquid',
  'suntneew-confidence-grid.liquid',
  'rich-text.liquid',
  'image-with-text-overlay.liquid',
  'media-with-text.liquid',
  'featured-collection.liquid',
  'suntneew-shop-navigation.liquid',
  'collection-list.liquid',
  'multi-column.liquid',
  'scrolling-text.liquid',
  'accordion-content.liquid',
  'blog-posts.liquid',
  'logo-list.liquid',
  'contact.liquid',
  'video.liquid',
  'media-grid.liquid',
  'before-after-image.liquid',
  'impact-text.liquid',
  'images-with-text-scrolling.liquid',
  'apps.liquid',
]);

const listFilesRecursive = (dir) => {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...listFilesRecursive(full));
    else results.push(full);
  }
  return results;
};

const parseTemplateJson = (raw) => JSON.parse(raw.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));

// 1. Enforce core boundary JSON template allowlist (power calculator, guides remain .liquid; member-drops is editable JSON)
const templateFiles = listFilesRecursive(path.join(theme, 'templates'));
const jsonTemplates = templateFiles.filter((f) => f.endsWith('.json'));
const liquidTemplates = templateFiles.filter((f) => f.endsWith('.liquid'));
const jsonBaseNames = new Set();
for (const f of jsonTemplates) {
  const rel = path.relative(theme, f).replace(/\\/g, '/');
  jsonBaseNames.add(rel.replace(/\.json$/, ''));
  if (!ALLOWED_JSON_TEMPLATES.has(rel)) {
    errors.push(`core-boundary: unexpected JSON template found (must stay code-managed .liquid): ${rel}`);
  }
}
for (const f of liquidTemplates) {
  const rel = path.relative(theme, f).replace(/\\/g, '/');
  const base = rel.replace(/\.liquid$/, '');
  if (jsonBaseNames.has(base)) {
    errors.push(`core-boundary: duplicate .json and .liquid template for ${base}`);
  }
}

// 2. Enforce zero section-group JSONs (Header & Footer stay code-managed in layout/theme.liquid)
const sectionFiles = fs.readdirSync(path.join(theme, 'sections'));
for (const file of sectionFiles.filter((f) => f.endsWith('-group.json'))) {
  errors.push(`core-boundary: forbidden section group JSON found: sections/${file}`);
}

// 3. Enforce valid schemas, restricted presets, and zero legacy "(Locked)" labels
for (const file of sectionFiles.filter((f) => f.endsWith('.liquid'))) {
  const full = path.join(theme, 'sections', file);
  const raw = fs.readFileSync(full, 'utf8');
  const match = raw.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/);
  if (!match) {
    if (file.startsWith('suntneew-') || file.startsWith('sn-')) errors.push(`${file}: missing schema`);
    continue;
  }
  let schema;
  try {
    schema = JSON.parse(match[1]);
  } catch (error) {
    errors.push(`${file}: invalid schema JSON: ${error.message}`);
    continue;
  }
  if (typeof schema.name === 'string' && /\(locked\)/i.test(schema.name)) {
    errors.push(`naming-guard: section schema name must not contain (Locked): sections/${file} (${schema.name})`);
  }
  if (schema.presets && !ALLOWED_PRESET_SECTIONS.has(file)) {
    errors.push(`core-boundary: protected section exposes Theme Editor presets: sections/${file}`);
  }
  const checkIds = (items, scope) => {
    const seen = new Set();
    for (const item of items || []) {
      if (!item.id) continue;
      if (seen.has(item.id)) errors.push(`${file}: duplicate setting id ${item.id} in ${scope}`);
      seen.add(item.id);
    }
  };
  checkIds(schema.settings, 'section settings');
  const blockTypes = new Set();
  for (const block of schema.blocks || []) {
    if (blockTypes.has(block.type)) errors.push(`${file}: duplicate block type ${block.type}`);
    blockTypes.add(block.type);
    checkIds(block.settings, `block ${block.type}`);
  }
}

// Guard against legacy sn-locked-* snippet filenames
const snippetFiles = fs.readdirSync(path.join(theme, 'snippets'));
for (const file of snippetFiles) {
  if (file.startsWith('sn-locked-')) {
    errors.push(`naming-guard: legacy sn-locked-* snippet found: snippets/${file}`);
  }
}

// 4. Parse all JSON & Liquid templates & trace all active sections/snippets
const activeSections = new Set();
const activeSnippets = new Set();
const visitedFiles = new Set();
const assetReferences = new Set();

const collectAssetsFromString = (body) => {
  for (const m of body.matchAll(/['"](suntneew-[a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp|js|css|pdf|woff2))['"]/g)) {
    assetReferences.add(m[1]);
  }
};

const collectAssetsFromJson = (val) => {
  if (Array.isArray(val)) val.forEach(collectAssetsFromJson);
  else if (val && typeof val === 'object') Object.values(val).forEach(collectAssetsFromJson);
  else if (typeof val === 'string' && /^suntneew-[a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp|js|css|pdf|woff2)$/.test(val)) {
    assetReferences.add(val);
  }
};

const scanFile = (filePath) => {
  if (visitedFiles.has(filePath)) return;
  if (!fs.existsSync(filePath)) {
    errors.push(`missing file: ${path.relative(theme, filePath)}`);
    return;
  }
  visitedFiles.add(filePath);
  const raw = fs.readFileSync(filePath, 'utf8');
  const body = raw.replace(/{% schema %}[\s\S]*?{% endschema %}/g, '');
  collectAssetsFromString(body);

  for (const m of body.matchAll(/{%-?\s*section\s+['"]([a-zA-Z0-9_-]+)['"]/g)) {
    const secName = m[1];
    const secPath = path.join(theme, 'sections', `${secName}.liquid`);
    if (!fs.existsSync(secPath)) errors.push(`${path.relative(theme, filePath)}: missing section sections/${secName}.liquid`);
    else if (!activeSections.has(secName)) {
      activeSections.add(secName);
      scanFile(secPath);
    }
  }
  for (const m of body.matchAll(/{%-?\s*render\s+['"]([a-zA-Z0-9_-]+)['"]/g)) {
    const snipName = m[1];
    const snipPath = path.join(theme, 'snippets', `${snipName}.liquid`);
    if (!fs.existsSync(snipPath)) errors.push(`${path.relative(theme, filePath)}: missing snippet snippets/${snipName}.liquid`);
    else if (!activeSnippets.has(snipName)) {
      activeSnippets.add(snipName);
      scanFile(snipPath);
    }
  }
};

scanFile(path.join(theme, 'layout/theme.liquid'));

for (const file of ALLOWED_PRESET_SECTIONS) {
  const secPath = path.join(theme, 'sections', file);
  if (fs.existsSync(secPath)) scanFile(secPath);
}

for (const tplPath of jsonTemplates) {
  const rel = path.relative(theme, tplPath);
  let tpl;
  try {
    tpl = parseTemplateJson(fs.readFileSync(tplPath, 'utf8'));
  } catch (error) {
    errors.push(`${rel}: invalid JSON template: ${error.message}`);
    continue;
  }
  collectAssetsFromJson(tpl);
  for (const id of tpl.order || []) {
    if (!tpl.sections?.[id]) errors.push(`${rel}: order references missing section: ${id}`);
  }
  for (const [id, sec] of Object.entries(tpl.sections || {})) {
    if (!(tpl.order || []).includes(id)) warnings.push(`${rel}: section is not in order: ${id}`);
    const secPath = path.join(theme, 'sections', `${sec.type}.liquid`);
    if (!fs.existsSync(secPath)) {
      errors.push(`${rel}: missing section file sections/${sec.type}.liquid`);
    } else {
      activeSections.add(sec.type);
      scanFile(secPath);
    }
  }
}

for (const tplPath of liquidTemplates) {
  const rel = path.relative(theme, tplPath);
  const raw = fs.readFileSync(tplPath, 'utf8');
  try {
    engine.parse(raw);
  } catch (error) {
    errors.push(`${rel}: Liquid syntax error: ${error.message}`);
  }
  scanFile(tplPath);
}
for (const snipName of activeSnippets) {
  if (!snipName.startsWith('sn-core-') && !snipName.startsWith('sn-system-')) continue;
  const snipPath = path.join(theme, 'snippets', `${snipName}.liquid`);
  try {
    engine.parse(fs.readFileSync(snipPath, 'utf8'));
  } catch (error) {
    errors.push(`snippets/${snipName}.liquid: Liquid syntax error: ${error.message}`);
  }
}

// 5. Verify all referenced suntneew-* assets exist
for (const asset of assetReferences) {
  if (!fs.existsSync(path.join(theme, 'assets', asset))) {
    warnings.push(`asset not found locally in assets/ (confirm hosted on Shopify Files if external): ${asset}`);
  }
}

// 6. Enforce all active settings.<key> exist in config/settings_schema.json
const schemaPath = path.join(theme, 'config/settings_schema.json');
const settingsSchema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const allowedSettings = new Set();
for (const group of settingsSchema) {
  for (const s of group.settings || []) {
    if (s.id) allowedSettings.add(s.id);
  }
}
for (const filePath of visitedFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const body = raw.replace(/{% schema %}[\s\S]*?{% endschema %}/g, '');
  for (const m of body.matchAll(/(?:^|[^a-zA-Z0-9_.])settings\.([a-zA-Z0-9_]+)/g)) {
    const key = m[1];
    if (!allowedSettings.has(key)) {
      errors.push(`settings-schema: ${path.relative(theme, filePath)} references undeclared settings.${key}`);
    }
  }
}

console.log(JSON.stringify({
  theme,
  mode: 'open-editor-with-core-modules',
  jsonTemplates: jsonTemplates.length,
  liquidTemplates: liquidTemplates.length,
  sectionsChecked: sectionFiles.filter((f) => f.endsWith('.liquid')).length,
  activeSections: activeSections.size,
  activeSnippets: activeSnippets.size,
  declaredGlobalSettings: allowedSettings.size,
  warningsCount: warnings.length,
  errors,
}, null, 2));

if (errors.length) process.exit(1);
