import assert from 'node:assert/strict';
import '../assets/suntneew-power-calculator-core.js';

const core = globalThis.SuntNeewPowerCalculatorCore;

function selectedLoad(watts, hours, simultaneous = true) {
  return { watts, hours, selected: true, simultaneous };
}

const rvExample = core.recommendRv({
  loads: [
    selectedLoad(50, 24),
    selectedLoad(800, 0.2),
    selectedLoad(800, 1)
  ],
  backupDays: 1,
  fit: 'flexible',
  seriesCount: 1
});

assert.equal(rvExample.status, 'match');
assert.equal(rvExample.dailyWh, 2160);
assert.equal(rvExample.peakW, 1650);
assert.equal(rvExample.productKey, 'rv-230');
assert.equal(rvExample.quantity, 1);
assert.equal(rvExample.seriesCount, 1);
assert.equal(rvExample.parallelCount, 1);

const rvGroup24Fit = core.recommendRv({
  loads: [selectedLoad(500, 4)],
  backupDays: 1,
  fit: 'group24',
  seriesCount: 1
});
assert.equal(rvGroup24Fit.status, 'match');
assert.equal(rvGroup24Fit.productKey, 'rv-g24');
assert.equal(rvGroup24Fit.quantity, 2);
assert.equal(rvGroup24Fit.parallelCount, 2);

const rvDemandingLoads = [
  selectedLoad(1950, 1),
  selectedLoad(850, 1, false)
];
const rvTwelveVoltLimit = core.recommendRv({
  loads: rvDemandingLoads,
  backupDays: 3,
  fit: 'group24',
  seriesCount: 1
});
assert.equal(rvTwelveVoltLimit.status, 'invalid');
assert.equal(rvTwelveVoltLimit.limits.maximumBatteryCount, 4);
assert.equal(rvTwelveVoltLimit.limits.maxStoredEnergyWh, 5120);

const rvTwentyFourVoltMatch = core.recommendRv({
  loads: rvDemandingLoads,
  backupDays: 3,
  fit: 'group24',
  seriesCount: 2
});
assert.equal(rvTwentyFourVoltMatch.status, 'match');
assert.equal(rvTwentyFourVoltMatch.quantity, 8);
assert.equal(rvTwentyFourVoltMatch.seriesCount, 2);
assert.equal(rvTwentyFourVoltMatch.parallelCount, 4);
assert.equal(rvTwentyFourVoltMatch.nominalSystemVoltage, 25.6);

const rvFourSeriesFourParallel = core.recommendRv({
  loads: [selectedLoad(1000, 3.4)],
  backupDays: 4,
  fit: 'group31',
  seriesCount: 4
});
assert.equal(rvFourSeriesFourParallel.status, 'match');
assert.equal(rvFourSeriesFourParallel.quantity, 16);
assert.equal(rvFourSeriesFourParallel.seriesCount, 4);
assert.equal(rvFourSeriesFourParallel.parallelCount, 4);
assert.equal(rvFourSeriesFourParallel.nominalSystemVoltage, 51.2);

const rvLimits12V = core.getRvInputLimits({ loads: rvDemandingLoads, backupDays: 1, fit: 'group24', seriesCount: 1 });
const rvLimits51V = core.getRvInputLimits({ loads: rvDemandingLoads, backupDays: 1, fit: 'group24', seriesCount: 4 });
assert.equal(rvLimits12V.maximumBatteryCount, 4);
assert.equal(rvLimits51V.maximumBatteryCount, 16);
assert.equal(rvLimits51V.maximumParallelStrings, 4);

const defaultRvCatalog = core.getCatalog().rv;
assert.deepEqual(
  defaultRvCatalog.find((product) => product.id === 'g24-100ah') && {
    lengthMm: defaultRvCatalog.find((product) => product.id === 'g24-100ah').lengthMm,
    widthMm: defaultRvCatalog.find((product) => product.id === 'g24-100ah').widthMm,
    heightMm: defaultRvCatalog.find((product) => product.id === 'g24-100ah').heightMm
  },
  { lengthMm: 260, widthMm: 170, heightMm: 212 }
);

