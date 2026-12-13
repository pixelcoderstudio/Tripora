# Tripora Travel

**Discover More. Travel Beautifully.**

A premium, frontend-only travel website template for **PixelCoderStudio at WEBMART**. Built with React, TypeScript, Vite, Tailwind CSS v4, React Router DOM, Framer Motion, Lucide icons, and React Datepicker.

The template runs entirely in the browser. There is no database, backend, authentication, payment processing, booking provider, paid API, or server-side application code.

## Quick Start

Use Node.js 22 LTS, or a Node version supported by Vite 7 (20.19+ or 22.12+).

1. Extract the project and open its root folder in a terminal.
2. Run `npm install` (or `npm ci` when using the included lockfile).
3. Run `npm run dev`.
4. Open the local URL printed by Vite, normally `http://localhost:5173`.

No environment variables, credentials, accounts, or API keys are required.

## Production Build

Run `npm run build` to create `dist/`. Run `npm run preview` to inspect that build locally. Deploy the **entire** `dist` directory, including `images/` and `icons/`, rather than the HTML file alone.

The provided Vite setup uses a single-file plugin to inline application JavaScript, styles, and font resources into `index.html`. Photography stays in the public image directory and is copied into `dist/`. Images below the first screen use lazy loading. No Google Fonts or stock-photo API requests are made at runtime.

## Pages And Routes

| Page                  | Route                 |
| --------------------- | --------------------- |
| Homepage              | `/`                   |
| Destination discovery | `/destinations`       |
| Destination details   | `/destinations/:slug` |
| Tour collection       | `/tours`              |
| Tour details          | `/tours/:slug`        |
| Demo booking          | `/booking/:slug`      |
| Travel experiences    | `/experiences`        |
| Our story             | `/about`              |
| Travel journal        | `/blog`               |
| Journal article       | `/blog/:slug`         |
| Contact               | `/contact`            |
| Questions and answers | `/faq`                |

Examples: `/destinations/bali`, `/tours/bali-escape`, `/booking/bali-escape`, and `/blog/the-art-of-slow-travel`. Unknown pages and unknown content IDs receive a designed recovery screen. `/booking` redirects to the journey collection so a tour can be selected first.

## Included Content

- 18 destinations, with seasons, budgets, weather examples, attractions, tips, and local experiences.
- 18 complete journeys, with day-by-day itineraries, inclusions, accommodation, and sample pricing.
- Three photographs in every destination and tour gallery, with fullscreen preview.
- Eight travel styles.
- 12 long-form journal articles, author profiles, and reading times.
- 18 searchable FAQs across six categories.
- Fictional company, team, and traveler-review content, clearly identified as demo material.
- Light and dark themes, local saved journeys, and a complete demo planner.

## Project Structure

| Path              | Purpose                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `src/App.tsx`     | Application entry, routing, page transitions, and providers                              |
| `src/main.tsx`    | React DOM entry point                                                                    |
| `src/index.css`   | Tailwind theme, brand tokens, component styles, and responsive rules                     |
| `src/components/` | Reusable cards, search, filters, gallery, forms, calculator, and UI                      |
| `src/layouts/`    | Shared navigation and footer                                                             |
| `src/pages/`      | All 12 page types, plus a recovery page                                                  |
| `src/data/`       | Editable destinations, journeys, experiences, articles, reviews, FAQs, and site settings |
| `src/hooks/`      | Theme, saved-trip state, URL filters, and page metadata                                  |
| `src/utils/`      | Date formatting, money formatting, and pure pricing calculations                         |
| `public/images/`  | Locally hosted photography and source credits                                            |
| `public/icons/`   | Editable SVG favicon                                                                     |
| `tests/`          | Browser, data, pricing, and accessibility checks                                         |

This edition uses `.tsx` and `.ts` rather than `.jsx` and `.js` for safer customization. All content remains ordinary editable JavaScript objects and arrays, with TypeScript checking their shape.

## Brand Customization

