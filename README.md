# Suraj Blog

Personal engineering and design blog for **Suraj Blog** ([blog.iamsuraj.me](https://blog.iamsuraj.me)), built with Next.js 16, React 19, Tailwind CSS v4, and `shadcn/ui`.

## Features

- **Single-File Content Config:** Update site metadata, hero copy, rotating keywords, categories, and posts in `config/blog.ts`.
- **Responsive 4-Column Editorial Grid:** Individual bordered cards with inset hover fills, color-coded category badges, and section-level scroll reveals.
- **Dark & Light Themes:** Dark mode by default with `d` keyboard shortcut and navbar theme toggle.
- **SEO, GEO & AEO Ready:** Per-page metadata, `Blog` / `BlogPosting` / `BreadcrumbList` JSON-LD, `/robots.txt` (allowing search and AI crawlers), `/sitemap.xml`, `/llms.txt`, and `/llms-full.txt`.

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `bun run dev` — Start local development server
- `bun run build` — Build for production
- `bun run typecheck` — Run TypeScript type checks (`tsc --noEmit`)
- `bun run lint` — Run ESLint

## Environment Variables

Set `NEXT_PUBLIC_SITE_URL` if deploying to a custom domain (defaults to `https://blog.iamsuraj.me`).

## License

[MIT](./LICENSE)
