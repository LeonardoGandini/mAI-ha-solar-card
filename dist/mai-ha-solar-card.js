/*
 * mAI HA Solar Card
 * Sun horizon, solar radiation, lux and UV index for Home Assistant, with a
 * clear-sky comparison calculated from the Home Assistant location.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const VERSION = "0.6.0";
  const TAG = "mai-ha-solar-card";

  /* ------------------------------------------------------------------ */
  /* Texts. Every key can be overridden in the card config under `texts` */
  /* ------------------------------------------------------------------ */
  const TEXTS = {
    en: {
      sky_clear: "Clear sky",
      sky_light_cloud: "Light cloud",
      sky_cloudy: "Cloudy",
      sky_overcast: "Heavy overcast",
      sky_low_sun: "Low sun",
      sky_twilight: "Twilight",
      sky_night: "Sun is down",
      sky_unknown: "Daylight",
      detail_day: "{clarity}% of the sun you could have now",
      detail_low_sun: "Only {elevation}° above the horizon",
      detail_night: "Sunrise at {sunrise}",
      detail_unknown: "Sunset at {sunset}",
      chart_max: "Clear-sky max",
      chart_measured: "{radiation} W/m² measured",
      chart_possible: "{possible} possible",
      horizon_now: "{radiation} W/m²",
      horizon_max: "of {possible} possible",
      field_sunrise: "Sunrise",
      field_sunset: "Sunset",
      field_dawn: "Dawn",
      field_noon: "Solar noon",
      field_dusk: "Dusk",
      field_daylight: "Daylight",
      field_azimuth: "Sun direction",
      field_elevation: "Sun height",
      field_moonrise: "Moonrise",
      field_moonset: "Moonset",
      field_moon_phase: "Moon",
      moon_new: "New moon",
      moon_waxing_crescent: "Waxing crescent",
      moon_first_quarter: "First quarter",
      moon_waxing_gibbous: "Waxing gibbous",
      moon_full: "Full moon",
      moon_waning_gibbous: "Waning gibbous",
      moon_last_quarter: "Last quarter",
      moon_waning_crescent: "Waning crescent",
      light_label: "Light",
      light_value: "{lux} lx, {light_state}",
      light_dark: "dark",
      light_twilight: "twilight",
      light_dull: "dull daylight",
      light_bright: "bright daylight",
      light_direct: "direct sun",
      mark_dusk: "Dusk",
      mark_office: "Office",
      mark_overcast: "Overcast",
      mark_sun: "Full sun",
      uv_label: "UV",
      uv_low: "Low",
      uv_moderate: "Moderate",
      uv_high: "High",
      uv_very_high: "Very high",
      uv_extreme: "Extreme",
      uv_low_msg: "No protection needed",
      uv_moderate_msg: "Protection needed: hat and SPF 30",
      uv_high_msg: "Protection needed: find shade around midday",
      uv_very_high_msg: "Extra protection: avoid the midday sun",
      uv_extreme_msg: "Extra protection: stay out of the sun",
      uv_alert_title: "UV {uv}, {uv_level}",
      uv_low_alert: "No protection needed",
      uv_moderate_alert: "Hat and SPF 30",
      uv_high_alert: "Find shade at midday",
      uv_very_high_alert: "Avoid the midday sun",
      uv_extreme_alert: "Stay out of the sun",
      no_sensor: "Choose at least one sensor in the card settings",
    },
    it: {
      sky_clear: "Cielo sereno",
      sky_light_cloud: "Poco nuvoloso",
      sky_cloudy: "Nuvoloso",
      sky_overcast: "Molto coperto",
      sky_low_sun: "Sole basso",
      sky_twilight: "Crepuscolo",
      sky_night: "Sole tramontato",
      sky_unknown: "Giorno",
      detail_day: "{clarity}% del sole possibile ora",
      detail_low_sun: "Solo {elevation}° sopra l'orizzonte",
      detail_night: "Alba alle {sunrise}",
      detail_unknown: "Tramonto alle {sunset}",
      chart_max: "Max a cielo sereno",
      chart_measured: "{radiation} W/m² misurati",
      chart_possible: "{possible} possibili",
      horizon_now: "{radiation} W/m²",
      horizon_max: "su {possible} possibili",
      field_sunrise: "Alba",
      field_sunset: "Tramonto",
      field_dawn: "Aurora",
      field_noon: "Mezzodì solare",
      field_dusk: "Crepuscolo",
      field_daylight: "Ore di luce",
      field_azimuth: "Direzione sole",
      field_elevation: "Altezza sole",
      field_moonrise: "Sorge la luna",
      field_moonset: "Tramonta la luna",
      field_moon_phase: "Luna",
      moon_new: "Luna nuova",
      moon_waxing_crescent: "Falce crescente",
      moon_first_quarter: "Primo quarto",
      moon_waxing_gibbous: "Gibbosa crescente",
      moon_full: "Luna piena",
      moon_waning_gibbous: "Gibbosa calante",
      moon_last_quarter: "Ultimo quarto",
      moon_waning_crescent: "Falce calante",
      light_label: "Luce",
      light_value: "{lux} lx, {light_state}",
      light_dark: "buio",
      light_twilight: "crepuscolo",
      light_dull: "luce debole",
      light_bright: "luce intensa",
      light_direct: "sole diretto",
      mark_dusk: "Crepuscolo",
      mark_office: "Ufficio",
      mark_overcast: "Coperto",
      mark_sun: "Pieno sole",
      uv_label: "UV",
      uv_low: "Basso",
      uv_moderate: "Moderato",
      uv_high: "Alto",
      uv_very_high: "Molto alto",
      uv_extreme: "Estremo",
      uv_low_msg: "Nessuna protezione necessaria",
      uv_moderate_msg: "Protezione necessaria: cappello e SPF 30",
      uv_high_msg: "Protezione necessaria: ombra nelle ore centrali",
      uv_very_high_msg: "Protezione extra: evita il sole nelle ore centrali",
      uv_extreme_msg: "Protezione extra: evita di esporti al sole",
      uv_alert_title: "UV {uv}, {uv_level}",
      uv_low_alert: "Nessuna protezione",
      uv_moderate_alert: "Cappello e SPF 30",
      uv_high_alert: "Ombra nelle ore centrali",
      uv_very_high_alert: "Evita le ore centrali",
      uv_extreme_alert: "Non esporti al sole",
      no_sensor: "Scegli almeno un sensore nelle impostazioni della card",
    },
  };

  const TEXT_GROUPS = {
    sky: ["sky_clear", "sky_light_cloud", "sky_cloudy", "sky_overcast", "sky_low_sun", "sky_twilight", "sky_night",
      "detail_day", "detail_low_sun", "detail_night", "chart_max", "chart_measured", "chart_possible"],
    horizon: ["horizon_now", "horizon_max", "field_sunrise", "field_sunset", "field_dawn", "field_noon", "field_dusk",
      "field_daylight", "field_azimuth", "field_elevation", "field_moonrise", "field_moonset",
      "moon_new", "moon_waxing_crescent", "moon_first_quarter", "moon_waxing_gibbous", "moon_full",
      "moon_waning_gibbous", "moon_last_quarter", "moon_waning_crescent"],
    light: ["light_label", "light_value", "light_dark", "light_twilight", "light_dull", "light_bright",
      "light_direct", "mark_dusk", "mark_office", "mark_overcast", "mark_sun"],
    uv: ["uv_label", "uv_low", "uv_moderate", "uv_high", "uv_very_high", "uv_extreme",
      "uv_low_msg", "uv_moderate_msg", "uv_high_msg", "uv_very_high_msg", "uv_extreme_msg"],
    alert: ["uv_alert_title", "uv_low_alert", "uv_moderate_alert", "uv_high_alert", "uv_very_high_alert", "uv_extreme_alert"],
  };

  /* Labels used in the visual editor */
  const EDITOR = {
    en: {
      name: "Title (empty = no title)", radiation_entity: "Solar radiation sensor (W/m²)",
      lux_entity: "Lux sensor", uv_entity: "UV index sensor", language: "Language", chart: "Main chart",
      light_style: "Light style", uv_style: "UV style", light_hide_below: "Hide light below (lx)", uv_hide_below: "Hide UV below", accent_color: "Accent color",
      show_header: "Show title and time", latitude: "Latitude", longitude: "Longitude", time_zone: "Time zone",
      _sky: "Sky and chart texts", _light: "Light texts", _uv: "UV texts and messages",
      _loc: "Location (empty = Home Assistant location)", _default: "Default",
      auto: "Same as Home Assistant", clarity: "Measured vs. clear sky", arc: "Sun arc", none: "Hidden",
      segment_colors: "Segment colors", zones: "One color per zone", accent: "Shades of the accent color",
      bar: "Bar", segments: "Segments", sky: "Sky strip", rays: "Sun rays",
      uv_alert: "Show a warning bar on top", uv_alert_from: "Show it from UV index", uv_alert_color: "Bar color",
      uv_alert_pulse: "Pulse the warning icon", uv_alert_hide_row: "Hide the UV row while the bar is on",
      level: "Follow the UV level", red: "Always red", _al: "UV alert", _alert: "UV alert texts",
      text: "Text only", pill: "Number and message", scale: "Color scale",
      horizon: "Horizon", horizon_style: "Horizon look", horizon_fields: "Values under the horizon", moon: "Show the moon",
      scene: "Sky colors", plain: "Plain, theme colors", _hor: "Horizon", _horizon: "Horizon and moon texts",
    },
    it: {
      name: "Titolo (vuoto = nessun titolo)", radiation_entity: "Sensore radiazione solare (W/m²)",
      lux_entity: "Sensore lux", uv_entity: "Sensore indice UV", language: "Lingua", chart: "Grafico principale",
      light_style: "Stile luce", uv_style: "Stile UV", light_hide_below: "Nascondi luce sotto (lx)", uv_hide_below: "Nascondi UV sotto", accent_color: "Colore principale",
      show_header: "Mostra titolo e ora", latitude: "Latitudine", longitude: "Longitudine", time_zone: "Fuso orario",
      _sky: "Testi cielo e grafico", _light: "Testi luce", _uv: "Testi e messaggi UV",
      _loc: "Posizione (vuoto = posizione di Home Assistant)", _default: "Predefinito",
      auto: "Come Home Assistant", clarity: "Misurato e cielo sereno", arc: "Arco del sole", none: "Nascosto",
      segment_colors: "Colori segmenti", zones: "Un colore per zona", accent: "Sfumature del colore principale",
      bar: "Barra", segments: "Segmenti", sky: "Striscia cielo", rays: "Raggi di sole",
      uv_alert: "Mostra una barra di avviso in alto", uv_alert_from: "Mostra da indice UV", uv_alert_color: "Colore della barra",
      uv_alert_pulse: "Icona di avviso pulsante", uv_alert_hide_row: "Nascondi la riga UV quando c'è la barra",
      level: "Segui il livello UV", red: "Sempre rosso", _al: "Avviso UV", _alert: "Testi avviso UV",
      text: "Solo testo", pill: "Numero e messaggio", scale: "Scala a colori",
      horizon: "Orizzonte", horizon_style: "Aspetto orizzonte", horizon_fields: "Valori sotto l'orizzonte", moon: "Mostra la luna",
      scene: "Colori del cielo", plain: "Semplice, colori del tema", _hor: "Orizzonte", _horizon: "Testi orizzonte e luna",
    },
  };

  const OPTIONS = {
    language: ["auto", "en", "it"],
    chart: ["horizon", "clarity", "arc", "none"],
    horizon_style: ["scene", "plain"],
    light_style: ["bar", "segments", "sky", "rays", "text", "none"],
    segment_colors: ["zones", "accent"],
    uv_style: ["pill", "scale", "none"],
  };

  const FIELDS = ["sunrise", "sunset", "dawn", "noon", "dusk", "daylight", "azimuth", "elevation", "moonrise", "moonset", "moon_phase"];

  const DEFAULTS = {
    language: "auto", chart: "horizon", horizon_style: "scene", horizon_fields: ["dawn", "noon", "dusk"], moon: true, light_style: "bar", segment_colors: "zones", uv_style: "pill",
    light_hide_below: 0, uv_hide_below: 0,
    uv_alert: true, uv_alert_from: 6, uv_alert_color: "level", uv_alert_pulse: false, uv_alert_hide_row: true,
    show_header: true, history: true, accent_color: "#ef9f27",
  };

  /* UV bands follow the WHO index, which uses whole numbers */
  const UV_BANDS = [
    { key: "uv_low", from: 0, bg: "#97c459", ink: "#1d3305" },
    { key: "uv_moderate", from: 3, bg: "#f4c430", ink: "#3d2c00" },
    { key: "uv_high", from: 6, bg: "#f08a3c", ink: "#3f1a00" },
    { key: "uv_very_high", from: 8, bg: "#cf3a3a", ink: "#ffffff" },
    { key: "uv_extreme", from: 11, bg: "#7e4fc0", ink: "#ffffff" },
  ];
  const uvBand = (u) => UV_BANDS.filter((b) => Math.round(u) >= b.from).pop() || UV_BANDS[0];

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so the text on it can be chosen. Unknown colors become red. */
  function toHexColor(c) {
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = "#cf3a3a";
    ctx.fillStyle = Array.isArray(c) ? `rgb(${c.join(",")})` : c;
    return /^#/.test(ctx.fillStyle) ? ctx.fillStyle : "#cf3a3a";
  }
  /* For the "hide below" options. A sensor without a value stays visible, so a fault is not hidden. */
  const isBelow = (value, limit) => value !== null && value < (+limit || 0);
  /* The warning bar for this UV index, or null when it should not show */
  function uvAlert(c, uv) {
    if (!c.uv_alert || uv === null || Math.round(uv) < (+c.uv_alert_from || 0)) return null;
    const band = uvBand(uv);
    if (!c.uv_alert_color || c.uv_alert_color === "level") return { key: band.key, bg: band.bg, ink: band.ink };
    const bg = c.uv_alert_color === "red" ? "#cf3a3a" : toHexColor(c.uv_alert_color);
    return { key: band.key, bg, ink: inkOn(bg) };
  }

  const LIGHT_STATES = [
    { key: "light_dark", from: 0 }, { key: "light_twilight", from: 10 }, { key: "light_dull", from: 500 },
    { key: "light_bright", from: 10000 }, { key: "light_direct", from: 50000 },
  ];
  const lightState = (l) => LIGHT_STATES.filter((s) => l >= s.from).pop() || LIGHT_STATES[0];
  const MARKS = [["mark_dusk", 10], ["mark_office", 500], ["mark_overcast", 10000], ["mark_sun", 100000]];

  /* ------------------------------------------------------------------ */
  /* Sun math                                                            */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180, DAY = 864e5, HORIZON = -0.833;
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
  const centuries = (ms) => (ms / DAY + 2440587.5 - 2451545) / 36525;

  /* Height and compass direction from hour angle and declination, in degrees */
  function toSky(lat, ha, dec) {
    const el = Math.asin(clamp(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(ha), -1, 1)) / RAD;
    const az = Math.atan2(sin(ha), cos(ha) * sin(lat) - Math.tan(dec * RAD) * cos(lat)) / RAD + 180;
    return { el, az, ha };
  }

  /* Sun position (NOAA equations) */
  function sun(ms, lat, lon) {
    const T = centuries(ms);
    const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const om = 125.04 - 1934.136 * T;
    const lam = L + C - 0.00569 - 0.00478 * sin(om);
    const ob = 23.4392911 - 0.0130042 * T + 0.00256 * cos(om);
    const dec = Math.asin(sin(ob) * sin(lam)) / RAD;
    const y = Math.tan((ob / 2) * RAD) ** 2;
    const eot = (4 / RAD) * (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L)
      - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M));
    return { ...toSky(lat, wrap(((ms % DAY) / 6e4 + eot + 4 * lon) / 4 - 180), dec), dec, lam };
  }
  const elevation = (ms, lat, lon) => sun(ms, lat, lon).el;

  /* Moon position and phase (low precision series of the Astronomical Almanac, about 0.3°) */
  function moon(ms, lat, lon) {
    const T = centuries(ms);
    const lam = 218.32 + 481267.881 * T + 6.29 * sin(135 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T)
      + 0.66 * sin(235.7 + 890534.22 * T) + 0.21 * sin(269.9 + 954397.74 * T) - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T);
    const bet = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T) - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T);
    const par = 0.9508 + 0.0518 * cos(135 + 477198.87 * T) + 0.0095 * cos(259.3 - 413335.36 * T) + 0.0078 * cos(235.7 + 890534.22 * T);
    const ob = 23.4393 - 0.013 * T, sidereal = 280.46061837 + 360.98564736629 * (T * 36525) + lon;
    const equator = (l, b) => ({
      ra: Math.atan2(sin(l) * cos(ob) - Math.tan(b * RAD) * sin(ob), cos(l)) / RAD,
      dec: Math.asin(sin(b) * cos(ob) + cos(b) * sin(ob) * sin(l)) / RAD,
    });
    const s = sun(ms, lat, lon), S = equator(s.lam, 0), m = equator(lam, bet);
    const pos = toSky(lat, wrap(sidereal - m.ra), m.dec);
    const age = (((lam - s.lam) % 360) + 360) % 360;
    /* Angle of the lit side as seen from the ground, counterclockwise from straight up */
    const d = S.ra - m.ra;
    const limb = Math.atan2(cos(S.dec) * sin(d), sin(S.dec) * cos(m.dec) - cos(S.dec) * sin(m.dec) * cos(d)) / RAD;
    const tilt = Math.atan2(sin(pos.ha), Math.tan(lat * RAD) * cos(m.dec) - sin(m.dec) * cos(pos.ha)) / RAD;
    return { ...pos, el: pos.el - par * cos(pos.el), age, lit: (1 - cos(bet) * cos(age)) / 2, limb: limb - tilt };
  }
  const MOONS = ["new", "waxing_crescent", "first_quarter", "waxing_gibbous", "full", "waning_gibbous", "last_quarter", "waning_crescent"];
  const moonPhase = (age) => `moon_${MOONS[Math.round(age / 45) % 8]}`;

  /* First time `height` passes `level` in a list of times, going up (dir 1) or down (dir -1) */
  function crossing(times, height, level, dir) {
    for (let i = 1; i < times.length; i++) {
      let lo = times[i - 1], hi = times[i];
      if ((height(lo) - level) * dir >= 0 || (height(hi) - level) * dir < 0) continue;
      for (let k = 0; k < 14; k++) {
        const m = (lo + hi) / 2;
        if ((height(m) - level) * dir < 0) lo = m; else hi = m;
      }
      return (lo + hi) / 2;
    }
    return null;
  }

  /* The 24 hours around the nearest solar noon, for the horizon chart */
  function sunWindow(ms, lat, lon) {
    let noon = ms - sun(ms, lat, lon).ha * 24e4;
    noon -= sun(noon, lat, lon).ha * 24e4;
    const start = noon - DAY / 2, end = noon + DAY / 2, times = [];
    for (let i = 0; i <= 144; i++) times.push(start + i * 6e5);
    const h = (t) => elevation(t, lat, lon), up = times.slice(0, 73), down = times.slice(72);
    const hm = (t) => moon(t, lat, lon).el;
    return {
      start, end, noon, pts: times.map((t) => ({ t, el: h(t) })), peak: h(noon), low: Math.min(h(start), h(end)),
      rise: crossing(up, h, HORIZON, 1), set: crossing(down, h, HORIZON, -1),
      dawn: crossing(up, h, -6, 1), dusk: crossing(down, h, -6, -1),
      moonrise: crossing(times, hm, HORIZON, 1), moonset: crossing(times, hm, HORIZON, -1),
    };
  }

  /* Radiation on a flat surface under a cloudless sky, in W/m² (Haurwitz) */
  function clearSky(el) {
    const s = sin(el);
    return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0;
  }

  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  function tzOffset(ms, tz) {
    const p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(ms).forEach((x) => (p[x.type] = +x.value));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }

  function dayStart(ms, tz) {
    const local = Math.floor((ms + tzOffset(ms, tz)) / DAY) * DAY;
    const guess = local - tzOffset(ms, tz);
    return local - tzOffset(guess, tz);
  }

  /* Elevation curve, sunrise, sunset and solar noon for the local day */
  function sunDay(ms, lat, lon, tz) {
    const start = dayStart(ms, tz), end = dayStart(start + 25.5 * 36e5, tz);
    const pts = [];
    for (let t = start; t <= end; t += 6e5) pts.push({ t, el: elevation(t, lat, lon) });
    const cross = (a, b) => {
      let lo = a.t, hi = b.t;
      for (let i = 0; i < 14; i++) {
        const m = (lo + hi) / 2;
        if ((elevation(m, lat, lon) > HORIZON) === (a.el > HORIZON)) lo = m; else hi = m;
      }
      return (lo + hi) / 2;
    };
    let rise = null, set = null, top = pts[0];
    pts.forEach((p, i) => {
      if (p.el > top.el) top = p;
      if (!i) return;
      const q = pts[i - 1];
      if (q.el <= HORIZON && p.el > HORIZON && rise === null) rise = cross(q, p);
      if (q.el > HORIZON && p.el <= HORIZON) set = cross(q, p);
    });
    return { start, end, pts, rise, set, noon: top.t, peak: top.el };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing helpers                                                     */
  /* ------------------------------------------------------------------ */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const n1 = (v) => v.toFixed(1);
  const label = (x, y, anchor, s, cls = "") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" class="${cls}">${esc(s)}</text>`;
  const textWidth = (s) => String(s).length * 6.3;
  const svg = (w, h, aria, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(aria)}">${body}</svg>`;
  /* Lux on a log scale: 1 lx = 0, 100,000 lx = 1 */
  const lightPos = (l) => clamp(Math.log10(Math.max(l, 1)) / 5, 0, 1);

  /* Same values, but each of the five light states gets an equal fifth of the width */
  const zoneEdges = () => [0, ...LIGHT_STATES.slice(1).map((z) => lightPos(z.from)), 1];
  function zonePos(l) {
    const p = lightPos(l), e = zoneEdges(), i = clamp(e.findIndex((v) => p < v) - 1, -1, 4), k = i < 0 ? 4 : i;
    return (k + clamp((p - e[k]) / (e[k + 1] - e[k]), 0, 1)) / 5;
  }

  /* Landmark labels under a horizontal scale, nudged left if they would touch */
  function markLabels(W, y, tr, pos = lightPos) {
    let limit = W;
    return MARKS.slice().reverse().map(([key, lx]) => {
      const s = tr(key), w = textWidth(s), x = pos(lx) * W;
      const right = Math.min(x + w / 2, limit);
      limit = right - w - 8;
      return right - w < 0 ? "" : label(right - w / 2, y, "middle", s);
    }).join("");
  }

  const mix = (a, b, k) => {
    const c = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), A = c(a), B = c(b);
    return `#${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k, 0, 1)).toString(16).padStart(2, "0")).join("")}`;
  };
  /* Sky color at the top and at the horizon, by sun height */
  const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"],
    [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
  function skyColors(el, clear) {
    let i = SKY.findIndex((k) => el < k[0]);
    if (i < 0) i = SKY.length - 1;
    const a = SKY[Math.max(0, i - 1)], b = SKY[i], k = a === b ? 0 : (el - a[0]) / (b[0] - a[0]);
    const grey = (1 - clear) * 0.85 * clamp((el + 4) / 8, 0, 1);
    const top = mix(mix(a[1], b[1], k), "#535f6c", grey), low = mix(mix(a[2], b[2], k), "#a9b3bc", grey);
    return { top, low, ground: mix(top, "#060d1a", 0.52), night: mix(top, "#1a1c4a", 0.6) };
  }
  const CLOUD = "M-20 8a8 8 0 0 1 0-16a12 12 0 0 1 22-5a9 9 0 0 1 14 6a7.5 7.5 0 0 1 4 15z";
  function moonShape(r, lit) {
    const e = n1(r * Math.abs(1 - 2 * lit));
    return `M0-${r}A${r} ${r} 0 0 1 0 ${r}A${e} ${r} 0 0 ${lit < 0.5 ? 0 : 1} 0-${r}Z`;
  }

  /* Dark, twilight, dull daylight, bright daylight, direct sun */
  const ZONES = ["#5560b8", "#dd6b4d", "#8d9fae", "#3f9fe6", "#ffc21f"];

  const LIGHT = {
    bar(W, lux, tr, aria) {
      const x = lightPos(lux) * W;
      return svg(W, 42, aria, `<rect y="3" width="${W}" height="12" rx="4" class="track"/>`
        + `<rect y="3" width="${n1(x)}" height="12" rx="4" class="on"/>`
        + `<circle cx="${n1(clamp(x, 9, W - 9))}" cy="9" r="8" class="knob"/>` + markLabels(W, 36, tr));
    },
    /* One block per light state. The current one is taller, the next ones stay faint. */
    segments(W, lux, tr, aria, id, colors) {
      const at = zonePos(lux) * 5, now = Math.min(4, Math.floor(at)), gap = 4, w = (W - gap * 4) / 5;
      const names = ["10", "500", "10k", "50k"];
      let out = "";
      for (let i = 0; i < 5; i++) {
        const x = i * (w + gap), f = clamp(at - i, 0, 1), h = i === now ? 20 : 12, y = 12 - h / 2;
        const zone = colors === "zones", fill = zone ? `fill:${ZONES[i]}` : "", full = zone ? 1 : 0.2 + i * 0.2;
        const box = (width, op) => `<rect x="${n1(x)}" y="${y}" width="${n1(width)}" height="${h}" rx="4" class="on" style="${fill};opacity:${op.toFixed(2)}"/>`;
        out += zone ? box(w, 0.24) : `<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="${h}" rx="4" class="track"/>`;
        if (f > 0 || i === now) out += box(Math.max(5, w * f), full);
        if (i < 4) out += label(x + w + gap / 2, 40, "middle", names[i]);
      }
      return svg(W, 44, aria, out);
    },
    sky(W, lux, tr, aria, id) {
      const stops = [[0, "#171c3a"], [15, "#3b3868"], [25, "#a3607c"], [32, "#e58d5b"], [43, "#b9aeb0"], [52, "#9db0c0"], [64, "#79b8ea"],
        [74, "#9ad3f8"], [81, "#ffe37d"], [90, "#ffc929"], [100, "#ffa914"]];
      const x = clamp(zonePos(lux) * W, 11, W - 11);
      return svg(W, 50, aria, `<defs><linearGradient id="${id}">${stops.map(([o, c]) => `<stop offset="${o}%" stop-color="${c}"/>`).join("")}</linearGradient></defs>`
        + `<rect y="2" width="${W}" height="22" rx="11" fill="url(#${id})"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#111" stroke-opacity=".45" stroke-width="5"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#fff" stroke-width="3"/>` + markLabels(W, 44, tr, zonePos));
    },
    rays(W, lux, tr, aria) {
      const n = 24, p = lightPos(lux), lit = Math.round(p * n);
      let out = `<circle cx="42" cy="42" r="14" class="${lit ? "onf" : "offf"}" style="opacity:${n1(0.35 + p * 0.65)}"/>`;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 360, on = i < lit, r2 = on ? 38 : 28;
        out += `<path d="M${n1(42 + 20 * sin(a))} ${n1(42 - 20 * cos(a))}L${n1(42 + r2 * sin(a))} ${n1(42 - r2 * cos(a))}" class="ray ${on ? "lit" : ""}"/>`;
      }
      return svg(84, 84, aria, out);
    },
  };

  const CSS = `
    :host{display:block}
    ha-card{padding:16px;color:var(--primary-text-color);overflow:hidden}
    .row{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .sub{font-size:13px;line-height:1.45;color:var(--secondary-text-color)}
    .big{font-size:26px;font-weight:500;line-height:1.25;letter-spacing:-.01em;margin-top:2px}
    .val{color:var(--primary-text-color);font-weight:500;text-align:right}
    section{padding-top:12px;margin-top:12px;border-top:1px solid var(--divider-color)}
    section:first-child{padding-top:0;margin-top:0;border-top:0}
    [data-e]{cursor:pointer}
    [data-e]:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
    svg{display:block;max-width:100%;margin-top:8px;overflow:visible}
    text{font-size:12px;fill:var(--secondary-text-color);font-family:inherit}
    text.strong{fill:var(--primary-text-color);font-weight:500}
    text.halo{paint-order:stroke;stroke:var(--card-background-color,var(--ha-card-background,#fff));stroke-width:4px;stroke-linejoin:round}
    .track{fill:var(--divider-color)}.on,.onf{fill:var(--accent)}.offf{fill:var(--secondary-text-color);opacity:.3}
    .knob,.dot{fill:var(--accent);stroke:var(--card-background-color,var(--ha-card-background,#fff));stroke-width:2.5}
    .ray{stroke:var(--secondary-text-color);opacity:.3;stroke-width:2.5;stroke-linecap:round}.ray.lit{stroke:var(--accent);opacity:1}
    .max{fill:none;stroke:var(--secondary-text-color);stroke-width:1.5;stroke-dasharray:6 4}
    .base{stroke:var(--secondary-text-color);stroke-width:1;opacity:.5}
    .fill{fill:var(--accent);opacity:.24}.line{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round}
    .gap{stroke:var(--secondary-text-color);stroke-width:1.5;opacity:.45}
    .ring{fill:var(--card-background-color,var(--ha-card-background,#fff));stroke:var(--secondary-text-color);stroke-width:1.5}
    .path{fill:none;stroke:var(--divider-color);stroke-width:2.5}.path.day{stroke:var(--accent);opacity:.4}.path.done{stroke:var(--accent)}
    .scene{position:relative;margin:-16px -16px 0;overflow:hidden;--ink:#fff;--dim:rgba(255,255,255,.9);--rim:rgba(255,255,255,.75);--sun:#ffd45e}
    .scene.plain{--ink:var(--primary-text-color);--dim:var(--secondary-text-color);--rim:var(--secondary-text-color);--sun:var(--accent)}
    .scene .hd,.scene .fields{position:relative;z-index:1;padding:16px 16px 0}
    .scene .hd{display:flex;justify-content:space-between;gap:12px;color:var(--ink)}
    .scene .hd>div:last-child{text-align:right;flex:none}
    .scene .sub{color:var(--dim)}.scene .num{font-size:18px;font-weight:500;line-height:1.6;margin-top:2px;padding-top:3px}
    .scene svg{margin:0;max-width:none}.scene text{fill:var(--ink)}
    .scene .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:4px 16px 16px;color:var(--ink)}
    .fields div{font-size:15px;font-weight:500;line-height:1.35;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .scene:last-child{margin-bottom:-16px}.scene .mini{display:inline-block;vertical-align:-2px;margin-right:5px}
    .scene+section{border-top:0;margin-top:0}.scene.plain+section{border-top:1px solid var(--divider-color);margin-top:0}
    .hp{fill:none;stroke:var(--rim);stroke-width:1.6}.hl{stroke:var(--rim);stroke-width:1.2}
    .hd2{fill:#fff;opacity:.2}.plain .hd2{fill:#8fbbe8;opacity:.45}.hn{opacity:.9}.plain .hn{fill:#454789;opacity:.85}
    .got{fill:var(--sun);opacity:.62}.gotline{fill:none;stroke:var(--sun);stroke-width:1.6;stroke-linejoin:round}
    .drop{stroke:var(--ink);stroke-width:1.2;stroke-dasharray:2 3;opacity:.8}.gotdot{fill:var(--sun);stroke:var(--ink);stroke-width:1.5}
    .sun0{fill:none;stroke:var(--sun);stroke-width:1.6;opacity:.75}.sun1{fill:var(--sun)}
    .moon0{fill:#2b3150}.moon1{fill:#f4edd6}.crater{fill:#8a8468;opacity:.28}.plain .moon0{fill:#8b8f9c}.plain .moon1{fill:#e9d9a0}
    .rays{display:flex;align-items:center;gap:16px}.rays svg{margin:0;flex:none}
    .rays .big{font-size:22px;margin:0}
    .pill{display:inline-block;min-width:26px;text-align:center;border-radius:6px;padding:1px 7px;font-weight:500;margin-right:8px}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;margin:-16px -16px 16px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}
    .alert svg{margin:0;flex:none}.alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
    .alert .pulse{animation:pulse 2.4s ease-in-out infinite}@keyframes pulse{50%{opacity:.25}}
    @media (prefers-reduced-motion:reduce){.alert .pulse{animation:none}}
    .alert+.scene{margin-top:-16px}.alert+section{border-top:0;margin-top:0;padding-top:0}
    .uv{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
    .uv .msg{text-align:right;color:var(--primary-text-color)}
    .scale{display:flex;gap:3px;margin:10px 0 6px}.scale i{flex:1;height:10px;border-radius:3px;opacity:.22}.scale i.lit{opacity:1}
  `;

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  let uid = 0;

  class MaiHaSolarCard extends HTMLElement {
    constructor() {
      super();
      /* The style goes in first: without display:block the card has no width to measure */
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS}</style><div id="out"></div>`;
      this._id = `mai-solar-${++uid}`;
      this._width = 0;
      this._hist = [];
      this._histKey = "";
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      for (const key of Object.keys(OPTIONS)) {
        if (config[key] && !OPTIONS[key].includes(config[key])) {
          throw new Error(`${key}: "${config[key]}" is not valid. Use one of: ${OPTIONS[key].join(", ")}`);
        }
      }
      const wrong = [].concat(config.horizon_fields || []).find((f) => !FIELDS.includes(f));
      if (wrong) throw new Error(`horizon_fields: "${wrong}" is not valid. Use any of: ${FIELDS.join(", ")}`);
      this._config = { ...DEFAULTS, ...config, texts: config.texts || {} };
      this._draw();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      const ids = this._entities();
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale
        || ids.some((e) => old.states[e] !== hass.states[e])) this._draw();
    }

    getCardSize() { return this._config && this._config.chart === "none" ? 3 : 6; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

    static getStubConfig(hass) {
      const all = hass ? Object.values(hass.states).filter((s) => s.entity_id.startsWith("sensor.")) : [];
      const find = (test) => (all.find(test) || {}).entity_id || "";
      const a = (s) => s.attributes || {};
      return {
        name: ((hass || {}).config || {}).location_name || "",
        radiation_entity: find((s) => a(s).device_class === "irradiance"),
        lux_entity: find((s) => a(s).device_class === "illuminance"),
        uv_entity: find((s) => /uv index/i.test(a(s).unit_of_measurement || "") || /uv_index|uv_radiation/.test(s.entity_id)),
      };
    }

    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => {
        const w = Math.round(e.contentRect.width);
        if (w && w !== this._width) { this._width = w; this._draw(); }
      });
      this._ro.observe(this);
      this._timer = setInterval(() => this._draw(), 6e4);
      this._draw();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      clearInterval(this._timer);
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock. Home Assistant never sets it. */
    get _now() { return this.previewNow || Date.now(); }

    _entities() {
      const c = this._config || {};
      return [c.radiation_entity, c.lux_entity, c.uv_entity].filter(Boolean);
    }

    _place() {
      const c = this._config, h = this._hass.config || {};
      const num = (v) => (v === "" || v === null || v === undefined || Number.isNaN(+v) ? null : +v);
      const lat = num(c.latitude), lon = num(c.longitude);
      const own = lat !== null && lon !== null;
      return {
        lat: own ? lat : h.latitude, lon: own ? lon : h.longitude,
        tz: c.time_zone || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        name: c.name || h.location_name || "",
        /* The top line, title and time, needs a title. Without one it takes no space. */
        title: c.show_header ? String(c.name || "").trim() : "",
      };
    }

    _value(id) {
      const s = id && this._hass.states[id];
      if (!s) return null;
      const v = parseFloat(s.state);
      if (Number.isNaN(v)) return null;
      const u = ((s.attributes || {}).unit_of_measurement || "").toLowerCase();
      if (u.startsWith("btu")) return v * 3.15459;
      if (u === "klx") return v * 1000;
      return v;
    }

    _sunDay(ms, p) {
      const key = [dayStart(ms, p.tz), p.lat, p.lon].join();
      if (!this._cache) this._cache = new Map();
      if (!this._cache.has(key)) {
        if (this._cache.size > 4) this._cache.clear();
        this._cache.set(key, sunDay(ms, p.lat, p.lon, p.tz));
      }
      return this._cache.get(key);
    }

    _window(ms, p) {
      const old = this._win;
      if (old && old.key === `${p.lat},${p.lon}` && ms >= old.start && ms < old.end) return old;
      this._win = { ...sunWindow(ms, p.lat, p.lon), key: `${p.lat},${p.lon}` };
      return this._win;
    }

    /* Today's radiation from the recorder, averaged into 5 minute steps */
    async _loadHistory(start) {
      const id = this._config.radiation_entity, h = this._hass;
      if (!id || !h.callWS || !this._config.history || !["clarity", "horizon"].includes(this._config.chart)) return;
      const now = this._now, from = Math.round(start / 6e5) * 6e5, key = [id, from, Math.floor(now / 3e5)].join();
      if (key === this._histKey) return;
      if (!this._histKey.startsWith(`${id},${from},`)) this._hist = [];
      this._histKey = key;
      try {
        const res = await h.callWS({
          type: "history/history_during_period", entity_ids: [id],
          start_time: new Date(from).toISOString(), end_time: new Date(now).toISOString(),
          minimal_response: true, no_attributes: true, significant_changes_only: false,
        });
        if (key !== this._histKey) return;
        const unit = ((h.states[id] && h.states[id].attributes) || {}).unit_of_measurement || "";
        const k = unit.toLowerCase().startsWith("btu") ? 3.15459 : 1, slots = new Map();
        for (const s of (res && res[id]) || []) {
          const v = parseFloat(s.s), t = (s.lu || s.lc) * 1000;
          if (Number.isNaN(v) || !t) continue;
          const slot = Math.floor(t / 3e5) * 3e5 + 15e4, a = slots.get(slot) || [0, 0];
          a[0] += v * k; a[1] += 1; slots.set(slot, a);
        }
        this._hist = [...slots].map(([t, [sum, n]]) => ({ t, v: sum / n })).sort((a, b) => a.t - b.t);
        this._draw();
      } catch (err) {
        console.warn(`${TAG}: no history available`, err);
      }
    }

    _lang() {
      const c = this._config.language;
      const l = c && c !== "auto" ? c : this._hass.language || "en";
      return l.startsWith("it") ? "it" : "en";
    }

    /* English (GB) keeps its own way of writing, unless the card speaks another language */
    _locale() {
      const l = (this._hass.locale || {}).language || this._hass.language || "";
      return l.startsWith(this._lang()) ? l : this._lang();
    }

    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in Italian keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }

    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format;
      const loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._lang();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }

    _time(ms, tz) {
      if (ms === null || ms === undefined) return "-";
      const ap = this._ampm();
      return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms);
    }

    /* ---- Drawing ---- */
    _draw() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, root = this.shadowRoot.getElementById("out"), lang = this._lang();
      const accent = Array.isArray(c.accent_color) ? `rgb(${c.accent_color.join(",")})` : c.accent_color;
      const raw = (k) => c.texts[k] || TEXTS[lang][k];
      if (!this._entities().length && !["horizon", "arc"].includes(c.chart)) {
        root.innerHTML = `<ha-card><div class="sub">${esc(raw("no_sensor"))}</div></ha-card>`;
        return;
      }

      const W = Math.max(220, this._width - 34), now = this._now, p = this._place();
      const day = this._sunDay(now, p), el = elevation(now, p.lat, p.lon), up = el > HORIZON;
      const rad = this._value(c.radiation_entity), lux = this._value(c.lux_entity), uv = this._value(c.uv_entity);
      const possible = clearSky(el), lowSun = up && (el < 5 || possible < 40);
      const ratio = rad !== null && possible > 0 ? rad / possible : null;
      const nextRise = day.rise !== null && now < day.rise ? day.rise : this._sunDay(day.end + 36e5, p).rise;

      const vars = {
        name: p.name, time: this._time(now, p.tz),
        elevation: this._number(Math.max(0, el)), possible: this._number(possible),
        radiation: rad === null ? "-" : this._number(rad),
        clarity: ratio === null ? "-" : this._number(clamp(ratio * 100, 0, 100)),
        lux: lux === null ? "-" : this._number(lux, lux < 10 ? 1 : 0),
        light_state: lux === null ? "" : raw(lightState(lux).key),
        uv: uv === null ? "-" : this._number(uv, 1), uv_level: uv === null ? "" : raw(uvBand(uv).key),
        sunrise: this._time(up ? day.rise : nextRise, p.tz), sunset: this._time(day.set, p.tz),
      };
      const tr = (k, swap) => raw(k).replace(/\{(\w+)\}/g, (m, v) => (swap && v in swap ? swap[v] : v in vars ? vars[v] : m));

      let sky = "sky_night", detail = "detail_night";
      if (!up && el > -6) sky = "sky_twilight";
      if (up && rad === null) { sky = "sky_unknown"; detail = "detail_unknown"; }
      else if (lowSun) { sky = "sky_low_sun"; detail = "detail_low_sun"; }
      else if (up) {
        sky = ratio > 0.85 ? "sky_clear" : ratio > 0.6 ? "sky_light_cloud" : ratio > 0.35 ? "sky_cloudy" : "sky_overcast";
        detail = "detail_day";
      }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
      const alert = c.uv_entity ? uvAlert(c, uv) : null;
      let html = alert ? this._alert(alert, uv, tr, tap(c.uv_entity)) : "", start = day.start;
      if (c.chart === "horizon") {
        const win = this._window(now, p);
        start = win.start;
        html += this._horizon(win, now, p, { el, rad, ratio, lowSun, up, sky, detail }, vars, tr, tap(c.radiation_entity || (this._hass.states["sun.sun"] ? "sun.sun" : "")));
      } else if (c.show_header || c.chart !== "none") {
        html += `<div${tap(c.radiation_entity)}>`;
        if (p.title) html += `<div class="row sub"><span>${esc(p.title)}</span><span>${esc(vars.time)}</span></div>`;
        html += `<div class="big">${esc(tr(sky))}</div><div class="sub">${esc(tr(detail))}</div>`;
        if (c.chart === "clarity") html += this._clarity(W, day, now, up && !lowSun ? rad : null, possible, tr, p.tz);
        if (c.chart === "arc") html += this._arc(W, day, now, el, uv, tr, p.tz);
        html += "</div>";
      }
      if (c.lux_entity && c.light_style !== "none" && !isBelow(lux, c.light_hide_below)) html += this._light(W, lux, tr, tap(c.lux_entity));
      if (c.uv_entity && c.uv_style !== "none" && !(alert && c.uv_alert_hide_row) && !isBelow(uv === null ? null : Math.round(uv), c.uv_hide_below)) {
        html += this._uv(uv, vars, tr, tap(c.uv_entity));
      }

      /* With every part hidden, show nothing instead of an empty box */
      root.innerHTML = html ? `<ha-card style="--accent:${esc(accent)}">${html}</ha-card>` : "";
      root.querySelectorAll("[data-e]").forEach((n) => {
        const open = () => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } }));
        n.addEventListener("click", open);
        n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
      this._loadHistory(start);
    }

    /* The sun's real path over 24 hours. The area under it fills by the share of
       possible sun that was measured: up to the path when clear, low when cloudy. */
    _horizon(win, now, p, sky, vars, tr, tap) {
      const c = this._config, id = this._id, W = Math.max(250, this._width - 2), scene = c.horizon_style === "scene";
      const base = 122, H = 170, { el } = sky, peak = Math.max(win.peak, 1);
      /* Higher in summer, lower in winter, but never too flat to read */
      const rise = 50 + 56 * clamp(peak / 65, 0, 1), drop = 26, slope = rise / peak;
      const X = (t) => ((t - win.start) / (win.end - win.start)) * W;
      /* Below the horizon the curve levels off, with the same slope at the crossing */
      const Y = (e) => (e >= 0 ? base - e * slope : base + drop * (1 - Math.exp((e * slope) / drop)));
      const line = (list) => list.map(([x, y], i) => `${i ? "L" : "M"}${n1(x)} ${n1(y)}`).join("");
      const path = line(win.pts.map((q) => [X(q.t), Y(q.el)])), area = `${path}L${W} ${base}L0 ${base}Z`, x = X(now), y = Y(el);
      const clear = sky.ratio === null || !sky.up ? 1 : clamp(sky.lowSun ? Math.max(sky.ratio, 0.6) : sky.ratio, 0, 1);
      const col = skyColors(el, clear);

      /* Measured share of the possible sun, along the path */
      const share = this._hist.filter((q) => q.t >= win.start && q.t < now).map((q) => ({ ...q, el: elevation(q.t, p.lat, p.lon) }));
      if (sky.rad !== null) share.push({ t: now, v: sky.rad, el });
      const got = share.filter((q) => q.el > 0).map((q) => [X(q.t), base - (base - Y(q.el)) * clamp(q.v / Math.max(clearSky(q.el), 15), 0, 1)]);

      let out = `<defs><clipPath id="${id}d"><rect width="${n1(x)}" height="${base}"/></clipPath><clipPath id="${id}n"><rect y="${base}" width="${n1(x)}" height="80"/></clipPath>`
        + `<clipPath id="${id}u"><rect y="-300" width="${W}" height="${300 + base}"/></clipPath>`
        + `<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-96" y2="${base}"><stop offset="0" stop-color="${col.top}"/><stop offset=".42" stop-color="${mix(col.top, col.low, 0.1)}"/><stop offset="1" stop-color="${col.low}"/></linearGradient>`
        + `<radialGradient id="${id}g"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".45"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>`;
      if (scene) {
        out += `<rect y="-300" width="${W}" height="${300 + base}" fill="url(#${id}s)"/><rect y="${base}" width="${W}" height="400" fill="${col.ground}"/>`;
        const dark = clamp((-el - 5) / 8, 0, 1);
        if (dark > 0) {
          for (let i = 0; i < 34; i++) {
            const sx = (i * 0.61803 + 0.07) % 1, sy = (i * 0.75487 + 0.13) % 1;
            out += `<circle cx="${n1(sx * W)}" cy="${n1(-92 + sy * (base + 78))}" r="${i % 5 ? 0.8 : 1.3}" fill="#fff" opacity="${(dark * (0.35 + (i % 4) * 0.18)).toFixed(2)}"/>`;
          }
        }
      }
      out += `<path d="${area}" clip-path="url(#${id}n)" class="hn"${scene ? ` style="fill:${col.night}"` : ""}/>`;
      out += `<path d="${area}" clip-path="url(#${id}d)" class="hd2"/>`;
      if (got.length > 1) {
        out += `<path d="${line(got)}L${n1(got[got.length - 1][0])} ${base}L${n1(got[0][0])} ${base}Z" class="got"/><path d="${line(got)}" class="gotline"/>`;
      }

      if (scene && sky.up) out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(24 + 34 * clear)}" fill="url(#${id}g)" opacity="${n1(0.25 + 0.75 * clear)}" clip-path="url(#${id}u)"/>`;
      out += `<path d="${path}" class="hp"/><path d="M0 ${base}H${W}" class="hl"/>`;
      if (c.moon) {
        const m = moon(now, p.lat, p.lon), mx = clamp((0.5 + m.ha / 360) * W, 14, W - 14);
        const my = m.el >= 0 ? base - 12 - (m.el / 90) * 96 : base + 12 + (-m.el / 90) * 26;
        out += `<g transform="translate(${n1(mx)} ${n1(my)}) rotate(${n1(270 - m.limb)})" opacity="${m.el > HORIZON ? 1 : 0.5}">`
          + `<circle r="9" class="moon0"${sky.up ? ' style="opacity:.28"' : ""}/><path d="${moonShape(9, m.lit)}" class="moon1"/><g class="crater"><circle cx="3" cy="-3" r="1.9"/><circle cx="4" cy="3.4" r="1.2"/><circle cx="-2.6" cy="2" r="1.6"/></g></g>`;
      }
      if (got.length && sky.up && sky.rad !== null) {
        const gy = got[got.length - 1][1];
        out += `<path d="M${n1(x)} ${base}V${n1(y)}" class="drop"/>` + (gy - y > 18 ? `<circle cx="${n1(x)}" cy="${n1(gy)}" r="4" class="gotdot"/>` : "");
      }
      out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="12" class="sun0"/><circle cx="${n1(x)}" cy="${n1(y)}" r="12" class="sun1" clip-path="url(#${id}u)"/>`;
      if (scene && sky.up && clear < 0.85) {
        const spots = [[x + 9, y + 8, 0.85], [W * 0.15, 44, 0.9], [W * 0.86, 36, 1.15], [W * 0.41, 24, 0.7], [W * 0.68, 26, 0.75], [W * 0.27, 26, 0.6]];
        spots.slice(0, 1 + Math.round((1 - clear) * 6)).forEach(([cx, cy, k], i) => {
          out += `<path d="${CLOUD}" transform="translate(${n1(cx)} ${n1(cy)}) scale(${k})" fill="#fff" opacity="${i ? (0.18 + 0.3 * (1 - clear)).toFixed(2) : 0.96}"/>`;
        });
      }
      const time = (t) => this._time(t, p.tz);
      if (win.rise !== null && win.set !== null) {
        const a = `↑ ${time(win.rise)}`, b = `↓ ${time(win.set)}`;
        /* On very short days, move the two times outward so they don't touch */
        const push = Math.max(0, (textWidth(a) + textWidth(b) + 14 - (X(win.set) - X(win.rise))) / 2) - 2;
        out += label(X(win.rise) - push, base + 18, "start", a) + label(X(win.set) + push, base + 18, "end", b);
      }

      const fields = c.horizon_fields || [];
      let html = `<div class="scene ${scene ? "" : "plain"}"${tap}><div class="hd"><div>`;
      if (p.title) html += `<div class="sub">${esc(p.title)}</div>`;
      html += `<div class="big">${esc(tr(sky.sky))}</div><div class="sub">${esc(tr(sky.detail))}</div></div><div>`;
      if (p.title) html += `<div class="sub">${esc(vars.time)}</div>`;
      if (sky.up && sky.rad !== null) html += `<div class="num">${esc(tr("horizon_now"))}</div><div class="sub">${esc(tr("horizon_max"))}</div>`;
      html += `</div></div>${svg(W, fields.length ? H - 14 : H - 24, `${tr(sky.sky)}, ${tr(sky.detail)}`, out)}`;
      if (fields.length) {
        const value = this._fields(win, now, p, tr);
        html += `<div class="fields">${fields.map((f) => {
          if (f !== "moon_phase") return `<div><span>${esc(tr(`field_${f}`))}</span>${esc(value[f]())}</div>`;
          const m = moon(now, p.lat, p.lon);
          return `<div><span>${esc(tr(moonPhase(m.age)))}</span><svg class="mini" viewBox="-10 -10 20 20" width="16" height="16" aria-hidden="true"><g transform="rotate(${n1(270 - m.limb)})"><circle r="9" class="moon0"/><path d="${moonShape(9, m.lit)}" class="moon1"/></g></svg>${Math.round(m.lit * 100)}%</div>`;
        }).join("")}</div>`;
      }
      return `${html}</div>`;
    }

    _fields(win, now, p, tr) {
      const time = (t) => () => this._time(t, p.tz), s = sun(now, p.lat, p.lon);
      const points = this._lang() === "it" ? ["N", "NE", "E", "SE", "S", "SO", "O", "NO"] : ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
      return {
        sunrise: time(win.rise), sunset: time(win.set), dawn: time(win.dawn), noon: time(win.noon), dusk: time(win.dusk),
        moonrise: time(win.moonrise), moonset: time(win.moonset),
        daylight: () => {
          if (win.rise === null || win.set === null) return win.peak > HORIZON ? "24 h" : "0 h";
          const m = Math.round((win.set - win.rise) / 6e4);
          return `${Math.floor(m / 60)} h ${m % 60} min`;
        },
        azimuth: () => `${Math.round(s.az)}° ${points[Math.round(s.az / 45) % 8]}`,
        elevation: () => `${this._number(s.el, 1)}°`,
      };
    }

    _clarity(W, day, now, rad, possible, tr, tz) {
      const H = 172, base = 148, top = 30;
      const polar = day.rise === null || day.set === null || day.rise > day.set;
      const a = polar ? day.start : day.rise - 18e5, b = polar ? day.end : day.set + 18e5;
      const hist = this._hist.filter((q) => q.t >= a && q.t <= Math.min(b, now));
      if (rad !== null) hist.push({ t: now, v: rad });
      const peak = clearSky(day.peak), max = Math.max(peak, ...hist.map((q) => q.v), 50);
      const X = (t) => ((t - a) / (b - a)) * W, Y = (v) => base - (v / max) * (base - top);
      const path = (list) => list.map((q, i) => `${i ? "L" : "M"}${n1(X(q.t))} ${n1(Y(q.v))}`).join("");
      const curve = day.pts.filter((q) => q.t >= a && q.t <= b).map((q) => ({ t: q.t, v: clearSky(q.el) }));
      let out = "";
      if (hist.length > 1) {
        const d = path(hist);
        out += `<path d="${d}L${n1(X(hist[hist.length - 1].t))} ${base}L${n1(X(hist[0].t))} ${base}Z" class="fill"/><path d="${d}" class="line"/>`;
      }
      out += `<path d="${path(curve)}" class="max"/><path d="M0 ${base}H${W}" class="base"/>`;
      const x = X(now), xn = X(day.noon), nearNoon = Math.abs(x - xn) < 24;
      const clash = Math.abs(x - xn) < textWidth(tr("chart_max")) / 2 + 20 && Y(possible) - Y(peak) < 14;
      if (!(rad !== null && clash)) out += label(clamp(xn, 60, W - 60), Y(peak) - 9, "middle", tr("chart_max"));
      if (rad !== null) {
        const py = Y(possible), my = Y(rad), after = x >= xn, close = Math.abs(py - my) < 16;
        const ps = tr("chart_possible"), ms = tr("chart_measured");
        out += `<path d="M${n1(x)} ${n1(my)}V${n1(py)}" class="gap"/><path d="M${n1(x)} ${base}V${n1(my)}" class="line" style="stroke-width:3"/>`;
        out += `<circle cx="${n1(x)}" cy="${n1(py)}" r="4" class="ring"/><circle cx="${n1(x)}" cy="${n1(my)}" r="7" class="dot"/>`;
        const pw = textWidth(ps);
        if (nearNoon) out += label(clamp(x, pw / 2, W - pw / 2), py - 12, "middle", ps);
        else if (after) out += label(Math.min(x + 12, W - pw), py - 2, "start", ps, "halo");
        else out += label(Math.max(x - 12, pw), py - 2, "end", ps, "halo");
        const mw = textWidth(ms) + 8, left = after ? x - 14 - mw > 0 : x + 14 + mw > W;
        const ly = clamp(my + (close ? 22 : 4), top + 6, base - 8);
        out += label(left ? x - 14 : x + 14, ly, left ? "end" : "start", ms, "strong halo");
      }
      if (!polar) {
        for (const t of [day.rise, day.set]) {
          const s = this._time(t, tz), w = textWidth(s) / 2;
          out += label(clamp(X(t), w, W - w), H - 6, "middle", s);
        }
      }
      return svg(W, H, `${tr("chart_measured")}, ${tr("chart_possible")}`, out);
    }

    _arc(W, day, now, el, uv, tr, tz) {
      const low = Math.min(...day.pts.map((q) => q.el)), peak = Math.max(day.peak, 8);
      const H = 156, top = 20, base = 112, floor = 138;
      const X = (t) => ((t - day.start) / (day.end - day.start)) * W;
      const Y = (e) => (e >= 0 ? base - (e / Math.max(peak, 25)) * (base - top) : base + (e / Math.min(low, -1)) * (floor - base));
      const path = (list) => list.map((q, i) => `${i ? "L" : "M"}${n1(X(q.t))} ${n1(Y(q.el))}`).join("");
      const lit = day.pts.filter((q) => q.el > HORIZON), done = lit.filter((q) => q.t <= now);
      if (el > HORIZON) done.push({ t: now, el });
      const band = uv === null ? null : uvBand(uv), x = clamp(X(now), 15, W - 15), y = Y(el);
      let out = `<path d="${path(day.pts)}" class="path"/><path d="M0 ${base}H${W}" class="base"/>`;
      if (lit.length > 1) out += `<path d="${path(lit)}" class="path day"/>`;
      if (done.length > 1) out += `<path d="${path(done)}" class="path done"/>`;
      if (day.rise !== null && day.set !== null) {
        out += label(X(day.rise), base + 17, "start", this._time(day.rise, tz)) + label(X(day.set), base + 17, "end", this._time(day.set, tz));
      }
      const fill = el > HORIZON ? (band ? band.bg : "var(--accent)") : "var(--secondary-text-color)";
      out += `<circle cx="${n1(x)}" cy="${n1(y)}" r="14" style="fill:${fill}" stroke="var(--card-background-color,#fff)" stroke-width="3"/>`;
      if (el > HORIZON && uv !== null) {
        out += `<text x="${n1(x)}" y="${n1(y + 4.5)}" text-anchor="middle" style="fill:${band.ink};font-weight:500;font-size:13px">${Math.round(uv)}</text>`;
      }
      return svg(W, H, `${Math.round(el)}°, UV ${uv === null ? "-" : Math.round(uv)}`, out);
    }

    _light(W, lux, tr, tap) {
      const style = this._config.light_style, l = lux === null ? 0 : lux, value = tr("light_value");
      if (style === "rays") {
        /* The state has its own line here, so drop it from the value */
        const short = tr("light_value", { light_state: "" }).replace(/[\s,.;:·-]+$/, "");
        return `<section class="rays"${tap}>${LIGHT.rays(W, l, tr, value)}<div><div class="sub">${esc(tr("light_label"))}</div>`
          + `<div class="big">${esc(short)}</div><div class="sub">${esc(lux === null ? "" : tr(lightState(lux).key))}</div></div></section>`;
      }
      const head = `<div class="row sub"><span>${esc(tr("light_label"))}</span><span class="val">${esc(value)}</span></div>`;
      return `<section${tap}>${head}${LIGHT[style] ? LIGHT[style](W, l, tr, value, `${this._id}l`, this._config.segment_colors) : ""}</section>`;
    }

    _alert(alert, uv, tr, tap) {
      const own = this._config.texts, level = own[alert.key] || tr(alert.key).toLowerCase();
      /* A rewritten UV message is used here too, unless the bar has its own text */
      const msg = tr(own[`${alert.key}_alert`] || !own[`${alert.key}_msg`] ? `${alert.key}_alert` : `${alert.key}_msg`);
      /* The delay keeps the pulse in step when the card redraws */
      const pulse = this._config.uv_alert_pulse ? ` class="pulse" style="animation-delay:-${Date.now() % 2400}ms"` : "";
      return `<div class="alert"${tap} style="background:${alert.bg};color:${alert.ink}"><b>`
        + `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"${pulse}><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>`
        + `${esc(tr("uv_alert_title", { uv: Math.round(uv), uv_level: level }))}</b><span>${esc(msg)}</span></div>`;
    }

    _uv(uv, vars, tr, tap) {
      const band = uvBand(uv || 0), n = uv === null ? "-" : Math.round(uv);
      const pill = `<span class="pill" style="background:${band.bg};color:${band.ink}">${n}</span>`;
      const msg = uv === null ? "" : tr(`${band.key}_msg`);
      if (this._config.uv_style === "scale") {
        let bars = "";
        for (let i = 1; i <= 11; i++) bars += `<i class="${uv !== null && Math.round(uv) >= i ? "lit" : ""}" style="background:${uvBand(i).bg}"></i>`;
        return `<section${tap}><div class="row sub"><span>${esc(tr("uv_label"))}</span><span class="val">${pill}${esc(vars.uv_level)}</span></div>`
          + `<div class="scale">${bars}</div><div class="sub">${esc(msg)}</div></section>`;
      }
      return `<section class="uv sub"${tap}><span>${esc(tr("uv_label"))}</span><span class="msg">${pill}${esc(msg)}</span></section>`;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  const toRgb = (c) => {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
    return m ? m.slice(1).map((x) => parseInt(x, 16)) : c;
  };
  const toHex = (c) => (Array.isArray(c) ? `#${c.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")}` : c);

  function editorSchema(L, T) {
    const sensor = (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } });
    const optionLabel = (name, value) => (name === "language" && value !== "auto" ? { en: "English", it: "Italiano" }[value] : L[value]);
    const choice = (name) => ({
      name, selector: { select: { mode: "dropdown", options: OPTIONS[name].map((value) => ({ value, label: optionLabel(name, value) })) } },
    });
    const texts = (group, icon) => ({
      type: "expandable", name: "texts", title: L[`_${group}`], icon,
      schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })),
    });
    return [
      { name: "name", selector: { text: {} } },
      sensor("radiation_entity"), sensor("lux_entity"), sensor("uv_entity"),
      { type: "expandable", title: L._hor, icon: "mdi:weather-sunset", schema: [
        choice("horizon_style"),
        { name: "horizon_fields", selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: T[`field_${value}`] })) } } },
        { name: "moon", selector: { boolean: {} } },
      ] },
      { type: "expandable", title: L._al, icon: "mdi:alert-outline", schema: [
        { name: "uv_alert", selector: { boolean: {} } },
        { type: "grid", name: "", schema: [
          { name: "uv_alert_from", selector: { number: { min: 0, max: 11, step: 1, mode: "box" } } },
          { name: "uv_alert_color", selector: { select: { mode: "dropdown", custom_value: true, options: ["level", "red"].map((value) => ({ value, label: L[value] })) } } },
        ] },
        { name: "uv_alert_pulse", selector: { boolean: {} } },
        { name: "uv_alert_hide_row", selector: { boolean: {} } },
      ] },
      { type: "grid", name: "", schema: [choice("chart"), choice("light_style"), choice("segment_colors"), choice("uv_style"), choice("language")] },
      { type: "grid", name: "", schema: [
        { name: "light_hide_below", selector: { number: { min: 0, max: 100000, step: 1, mode: "box", unit_of_measurement: "lx" } } },
        { name: "uv_hide_below", selector: { number: { min: 0, max: 11, step: 1, mode: "box" } } },
        { name: "accent_color", selector: { color_rgb: {} } },
        { name: "show_header", selector: { boolean: {} } },
      ] },
      texts("sky", "mdi:weather-partly-cloudy"), texts("horizon", "mdi:moon-waning-crescent"), texts("light", "mdi:brightness-6"), texts("uv", "mdi:sunglasses"), texts("alert", "mdi:alert-outline"),
      { type: "expandable", title: L._loc, icon: "mdi:map-marker-outline", schema: [
        { type: "grid", name: "", schema: [
          { name: "latitude", selector: { number: { min: -90, max: 90, step: "any", mode: "box" } } },
          { name: "longitude", selector: { number: { min: -180, max: 180, step: "any", mode: "box" } } },
        ] },
        { name: "time_zone", selector: { text: {} } },
      ] },
    ];
  }

  class MaiHaSolarCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _render() {
      if (!this._config || !this._hass) return;
      const lang = (this._hass.language || "en").startsWith("it") ? "it" : "en";
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => { e.stopPropagation(); this._changed(e.detail.value); });
        this.append(this._form);
      }
      if (lang !== this._lang) {
        const L = EDITOR[lang], T = TEXTS[lang];
        this._lang = lang;
        this._form.schema = editorSchema(L, T);
        this._form.computeLabel = (s) => L[s.name] || (T[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (T[s.name] ? `${L._default}: ${T[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, texts: data.texts || {}, accent_color: toRgb(data.accent_color) };
    }

    /* Keep the YAML short: drop empty fields and defaults */
    _changed(value) {
      const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined));
      const config = keep({ ...value, accent_color: toHex(value.accent_color), texts: keep(value.texts || {}) });
      if (!Object.keys(config.texts).length) delete config.texts;
      for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
      this._config = config;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      this._render();
    }
  }

  MaiHaSolarCard.lib = { VERSION, TEXTS, TEXT_GROUPS, OPTIONS, FIELDS, DEFAULTS, elevation, sun, moon, moonPhase, sunWindow, clearSky, sunDay, uvBand, lightState, zonePos, uvAlert, inkOn, isBelow };

  if (!customElements.get(TAG)) {
    customElements.define(TAG, MaiHaSolarCard);
    customElements.define(`${TAG}-editor`, MaiHaSolarCardEditor);
    window.customCards = window.customCards || [];
    window.customCards.push({
      type: TAG, name: "mAI HA Solar Card", preview: true,
      description: "Solar radiation against a clear sky, lux and UV index, based on your Home Assistant location.",
      documentationURL: "https://github.com/LeonardoGandini/mAI-ha-solar-card",
    });
    console.info(`%c mAI HA Solar Card %c ${VERSION} `, "background:#ef9f27;color:#1d1a12", "background:#1d1a12;color:#fff");
  }
}