const measuredLimits = core.getRvInputLimits({
  loads: [selectedLoad(500, 1)],
  backupDays: 1,
  seriesCount: 1,
  spaceMode: 'measured',
  space: { longSideMm: 270, shortSideMm: 180, heightMm: 220 }
});
assert.equal(measuredLimits.available, true);
assert.equal(measuredLimits.spaceMatchCount, 1);
assert.equal(measuredLimits.measuredSpaceLimits.minLongSideMm, 260);
assert.equal(measuredLimits.measuredSpaceLimits.minShortSideMm, 170);
assert.equal(measuredLimits.measuredSpaceLimits.minHeightMm, 212);

const measuredRotatedMatch = core.recommendRv({
  loads: [selectedLoad(500, 1)],
  backupDays: 1,
  seriesCount: 1,
  spaceMode: 'measured',
  space: { longSideMm: 180, shortSideMm: 270, heightMm: 220 }
});
assert.equal(measuredRotatedMatch.status, 'match');
assert.equal(measuredRotatedMatch.productKey, 'rv-g24');
assert.equal(measuredRotatedMatch.spaceVerified, true);
assert.deepEqual(measuredRotatedMatch.unitDimensions, { longSideMm: 260, shortSideMm: 170, heightMm: 212 });

const group31SpaceMatch = core.recommendRv({
  loads: [selectedLoad(500, 1)],
  backupDays: 1,
  seriesCount: 1,
  spaceMode: 'group31'
});
assert.equal(group31SpaceMatch.status, 'match');
assert.equal(group31SpaceMatch.productKey, 'rv-g31');

const invalidLoads = core.calculateLoads([selectedLoad(0, 2), selectedLoad(100, 25)]);
assert.equal(invalidLoads.valid, false);

const jumpMatch = core.recommendJump({
  fuel: 'gasoline',
  engineLiters: 5.8,
  voltage: '12v',
  environment: 'standard',
  priority: 'compact'
});
assert.equal(jumpMatch.status, 'match');
assert.equal(jumpMatch.productKey, 'jump-u23');

const jumpDisplayPriority = core.recommendJump({
  fuel: 'gasoline',
  engineLiters: 5.8,
  voltage: '12v',
  environment: 'standard',
  priority: 'display'
});
assert.equal(jumpDisplayPriority.status, 'match');
assert.equal(jumpDisplayPriority.productKey, 'jump-u32');

const jumpColdDieselLimits = core.getJumpInputLimits({
  fuel: 'diesel',
  voltage: '12v',
  environment: 'cold'
});
assert.equal(jumpColdDieselLimits.maxEngineLiters, 5.6);
assert.equal(core.recommendJump({
  fuel: 'diesel',
  engineLiters: 5.7,
  voltage: '12v',
  environment: 'cold',
  priority: 'reserve'
}).status, 'invalid');

const jumpB21apMatch = core.recommendJump({
  fuel: 'gasoline',
  engineLiters: 8.8,
  voltage: '12v',
  environment: 'standard',
  priority: 'reserve'
});
assert.equal(jumpB21apMatch.status, 'match');
assert.equal(jumpB21apMatch.productKey, 'jump-b21ap');

const jumpUnsupportedVoltage = core.recommendJump({
  fuel: 'gasoline',
  engineLiters: 3,
  voltage: '24v',
  environment: 'standard',
  priority: 'compact'
});
assert.equal(jumpUnsupportedVoltage.status, 'invalid');
assert.equal(jumpUnsupportedVoltage.limits.available, false);

core.configureCatalog([
  { scenario: 'home', key: 'home-wl5a', id: 'wl5a', model: 'SuntNeew WL5A', architecture: 'low', capacityWh: 5120, maxUnits: 9, maxSystemOutputW: 12000 },
  { scenario: 'home', key: 'home-wl10b', id: 'wl10b', model: 'SuntNeew WL10B', architecture: 'low', capacityWh: 10240, maxUnits: 9, maxSystemOutputW: 12000 },
  { scenario: 'home', key: 'home-vh', id: 'vh-10', model: 'SuntNeew VH', variant: '10.24kWh configuration', architecture: 'high', capacityWh: 10240, maxUnits: 1, maxSystemOutputW: 12000 },
  { scenario: 'home', key: 'home-vh', id: 'vh-15', model: 'SuntNeew VH', variant: '15.36kWh configuration', architecture: 'high', capacityWh: 15360, maxUnits: 1, maxSystemOutputW: 12000 }
]);