Edit `src/data/site.ts` for the brand name, tagline, navigation, sample contact details, office hours, studio attribution, and team profiles. The `Logo` component in `src/components/ui.tsx` renders the editable wordmark and compass. Replace it with your own SVG if preferred. Replace `public/icons/favicon.svg` for the browser icon.

Change the palette in `src/index.css`, starting with the `@theme` block and `:root` variables. The default colors are ocean `#123B50`, teal `#167C80`, sand `#E8D8BE`, cream `#FAF8F3`, white, and a restrained coral accent. Dark-theme overrides are in `:root[data-theme="dark"]`. Some photographic overlays and CTA button colors are deliberately fixed for image contrast; update those component rules when rebranding.

Typography is locally hosted. Font imports are in `src/App.tsx`; font-family tokens are in `src/index.css`. Install another Fontsource package and update both locations to replace Inter or Playfair Display.

Page-specific editorial copy is in the corresponding files in `src/pages/`; repeated travel records are kept in `src/data/`. Footer demo disclosures and legal preview dialogs are in `src/layouts/Footer.tsx`.

## Editing Travel Data

Edit `src/data/destinations.ts` to change city names, countries, continents, categories, introductions, best seasons, temperatures, trip length, sample budgets, attractions, experiences, and travel tips. Keep each `id` unique and URL-friendly, such as `new-york`.

Edit `src/data/galleries.ts` to replace the additional gallery photos and their descriptive alt text. Bali and Santorini use their local `extraImages` entries in `destinations.ts`. Place replacement images in `public/images/` and use `/images/your-photo.jpg` paths. Replace or extend `public/images/credits.json` when adding assets.

Journeys are constructed from destination records in `src/data/tours.ts`. Each destination has a sample journey with the ID `${destination.id}-escape`. Edit the journey names, duration configuration, group sizes, review examples, itineraries, and inclusion rules there. The starting price comes from the destination's `budget`; sample offers are controlled by `originalPrice` in the tour mapping. If adding or reordering destinations, review the corresponding tour-name and duration configuration, then run the data tests.

Edit `src/data/experiences.ts` and the category list in `src/data/site.ts` together to change travel styles. Category strings must match tour categories for filtering to work.

Edit article seeds in `src/data/blog.ts` for headlines, categories, introductions, unique chapters, authors, dates, and images. The mapper assembles the final section list and table of contents. FAQs and reviews have their own data files. No CMS connection is required.

## Interactive Features

Destination and tour filters are stored in URL search parameters, so a filtered collection can be bookmarked or shared. Destination discovery supports search, continent, country, category, and pagination. Tours add price, duration, offers, saved-only results, sorting, and grid/list views. The homepage search carries date and traveler preferences through the tour detail page into the demo planner.

Use a heart on any tour to save it. The navigation heart opens the saved-trip drawer. Only tour IDs and the selected theme are stored in localStorage under `tripora-saved` and `tripora-theme`. Invalid stored values are ignored; unavailable browser storage falls back to in-memory state. Clearing site data resets preferences.

Galleries support click, previous/next controls, left/right arrow keys, and Escape. Native dialogs contain keyboard focus. FAQ and itinerary accordions support keyboard activation. Testimonial controls, blog searches, category filters, pagination, and newsletter validation are functional.

Framer Motion provides hero reveals, page fades, scroll reveals, gallery transitions, hover movement, and animated counters. `MotionConfig reducedMotion="user"` and CSS reduced-motion rules respect operating-system preferences.

## Demo Booking Calculator

The planner has three stages: journey choices, traveler details, and an explicitly labeled demo confirmation. It validates future travel dates, required fields, email and telephone formats, consent, and group limits. A plaintext demo itinerary can be downloaded locally.

Pricing is centralized in `src/utils/pricing.ts`. Adult subtotal is adult count multiplied by the tour price. Children aged 2-11 cost 60% of the adult price, rounded to whole USD. A classic room is included; premium and suite upgrades cost a flat amount per booking. Airport transfers and photography are charged once per group. The hosted dinner is charged per traveler. Room and extra prices are editable in `src/data/site.ts`.

