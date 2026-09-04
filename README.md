# Vireo Digital

A Next.js digital marketing studio site for **Vireo**. SEO, Meta and Google ads, social, lead generation, and the rest of the digital mix. Prices default to PKR.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- RizzUI
- Ant Design (proposal wizard, package table, FAQ)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Forms

Proposal (`/proposal`) posts to `/api/leads`. Contact and newsletter post to `/api/contact`. Both email the studio through Web3Forms.

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` for sitemap and metadata
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (and optionally `WEB3FORMS_ACCESS_KEY`) from the Web3Forms dashboard

On Vercel, add the same keys in Project Settings → Environment Variables. In local development without a key, submissions still append to `data/leads.json` (gitignored).
