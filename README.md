# timezone-meeting-planner

Browser utility to find overlapping working hours across time zones.

## Live demo

After publishing, the site is served from GitHub Pages (GitHub Actions source).

## Development

```bash
# Verify the build gate passes
test -f index.html && grep -qi '<title>' index.html && for f in *.js; do node --check "$f" || exit 1; done
```

- The test command checks that `index.html` exists, contains a `<title>` element, and that all JavaScript files are syntactically valid (`node --check`).

## Workflow

- The site uses static assets only; no backend or proxy is required.
- Live data for RevvedUpCars is fetched directly from the public API.
- Correios data is loaded from static JSON files in the `data/` directory; a GitHub Action (`refresh-data.yml`) updates this data on a schedule.

## Files

- `index.html` – Main page markup with responsive layout, custom SVG illustration, and UI components.
- `style.css` – Mobile‑first responsive styling following the Anti‑AI‑Slop UI guide.
- `app.js` – JavaScript that fetches RevvedUpCars data, loads static Correios data, and renders an overlap grid on canvas.
- `data/correios.json` – Example static data for Correios (populated by the refresh workflow).

## License

MIT