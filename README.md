# Mohamed Omar Mohsen — Portfolio (Next.js + Tailwind)

## Run
```
npm install
npm run dev      # dev
npm run build && npm start
```
Set `NEXT_PUBLIC_SITE_URL` (e.g. https://your-domain.com) in Vercel → used by canonical, sitemap, Open Graph, JSON-LD.

## Content = ONE file
Everything (texts, links, WhatsApp number, stats, brands, folders, gallery images, process steps…) is in `src/data/site.js`.
The site reads it only through `getContent()` in `src/lib/content.js` — later, a dashboard just has to make that function read from Firestore (falling back to the file).

### Add folder images
In `WORK.items[n].images` add `{ src: "/images/pearl-1.webp", alt: "…" }` (put files in `public/images/`, or use a CDN https URL).
The first 3 peek out of the folder, all of them open in the gallery (arrows / keyboard ← →).

### Brands
`BRANDS.items`: `{ name, logo, shape }`. `logo` = image path (shown instead of the placeholder mark). Empty name + no logo = hidden.

## Performance / SEO notes
- Hero height = `100svh − nav`; all sizes scale with `svh`, so nothing drops below the fold.
- Animations are CSS only (transform/opacity); scroll reveals use IntersectionObserver; reduced-motion respected.
- Fonts self-hosted (`next/font/local`), hero photo via `next/image` with priority.
- Metadata, Open Graph, JSON-LD (Person/WebSite/ProfessionalService), sitemap, robots, manifest, `/llms.txt`.
