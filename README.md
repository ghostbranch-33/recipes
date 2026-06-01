# 🍽️ Recipes

Family and holiday recipes, preserved in plain text so they don't die in a Facebook group.

**Live Site:** [ghostbranch-33.github.io/recipes](https://ghostbranch-33.github.io/recipes)

## What's inside

- **Recipes as Markdown**, organized by category — breads, breakfast, condiments, desserts, dinner, drinks, lunch, sides, and snacks. Each one is plain Markdown with ingredients, a shopping list, instructions, and (often) nutrition info.
- **A few special collection pages** — the home page, an anti-inflammatory chicken collection, a low-carb meal plan, homemade dog food, and an Easter dinner meal plan.
- **Interactive shopping lists** — every recipe's `## Shopping List` renders as real checkboxes that remember what you've ticked off (saved in your browser via `localStorage`).

## Project structure

```
recipes/
├── _config.yml                   # Jekyll config (kramdown/GFM, plugins, defaults, baseurl)
├── Gemfile                       # github-pages metagem + webrick + the two plugins
├── docker-compose.yml            # One-command local Jekyll dev server
├── .gitignore
├── .github/
│   └── workflows/
│       └── pages.yml             # Build + deploy to GitHub Pages on push to main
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
├── mediterranean-herb-baked-chicken.md       # Chicken recipes live at the repo root
├── smoky-cherry-balsamic-glazed-chicken.md
├── turmeric-ginger-poached-chicken.md
├── breads/
│   ├── index.html
│   └── *.md                      # 8 recipes
├── breakfast/
│   ├── index.html
│   └── *.md                      # 8 recipes
├── condiments/
│   ├── index.html
│   └── *.md                      # 17 recipes
├── desserts/
│   ├── index.html
│   └── *.md                      # 24 recipes
├── dinner/
│   ├── index.html
│   └── *.md                      # 88 recipes
├── drinks/
│   ├── index.html
│   └── *.md                      # 1 recipe
├── lunch/
│   ├── index.html
│   └── *.md                      # 7 recipes
├── sides/
│   ├── index.html
│   └── *.md                      # 40 recipes
├── snacks/
│   ├── index.html
│   └── *.md                      # 8 recipes
├── low-carb-meal-plan/
│   └── index.html                # Interactive low-carb meal-plan collection
├── holidays/
│   └── easter-2026/
│       ├── meal-plan.html         # Interactive Easter meal plan with grocery list
│       └── *.md                   # 5 recipes
├── dog-food/
│   └── dog-food-recipes.html      # Homemade dog food recipes
├── single-page-recipes/          # Archive of scanned recipes (gitignored)
├── multi-page-recipes/           # Archive of scanned recipes (gitignored)
├── *.pdf                         # Source meal-plan PDFs (gitignored, excluded from build)
├── _site/                        # Jekyll build output (gitignored)
└── vendor/                       # Bundler-cached gems (gitignored)
```

## Run it locally

With Docker (recommended — no Ruby needed):

```bash
docker compose up
# Then open http://localhost:4000
```

Or natively, if you have Ruby installed:

```bash
bundle install
bundle exec jekyll serve --baseurl ''
# Then open http://localhost:4000
```

## Add a recipe

Drop a new `.md` file into the matching category directory (e.g. `dinner/`, `desserts/`) and follow the format of the recipes already there. No front matter is needed — Jekyll renders it automatically. Use a GFM task list for the shopping list:

```markdown
## Shopping List

### 🥩 Meat & Poultry
- [ ] 1 lb very lean hamburger

## Nutrition

- 2 grams per serving
```

The `## Shopping List` checkboxes become interactive and the `## Nutrition` section is styled automatically.

## How it's built

The site is a [Jekyll](https://jekyllrb.com/) project. Markdown recipes are rendered through `_layouts/recipe.html`, standalone HTML pages share a `<head>` and footer via `_includes/`, and all styling lives in `assets/`. It deploys to GitHub Pages automatically through GitHub Actions on every push to `main`.