const homeLow = core.recommendHome({
  loads: [
    selectedLoad(150, 12),
    selectedLoad(100, 5, false),
    selectedLoad(25, 24, false)
  ],
  backupHours: 12,
  architecture: 'low'
});
assert.equal(homeLow.status, 'match');
assert.equal(homeLow.productKey, 'home-wl5a');

const homeLowMultiSet = core.recommendHome({
  loads: [selectedLoad(1000, 20)],
  backupHours: 24,
  architecture: 'low'
});
assert.equal(homeLowMultiSet.status, 'match');
assert.equal(homeLowMultiSet.productKey, 'home-wl10b');
assert.equal(homeLowMultiSet.quantity, 3);

const homeHighOverRange = core.recommendHome({
  loads: [selectedLoad(1000, 20)],
  backupHours: 24,
  architecture: 'high'
});
assert.equal(homeHighOverRange.status, 'invalid');
assert.equal(homeHighOverRange.limits.maxStoredEnergyWh, 15360);

const homeAuto = core.recommendHome({
  loads: [selectedLoad(500, 8)],
  backupHours: 12,
  architecture: 'auto'
});
assert.equal(homeAuto.status, 'match');

core.configureCatalog([
  {
    scenario: 'rv',
    key: 'rv-future',
    id: 'future-500ah',
    model: 'Future 500Ah',
    fit: 'flexible',
    lengthMm: 610,
    widthMm: 300,
    heightMm: 250,
    capacityWh: 6400,
    outputW: 5000,
    maxSeries: 4,
    maxParallel: 4
  }
]);
const futureLimits = core.getRvInputLimits({
  loads: [selectedLoad(1000, 1)],
  backupDays: 1,
  fit: 'flexible',
  seriesCount: 4
});
assert.equal(futureLimits.maxStoredEnergyWh, 102400);
assert.equal(futureLimits.maximumBatteryCount, 16);
const futureMatch = core.recommendRv({
  loads: [selectedLoad(5000, 10)],
  backupDays: 1,
  fit: 'flexible',
  seriesCount: 4
});
assert.equal(futureMatch.status, 'match');
assert.equal(futureMatch.productKey, 'rv-future');
assert.equal(futureMatch.quantity, 12);

const futureMeasuredLimits = core.getRvInputLimits({
  loads: [selectedLoad(1000, 1)],
  backupDays: 1,
  fit: 'flexible',
  spaceMode: 'measured',
  space: { longSideMm: 610, shortSideMm: 300, heightMm: 250 },
  seriesCount: 1
});
assert.equal(futureMeasuredLimits.available, true);
assert.equal(futureMeasuredLimits.measuredSpaceLimits.minLongSideMm, 610);
assert.equal(futureMeasuredLimits.measuredSpaceLimits.minShortSideMm, 300);

core.resetCatalog();
assert.equal(core.getCatalog().rv.length, 4);

for (const [fuel, limit] of [['gasoline', 6], ['diesel', 3]]) {
  const input = { voltage: '12v', fuel, engineLiters: limit, environment: 'standard', priority: 'charging' };
  assert.equal(core.recommendJump(input).productKey, 'jump-oj02');
  assert.notEqual(core.recommendJump({ ...input, engineLiters: limit + 0.1 }).productKey, 'jump-oj02');
  assert.notEqual(core.recommendJump({ ...input, environment: 'cold' }).productKey, 'jump-oj02');
  assert.notEqual(core.recommendJump({ ...input, voltage: '24v' }).productKey, 'jump-oj02');
}

// Verify M7 inflator priority & heavy B21AP fallback
const m7GasMatch = core.recommendJump({ voltage: '12v', fuel: 'gasoline', engineLiters: 8.0, environment: 'standard', priority: 'inflator' });
assert.equal(m7GasMatch.status, 'match');
assert.equal(m7GasMatch.productKey, 'jump-m7');

const m7DieselMatch = core.recommendJump({ voltage: '12v', fuel: 'diesel', engineLiters: 5.0, environment: 'standard', priority: 'inflator' });
assert.equal(m7DieselMatch.status, 'match');
assert.equal(m7DieselMatch.productKey, 'jump-m7');

