# Wakefit storefront · Next.js frontend

Run with Node.js 22 or 24. From the directory containing package.json run

    npm ci
    npm run dev

Open http://localhost:3000. Run npm run build to regenerate dist/ from the Next.js static export. Run npm run check to type-check the project. The ZIP includes dist/ ready for a static web host. On Hostinger copy the contents of dist into public_html, including _next and assets. Serve at the domain root. For local static preview run the included preview.mjs with Node. Opening the HTML by double-clicking does not resolve root-relative assets.

## Reference screens

- /
- /mattress/
- /wardrobes/gingham-4-door-wardrobe-with-mirror-one-hanging-space/WWRB4DMH1GINGHAMCWR2/
- /login/?redirectUrl=%2Faccount%2Forders
- /all-products/

The reference was the desktop Living Made Easy campaign displayed on 15 December 2026. Its timer reaches zero on 18 December, India time. Different sessions can receive different banners, navigation, locations and catalogues. The responsive phone layout was tested at 390 px and is an adaptation.

## Files

- pages/ contains the Next.js Pages Router static paths and app entry.
- components/Shop.tsx contains the React UI, storefront components, overlays and browser state.
- data.ts, catalog.json and panels.json contain the product and navigation data.
- style.css and tailwind.config.js contain styling and breakpoints.
- public/assets contains local fonts and imagery. image-sources.json records source URLs. Brand names, trademarks and photography belong to their respective owners. Verify reuse rights before public use.

## Demo boundaries

This is an independent frontend reproduction. It has no Wakefit backend. Only the requested public screen types were targeted for detailed visual matching. Other pages and some overlays are simplified. Some subcategories lead to a shared listing. Some catalogue prices, feature descriptions, delivery dates, filters, user counts, offers, availability, ratings and variants are illustrative. The wardrobe model has 10 gallery images. Changing options updates the selected description and cart line, without live SKU lookup or pricing. Login, OTP, Google and email actions open a guest preview. No credentials are collected. No payments, real orders or outbound enquiries are sent. Cart, wishlist, optional delivery PIN, recent views and simulated orders use browser storage under wf-preview.
