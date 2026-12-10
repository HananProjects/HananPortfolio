# hananhussain.com

My portfolio: write-ups of the production AI, cloud and full-stack work I've shipped for real businesses.

**Live:** [hananhussain.com](https://hananhussain.com)

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS v4
- Framer Motion for scroll reveals and text animation, Lenis for smooth scrolling
- Deployed on Vercel

## How it's organised

- `src/lib/projects.ts` holds all project content in one typed data file. Each project page under `src/app/projects/[slug]` is generated from it, so adding a project doesn't mean touching components.
- `src/lib/site.ts` holds profile and contact details.
- `src/components/sections/` contains the page sections: Hero, Work, Services, About, Archive, Contact.
- `src/components/ui/` contains the shared motion primitives (animated text, fade-in, smooth scroll).

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```
