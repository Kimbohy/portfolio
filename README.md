# Portfolio Website

A modern, interactive portfolio built with Next.js 16 (App Router): smooth animations, a Dev / ML mode switch and a responsive design.

## Features

- **Dev / ML modes**: two portfolios in one page, switchable with a toggle and shareable through `?mode=ml`
- **Animated UI**: animations powered by [Motion](https://motion.dev)
- **Contact Form**: validated API route + Nodemailer (Gmail SMTP), honeypot anti-spam
- **Tech Showcase** and **Work Portfolio** with image galleries
- **SEO**: a project directory at `/projects`, prerendered project pages, per-page social cards, structured data, `robots.txt` and `sitemap.xml`

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack) / React 19
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS 4
- **Animations**: Motion
- **URL state**: nuqs
- **Validation**: Zod
- **Email**: Nodemailer
- **Analytics**: Vercel Analytics & Speed Insights, Microsoft Clarity
- **Tooling**: ESLint 10 (flat config), pnpm 12, Node.js 24 LTS

## Getting Started

### Prerequisites

- Node.js 24 LTS (22.13+ also works) — see `.nvmrc`
- pnpm 12 (`corepack enable`)

### Installation

```bash
git clone https://github.com/Kimbohy/portfolio.git
cd portfolio
cp .env.example .env.local   # then fill in the values
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command          | Description                 |
| ---------------- | --------------------------- |
| `pnpm dev`       | Development server          |
| `pnpm build`     | Production build            |
| `pnpm start`     | Run the production build    |
| `pnpm lint`      | ESLint                      |
| `pnpm typecheck` | TypeScript (`tsc --noEmit`) |
| `pnpm check:seo` | Validate SEO output after `pnpm build` |
| `pnpm test:e2e` | Run browser regressions against the production build |

For the browser suite, run `pnpm exec playwright install chromium` once, then `pnpm build` and `pnpm test:e2e`. The suite starts a local server and uses simulated email delivery. Visual baselines cover both themes on desktop and phone in Chromium on Linux.

### Environment variables

See `.env.example`. `EMAIL_USER` / `EMAIL_PASSWORD` must be a Gmail address and an
[App Password](https://myaccount.google.com/apppasswords), never your account password.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/send-email/    # Contact form API route
│   ├── layout.tsx         # Root layout, metadata, providers
│   ├── page.tsx           # Main page (Server Component)
│   └── opengraph-image.tsx
├── components/
│   ├── PortfolioSections.tsx   # Sections of one mode (rendered for dev AND ml)
│   ├── ModeScene.tsx           # Dev/ML transition wrapper
│   ├── HashSync.tsx            # #anchor <-> mode handling
│   ├── FirstPage/  Work/  Contact/  ui/
├── context/PortfolioMode.tsx   # Mode state (+ URL sync with nuqs)
├── const/                      # Projects, tech list
├── public/                     # Static assets
└── utils/                      # Utilities (cn, email template, ...)
```

## License

This project is open source and available under the MIT License.

## Publishing a project

Add the project to `const/works.ts` with a stable slug, its implementation details, descriptive screenshot text and related project slugs. The detail gallery includes every image in `images` and any `additionalImages` reserved for the detail page. Supply a 1200 × 630 JPEG at `public/images/project-covers/<slug>.jpg` for the first preview, directory thumbnail and social cards. Only publish repository links that the project actually shares.

The project directory, detail routes and sitemap use this catalogue at build time. Projects appearing in both portfolio modes share one URL. The production origin and public profile links are in `const/profile.ts`. Keep the Google verification file in `public/` when deploying.
