# Michell Photography — website

A static portfolio and booking site. No build step, no dependencies, no
framework. Open `index.html` in a browser and it runs.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly via `file://` works too, but a local server is
closer to how it will actually be served.

## Fill in the placeholders

Everything below ships with a stand-in value. Search for the bracketed text or
the token and replace it.

| Placeholder             | Where                                    | Replace with                        |
|-------------------------|------------------------------------------|-------------------------------------|
| `Michell Photography`   | `index.html`, `404.html`                 | The real business name              |
| `hello@example.com`     | `index.html`, `assets/site.js`           | Real contact address                |
| `https://example.com/`  | canonical, `robots.txt`, `sitemap.xml`   | Real domain                         |
| `YOUR_FORM_ID`          | form `action` in `index.html`            | Formspree form ID (see below)       |
| `[Your city]` / `[City]`| About section                            | Service area                        |
| `data-price` values     | Packages section                         | Real prices                         |
| Stats `—`               | About section                            | Sessions shot, or delete the stat   |

Package contents, FAQ answers, and the About copy are written as a sensible
starting point, not as fact — read them and make them true before launch.

## Photos

See `images/README.md` for the exact filenames the site expects and the export
settings to use. Missing photos render as labelled placeholder tiles, so the
layout holds together while the gallery is still being filled.

## Wire up the enquiry form

The form currently falls back to opening the visitor's mail client. That works,
but it loses enquiries from anyone without a configured desktop mail app.

To receive submissions properly, create a free form at
[formspree.io](https://formspree.io) and replace `YOUR_FORM_ID` in the form's
`action` attribute. The fallback disables itself automatically once a real
endpoint is in place.

Alternatives that work the same way: Netlify Forms, Basin, Getform.

## Publish to GitHub Pages

1. Push this repo to GitHub.
2. **Settings → Pages → Source: Deploy from a branch**, branch `main`, folder `/`.
3. The site goes live at `https://<user>.github.io/<repo>/` in a minute or two.

`.nojekyll` is already present so GitHub serves the files as-is.

For a custom domain, add a `CNAME` file containing the bare domain, then point
the domain's DNS at GitHub Pages. Update the canonical URL, `robots.txt`, and
`sitemap.xml` to match.

## Before launch

- [ ] Replace every placeholder in the table above
- [ ] Add real photos to `images/`
- [ ] Connect a form endpoint and send a test enquiry
- [ ] Confirm prices and package contents are accurate
- [ ] Strip location EXIF from photos of private homes and venues
- [ ] Check the site on a phone — most traffic will be mobile
- [ ] Add a privacy note if the form collects personal data

## Structure

```
index.html          Single-page site: hero, gallery, packages, about, FAQ, contact
404.html            Not-found page
assets/style.css    All styling
assets/site.js      Menu, gallery filter, lightbox, form handling, placeholders
images/             Photos (see images/README.md)
robots.txt          Crawler rules
sitemap.xml         Sitemap for search engines
.nojekyll           Tells GitHub Pages to serve files verbatim
```

## Notes

- The site is fully functional with JavaScript disabled — JS only adds the
  gallery filter, lightbox, mobile menu, and form conveniences.
- Fonts load from Google Fonts. To go fully self-hosted, download
  Cormorant Garamond and Inter into `assets/fonts/` and swap the `<link>` for
  local `@font-face` rules.
- Reduced-motion preferences are respected; animations disable themselves.
