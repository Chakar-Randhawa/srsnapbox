# SRSnapBox

Free PDF tools that run 100% in the browser. Next.js (App Router) static export, Tailwind, pdf-lib, pdf.js.

## Run locally
    npm install        # also copies the pdf.js worker, fonts and cmaps into public/
    npm run test:ops   # Node tests for the PDF logic
    npm run test:image # Node tests for EXIF, palette, ICO, Wi-Fi QR and colour maths
    npm run count:words # checks every tool page has 1000+ words
    npm run test:render # renders the first screen of every tool on the server (catches load-time crashes)
    npm run dev        # http://localhost:3000
    npm run build      # static site in ./out

## Deploy (Vercel or Netlify)
Push to GitHub, import the repo. Build command `npm run build`, output directory `out`.
Set these environment variables (Settings > Environment Variables):
- NEXT_PUBLIC_SITE_URL      e.g. https://yourdomain.com (used by sitemap, canonical URLs)
- NEXT_PUBLIC_CONTACT_EMAIL a real mailbox on your domain (shown on Contact and Privacy pages)
- NEXT_PUBLIC_ADSENSE_CLIENT / NEXT_PUBLIC_ADSENSE_SLOT  leave EMPTY until AdSense approves you

## Add a new tool (the daily routine)
1. Create src/tools/<pdf|image>/<slug>/ with Tool.jsx (client component), meta.js (title, short, description, keywords, sections, faq) and more.js (extra sections and FAQs).
2. Add the tool to the map in src/components/ToolLoader.jsx (key: category/slug) and to src/tools/registry.js.
   A new category = a new entry in `categories` in registry.js; routes /<category>/ and /<category>/<slug>/ are generated automatically.
3. Sitemap, search, tool pages and related links update automatically.
Put pure PDF logic in src/lib/pdf/ops.js and cover it in scripts/test-ops.mjs.

## Before applying to AdSense
- Replace hello@srsnapbox.com with a real inbox.
- Add a Google-certified consent banner (CMP) for EEA/UK visitors.
- After approval, add public/ads.txt with the line Google gives you.
- Do NOT set COOP/COEP headers site-wide; they block ads.

## Design system
- Fonts are self-hosted through @fontsource-variable (Bricolage Grotesque for headings, Instrument Sans for the interface, Source Serif 4 for articles). No Google Fonts requests.
- Each category has a colour theme: add `.theme-<category-key>` with `--accent`, `--accent-dark`, `--accent-soft` (RGB triplets) in src/app/globals.css. Every tool inside that category picks it up automatically.
- Navigation, footer, mega menu and search palette (Ctrl/Cmd+K) are generated from src/tools/registry.js, so a new tool or category appears everywhere by itself.
- Motion respects `prefers-reduced-motion`.
- public/og.png is the social sharing image.
