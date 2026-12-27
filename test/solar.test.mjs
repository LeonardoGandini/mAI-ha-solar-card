import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// The card is a plain browser script, so give it the few globals it needs to load.
const registry = new Map();
const context = {
  HTMLElement: class {}, CustomEvent: class {}, window: {}, console: { info() {}, warn() {} }, Intl, Date, Math,
  customElements: { get: (k) => registry.get(k), define: (k, v) => registry.set(k, v) },
};
vm.runInNewContext(readFileSync(new URL('../dist/mai-ha-solar-card.js', import.meta.url), 'utf8'), context);
const Card = registry.get('mai-ha-solar-card');
const { TEXTS, TEXT_GROUPS, elevation, clearSky, sunDay, uvBand, lightState } = Card.lib;

const EDINBURGH = [55.9533, -3.1883, 'Europe/London'];
const MILAN = [45.4642, 9.19, 'Europe/Rome'];
const minutes = (ms, tz) => {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(ms).split(':');
  return +h * 60 + +m;
};
const near = (ms, tz, clock) => {
  const [h, m] = clock.split(':').map(Number);
  assert.ok(Math.abs(minutes(ms, tz) - (h * 60 + m)) <= 2, `expected about ${clock}, got ${minutes(ms, tz)} min`);
};

test('sunrise and sunset', () => {
  const june = sunDay(Date.UTC(2026, 5, 21, 12), ...EDINBURGH);
  near(june.rise, EDINBURGH[2], '04:26');
  near(june.set, EDINBURGH[2], '22:02');
  const december = sunDay(Date.UTC(2026, 11, 27, 12), ...MILAN);
  near(december.rise, MILAN[2], '08:02');
  near(december.set, MILAN[2], '16:46');
});

test('days with a clock change are 23 and 25 hours long', () => {
  const hours = (ms) => { const d = sunDay(ms, ...MILAN); return (d.end - d.start) / 36e5; };
  assert.equal(hours(Date.UTC(2026, 2, 29, 12)), 23);
  assert.equal(hours(Date.UTC(2026, 9, 25, 12)), 25);
});

test('polar night and polar day have no sunrise', () => {
  for (const month of [5, 11]) assert.equal(sunDay(Date.UTC(2026, month, 21, 12), 78.2, 15.6, 'Arctic/Longyearbyen').rise, null);
});

test('clear-sky radiation', () => {
  assert.equal(clearSky(-5), 0);
  assert.ok(Math.abs(clearSky(elevation(Date.UTC(2026, 11, 27, 13, 6), MILAN[0], MILAN[1])) - 270) < 5);
});

test('UV bands follow the WHO index', () => {
  const key = (u) => uvBand(u).key;
  assert.deepEqual([0, 2.4, 2.5, 5, 6, 7, 8, 10, 11, 14].map(key), ['uv_low', 'uv_low', 'uv_moderate', 'uv_moderate',
    'uv_high', 'uv_high', 'uv_very_high', 'uv_very_high', 'uv_extreme', 'uv_extreme']);
});

test('light states', () => {
  assert.deepEqual([0, 9, 10, 499, 7500, 10000, 60000].map((l) => lightState(l).key), ['light_dark', 'light_dark',
    'light_twilight', 'light_twilight', 'light_dull', 'light_bright', 'light_direct']);
});

test('English and Italian have the same texts and values', () => {
  const values = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  assert.equal(Object.keys(TEXTS.en).join(), Object.keys(TEXTS.it).join());
  for (const k of Object.keys(TEXTS.en)) assert.equal(values(TEXTS.en[k]), values(TEXTS.it[k]), k);
  for (const k of Object.values(TEXT_GROUPS).flat()) assert.ok(TEXTS.en[k], k);
});
