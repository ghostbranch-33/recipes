# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static recipe website built with **Jekyll** and deployed to GitHub Pages. Family and holiday recipes are preserved in Markdown and HTML files to prevent them from being lost in Facebook groups or forgotten. Markdown recipes are rendered to HTML at build time by a shared Jekyll layout; standalone HTML pages share a common design system through Jekyll includes and stylesheets in `assets/`. The site features a hand-crafted, elegant design with a warm color palette and responsive layout.

**Live site:** https://ghostbranch-33.github.io/recipes

## Repository Structure

```
recipes/
├── _config.yml                   # Jekyll config (kramdown/GFM, plugins, defaults, baseurl)
├── Gemfile                       # github-pages metagem + webrick + the two plugins
├── docker-compose.yml            # One-command local Jekyll dev server
├── _layouts/
│   └── recipe.html               # Layout that wraps every rendered Markdown recipe
├── _includes/
│   ├── head.html                 # Shared <head> (fonts, site.css, extra_css)
│   └── footer.html               # Shared footer (footer_text / footer_show_github)
├── assets/
│   ├── site.css                  # Global design tokens, body, .page, .back-link, footer
│   ├── category-index.css        # Shared styles for the 8 category index pages
│   ├── recipe.css                # article.recipe-scoped recipe-detail styles
│   ├── shopping-list.css         # Interactive checklist styles
│   └── shopping-list.js          # localStorage-backed checkbox behavior (sitewide)
├── index.html                    # Main landing page with recipe collection cards
├── chicken-recipes.html          # Anti-inflammatory chicken recipe collection
├── mediterranean-herb-baked-chicken.md   # Chicken recipes live at the repo root
├── smoky-cherry-balsamic-glazed-chicken.md
├── turmeric-ginger-poached-chicken.md
├── breads/        index.html + recipes (markdown)
├── breakfast/     index.html + recipes (markdown)
├── condiments/    index.html + recipes (markdown)
├── desserts/      index.html + recipes (markdown)
├── dinner/        index.html + recipes (markdown)
├── drinks/        index.html + recipes (markdown)
├── lunch/         index.html + recipes (markdown)
├── sides/         index.html + recipes (markdown)
├── snacks/        index.html + recipes (markdown)
├── low-carb-meal-plan/
│   └── index.html                # Interactive low-carb meal-plan collection
├── holidays/
│   └── easter-2026/
│       ├── meal-plan.html         # Interactive Easter meal plan with grocery list
│       └── *.md                   # Individual Easter recipe markdown files
├── dog-food/
│   └── dog-food-recipes.html      # Homemade dog food recipes
├── single-page-recipes/          # Archive of scanned recipes (gitignored)
├── multi-page-recipes/           # Archive of scanned recipes (gitignored)
├── *.pdf                         # Source meal-plan PDFs (gitignored, excluded from build)
├── _site/                        # Jekyll build output (gitignored)
└── vendor/                       # Bundler-cached gems (gitignored)
```

## Content Architecture

### How pages render

The site is built by Jekyll. `_config.yml` uses kramdown with GFM input and two plugins:

- **jekyll-optional-front-matter** — lets Markdown files render *without* a front-matter block. With `optional_front_matter.remove_originals: true`, the raw `.md` source is dropped from the build output, leaving only the rendered `.html`.
- **jekyll-relative-links** — keeps relative `.md` links working in the rendered output.

A `defaults` block applies `layout: recipe` to all pages, so any Markdown recipe is automatically wrapped by `_layouts/recipe.html`.

### Markdown Recipe Files

Individual recipes are stored as Markdown in category directories (`breakfast/`, `dinner/`, `sides/`, etc.) and at the repo root for the chicken recipes. They need **no front matter** — the optional-front-matter plugin handles them, and the global `layout: recipe` default renders each one through `_layouts/recipe.html` into an `<article class="recipe">`. The layout pulls in `assets/recipe.css` and `assets/shopping-list.css` via the head include and loads `assets/shopping-list.js`.

Each Markdown recipe follows a standard format:

