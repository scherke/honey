# HoneyPaypalMe

Small landing page for selling honey jars from a hobby apiary. It explains the price
(6 € per jar) and forwards the buyer to a PayPal.me link.

Built with Angular 22 (standalone, zoneless) and Angular Material (card + button only).

## Development

```bash
npm install
npm start
```

Then open `http://localhost:4200/`. The page reloads automatically on changes.

## Build & deployment

```bash
npm run build
```

The production build is written to `docs/` (not `dist/`) with a relative base href,
so the folder can be served directly by GitHub Pages ("Deploy from a branch" → `/docs`).
Commit the rebuilt `docs/` together with the source changes.

## Versioning

`version` in `package.json` follows `<year>.<ISO week>.<patch>` (e.g. `2026.50.0`)
and is shown at the bottom of the page.

## Project structure

| Path | Content |
|---|---|
| `src/app/app.ts` | The whole page: template, styles and PayPal link |
| `src/app/app.config.ts` | Application providers |
| `src/styles.scss`, `src/styles/` | Material theme, colors, Roboto font |
| `public/` | Static assets (`biene.png`, also used as favicon) |
| `docs/` | Build output for GitHub Pages |

## Bundle size

The initial bundle is about 200 kB (≈50 kB transferred). To keep it small, only
`MatCard` and `MatButton` are imported; there is no router and no icon font.

The quantity selector and PayPal fee display are commented out in `app.ts`.
To re-enable them, add back:

- `MatIcon` and the icon font in `src/styles/fonts/_index.scss` (see git history),
- `MatDialog` together with `paypal-fee-info-dialog.ts`,
- `CurrencyPipe` and the `de` locale (`registerLocaleData` + `LOCALE_ID`) in `app.config.ts`.
