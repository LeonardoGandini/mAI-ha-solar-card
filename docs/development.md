# Development

[Back to the main page](../README.md)

## Manual install

1. Copy `dist/mai-ha-solar-card.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-solar-card.js` as a **JavaScript module**.
3. Reload the browser.

## Working on the card

No dependencies and no build step. `dist/mai-ha-solar-card.js` is the source.

- **Playground:** open `dev/index.html` in a browser. It runs the card against a fake Home Assistant, with every option, a time slider and the YAML to copy.
- **Tests:** `node --test` (Node 22 or newer).

## Releasing

1. Bump `VERSION` in `dist/mai-ha-solar-card.js` and commit.
2. `git tag v0.4.1 && git push origin main v0.4.1`, or on GitHub: **Releases > Draft a new release**.

The release workflow tests the card and attaches it. The Marketplace (HACS before Home Assistant 2026.11) shows the release as the new version.