- Recipe title (H1)
- Description blockquote with timing and servings
- Ingredients section with quantities
- `## Shopping List` section, organized by category, using GFM task-list checkboxes (`- [ ] item`)
- Instructions (numbered steps)
- Serving ideas
- `## Nutrition` facts (when applicable)
- Notes section

### HTML Collection Pages

Standalone HTML pages — `index.html`, `chicken-recipes.html`, the eight category `index.html` files, `dog-food/dog-food-recipes.html`, `low-carb-meal-plan/index.html`, `holidays/easter-2026/meal-plan.html`, and `drinks/index.html` — each begin with a YAML front-matter block and share markup through the includes instead of hand-rolling the `<head>` and footer:

- `{% include head.html title=page.title extra_css="/assets/category-index.css" %}` emits the shared `<head>` (charset, viewport, Google Fonts, `assets/site.css`, then any `extra_css`).
- `{% include footer.html %}` emits the shared footer.

Page-specific styling (per-page `max-width`, accent overrides, header layout) stays in an inline `<style>` block on each page; the shared design system lives in `assets/`.

## Front matter

Front matter is a small YAML block fenced by `---` lines at the very top of a file. The standalone HTML pages use these keys:

- `title` — page title, surfaced in `<title>` via the head include.
- `layout: null` — **required** on every standalone HTML page. Without it, the global `layout: recipe` default would wrap the page in `_layouts/recipe.html`, double-rendering it. `null` opts the page out.
- `footer_text` — optional raw HTML used verbatim in the footer in place of the default blurb.
- `footer_show_github` — optional boolean controlling the "View on GitHub" link (defaults to shown; set `false` to hide, or pair with `footer_text` to bring it back).

Example (from `holidays/easter-2026/meal-plan.html`):

```yaml
---
title: "Easter Dinner 2026 — Meal Plan"
layout: null
footer_text: "Easter 2026 &nbsp;·&nbsp; 10 guests &nbsp;·&nbsp; Made with love in Frederick, MD"
footer_show_github: false
---
```

**Markdown recipes need no front matter at all** — leave them as plain Markdown.

## Interactive shopping lists

`assets/shopping-list.js` powers interactive checklists across the whole site. On `DOMContentLoaded` it selects every `<input type="checkbox">` on the page and:

- Strips kramdown's `disabled` attribute so the boxes are clickable (kramdown renders GFM task lists as disabled checkboxes by default).
- Restores prior checked state from `localStorage` and persists changes, keyed by the checkbox's `id` when present, otherwise by `recipes:<pathname>:cb:<index>`.
- Toggles a `checked` class on the parent `<li>` for the strikethrough styling in `shopping-list.css`.

Because of this, a Markdown task list (`- [ ] item`) automatically becomes a working, persistent checkbox in any rendered recipe — the `recipe` layout loads the script for you.

To add interactive checkboxes to a **new standalone HTML page**:

1. Use real `<input type="checkbox">` elements.
2. Load `assets/shopping-list.css` via the head include's `extra_css` parameter.
3. Add a `<script src="...assets/shopping-list.js" defer></script>` tag near the end of `<body>` (this is how `low-carb-meal-plan/index.html` and `holidays/easter-2026/meal-plan.html` do it — the script is **not** auto-loaded by the head include).

## Design System

The shared design system lives in `assets/`, not in inline page styles. `assets/site.css` defines the design tokens (`:root`), the `*` reset, `body` chrome, `.page`, `.back-link`, and `footer`. `assets/category-index.css` styles the eight category index pages, and `assets/recipe.css` owns everything scoped to `article.recipe` (including a responsive "chip grid" override for the nutrition table). Standalone pages keep only their per-page tweaks inline.

Design tokens (defined in `assets/site.css`):

```css
--cream: #fdf6ec        /* Background color */
--warm-white: #fefaf4   /* Card backgrounds */
--gold: #c8922a         /* Primary accent */
--sage: #6b8c6e         /* Secondary accent */
--brown: #5a3e28        /* Primary text color */
--ink: #2c2011          /* Headings */
--border: #e2cfa8       /* Borders */
```

