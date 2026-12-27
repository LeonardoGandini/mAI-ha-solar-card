# mAI HA Solar Card

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

A Home Assistant dashboard card with a sun and moon horizon, solar radiation, light (lux) and UV index. It compares what your sensor measures with what a clear sky would give at your location right now, so "63 W/m²" becomes "Heavy overcast, 23% of the sun you could have now".

- **Location:** taken from Home Assistant, with an optional override per card.
- **Horizon:** the real path of the sun over 24 hours, with sunrise, sunset and the moon. The area under the path fills with the sun you actually got: up to the line under a clear sky, low under cloud. The sky takes its color from the sun's height and your sensor.
- **Other charts:** measured radiation against the clear-sky curve, or a simple sun arc with the UV index in the sun.
- **Light:** bar, segments, sky strip, sun rays, or text only.
- **UV:** number with a protection message, or a color scale. Can hide itself when UV is low.
- **UV alert:** a colored warning bar on top of the card, from the UV index you choose.
- **Languages:** English and Italian.
- **Texts:** every headline, legend and UV message can be rewritten, with live values inside.
- Visual editor included. Tap a section to open its sensor.

![Preview](docs/preview.png)

The horizon chart is inspired by [rejuvenate/lovelace-horizon-card](https://github.com/rejuvenate/lovelace-horizon-card). The drawing and the calculations here are written from scratch.

## Install

### HACS (custom repository)

1. HACS > three-dot menu > **Custom repositories**.
2. Add `https://github.com/LeonardoGandini/mAI-ha-solar-card`, type **Dashboard**.
3. Download **mAI HA Solar Card** and reload the browser.

### Manual

1. Copy `dist/mai-ha-solar-card.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-solar-card.js` as a **JavaScript module**.
3. Reload the browser.

Written for Home Assistant 2024.11 or newer.

## Sensors

Any weather station that reports these works, for example Ecowitt. All three are optional: the horizon works with no sensor at all, and each sensor adds its own part. When you add the card it tries to find them for you.

| Option             | Sensor                                             |
| ------------------ | -------------------------------------------------- |
| `radiation_entity` | Solar radiation in W/m² (BTU/(h⋅ft²) is converted) |
| `lux_entity`       | Light in lx (klx is converted)                     |
| `uv_entity`        | UV index                                           |

## Examples

```yaml
type: custom:mai-ha-solar-card
radiation_entity: sensor.solar_radiation
lux_entity: sensor.solar_lux
uv_entity: sensor.uv_index
```

Horizon in your theme colors, with more values and no moon:

```yaml
type: custom:mai-ha-solar-card
radiation_entity: sensor.solar_radiation
horizon_style: plain
horizon_fields: [dawn, noon, dusk, daylight, azimuth, elevation]
moon: false
```

UV alert from 3, always red, with a pulsing icon:

```yaml
type: custom:mai-ha-solar-card
radiation_entity: sensor.solar_radiation
uv_entity: sensor.uv_index
uv_alert_from: 3
uv_alert_color: red
uv_alert_pulse: true
```

Sun arc, sky strip and UV color scale:

```yaml
type: custom:mai-ha-solar-card
radiation_entity: sensor.solar_radiation
lux_entity: sensor.solar_lux
uv_entity: sensor.uv_index
chart: arc
light_style: sky
uv_style: scale
```

Italian, with your own words and no UV row in winter:

```yaml
type: custom:mai-ha-solar-card
radiation_entity: sensor.solar_radiation
lux_entity: sensor.solar_lux
uv_entity: sensor.uv_index
language: it
light_style: segments
uv_hide_below: 1
texts:
  sky_clear: Che sole!
  uv_high_msg: "Crema 50 e cappello fino alle {sunset}"
```

## Options

| Option          | Values                                                               | Default        | Description                                            |
| --------------- | -------------------------------------------------------------------- | -------------- | ------------------------------------------------------ |
| `name`          | text                                                                 | location name  | Title                                                  |
| `chart`         | `horizon`, `clarity`, `arc`, `none`                                  | `horizon`      | Horizon, measured against clear sky, sun arc, or hidden |
| `horizon_style` | `scene`, `plain`                                                     | `scene`        | Sky colors, or the colors of your theme                |
| `horizon_fields` | list, see below                                                     | `[dawn, noon, dusk]` | Values under the horizon. `[]` hides them        |
| `moon`          | boolean                                                              | `true`         | Moon in the horizon chart, with its real phase and tilt |
| `light_style`   | `bar`, `segments`, `sky`, `rays`, `text`, `none`                     | `bar`          | How lux is shown                                       |
| `segment_colors` | `zones`, `accent`                                                   | `zones`        | For `segments`: one color per zone, or shades of the accent color |
| `uv_style`      | `pill`, `scale`, `none`                                              | `pill`         | Number and message, or color scale                     |
| `uv_hide_below` | 0 to 11                                                              | `0`            | Hide the UV row when the rounded index is lower        |
| `uv_alert`      | boolean                                                              | `true`         | Warning bar on top of the card when UV is high         |
| `uv_alert_from` | 0 to 11                                                              | `6`            | Show the bar from this index (rounded)                 |
| `uv_alert_color` | `level`, `red`, or any CSS color                                    | `level`        | `level` follows the UV level: yellow, orange, red, violet |
| `uv_alert_pulse` | boolean                                                             | `false`        | Slow pulse on the warning icon. Stays still with reduced motion |
| `uv_alert_hide_row` | boolean                                                          | `true`         | Hide the UV row at the bottom while the bar is on      |
| `language`      | `auto`, `en`, `it`                                                   | `auto`         | `auto` follows Home Assistant                          |
| `accent_color`  | any CSS color, or `[r, g, b]`                                        | `#ef9f27`      | Main color                                             |
| `show_header`   | boolean                                                              | `true`         | Title and time                                         |
| `history`       | boolean                                                              | `true`         | Fill the chart with today's values from the recorder   |
| `latitude`, `longitude` | number                                                       | Home Assistant | Set both to show another place                         |
| `time_zone`     | for example `Europe/Rome`                                            | Home Assistant | Time zone for that place                               |
| `texts`         | object                                                               |                | See below                                              |

`horizon_fields` can hold `sunrise`, `sunset`, `dawn`, `noon`, `dusk`, `daylight`, `azimuth`, `elevation`, `moonrise`, `moonset` and `moon_phase`, in any order.

### `texts`

Leave a text out to keep the default in the chosen language.

| Group     | Keys |
| --------- | ---- |
| Headline  | `sky_clear`, `sky_light_cloud`, `sky_cloudy`, `sky_overcast`, `sky_low_sun`, `sky_twilight`, `sky_night`, `sky_unknown` |
| Detail    | `detail_day`, `detail_low_sun`, `detail_night`, `detail_unknown` |
| Chart     | `chart_max`, `chart_measured`, `chart_possible` |
| Horizon   | `horizon_now`, `horizon_max`, and `field_` plus the name of a value, such as `field_dawn` (the moon phase uses the names below) |
| Moon      | `moon_new`, `moon_waxing_crescent`, `moon_first_quarter`, `moon_waxing_gibbous`, `moon_full`, `moon_waning_gibbous`, `moon_last_quarter`, `moon_waning_crescent` |
| Light     | `light_label`, `light_value`, `light_dark`, `light_twilight`, `light_dull`, `light_bright`, `light_direct` |
| Landmarks | `mark_dusk`, `mark_office`, `mark_overcast`, `mark_sun` |
| UV levels | `uv_label`, `uv_low`, `uv_moderate`, `uv_high`, `uv_very_high`, `uv_extreme` |
| UV alert  | `uv_alert_title`, `uv_low_alert`, `uv_moderate_alert`, `uv_high_alert`, `uv_very_high_alert`, `uv_extreme_alert`. If you rewrite a UV message below but not its alert text, the bar uses your message |
| UV messages | `uv_low_msg`, `uv_moderate_msg`, `uv_high_msg`, `uv_very_high_msg`, `uv_extreme_msg` |

Values you can use inside a text: `{radiation}`, `{possible}`, `{clarity}`, `{lux}`, `{light_state}`, `{uv}`, `{uv_level}`, `{elevation}`, `{sunrise}`, `{sunset}`, `{time}`, `{name}`.

## How it works

- **Clear-sky maximum:** estimated from the sun's elevation with the Haurwitz model. It is an average clear sky, so a very clean or hazy day can differ by several percent.
- **Horizon:** runs from one solar midnight to the next, with solar noon in the middle. The path is higher in summer and lower in winter, but not to exact scale, so that it stays readable. East is on the left.
- **Moon:** height, phase and rise times come from a short formula, good to about 0.3° and 3 minutes.
- **Sky state:** measured / possible. Above 85% is clear, above 60% light cloud, above 35% cloudy, below that heavy overcast. With the sun under 5°, or under 40 W/m² possible, the card says "Low sun" because the comparison is not reliable.
- **Reads low on a clear day?** Something is probably shading the sensor.
- **Light zones:** dark, twilight from 10 lx, dull daylight from 500, bright daylight from 10,000, direct sun from 50,000. `segments` and `sky` give each zone the same width. `bar` and `rays` use a plain logarithmic scale.
- **UV levels:** the WHO bands, 0 to 2 low, 3 to 5 moderate, 6 to 7 high, 8 to 10 very high, 11 and up extreme. The messages are general guidance, not medical advice.

## Development

No dependencies and no build step. `dist/mai-ha-solar-card.js` is the source.

- **Playground:** open `dev/index.html` in a browser. It runs the card against a fake Home Assistant, with every option, a time slider and the YAML to copy.
- **Tests:** `node --test` (Node 22 or newer).

### Releasing

1. Bump `VERSION` in `dist/mai-ha-solar-card.js` and commit.
2. `git tag v0.4.0 && git push origin main v0.4.0`, or on GitHub: **Releases > Draft a new release**.

The release workflow tests the card and attaches it. HACS shows the release as the new version.

## License

MIT
