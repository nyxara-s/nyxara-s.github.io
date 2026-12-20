# Nyxara — Personal Digital Garden

A dark, editorial personal website combining a digital garden, journal, portfolio, collections, and a lightweight knowledge graph.

## Run locally

Requires Node.js 20+.

    npm install
    npm run dev

Then open the local address shown in the terminal.

## Content structure

- src/content/garden/ — notes with Seedling, Growing, or Evergreen status
- src/content/journal/ — essays and reflections
- src/content/projects/ — project pages
- src/pages/ — site routes
- src/layouts/ — shared layout
- .pages.yml — Pages CMS content model
- .github/workflows/deploy.yml — GitHub Pages deployment

To add content, copy an existing Markdown file in the matching folder. Set draft: true while writing; draft content is not shown publicly. The site automatically updates the homepage, listings, filters, search, and related-note links from these files.

## Pages CMS

Pages CMS is configured through .pages.yml. Connect the repository at https://pagescms.org/ and authorize GitHub access. The CMS edits the same Markdown files used by the site; there is no separate database or custom admin system.

## Publishing

Push changes to main. GitHub Actions builds the Astro site and deploys the generated output to GitHub Pages. In repository Settings, set Pages > Source to GitHub Actions. Check the Actions tab if a deployment fails.

## Privacy

This repository is public. Do not commit private writing, credentials, or sensitive documents. A private: true frontmatter field is not a privacy mechanism.

## Current implementation notes

This first implementation intentionally uses a lightweight SVG knowledge map with an accessible text list. It avoids a client-side graph dependency until the note relationships grow enough to justify one. Collections currently use a flexible starter layout and can be expanded into Markdown-backed collections when the real material is ready.