All displayed amounts are sample USD estimates. They are not quotations, verified availability, reservations, or payments. No card details are requested. Traveler data is kept only in React state and is not sent or saved to localStorage. Reloading the page clears it.

**To operate real bookings, connect your own booking and payment provider, verify availability server-side through that provider, and replace the demo confirmation with genuine provider responses. Do not expose secret credentials in client code. This integration is intentionally not included.**

## Contact And Newsletter

The contact form validates locally and displays a demo completion state. It does not send email. The newsletter also validates locally and explicitly states that no subscription is created. Connect your chosen form or email platform separately, using its documented, approved integration. Publish appropriate consent and privacy terms before collecting personal data.

The `.example` email domain and UK fictional telephone number are placeholders. Social links point to the platforms' homepages and are labeled as samples. Replace all of them before using the template for a live business.

## Accessibility And Metadata

The template includes semantic page landmarks, one page-level heading, accessible form labels, visible focus styles, a skip link, meaningful image text, keyboard-operable controls, live calculator updates, responsive layouts, and reduced-motion support. The theme toggle announces the destination theme. Native dialogs support keyboard focus containment and Escape.

Each route sets a unique document title and meta description through `src/hooks/useSEO.ts`. Base Open Graph values and the favicon are in `index.html`. This is a client-rendered SPA: social crawlers that do not execute JavaScript use the base metadata. For per-article social cards and stronger crawler support, add a static prerendering step suited to your deployment. No server rendering is included.

## Verification

- `npx tsc --noEmit` checks TypeScript.
- `npm run build` creates the production bundle.
- `npx playwright install --with-deps chromium` prepares the browser test environment.
- `npx playwright test` runs the included browser, data, pricing, and accessibility checks.
- `npx prettier --write "src/**/*.{ts,tsx,css}" index.html` formats source files.

The test suite covers all page types and dynamic records, local image files, filtering, saved-trip persistence, dark mode, keyboard galleries, date/traveler handoff, booking totals, validation, demo downloads, no-message contact behavior, journal sharing, accordions, mobile overflow, and recovery screens. Automated tests do not replace review with real assistive technologies and target devices before commercial release.

## Deploy To Vercel

1. Push the project to your Git provider and import it in Vercel.
2. Select the Vite preset, set the build command to `npm run build`, and set output to `dist`.
3. Use Node.js 22. No environment variables are needed.
4. Deploy. The included `vercel.json` routes application URLs to `index.html` while preserving image, icon, and asset paths.
5. Open a deep link such as `/tours/bali-escape` directly to verify the SPA rewrite.

## Deploy To Netlify

1. Import the Git repository into Netlify, or upload the contents of a locally built `dist` folder.
2. Use build command `npm run build` and publish directory `dist`.
3. The included `netlify.toml` selects Node.js 22 and configures the build.
4. `public/_redirects` is copied into the build and enables deep-link routing.
5. Verify an article or booking URL directly after deployment.

For another static host, configure a fallback from non-file routes to `/index.html`. This template assumes deployment at the domain root. Subdirectory deployment requires aligned Vite base and React Router basename settings, as well as updated absolute asset paths.

## Commercial Release Checklist

- Replace company, team, office, contact, social, and editorial demo content as appropriate.
- Verify travel information, prices, itinerary feasibility, and any marketing claims.
- Keep demo reviews labeled until replaced with permissioned, genuine customer reviews.
- Finalize `LICENSE.md` with your actual commercial license and have legal terms reviewed.
- Preserve dependency and font license notices, and review photo licenses for your intended use.
- Connect and test real booking, payment, enquiry, and newsletter services if required.
- Replace demo privacy and terms copy with policies matching your actual business and services.
- Update metadata, social preview imagery, accessibility details, and analytics consent before launch.

## Licensing And Credits

`LICENSE.md` is an editable commercial-license placeholder, not final legal advice. Third-party photos, fonts, and packages retain their own licenses. See `THIRD_PARTY_NOTICES.md` and `public/images/credits.json` for details. Pexels photography is incorporated into the designed template and is not offered for standalone resale.

**Tripora Travel - Designed by PixelCoderStudio at WEBMART.**
"# Tripora" 
