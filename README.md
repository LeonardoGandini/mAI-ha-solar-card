<img src="https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-solar-card/main/docs/icon.png" width="96" alt="Solar card icon">

# mAI HA Solar Card

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

**See the sun, not just the numbers.** A Home Assistant card that turns your weather station into a living sky.

![Three versions of the card: overcast, very high UV with a red warning, and low evening sun](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-solar-card/main/docs/preview.png)

- **It tells you what the numbers mean.** "63 W/m²" becomes "Heavy overcast, 23% of the sun you could have now".
- **It follows your sky.** The sun moves on its real path for your location, clouds appear when your sensor sees less light, and the moon has its real phase.
- **It warns you.** A colored bar shows up when the UV index gets high.

## From noon to night

![The card at noon, at dusk and at night](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-solar-card/main/docs/moments.png)

## Pick your style

![Six ways to show the light level](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-solar-card/main/docs/light.png)

Choose the chart, colors, values and texts in the visual editor. **No code needed.** English and Italian included.

## Install

[![Open in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=LeonardoGandini&repository=mAI-ha-solar-card&category=plugin)

1. Click the button and install the card. Home Assistant may ask you to connect your GitHub account first.
2. Reload your browser.
3. Add **mAI HA Solar Card** to a dashboard. It tries to find your sensors for you.

If the button doesn't work, go to **Settings > Marketplace > Add from link** and paste this page's address. Before Home Assistant 2026.11 the Marketplace was called HACS: there, open the three-dot menu, choose **Custom repositories** and add the address as type **Dashboard**.

It works with any weather station that measures solar radiation, lux or UV, and even with no sensor at all, as a sun and moon card. Written for Home Assistant 2024.11 or newer.

## Want to know more?

- [All options and YAML examples](docs/options.md)
- [How it works](docs/how-it-works.md)
- [Development and manual install](docs/development.md)

Inspired by [Lovelace Horizon Card](https://github.com/rejuvenate/lovelace-horizon-card). MIT license.
