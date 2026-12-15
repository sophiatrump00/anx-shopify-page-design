import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SRC_DIR = import.meta.dirname;
const ASSETS_DIR = path.join(ROOT, 'assets');

const ESBUILD_PKG = '/home/arya/.gemini/antigravity/brain/71b99005-bf54-4ab4-9d39-2c8871df65d8/scratch/three-build/package.json';
const esbuild = createRequire(fs.existsSync(ESBUILD_PKG) ? ESBUILD_PKG : path.join(ROOT, 'package.json'))('esbuild');

function extractSlice(src, startMarker, endMarker) {
  const s = src.indexOf(startMarker);
  if (s < 0) throw new Error(`Start marker not found: ${startMarker}`);
  const e = src.indexOf(endMarker, s);
  if (e < 0) throw new Error(`End marker not found: ${endMarker}`);
  return { start: s, end: e, objCode: src.slice(s + startMarker.length - 1, e) };
}

function evalObjectLiteral(objCode) {
  const ctx = {};
  vm.runInNewContext(`result = ${objCode}`, ctx);
  return ctx.result;
}

function minifyWrite(outFile, code) {
  const res = esbuild.transformSync(code, { minify: true, target: 'es2020', loader: 'js' });
  const outPath = path.join(ASSETS_DIR, outFile);
  fs.writeFileSync(outPath, res.code, 'utf8');
  return { outFile, rawBytes: Buffer.byteLength(code), minBytes: Buffer.byteLength(res.code) };
}

const stats = [];

// 1. RV EU PDP (G31 | G24 | 230Ah | 314Ah)
{
  const src = fs.readFileSync(path.join(SRC_DIR, 'suntneew-rv-eu-data.js'), 'utf8');
  const { start, end, objCode } = extractSlice(src, 'const MODELS = {', '\n  function bootRvPdp');
  const models = evalObjectLiteral(objCode);
  for (const key of ['g31', 'g24', '230ah', '314ah']) {
    if (!models[key]) throw new Error(`Missing RV model ${key}`);
    const code = `window.SN_RV_EU_MODELS=Object.assign(window.SN_RV_EU_MODELS||{},${JSON.stringify({ [key]: models[key] })});`;
    stats.push(minifyWrite(`sn-rv-model-${key}.min.js`, code));
  }
  let runtime = src.slice(0, start) + 'const MODELS = window.SN_RV_EU_MODELS || {};\n' + src.slice(end);
  runtime = runtime.replace(
    "const activeModelKey = MODELS[cfg.modelCode] ? cfg.modelCode : 'g31';",
    "const activeModelKey = MODELS[cfg.modelCode] ? cfg.modelCode : (Object.keys(MODELS)[0] || 'g31');"
  );
  stats.push(minifyWrite('suntneew-rv-eu-runtime.min.js', runtime));
}

// 2. Jump EU PDP (C2 | A3 | A20 | U23 | M7 | U32 | OJ02 | KB700)
{
  const src = fs.readFileSync(path.join(SRC_DIR, 'suntneew-jump-eu-data.js'), 'utf8');
  const { end, objCode } = extractSlice(src, 'window.SN_EU_MODELS = {', '\n/**\n * Shopify Live EU Jump');
  const models = evalObjectLiteral(objCode);
  for (const key of ['c2', 'a3', 'a20', 'u23', 'm7', 'u32', 'oj02', 'kb700']) {
    if (!models[key]) throw new Error(`Missing Jump model ${key}`);
    const code = `window.SN_EU_MODELS=Object.assign(window.SN_EU_MODELS||{},${JSON.stringify({ [key]: models[key] })});`;
    stats.push(minifyWrite(`sn-jump-model-${key}.min.js`, code));
  }
  let runtime = src.slice(end);
  runtime = runtime.replace(
    "const key = MODELS[cfg.modelCode] ? cfg.modelCode : 'c2';",
    "const key = MODELS[cfg.modelCode] ? cfg.modelCode : (Object.keys(MODELS)[0] || 'c2');"
  );
  stats.push(minifyWrite('suntneew-jump-eu-runtime.min.js', runtime));
}

// 3. Home EU PDP (WL5A | WL10B | VH)
{
  const src = fs.readFileSync(path.join(SRC_DIR, 'suntneew-home-eu-data.js'), 'utf8');
  const { start, end, objCode } = extractSlice(src, 'const MODELS = {', '\n  const INVERTERS =');
  const models = evalObjectLiteral(objCode);
  for (const key of ['wl5a', 'wl10b', 'vh']) {
    if (!models[key]) throw new Error(`Missing Home model ${key}`);
    const code = `window.SN_HOME_EU_MODELS=Object.assign(window.SN_HOME_EU_MODELS||{},${JSON.stringify({ [key]: models[key] })});`;
    stats.push(minifyWrite(`sn-home-model-${key}.min.js`, code));
  }
  let runtime = src.slice(0, start) + 'const MODELS = window.SN_HOME_EU_MODELS || {};\n' + src.slice(end);
  runtime = runtime.replace(
    "let mKey = MODELS[config.modelCode] ? config.modelCode : 'wl5a';",
    "let mKey = MODELS[config.modelCode] ? config.modelCode : (Object.keys(MODELS)[0] || 'wl5a');"
  );
  stats.push(minifyWrite('suntneew-home-eu-runtime.min.js', runtime));
}

console.table(stats.map((s) => ({
  file: s.outFile,
  rawKB: (s.rawBytes / 1024).toFixed(1),
  minKB: (s.minBytes / 1024).toFixed(1),
})));
