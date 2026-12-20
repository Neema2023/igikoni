# Igikoni

Igikoni means "kitchen" in Kinyarwanda. It is a recipe website where you can search recipes, browse them by meal type and tag, read full recipes, and save your favourites.


- **GitHub repository:** https://github.com/Neema2023/igikoni.git
- **Live site (Vercel):**

**Built with:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
**Recipe data:** [DummyJSON recipes API](https://dummyjson.com/recipes)

## Features

- Home page with a hero section, meal-type tiles and the top rated recipes
- Recipe list with search and pagination (the page address updates, so links can be shared)
- Recipe detail page with ingredients, steps, tags and a servings calculator
- Browse by meal type (`/meals/breakfast`) and by tag (`/tags/italian`)
- Favourites saved in the browser, with their own page
- Loading skeletons, an error page with a "Try again" button, and 404 pages
- "Surprise me" button, a sitemap, and "More recipes" that streams in with Suspense

## How to run it

```bash
npm install
npm run dev       # development: http://localhost:3000
npm run build     # production build (shows which routes are static or dynamic)
npm run start     # run the production build
```

You need an internet connection, because recipes and fonts are loaded from the web.

## Pages (route map)

| URL | File | Type |
| --- | --- | --- |
| `/` | `src/app/(marketing)/page.tsx` | Static |
| `/about` | `src/app/(marketing)/about/page.tsx` | Static |
| `/recipes?q=&page=` | `src/app/(browse)/recipes/page.tsx` | Dynamic (reads `searchParams`) |
| `/recipes/[id]` | `src/app/(browse)/recipes/[id]/page.tsx` | SSG for the first 30, others on demand |
| `/tags/[tag]` | `src/app/(browse)/tags/[tag]/page.tsx` | Dynamic |
| `/meals/[type]` | `src/app/(browse)/meals/[type]/page.tsx` | SSG (5 meal types) |
| `/favourites` | `src/app/favourites/page.tsx` | Static shell, list loads in the browser |
| `/api/recipes?ids=1,2` | `src/app/api/recipes/route.ts` | Route Handler (used by Favourites) |
| `/api/recipes/random` | `src/app/api/recipes/random/route.ts` | Route Handler (used by "Surprise me") |
| `/sitemap.xml` | `src/app/sitemap.ts` | Static |

The folders `(marketing)` and `(browse)` are route groups. They do not appear in the URL. They let the browse pages share a sidebar layout while the home and about pages do not.

## Folder structure

```
src/
  app/        pages, layouts, loading/error/not-found files, API routes
  components/ RecipeCard, RecipeGrid, Pagination, SearchBox, StarRating, header, footer...
  lib/        recipes.ts (data, server-only), types.ts, constants.ts, useLocalStorage.ts
```

## Client components and why

Everything is a Server Component unless it needs the browser. These are the only ones marked `"use client"`:

| Component | Why it needs the browser |
| --- | --- |
| `NavLinks` | Highlights the current page with `usePathname()` |
| `SearchBox` | Keeps the input value and updates the URL on submit |
| `FavouriteButton` | Click handler and `localStorage` |
| `ServingsCalculator` | `useState` for the number of servings |
| `SurpriseButton` | Click handler and `fetch` |
| `FavouritesList` | Reads favourites from `localStorage`, then loads them |
| `recipes/error.tsx` | Error boundaries must be client components |
| `useLocalStorage` | Uses `window` and effects |

**Why Favourites uses a Route Handler:** the server cannot read `localStorage`, so the favourites page asks `/api/recipes?ids=1,2,3` for the recipe summaries. This keeps all recipe fetching in one server-only file (`lib/recipes.ts`).

## Build output

Fill this in from your own `npm run build`:

| Route | Symbol | Why |
| --- | --- | --- |
| `/` | ○ Static | Fetched at build time and refreshed every hour |
| `/about` | ○ Static | No data needed |
| `/favourites` | ○ Static | Only the page shell is built |
| `/recipes` | ƒ Dynamic | Reads `searchParams` |
| `/recipes/[id]` | ● SSG | `generateStaticParams` for 30 recipes |
| `/meals/[type]` | ● SSG | `generateStaticParams` for 5 meal types |
| `/tags/[tag]` | ƒ Dynamic | No `generateStaticParams` |
| `/api/recipes`, `/api/recipes/random` | ƒ Dynamic | Route Handlers |

**First-load JS for `/recipes/[id]`:** _write your number here_. It is small because the recipe is rendered as HTML on the server, and only the favourite button, servings calculator and nav links ship JavaScript. A client-only React app would send the whole page's code and render an empty page first.

**With JavaScript turned off:** home, recipes, search, pagination, recipe pages, tag and meal pages and About still work. The heart button, servings calculator, Favourites page and "Surprise me" need JavaScript.

## Design

Colours come from the Rwandan flag (sky blue, sun yellow, green), with chili red for favourites and hard recipes. Headings use Bricolage Grotesque and body text uses Figtree. All colours are defined in `src/app/globals.css`, so changing one there updates the whole site.

## Deploy

1. Push the project to GitHub as `igikoni-next`.
2. Import the repository at [vercel.com/new](https://vercel.com/new). Next.js is detected automatically.
3. Optional: set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings to your live address, so the sitemap and share previews use the right domain.

- **Author:** ZANINKA Neema
