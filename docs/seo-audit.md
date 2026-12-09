# Portfolio SEO audit

The production build contains **16 indexable English pages** for `https://lova.is-a.dev`, comprising the homepage, a project directory and 14 project detail pages. Deployment and Search Console submission are pending.

## Initial findings

- The project uses Next.js 16.5.1 and the App Router. The homepage is prerendered, with client-side mode switching, galleries, form handling and animation. Both Dev and ML content are present in its server HTML. The contact API is a separate POST route.
- The correct production origin, English document language, Google verification file, native sitemap, robots file and generated sharing images already existed. The sitemap listed only the homepage. Projects had no permanent internal URLs.
- The metadata and sharing image spelled Lovatiana as “Lovtiana.” The keyword field repeated variants of the author’s name. Both mode panels emitted an H1, the skills section relied on icons, and portfolio content had no structured data.
- Gallery images used generic alternatives. The leading image of every gallery loaded eagerly even though the galleries sit below the hero. The web gallery also declared a common 600 × 400 intrinsic size for screenshots with several different aspect ratios.
- The hero is server-rendered text over a decorative Canvas 2D landscape. It already uses system fonts, capped particle density and frame rates, and handles offscreen, inactive-tab and reduced-motion states. Vercel Speed Insights was already present.

## Implementation

| Area | Changes |
| --- | --- |
| Metadata and identity | Centralized the production origin, professional name and existing profile URLs. Added a title template, unique descriptions, page-level canonicals, indexing directives, Open Graph and Twitter cards. Professional positioning, Madagascar and remote opportunities now appear in visible copy. The full name is consistent with the existing professional profile. [LinkedIn profile](https://mg.linkedin.com/in/lovatiana-rabarijaona) |
| Crawl paths | Added a linked project directory, descriptive links on homepage cards, breadcrumbs, related projects and a return path to Contact. The sitemap derives from the catalogue. Each project has one URL, including Lumos, which appears in both modes. The existing ML query URL continues to work and canonicalizes to the homepage. |
| Crawl controls | Public pages and their rendering assets are crawlable. Robots excludes the API. The API, novelty redirect and verification file carry a configured `X-Robots-Tag: noindex` header. Unknown pages return HTTP 404. The Google verification file retains its original contents. |
| Structured data | The homepage connects `ProfilePage`, `Person` and `WebSite`. The directory supplies a `CollectionPage` with an ordered `ItemList`. Each project connects a `WebPage` with `SoftwareSourceCode`, its author, technologies and any published source links. All entity and image URLs are absolute. |
| Content and accessibility | Each page has one primary heading. Education, skills and project sections use descriptive headings. Each project explains its problem and implementation, and 39 gallery images have individual descriptions. Added keyboard access to gallery rotation and real links for technology documentation. English is the only content language, so language alternates are omitted. |
| Delivery and performance | Project pages are prerendered and use the same Dev/ML navigation as the homepage. Breadcrumbs preserve the selected mode and expose canonical URLs through `BreadcrumbList`. Below-the-fold screenshots lazy-load through Next Image. The gallery preloads its lead cover and reserves space while switching images. The 14 social JPEGs measure 1200 × 630 and total 692 KiB. The canvas groups dots by color to reduce drawing-state changes while keeping their positions, colors, opacity and motion. |

## Public routes

| Development and connected devices | Machine learning and data science |
| --- | --- |
| `/projects/cards-tor` | `/projects/credit-scoring` |
| `/projects/video-game-sales-analytics` | `/projects/cifar-image-classification` |
| `/projects/phase-android-schedule` | `/projects/financial-health-prediction` |
| `/projects/ta-lenta` | `/projects/frog-species-prediction` |
| `/projects/rahona-cloud-gaming` | `/projects/gpt-2-malagasy-fine-tuning` |
| `/projects/whatapp-messaging` | `/projects/local-rag-agent` |
| `/projects/doquest` | |
| `/projects/lumos` (shared with ML) | |

The new directory lives at `/projects`. CIFAR, the frog biodiversity challenge and GPT-2 Malagasy had no active repository URLs in the catalogue. Their project pages publish the available technical descriptions and omit the source link.

## Files

| Area | Files created or modified |
| --- | --- |
| Routes and metadata | `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/opengraph-image.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `next.config.ts`. The existing Twitter image route reuses the updated Open Graph renderer. |
| Identity, project data and previews | `const/profile.ts`, `const/works.ts`, `const/tech.ts`, `utils/seo.ts`, `components/StructuredData.tsx`, and the 14 JPEGs in `public/images/project-covers/`. |
| Homepage and navigation | `components/About.tsx`, `components/Contact.tsx`, `components/Tech.tsx`, `components/Work.tsx`, `components/FirstPage.tsx`, `components/HashSync.tsx`, `context/PortfolioMode.tsx`. |
| Hero | `components/FirstPage/HeroTitle.tsx` replaces `components/ui/text-hover-effect.tsx` and retains its pointer interaction. Also updated `components/FirstPage/Hero.module.css`, `components/FirstPage/glitchSvg/Glitch.tsx` and `components/FirstPage/terrain.ts`. |
| Galleries and skills | `components/Work/WorkCard.tsx`, `components/Work/WorkImages.tsx`, `components/Work/PhoneImages.tsx`, `components/Work/useImageStack.ts`, `components/ui/TechImage.tsx`, `components/ui/infinite-moving-items.tsx`. |
| Maintenance | `README.md`, `package.json`, `scripts/check-seo.mjs` and this report. No new package dependencies. |

## Validation

- ESLint, TypeScript and production prerendering passed. The default Turbopack build could not bind a local worker port in this sandbox. An isolated production Webpack build used worker threads and the installed TypeScript compiler API. The repository retains its deployment build configuration.
- The production request handler returned 200 for every canonical page, the ML query URL, sitemap, robots and both generated social images. Unknown project and site URLs returned 404 with `noindex`. A GET on the POST-only contact endpoint returned 405.
- Parsed the emitted HTML, sitemap XML and JSON-LD. Checked all 16 titles, descriptions, canonicals, H1s, language declarations and social images. Checked structured-data references, repository link presence, related links, local images, section fragments and directory membership against the project catalogue. The reusable check runs with `npm run check:seo` after a build.
- Tested gallery reordering, cross-mode anchor navigation and contact form success/error states with local fixtures. The form test used a stubbed request. Compared canvas output at six times on desktop and mobile, including the opening ripple. For the sampled desktop scene, both implementations drew the same 11,190 settled dots. Color assignments per frame fell from 86 to 8. Pause, resume and reduced-motion checks passed.
- The live domain and PageSpeed endpoint could not be reached from this environment, and the sandbox blocked launching a browser. Live crawl status, visual browser checks and field LCP, INP and CLS still need post-deployment verification.

## After deployment

1. Open the `https://lova.is-a.dev/` URL-prefix property and confirm ownership using the existing HTML verification file. [Ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Submit `https://lova.is-a.dev/sitemap.xml` in **Sitemaps** and confirm Google reads the 16 canonical URLs. [Google’s sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. Use **URL Inspection** on the homepage, directory and a representative project such as `/projects/local-rag-agent`. Test the live URL, check the rendered content and request indexing. Once crawled, compare Google’s selected canonical with the declared URL. [URL Inspection](https://support.google.com/webmasters/answer/9012289)
4. Review **Page indexing** and **Performance** as Google processes the pages. Check real-user LCP, INP and CLS in **Core Web Vitals** and the existing Speed Insights dashboard as field data becomes available. [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520)
