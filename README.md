# Joyora website

Next.js 16 + Tailwind CSS 4 + three.js showcase site for Joyora. Every product links to Meesho, where people order.

## Run it on your computer

```bash
npm install
npm run dev      # open http://localhost:3000
```

## Things to fill in

| What | Where |
|---|---|
| Meesho link for each product, photos, prices | `src/lib/products.ts` |
| Your Meesho shop link, WhatsApp, email, Instagram, domain | `src/lib/site.ts` |
| Product photos | put them in `public/products/` and write the path in `products.ts` |

- A product with no Meesho link opens a Meesho search for "Joyora" until you add it.
- A product with no photo shows its 3D render from `public/products/render-*.webp` and a small "3D illustration" note.
- Five of your Meesho catalogs aren't on the site yet (IDs listed at the top of `products.ts`). Add them by copying an existing product block.
- Anything left empty (email, WhatsApp, Instagram, price) is hidden automatically.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo. Framework is detected as Next.js; keep the defaults.
3. In **Settings → Environment Variables** add `NEXT_PUBLIC_SITE_URL` = your domain, e.g. `https://joyora.in` (used for the sitemap, canonical links and share previews).
4. Connect your domain in **Settings → Domains**.

After deploying, add the site to Google Search Console and submit `https://your-domain/sitemap.xml`.

## SEO built in

- Titles, descriptions and canonical links on every page
- `sitemap.xml`, `robots.txt`, share image (`/opengraph-image`), app manifest
- Structured data: Organization, Product, BreadcrumbList, ItemList, FAQPage
- `/llms.txt` summary so AI assistants can describe and cite Joyora
- Static pages, self-hosted fonts, no tracking scripts

## 3D

- `src/three/joyora3d.ts` has the live scenes: the lantern sky on the home page and the curtain-lights window.
- They load after the page, only while on screen, with a lighter version on phones. People with "reduce motion" turned on, or phones without WebGL, see the still images in `public/hero-poster*.webp` instead.

## Logo

`public/logo-light.svg` (for dark backgrounds), `public/logo-dark.svg` (for light backgrounds), `public/mark.svg` (lantern only) and `public/icon.svg` (app icon). The wordmark is outlined, so it needs no font.
