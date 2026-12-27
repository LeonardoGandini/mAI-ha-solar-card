# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the main page](../README.md)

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
name: Home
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
| `name`          | text                                                                 |                | Title. Without one, the whole top line disappears, time included. New cards start with your location name |
| `chart`         | `horizon`, `clarity`, `arc`, `none`                                  | `horizon`      | Horizon, measured against clear sky, sun arc, or hidden |
| `horizon_style` | `scene`, `plain`                                                     | `scene`        | Sky colors, or the colors of your theme                |
| `horizon_fields` | list, see below                                                     | `[dawn, noon, dusk]` | Values under the horizon. `[]` hides them        |
| `moon`          | boolean                                                              | `true`         | Moon in the horizon chart, with its real phase and tilt |
| `light_style`   | `bar`, `segments`, `sky`, `rays`, `text`, `none`                     | `bar`          | How lux is shown                                       |
| `segment_colors` | `zones`, `accent`                                                   | `zones`        | For `segments`: one color per zone, or shades of the accent color |
| `uv_style`      | `pill`, `scale`, `none`                                              | `pill`         | Number and message, or color scale                     |
| `light_hide_below` | lux, 0 to 100000                                                  | `0`            | Hide the light section when the sensor reads less. `0` always shows it |
| `uv_hide_below` | 0 to 11                                                              | `0`            | Hide the UV row when the rounded index is lower        |
| `uv_alert`      | boolean                                                              | `true`         | Warning bar on top of the card when UV is high         |
| `uv_alert_from` | 0 to 11                                                              | `6`            | Show the bar from this index (rounded)                 |
| `uv_alert_color` | `level`, `red`, or any CSS color                                    | `level`        | `level` follows the UV level: yellow, orange, red, violet |
| `uv_alert_pulse` | boolean                                                             | `false`        | Slow pulse on the warning icon. Stays still with reduced motion |
| `uv_alert_hide_row` | boolean                                                          | `true`         | Hide the UV row at the bottom while the bar is on      |
| `language`      | `auto`, `en`, `it`                                                   | `auto`         | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `accent_color`  | any CSS color, or `[r, g, b]`                                        | `#ef9f27`      | Main color                                             |
| `show_header`   | boolean                                                              | `true`         | `false` hides the top line even if there is a title    |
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
