import fs from 'node:fs';
import path from 'node:path';

const theme = path.resolve(process.argv[2] || '.');
const errors = [];
const warnings = [];

const ALLOWED_JSON_TEMPLATES = new Set([
  'templates/index.json',
  'templates/page.json',
  'templates/page.contact.json',
  'templates/page.faq.json',
  'templates/blog.json',
  'templates/article.json',
  'templates/collection.json',
  'templates/product.standard.json',
  'templates/product.json',
  'templates/product.rv-g31.json',
  'templates/product.rv-g24.json',
  'templates/product.rv-230ah.json',
  'templates/product.rv-314ah.json',
  'templates/product.a20.json',
  'templates/product.a3.json',
  'templates/product.c2.json',
  'templates/product.kb700.json',
  'templates/product.m7.json',
  'templates/product.oj02.json',
  'templates/product.u23.json',
  'templates/product.u32.json',
  'templates/product.b21ap.json',
  'templates/product.home-vh.json',
  'templates/product.home-wl10b.json',
  'templates/product.home-wl5a.json',
  'templates/product.ad19.json',
  'templates/product.pre-order.json',
  'templates/product.g31-selected-preview.json',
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
  'suntneew-canyon-hero.liquid',
  'suntneew-canyon-catalog.liquid',
  'suntneew-canyon-statement.liquid',
  'suntneew-canyon-service.liquid',
  'suntneew-canyon-guides.liquid',
  'slideshow.liquid',
  'faq.liquid',
  'newsletter.liquid',
  'rich-text.liquid',
  'image-with-text-overlay.liquid',
  'media-with-text.liquid',
  'featured-collection.liquid',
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

// 1. Enforce EU JSON template allowlist (series collections, calculator, shop, about, business, member-drops stay .liquid)
const templateFiles = listFilesRecursive(path.join(theme, 'templates'));
const jsonTemplates = templateFiles.filter((f) => f.endsWith('.json'));
const liquidTemplates = templateFiles.filter((f) => f.endsWith('.liquid'));
const jsonBaseNames = new Set();
for (const f of jsonTemplates) {
  const rel = path.relative(theme, f).replace(/\\/g, '/');
  jsonBaseNames.add(rel.replace(/\.json$/, ''));
  if (!ALLOWED_JSON_TEMPLATES.has(rel)) {
    errors.push(`eu-core-boundary: unexpected JSON template found (must stay code-managed .liquid): ${rel}`);
  }
}
for (const f of liquidTemplates) {
  const rel = path.relative(theme, f).replace(/\\/g, '/');
  const base = rel.replace(/\.liquid$/, '');
  if (jsonBaseNames.has(base)) {
    errors.push(`eu-core-boundary: duplicate .json and .liquid template for ${base}`);
  }
}

// 2. Enforce zero section-group JSONs
const sectionFiles = fs.readdirSync(path.join(theme, 'sections'));
for (const file of sectionFiles.filter((f) => f.endsWith('-group.json'))) {
  errors.push(`eu-core-boundary: unexpected section group JSON found: sections/${file}`);
}

// 3. Enforce valid schemas, restricted presets, and naming guard
const schemaMap = new Map();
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
  schemaMap.set(file.replace(/\.liquid$/, ''), schema);
  if (typeof schema.name === 'string' && /\(locked\)/i.test(schema.name)) {
    errors.push(`naming-guard: section schema name must not contain (Locked): sections/${file} (${schema.name})`);
  }
  if (schema.presets && !ALLOWED_PRESET_SECTIONS.has(file)) {
    errors.push(`eu-core-boundary: core section exposes Theme Editor presets: sections/${file}`);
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

const checkSectionInstance = (label, sec) => {
  const schema = schemaMap.get(sec.type);
  if (!schema) {
    errors.push(`${label}: missing section or schema for type "${sec.type}"`);
    return;
  }
  const validSettings = new Set((schema.settings || []).map((s) => s.id).filter(Boolean));
  for (const k of Object.keys(sec.settings || {})) {
    if (!validSettings.has(k)) errors.push(`${label} (${sec.type}): unknown setting "${k}"`);
  }
  const blockDefs = new Map((schema.blocks || []).map((b) => [b.type, b]));
  for (const [bid, blk] of Object.entries(sec.blocks || {})) {
    if (blk.type.startsWith('shopify://')) {
      if (!blockDefs.has('@app')) errors.push(`${label} (${sec.type}): app block ${bid} without @app in schema`);
      continue;
    }
    const def = blockDefs.get(blk.type);
    if (!def) {
      errors.push(`${label} (${sec.type}): unknown block type "${blk.type}"`);
      continue;
    }
    const validBlkSettings = new Set((def.settings || []).map((s) => s.id).filter(Boolean));
    for (const k of Object.keys(blk.settings || {})) {
      if (!validBlkSettings.has(k)) errors.push(`${label} (${sec.type}) block ${bid}: unknown setting "${k}"`);
    }
  }
};

// Guard against legacy sn-locked-* snippet filenames
for (const file of fs.readdirSync(path.join(theme, 'snippets')).filter((f) => f.endsWith('.liquid'))) {
  if (file.startsWith('sn-locked-')) {
    errors.push(`naming-guard: legacy sn-locked-* snippet found: snippets/${file}`);
  }
}

// 4. Trace all active files & verify declared global settings schema
const activeSections = new Set();
const activeSnippets = new Set();
const visitedFiles = new Set();

const scanFile = (filePath) => {
  if (visitedFiles.has(filePath)) return;
  if (!fs.existsSync(filePath)) {
    errors.push(`missing file: ${path.relative(theme, filePath)}`);
    return;
  }
  visitedFiles.add(filePath);
  const raw = fs.readFileSync(filePath, 'utf8');
  const body = raw.replace(/{% schema %}[\s\S]*?{% endschema %}/g, '');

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
  for (const id of tpl.order || []) {
    if (!tpl.sections?.[id]) errors.push(`${rel}: order references missing section: ${id}`);
  }
  for (const [id, sec] of Object.entries(tpl.sections || {})) {
    if (!(tpl.order || []).includes(id)) warnings.push(`${rel}: section not in order: ${id}`);
    checkSectionInstance(`${rel}#${id}`, sec);
    const secPath = path.join(theme, 'sections', `${sec.type}.liquid`);
    if (fs.existsSync(secPath)) {
      activeSections.add(sec.type);
      scanFile(secPath);
    }
  }
}

for (const tplPath of liquidTemplates) {
  const rel = path.relative(theme, tplPath);
  const raw = fs.readFileSync(tplPath, 'utf8');
  const openTags = (raw.match(/\{%/g) || []).length;
  const closeTags = (raw.match(/%\}/g) || []).length;
  if (openTags !== closeTags) {
    errors.push(`${rel}: unbalanced Liquid tags ({%=${openTags}, %}=${closeTags})`);
  }
  scanFile(tplPath);
}

const sdata = parseTemplateJson(fs.readFileSync(path.join(theme, 'config/settings_data.json'), 'utf8'));
for (const [id, sec] of Object.entries(sdata.current?.sections || {})) {
  checkSectionInstance(`config/settings_data.json#${id}`, sec);
}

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
  mode: 'eu-open-editor-with-core-modules',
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
