# Catchlight

A Next.js digital marketing studio site for **Catchlight** — SEO, ads, lead generation, and the rest of the digital mix.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- RizzUI
- Ant Design 5 (proposal wizard, package table, FAQ)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Forms

Proposal (`/proposal`) posts to `/api/leads`. Contact and newsletter post to `/api/contact`. Submissions append to `data/leads.json` (gitignored). Copy `data/leads.example.json` if you need a starter file.

Set `NEXT_PUBLIC_SITE_URL` for sitemap and metadata in production.
