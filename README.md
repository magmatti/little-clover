# Little Clover

Website for a local florist shop.

It is a static site built with [Astro](https://astro.build), TypeScript and plain CSS, available in Polish and English.

## Pages overview

- Home (`/`, `/en`) - offer, selected work, Google rating and location
- Services (`/uslugi`, `/en/services`) - what the shop does
- Gallery (`/galeria`, `/en/gallery`) - photos with category filters and a full-screen viewer
- Contact (`/kontakt`, `/en/contact`) - opening hours, map, contact and other details

## Set up the project

Install [Node.js](https://nodejs.org) 24, then from the project root:

```bash
npm install
```

## Run project

Start the local dev server at `http://localhost:4321`:

```bash
npm run dev
```

Build the site into `dist/` and preview it:

```bash
npm run build
npm run preview
```

## Check the code

GitHub runs the first two commands and the build on every pull request to `main`.

```bash
npm run lint
npm run check
npm run format
```

## Important files

- `src/i18n/` - Polish and English texts
- `src/data/shop.ts` - phone, address, opening hours and bank details
- `src/data/gallery.ts` - gallery photos, shown in the order of the list
- `src/styles/global.css` - colours, fonts and text sizes
