# Deepak C K — Portfolio 2026

Static HTML, CSS and JavaScript. The portfolio, services and Sanchara case study are ready to serve without a deployment build.

- `index.html` — portfolio and shared page shell
- `css/styles.css` — design tokens (dark + light themes at the top), layout, components, responsive rules
- `js/main.js` — interactions: theme toggle, smooth scroll, GSAP scroll effects, JARVIS loader, cursor, contact form
- `js/vendor/` — GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13 (bundled locally)
- `images/` — optimized WebP assets (`p-*.webp` = project logos)

Device support
- Desktop / laptop / tablet / phone: full experience.
- Screens under 300px wide (smartwatches, KaiOS keypad phones), browsers without IntersectionObserver or CSS Grid,
  and data-saver mode run in "lite" mode: no loader, smooth scroll or heavy animation, and the animation libraries are not downloaded.

SEO
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, canonical URL and JSON-LD (Person, ProfilePage, WebSite, projects) live at https://www.deepak-ck.in/.
- `images/og-image.png` is the 1200×630 share preview.
- Fonts are self-hosted in `fonts/` (Latin subsets of Geist, Geist Mono and Instrument Serif, SIL OFL). `vercel.json` sets long cache headers.
- The canonical address is https://www.deepak-ck.in/ (the bare domain redirects there).
- The homepage opens immediately. Append `?motion` to preview the full loader and intro. Reduced motion and data saver still take precedence.

## Local preview and editing

Run `python -m http.server 8000 --bind 127.0.0.1` in this folder. Open [the portfolio](http://127.0.0.1:8000/) or [Services](http://127.0.0.1:8000/services/).

- Edit `scripts/business-data.mjs` for the six services, process, demo features and screenshot captions. The demos are independent concepts. Roamwild previews a sample enquiry and Malabar Table uses a browser-local dashboard.
- Run `node scripts/business.mjs` after changing this data, the templates, or shared navigation, metadata or contact markup. It updates the marked business block in `index.html` and regenerates `services/index.html` with crawlable HTML and structured data. Keep both HTML files with the source.
- `css/business.css` extends the existing theme. `js/gallery.js` handles the native dialogs, keyboard navigation and in-place screenshot viewing. Additional screenshots stay in inert templates until selected.
- `images/showcases/` contains local WebP captures of the deployed demos at 1920 × 1080 and 390 × 844. `images/og-services.jpg` is the Services sharing preview.

Check both themes, the mobile menu, gallery arrows and Escape, and the contact links on the portfolio and services pages. Use `?motion` when testing animations in automated browsers. Avoid sending real form enquiries during testing.

Deploy: push to GitHub and import in Vercel (framework preset: Other).

Both contact forms use `js/main.js` to post `{ name, email, message, submissionId }` to `https://api.deepak-ck.in/api/contact/mail`. On localhost or 127.0.0.1 the endpoint is `http://127.0.0.1:8080/api/contact/mail`. Start the separate Portfolio-Backend API and allow the local preview origin for development. A successful response confirms SQLite storage. Gmail notifications run separately on the VPS. Keep all mail credentials on the backend.

## Search readiness

Run `node scripts/business.mjs` and then `python scripts/check_search.py` before release. After a release, run `python scripts/check_search.py --live` to compare the public pages with the expected sitemap, canonical URLs, crawler permissions, social previews and structured data. These checks do not query search engine indexes.

Keep the service questions in `scripts/business-data.mjs` accurate when reviewing generated copy. Check demo functionality against the deployed examples and keep prototype limitations visible. Update the sitemap modification dates for substantive page changes. The internal client toolkit stays outside the sitemap with noindex.

After deployment, check both URLs in Google Search Console and Bing Webmaster Tools. Compare indexed URLs and selected canonicals with the sitemap. Monitor search queries, clicks and mobile Core Web Vitals separately from local browser tests.
