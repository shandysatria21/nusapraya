# Nusapraya website (redesign)

Static HTML/CSS. Upload everything in this folder to the root of www.nusapraya.com.

## Image files needed in /img
Rename the old files like this (no spaces, lowercase), then convert to WebP later if you want faster loading:

| Old name | New name |
|---|---|
| logo no bg.png | logo.png |
| activated carbon.png | activated-carbon.png |
| raw coconut shell.png | raw-coconut-shell.png |
| image.png (coconut category) | coconut.png |
| hero-banner.jpg, spices.png, csc.png, briquettes.png, copra.png, cocopeat.png, clove.png, nutmeg.png, mace.png, tamarind.png, cinnamon.png | keep the same |

Delete the old `product-detail.html` and old `css/style.css`. Each product now has its own page (for example `coconut-shell-charcoal.html`).

## Before launch
1. Replace the NIB and NPWP numbers in about.html (marked with a TODO comment) with the real ones.
2. Add an `og-image.jpg` (1200x630) and point `og:image` to it for nicer link previews.
3. Add your real social profiles (LinkedIn, Alibaba, etc.) as `sameAs` in the Organization JSON-LD.
4. Submit `sitemap.xml` in Google Search Console and create a Google Business Profile for the Bandung office.
5. Keep the company name, address and phone identical on every directory listing.

## SEO / AEO / GEO included
- Unique title, description, canonical and Open Graph on every page.
- JSON-LD: Organization/LocalBusiness, WebSite, AboutPage, ContactPage, CollectionPage + ItemList, Product (with specs as properties), BreadcrumbList, FAQPage.
- Static product pages with specs in plain HTML tables (readable by crawlers and AI).
- Visible FAQ sections (site-wide on products.html, product-specific on each product page) that match the FAQPage schema.
- sitemap.xml, robots.txt, llms.txt.
- Accessibility and performance basics: skip link, focus styles, alt text, lazy loading, width/height on images, font preconnect.