Typography:
- **Headings:** 'Playfair Display', serif
- **Body:** 'Lato', sans-serif

The design is fully responsive with a mobile breakpoint at 620px.

## Deployment

The site is built and deployed by GitHub Actions to GitHub Pages on every push to `main`.

**Workflow:** `.github/workflows/pages.yml`
- Triggers on push to `main` or manual dispatch (`workflow_dispatch`).
- Builds with Jekyll — there *is* a build step:
  1. `actions/checkout@v4`
  2. `ruby/setup-ruby@v1` (Ruby 3.2, `bundler-cache: true`)
  3. `actions/configure-pages@v5`
  4. `bundle exec jekyll build --baseurl "${{ steps.pages.outputs.base_path }}"`
  5. `actions/upload-pages-artifact@v3` (uploads `./_site`)
  6. `actions/deploy-pages@v4`
- Uses the **GitHub Actions** Pages source — there is no `gh-pages` branch and no manual Settings step.

## Working with This Repository

### Adding New Recipes

1. **Markdown recipes:** Create a new `.md` file in the appropriate category directory (`breakfast/`, `dinner/`, etc.). Follow the established format from existing recipes. **No front matter is needed** — Jekyll renders it through `_layouts/recipe.html` automatically, the `## Shopping List` checkboxes become interactive, and the `## Nutrition` section gets the chip-grid styling.

2. **Collection pages:** When creating a standalone HTML collection page, start with a front-matter block (`title` + `layout: null`), pull in the shared `<head>` and footer with `{% include head.html %}` / `{% include footer.html %}`, and request shared stylesheets via the `extra_css` parameter. Keep only per-page tweaks in an inline `<style>` block — do **not** re-embed the whole design system.

### Linking Recipes

- Pages link to recipes using relative paths. Markdown files become `.html` at build time, so author links to the rendered `.html`; jekyll-relative-links also rewrites relative `.md` links in Markdown content.
- Back-navigation links return to `index.html` (or the appropriate category index). The `recipe` layout's back link uses the `relative_url` filter to respect `baseurl`.

### Interactive Features

See **Interactive shopping lists** above. Use vanilla JavaScript (no build tools beyond Jekyll) and rely on `assets/shopping-list.js` for checkbox persistence rather than re-implementing localStorage logic per page.

### Common Tasks

**Preview changes locally (Docker — recommended):**

```bash
docker compose up
# Then visit http://localhost:4000
```

This uses `docker-compose.yml` (Ruby 3.2 image, gems cached in `vendor/bundle`) to run
`jekyll serve --host 0.0.0.0 --baseurl '' --force_polling`.

**Preview changes locally (native, if you have Ruby):**

```bash
bundle install
bundle exec jekyll serve --baseurl ''
# Then visit http://localhost:4000
```

**Add a new category:**
Create a new directory at the repo root, add an `index.html` collection page (front matter + includes), and drop Markdown recipes inside it.

**Update the main index:**
Edit `index.html` and add a new recipe card in the `.recipe-cards` grid section.

## Content Notes

- The `single-page-recipes/` and `multi-page-recipes/` directories contain scanned recipes and are gitignored (local archive only).
- The source meal-plan PDFs are gitignored and excluded from the Jekyll build (`*.pdf` in `_config.yml`'s `exclude` list).
- Some recipes reference "28 Day Keto Challenge" — these are adapted from external meal plans.
- Nutrition information is included when available but not required.
- Many recipes include shopping lists with emoji categorization (🥩 Meat, 🥚 Dairy & Eggs, 🥬 Produce, 🧂 Spices).

## File Conventions

- HTML files use 2-space indentation.
- Markdown files use standard formatting with ATX-style headers and need no front matter.
- Every standalone HTML page **requires** a front-matter block — at minimum `title` and `layout: null`.
- Includes and the layout reference assets via the `relative_url` filter (e.g. `{{ '/assets/site.css' | relative_url }}`) so paths respect `baseurl: /recipes`.
- Recipe metadata (timing, servings, storage) appears near the top of Markdown recipes; the description blockquote leads.
- All pages include semantic meta tags and proper viewport settings via the shared head include.
