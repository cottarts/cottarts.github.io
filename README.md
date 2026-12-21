# Cottarts — Portfolio starter

Lightweight, responsive portfolio landing page for **cottarts.fr**.

## Preview
Open `index.html` in any browser. No build step or dependencies are required (Google Fonts are optional).

## Publish to GitHub Pages
1. In repository **Settings → Pages**, choose **Deploy from a branch → main → /(root)**.
2. Verify `https://cottarts.github.io` loads.
3. Configure and verify the custom domain `cottarts.fr` using GitHub Pages and the registrar's DNS, preserving MX, SPF, DKIM and DMARC entries.
4. Enable **Enforce HTTPS** once available. GitHub Pages does not publish automatically just because you bought the domain.

## Editing
All styling and markup live in `index.html`. Replace the reel links, descriptions and placeholder project visuals with your own images when ready.

## SEO maintenance
The public routes share the same application markup but have individual static titles, descriptions, canonical URLs, social metadata and JSON-LD. `seo.js` synchronizes these fields when the existing router changes pages. When adding or renaming a route, update its static HTML head, the SEO registry in `seo.js`, and `sitemap.xml` together. Only include publicly indexable routes. The unreleased project and legacy preview/archive pages are intentionally marked `noindex, follow`.