const b21apHeavyGas = core.recommendJump({ voltage: '12v', fuel: 'gasoline', engineLiters: 8.5, environment: 'standard', priority: 'inflator' });
assert.equal(b21apHeavyGas.status, 'match');
assert.equal(b21apHeavyGas.productKey, 'jump-b21ap');

const b21apHeavyDiesel = core.recommendJump({ voltage: '12v', fuel: 'diesel', engineLiters: 5.5, environment: 'standard', priority: 'inflator' });
assert.equal(b21apHeavyDiesel.status, 'match');
assert.equal(b21apHeavyDiesel.productKey, 'jump-b21ap');

// Verify clean jump starter model names (no duplicated "Portable Car" or appended suffix onto Air Compressor)
const defaultCatalog = core.getCatalog();
assert.equal(defaultCatalog.jump.length, 8);
for (const item of defaultCatalog.jump) {
  assert.ok(!/Portable Car Portable Car/i.test(item.model), `Duplicate Portable Car in ${item.model}`);
  assert.ok(!/Air Compressor Portable Car Jump Starter/i.test(item.model), `Bad suffix in ${item.model}`);
}

// Verify RV 230Ah & 314Ah updated height (222mm) and weights
const rv230 = defaultCatalog.rv.find((p) => p.key === 'rv-230');
const rv314 = defaultCatalog.rv.find((p) => p.key === 'rv-314');
assert.equal(rv230.heightMm, 222);
assert.equal(rv314.heightMm, 222);
assert.ok(rv230.weightKg > 0);
assert.ok(rv314.weightKg > 0);

// Verify KP700 diesel coverage updated to 4.0L
const kp700 = defaultCatalog.jump.find((p) => p.key === 'jump-kb700');
assert.equal(kp700.diesel, 4);

// Verify custom battery analyzer (neutral LiFePO4 & AGM self-input mode)
const weekendLoads = [selectedLoad(60, 10), selectedLoad(25, 6), selectedLoad(50, 2)];

const customLfpPass = core.analyzeCustomBattery({
  chemistry: 'lifepo4',
  seriesCount: 1,
  capacityAh: 100,
  quantity: 1,
  bmsAmps: 100,
  backupDays: 1,
  loads: weekendLoads
});
assert.equal(customLfpPass.status, 'pass');
assert.equal(customLfpPass.ratedWh, 1280);
assert.equal(customLfpPass.usableWh, 1088);
assert.equal(customLfpPass.maxOutputW, 1280);
assert.equal(customLfpPass.capacityPass, true);
assert.equal(customLfpPass.outputPass, true);

const customAgmFailCap = core.analyzeCustomBattery({
  chemistry: 'agm',
  seriesCount: 1,
  capacityAh: 100,
  quantity: 1,
  bmsAmps: 100,
  backupDays: 1,
  loads: weekendLoads
});
assert.equal(customAgmFailCap.status, 'undersized_capacity');
assert.equal(customAgmFailCap.ratedWh, 1200);
assert.equal(customAgmFailCap.usableWh, 600);
assert.equal(customAgmFailCap.capacityPass, false);
assert.equal(customAgmFailCap.outputPass, true);

const customOutputFail = core.analyzeCustomBattery({
  chemistry: 'lifepo4',
  seriesCount: 1,
  capacityAh: 100,
  quantity: 1,
  bmsAmps: 100,
  backupDays: 1,
  loads: [selectedLoad(2000, 0.4)]
});
assert.equal(customOutputFail.status, 'undersized_output');
assert.equal(customOutputFail.outputPass, false);

const custom24vMulti = core.analyzeCustomBattery({
  chemistry: 'lifepo4',
  seriesCount: 2,
  capacityAh: 100,
  quantity: 2,
  bmsAmps: 100,
  backupDays: 2,
  loads: weekendLoads
});
assert.equal(custom24vMulti.status, 'pass');
assert.equal(custom24vMulti.ratedWh, 5120);
assert.equal(custom24vMulti.usableWh, 4352);
assert.equal(custom24vMulti.maxOutputW, 5120);

console.log('SuntNeew calculator core tests passed.');
