/*
 * mAI HA Solar Card
 * Solar radiation, lux and UV index for Home Assistant, with a clear-sky
 * comparison calculated from the Home Assistant location.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const VERSION = "0.1.0";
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
      sky_night: "Sun is down",
      sky_unknown: "Daylight",
      detail_day: "{clarity}% of the sun you could have now",
      detail_low_sun: "Only {elevation}° above the horizon",
      detail_night: "Sunrise at {sunrise}",
      detail_unknown: "Sunset at {sunset}",
      chart_max: "Clear-sky max",
      chart_measured: "{radiation} W/m² measured",
      chart_possible: "{possible} possible",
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
      no_sensor: "Choose at least one sensor in the card settings",
    },
    it: {
      sky_clear: "Cielo sereno",
      sky_light_cloud: "Poco nuvoloso",
      sky_cloudy: "Nuvoloso",
      sky_overcast: "Molto coperto",
      sky_low_sun: "Sole basso",
      sky_night: "Sole tramontato",
      sky_unknown: "Giorno",
      detail_day: "{clarity}% del sole possibile in questo momento",
      detail_low_sun: "Solo {elevation}° sopra l'orizzonte",
      detail_night: "Alba alle {sunrise}",
      detail_unknown: "Tramonto alle {sunset}",
      chart_max: "Max a cielo sereno",
      chart_measured: "{radiation} W/m² misurati",
      chart_possible: "{possible} possibili",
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
      no_sensor: "Scegli almeno un sensore nelle impostazioni della card",
    },
  };

  const TEXT_GROUPS = {
    sky: ["sky_clear", "sky_light_cloud", "sky_cloudy", "sky_overcast", "sky_low_sun", "sky_night",
      "detail_day", "detail_low_sun", "detail_night", "chart_max", "chart_measured", "chart_possible"],
    light: ["light_label", "light_value", "light_dark", "light_twilight", "light_dull", "light_bright",
      "light_direct", "mark_dusk", "mark_office", "mark_overcast", "mark_sun"],
    uv: ["uv_label", "uv_low", "uv_moderate", "uv_high", "uv_very_high", "uv_extreme",
      "uv_low_msg", "uv_moderate_msg", "uv_high_msg", "uv_very_high_msg", "uv_extreme_msg"],
  };

  /* Labels used in the visual editor */
  const EDITOR = {
    en: {
      name: "Title (empty = location name)", radiation_entity: "Solar radiation sensor (W/m²)",
      lux_entity: "Lux sensor", uv_entity: "UV index sensor", language: "Language", chart: "Main chart",
      light_style: "Light style", uv_style: "UV style", uv_hide_below: "Hide UV below", accent_color: "Accent color",
      show_header: "Show title and time", latitude: "Latitude", longitude: "Longitude", time_zone: "Time zone",
      _sky: "Sky and chart texts", _light: "Light texts", _uv: "UV texts and messages",
      _loc: "Location (empty = Home Assistant location)", _default: "Default",
      auto: "Same as Home Assistant", clarity: "Measured vs. clear sky", arc: "Sun arc", none: "Hidden",
      bar: "Bar", segments: "Segments", ruler: "Ruler", meter: "Needle meter", sky: "Sky strip", rays: "Sun rays",
      text: "Text only", pill: "Number and message", scale: "Color scale",
    },
    it: {
      name: "Titolo (vuoto = nome della posizione)", radiation_entity: "Sensore radiazione solare (W/m²)",
      lux_entity: "Sensore lux", uv_entity: "Sensore indice UV", language: "Lingua", chart: "Grafico principale",
      light_style: "Stile luce", uv_style: "Stile UV", uv_hide_below: "Nascondi UV sotto", accent_color: "Colore principale",
      show_header: "Mostra titolo e ora", latitude: "Latitudine", longitude: "Longitudine", time_zone: "Fuso orario",
      _sky: "Testi cielo e grafico", _light: "Testi luce", _uv: "Testi e messaggi UV",
      _loc: "Posizione (vuoto = posizione di Home Assistant)", _default: "Predefinito",
      auto: "Come Home Assistant", clarity: "Misurato e cielo sereno", arc: "Arco del sole", none: "Nascosto",
      bar: "Barra", segments: "Segmenti", ruler: "Righello", meter: "Lancetta", sky: "Striscia cielo", rays: "Raggi di sole",
      text: "Solo testo", pill: "Numero e messaggio", scale: "Scala a colori",
    },
  };

  const OPTIONS = {
    language: ["auto", "en", "it"],
    chart: ["clarity", "arc", "none"],
    light_style: ["bar", "segments", "ruler", "meter", "sky", "rays", "text", "none"],
    uv_style: ["pill", "scale", "none"],
  };

  const DEFAULTS = {
    language: "auto", chart: "clarity", light_style: "bar", uv_style: "pill",
    uv_hide_below: 0, show_header: true, history: true, accent_color: "#ef9f27",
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

  /* Sun elevation in degrees (NOAA equations) */
  function elevation(ms, lat, lon) {
    const T = (ms / DAY + 2440587.5 - 2451545) / 36525;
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
    const ha = ((ms % DAY) / 6e4 + eot + 4 * lon) / 4 - 180;
    return Math.asin(clamp(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(ha), -1, 1)) / RAD;
  }

  /* Radiation on a flat surface under a cloudless sky, in W/m² (Haurwitz) */
  function clearSky(el) {
    const s = sin(el);
    return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0;
  }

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

  /* Landmark labels under a horizontal scale, nudged left if they would touch */
  function markLabels(W, y, tr) {
    let limit = W;
    return MARKS.slice().reverse().map(([key, lx]) => {
      const s = tr(key), w = textWidth(s), x = lightPos(lx) * W;
      const right = Math.min(x + w / 2, limit);
      limit = right - w - 8;
      return right - w < 0 ? "" : label(right - w / 2, y, "middle", s);
    }).join("");
  }

  const LIGHT = {
    bar(W, p, tr, aria) {
      const x = p * W;
      return svg(W, 42, aria, `<rect y="3" width="${W}" height="12" rx="4" class="track"/>`
        + `<rect y="3" width="${n1(x)}" height="12" rx="4" class="on"/>`
        + `<circle cx="${n1(clamp(x, 9, W - 9))}" cy="9" r="8" class="knob"/>` + markLabels(W, 36, tr));
    },
    segments(W, p, tr, aria) {
      const edges = [0, ...LIGHT_STATES.slice(1).map((s) => lightPos(s.from)), 1], gap = 3;
      const names = ["10", "500", "10k", "50k"], w = (W - gap * 4) / 5;
      let out = "";
      for (let i = 0; i < 5; i++) {
        const x = i * (w + gap), f = clamp((p - edges[i]) / (edges[i + 1] - edges[i]), 0, 1);
        out += `<rect x="${n1(x)}" y="2" width="${n1(w)}" height="14" rx="3" class="track"/>`;
        if (f > 0) out += `<rect x="${n1(x)}" y="2" width="${n1(Math.max(3, w * f))}" height="14" rx="3" class="on" style="opacity:${n1(0.45 + i * 0.1375)}"/>`;
        if (i < 4) out += label(x + w + gap / 2, 34, "middle", names[i]);
      }
      return svg(W, 40, aria, out);
    },
    ruler(W, p, tr, aria) {
      let out = "";
      for (let i = 0; i <= 50; i++) {
        const q = i / 50, h = i % 10 ? (i % 5 ? 10 : 15) : 22, x = 1 + q * (W - 2);
        out += `<rect x="${n1(x - 1)}" y="${26 - h}" width="2" height="${h}" rx="1" class="${q <= p ? "on" : "off"}"/>`;
      }
      const x = clamp(1 + p * (W - 2), 5, W - 5);
      out += `<path d="M${n1(x)} 28l5 7h-10z" class="ink"/>`;
      return svg(W, 54, aria, out + markLabels(W, 50, tr));
    },
    meter(W, p, tr, aria) {
      const r = 112, cx = W / 2, cy = 140, span = 104;
      const at = (q, rad) => { const a = -span / 2 + q * span; return [cx + rad * sin(a), cy - rad * cos(a)]; };
      const arc = (a, b, rad) => { const [x1, y1] = at(a, rad), [x2, y2] = at(b, rad); return `M${n1(x1)} ${n1(y1)}A${rad} ${rad} 0 0 1 ${n1(x2)} ${n1(y2)}`; };
      let out = `<path d="${arc(0, 1, r)}" class="arc"/>` + (p > 0.005 ? `<path d="${arc(0, p, r)}" class="arc lit"/>` : "");
      for (let i = 0; i <= 25; i++) {
        const [x1, y1] = at(i / 25, r - 8), [x2, y2] = at(i / 25, r - (i % 5 ? 13 : 18));
        out += `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" class="tick"/>`;
      }
      MARKS.forEach(([key, lx]) => {
        const q = lightPos(lx), [x, y] = at(q, r + 11);
        out += label(x, y + 3, Math.abs(q - 0.5) < 0.1 ? "middle" : q < 0.5 ? "end" : "start", tr(key));
      });
      const [nx, ny] = at(p, r - 10), [bx, by] = at(p, 46);
      return svg(W, 112, aria, out + `<path d="M${n1(bx)} ${n1(by)}L${n1(nx)} ${n1(ny)}" class="needle"/>`);
    },
    sky(W, p, tr, aria, id) {
      const stops = [[0, "#171c3a"], [18, "#4a3f73"], [34, "#d98463"], [54, "#a9b7c4"], [78, "#7db9e8"], [92, "#bfe0f7"], [100, "#ffe08a"]];
      const x = clamp(p * W, 11, W - 11);
      return svg(W, 50, aria, `<defs><linearGradient id="${id}">${stops.map(([o, c]) => `<stop offset="${o}%" stop-color="${c}"/>`).join("")}</linearGradient></defs>`
        + `<rect y="2" width="${W}" height="22" rx="11" fill="url(#${id})"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#111" stroke-opacity=".45" stroke-width="5"/>`
        + `<circle cx="${n1(x)}" cy="13" r="8" fill="none" stroke="#fff" stroke-width="3"/>` + markLabels(W, 44, tr));
    },
    rays(W, p, tr, aria) {
      const n = 24, lit = Math.round(p * n);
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
    .track{fill:var(--divider-color)}.on,.onf{fill:var(--accent)}.off,.offf{fill:var(--secondary-text-color);opacity:.3}
    .knob,.dot{fill:var(--accent);stroke:var(--card-background-color,var(--ha-card-background,#fff));stroke-width:2.5}
    .ink{fill:var(--primary-text-color)}
    .arc{fill:none;stroke:var(--divider-color);stroke-width:7;stroke-linecap:round}.arc.lit{stroke:var(--accent)}
    .tick{stroke:var(--secondary-text-color);stroke-width:1.2;opacity:.7}
    .needle{stroke:var(--primary-text-color);stroke-width:2.5;stroke-linecap:round}
    .ray{stroke:var(--secondary-text-color);opacity:.3;stroke-width:2.5;stroke-linecap:round}.ray.lit{stroke:var(--accent);opacity:1}
    .max{fill:none;stroke:var(--secondary-text-color);stroke-width:1.5;stroke-dasharray:6 4}
    .base{stroke:var(--secondary-text-color);stroke-width:1;opacity:.5}
    .fill{fill:var(--accent);opacity:.24}.line{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round}
    .gap{stroke:var(--secondary-text-color);stroke-width:1.5;opacity:.45}
    .ring{fill:var(--card-background-color,var(--ha-card-background,#fff));stroke:var(--secondary-text-color);stroke-width:1.5}
    .path{fill:none;stroke:var(--divider-color);stroke-width:2.5}.path.day{stroke:var(--accent);opacity:.4}.path.done{stroke:var(--accent)}
    .rays{display:flex;align-items:center;gap:16px}.rays svg{margin:0;flex:none}
    .rays .big{font-size:22px;margin:0}
    .pill{display:inline-block;min-width:26px;text-align:center;border-radius:6px;padding:1px 7px;font-weight:500;margin-right:8px}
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

    /* Today's radiation from the recorder, averaged into 5 minute steps */
    async _loadHistory(day) {
      const id = this._config.radiation_entity, h = this._hass;
      if (!id || !h.callWS || !this._config.history || this._config.chart !== "clarity") return;
      const now = this._now, key = [id, day.start, Math.floor(now / 3e5)].join();
      if (key === this._histKey) return;
      if (!this._histKey.startsWith(`${id},${day.start},`)) this._hist = [];
      this._histKey = key;
      try {
        const res = await h.callWS({
          type: "history/history_during_period", entity_ids: [id],
          start_time: new Date(day.start).toISOString(), end_time: new Date(now).toISOString(),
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

    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format;
      const loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._lang();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }

    _time(ms, tz) {
      if (ms === null || ms === undefined) return "-";
      const f = (this._hass.locale || {}).time_format;
      const o = { hour: "2-digit", minute: "2-digit", timeZone: tz };
      if (f === "12") o.hour12 = true;
      if (f === "24" || this._lang() === "it") o.hourCycle = "h23";
      return new Intl.DateTimeFormat(this._lang(), o).format(ms);
    }

    /* ---- Drawing ---- */
    _draw() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, root = this.shadowRoot.getElementById("out"), lang = this._lang();
      const accent = Array.isArray(c.accent_color) ? `rgb(${c.accent_color.join(",")})` : c.accent_color;
      const raw = (k) => c.texts[k] || TEXTS[lang][k];
      if (!this._entities().length) {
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
      if (up && rad === null) { sky = "sky_unknown"; detail = "detail_unknown"; }
      else if (lowSun) { sky = "sky_low_sun"; detail = "detail_low_sun"; }
      else if (up) {
        sky = ratio > 0.85 ? "sky_clear" : ratio > 0.6 ? "sky_light_cloud" : ratio > 0.35 ? "sky_cloudy" : "sky_overcast";
        detail = "detail_day";
      }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
      let html = "";
      if (c.show_header || c.chart !== "none") {
        html += `<div${tap(c.radiation_entity)}>`;
        if (c.show_header) html += `<div class="row sub"><span>${esc(p.name)}</span><span>${esc(vars.time)}</span></div>`;
        html += `<div class="big">${esc(tr(sky))}</div><div class="sub">${esc(tr(detail))}</div>`;
        if (c.chart === "clarity") html += this._clarity(W, day, now, up && !lowSun ? rad : null, possible, tr, p.tz);
        if (c.chart === "arc") html += this._arc(W, day, now, el, uv, tr, p.tz);
        html += "</div>";
      }
      if (c.lux_entity && c.light_style !== "none") html += this._light(W, lux, tr, tap(c.lux_entity));
      if (c.uv_entity && c.uv_style !== "none" && !(uv !== null && Math.round(uv) < (+c.uv_hide_below || 0))) {
        html += this._uv(uv, vars, tr, tap(c.uv_entity));
      }

      root.innerHTML = `<ha-card style="--accent:${esc(accent)}">${html}</ha-card>`;
      root.querySelectorAll("[data-e]").forEach((n) => {
        const open = () => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } }));
        n.addEventListener("click", open);
        n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
      this._loadHistory(day);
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
      const style = this._config.light_style, p = lux === null ? 0 : lightPos(lux), value = tr("light_value");
      if (style === "rays") {
        /* The state has its own line here, so drop it from the value */
        const short = tr("light_value", { light_state: "" }).replace(/[\s,.;:·-]+$/, "");
        return `<section class="rays"${tap}>${LIGHT.rays(W, p, tr, value)}<div><div class="sub">${esc(tr("light_label"))}</div>`
          + `<div class="big">${esc(short)}</div><div class="sub">${esc(lux === null ? "" : tr(lightState(lux).key))}</div></div></section>`;
      }
      const head = `<div class="row sub"><span>${esc(tr("light_label"))}</span><span class="val">${esc(value)}</span></div>`;
      return `<section${tap}>${head}${LIGHT[style] ? LIGHT[style](W, p, tr, value, this._id) : ""}</section>`;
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

  function editorSchema(L) {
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
      { type: "grid", name: "", schema: [choice("chart"), choice("light_style"), choice("uv_style"), choice("language")] },
      { type: "grid", name: "", schema: [
        { name: "uv_hide_below", selector: { number: { min: 0, max: 11, step: 1, mode: "box" } } },
        { name: "accent_color", selector: { color_rgb: {} } },
        { name: "show_header", selector: { boolean: {} } },
      ] },
      texts("sky", "mdi:weather-partly-cloudy"), texts("light", "mdi:brightness-6"), texts("uv", "mdi:sunglasses"),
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
        this._form.schema = editorSchema(L);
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
      for (const [k, v] of Object.entries(DEFAULTS)) if (config[k] === v) delete config[k];
      this._config = config;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      this._render();
    }
  }

  MaiHaSolarCard.lib = { VERSION, TEXTS, TEXT_GROUPS, OPTIONS, elevation, clearSky, sunDay, uvBand, lightState };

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
