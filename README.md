# Craft Notes

A fast, minimal, reusable Astro theme for blogs, personal sites, and writing portfolios. Built with zero-dependency native CSS tokens, a single-file configuration, typed Content Collections, dark/light mode, RSS, and sitemap support.

## Features

- **Single-file config:** Update site metadata, navigation, and social links in `src/config/site.ts`.
- **CSS design tokens:** Customize colors, spacing, radii, and typography in `src/styles/tokens.css` with no CSS framework bloat.
- **Flash-free dark/light mode:** Respects `prefers-color-scheme` and persists user choice in `localStorage`.
- **Typed Content Collections:** Markdown posts validated with Zod in `src/content.config.ts`.
- **Publishing essentials:** Includes `@astrojs/sitemap`, `/rss.xml`, `public/robots.txt`, and a custom `404.astro` page.
- **Accessible defaults:** Semantic landmarks, skip-to-content link, active navigation states, and visible focus outlines.

## Quickstart

```bash
git clone https://github.com/mnmaman/craft-notes.git
cd craft-notes
npm install
npm run dev