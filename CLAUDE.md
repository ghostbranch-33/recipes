# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static recipe website deployed to GitHub Pages. Family and holiday recipes are preserved in Markdown and HTML files to prevent them from being lost in Facebook groups or forgotten. The site features a hand-crafted, elegant design with a warm color palette and responsive layout.

**Live site:** https://ghostbranch-33.github.io/recipes

## Repository Structure

```
recipes/
├── index.html                    # Main landing page with recipe collection cards
├── chicken-recipes.html          # Anti-inflammatory chicken recipe collection
├── easter-2026/
│   ├── meal-plan.html           # Interactive Easter meal plan with grocery list
│   └── *.md                     # Individual Easter recipe markdown files
├── dog-food/
│   └── dog-food-recipes.html    # Homemade dog food recipes
├── breakfast/                   # Breakfast recipes (markdown)
├── dinner/                      # Dinner recipes (markdown)
├── lunch/                       # Lunch recipes (markdown)
├── sides/                       # Side dish recipes (markdown)
├── snacks/                      # Snack recipes (markdown)
├── desserts/                    # Dessert recipes (markdown)
├── breads/                      # Bread recipes (markdown)
├── condiments/                  # Condiments and sauces (markdown)
└── single-page-recipes/         # Archive of scanned PDF recipes (gitignored)
```

## Content Architecture

### HTML Collection Pages
- **index.html** - Main hub with recipe cards linking to collections
- **chicken-recipes.html** - Themed collection page with benefits section
- **easter-2026/meal-plan.html** - Complex meal planning page with interactive grocery checklist (uses localStorage)
- **dog-food/dog-food-recipes.html** - Pet nutrition collection

All HTML pages share a consistent design system but are standalone files (no build system).

### Markdown Recipe Files
Individual recipes are stored as markdown in category directories (breakfast/, dinner/, sides/, etc.). Each markdown file follows a standard format:

- Recipe title (H1)
- Description blockquote with timing and servings
- Ingredients section with quantities
- Shopping list section (organized by category with checkboxes)
- Instructions (numbered steps)
- Serving ideas
- Nutrition facts (when applicable)
- Notes section

## Design System

All HTML pages use an embedded design system with consistent CSS variables:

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

The design is fully responsive with mobile breakpoints at 600-620px.

## Deployment

The site is deployed via GitHub Actions to GitHub Pages on every push to `main`.

**Workflow:** `.github/workflows/pages.yml`
- Triggers on push to main or manual dispatch
- Uses static file deployment (no build step)
- Entire repository root is deployed as-is

## Working with This Repository

### Adding New Recipes

1. **Markdown recipes:** Create a new `.md` file in the appropriate category directory (breakfast/, dinner/, etc.). Follow the established format from existing recipes.

2. **Collection pages:** When creating HTML collection pages like `chicken-recipes.html` or `easter-2026/meal-plan.html`, embed the full design system CSS inline and maintain visual consistency with existing pages.

### Linking Recipes

- Collection pages link to individual recipes using relative paths
- All links should use `.html` or `.md` extensions explicitly
- Back navigation links should return to `index.html` or the appropriate collection page

### Interactive Features

The `easter-2026/meal-plan.html` includes JavaScript for grocery list checkboxes using localStorage. If adding similar features:
- Use vanilla JavaScript (no build tools)
- Implement localStorage for persistent state
- Ensure functionality works without JavaScript (graceful degradation)

### Common Tasks

**Preview changes locally:**
```bash
# Serve files with any static server, e.g.:
python3 -m http.server 8000
# Then visit http://localhost:8000
```

**Add a new category:**
Create a new directory at the root level and add markdown files following the established recipe format.

**Update the main index:**
Edit `index.html` and add a new recipe card in the `.recipe-cards` grid section.

## Content Notes

- The `single-page-recipes/` directory contains scanned PDFs and is gitignored (local archive only)
- Some recipes reference "28 Day Keto Challenge" - these are adapted from external meal plans
- Nutrition information is included when available but not required
- Many recipes include shopping lists with emoji categorization (🥩 Meat, 🧀 Dairy, 🥫 Pantry, 🧂 Spices)

## File Conventions

- HTML files use 2-space indentation
- Markdown files use standard formatting with ATX-style headers
- Recipe metadata (timing, servings, storage) appears in blockquote format at the top of markdown recipes
- All HTML pages include semantic meta tags and proper viewport settings
