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
const { TEXTS, TEXT_GROUPS, elevation, clearSky, sunDay, sunWindow, moon, moonPhase, uvBand, lightState, zonePos, uvAlert, inkOn, isBelow, DEFAULTS } = Card.lib;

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

test('moon phase at known events', () => {
  // Total solar eclipse (new moon) and partial lunar eclipse (full moon) of August 2026
  const eclipse = moon(Date.UTC(2026, 7, 12, 17, 37), ...MILAN), full = moon(Date.UTC(2026, 7, 28, 4, 18), ...MILAN);
  assert.ok(eclipse.lit < 0.01 && moonPhase(eclipse.age) === 'moon_new');
  assert.ok(full.lit > 0.99 && moonPhase(full.age) === 'moon_full');
  assert.equal(moonPhase(moon(Date.UTC(2026, 11, 27, 13), ...MILAN).age), 'moon_waning_gibbous');
});

test('horizon window is 24 hours around solar noon', () => {
  const [lat, lon, tz] = MILAN, now = Date.UTC(2026, 11, 27, 13, 6), w = sunWindow(now, lat, lon);
  assert.equal(w.end - w.start, 864e5);
  assert.ok(w.start < now && now < w.end);
  near(w.noon, tz, '12:24');
  near(w.dawn, tz, '07:28');
  near(w.dusk, tz, '17:20');
  // Moon times checked with the ephem library, which agrees within 3 minutes
  assert.ok(w.moonrise && w.moonset);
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

test('hours are written like in the rest of Home Assistant', () => {
  const time = (language, time_format, card = 'auto') => Object.assign(Object.create(Card.prototype), {
    _hass: { language, locale: { language, time_format } }, _config: { language: card },
  })._time(Date.UTC(2026, 11, 27, 15, 46), MILAN[2]).replace(/\s/g, ' ');
  assert.equal(time('en-GB', 'language'), '16:46');
  assert.equal(time('it', 'language'), '16:46');
  assert.equal(time('en', 'language'), '4:46 PM');
  assert.equal(time('en', '24'), '16:46');
  assert.match(time('en-GB', '12'), /^4:46 pm$/i);
  assert.match(time('it', '12'), /^4:46 pm$/i);
  // The card in another language keeps the 24 hours of Home Assistant, and Italian always has them
  assert.equal(time('it', 'language', 'en'), '16:46');
  assert.equal(time('en', 'language', 'it'), '16:46');
});

test('light zones each take a fifth of the scale', () => {
  const at = (l) => Math.round(zonePos(l) * 1000) / 1000;
  assert.deepEqual([0, 1, 10, 500, 10000, 50000, 100000, 130000].map(at), [0, 0, 0.2, 0.4, 0.6, 0.8, 1, 1]);
  assert.ok(at(7500) > 0.55 && at(7500) < 0.6);
});

test('UV alert shows from the chosen level', () => {
  const at = (uv, c = {}) => uvAlert({ ...DEFAULTS, ...c }, uv);
  assert.equal(at(5), null);
  assert.equal(at(5.4), null);
  assert.equal(at(5.5).key, 'uv_high');
  assert.equal(at(null), null);
  assert.equal(at(9, { uv_alert: false }), null);
  assert.equal(at(0, { uv_alert_from: 0 }).key, 'uv_low');
  assert.equal(at(3, { uv_alert_from: 3, uv_alert_color: 'red' }).bg, '#cf3a3a');
  assert.notEqual(at(6).bg, at(8).bg);
});

test('text on the alert bar stays readable', () => {
  assert.equal(inkOn('#cf3a3a'), '#ffffff');
  assert.equal(inkOn('#0b5c5a'), '#ffffff');
  assert.equal(inkOn('#f4c430'), '#1c1a14');
  assert.equal(inkOn('#ffffff'), '#1c1a14');
});

test('light and UV can hide below a limit', () => {
  assert.equal(DEFAULTS.light_hide_below, 0);
  assert.equal(isBelow(0, 0), false);
  assert.equal(isBelow(9, 10), true);
  assert.equal(isBelow(10, 10), false);
  assert.equal(isBelow(5, undefined), false);
  assert.equal(isBelow(null, 10), false, 'a sensor without a value stays visible');
});

test('without a title the top line is gone', () => {
  const place = (config) => Card.prototype._place.call({ _config: { ...DEFAULTS, ...config }, _hass: { config: { location_name: 'Milan', latitude: 45, longitude: 9, time_zone: 'UTC' } } });
  assert.equal(place({}).title, '');
  assert.equal(place({ name: '  ' }).title, '');
  assert.equal(place({ name: 'Garden' }).title, 'Garden');
  assert.equal(place({ name: 'Garden', show_header: false }).title, '');
  assert.equal(place({}).name, 'Milan', '{name} in a text still gives the location');
  assert.equal(Card.getStubConfig({ states: {}, config: { location_name: 'Milan' } }).name, 'Milan');
});
