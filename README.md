# Jj Mcdal Nabong | Portfolio

Personal portfolio of Jj Mcdal Nabong, a Computer Science graduate (University of Caloocan City, 2026) and full-stack developer.

**Live site:** https://portfolio-jjmcdal.vercel.app

## What's inside

- Floating pill navigation with a Ctrl/Cmd + K command palette
- Light and dark theme, saved per browser
- Experience, education, and certifications
- Filterable tech stack and project cards
- GitHub contributions graph (2024-2026), fetched on the server and cached
- Developer journey page at `/journey`

## Tech stack

- Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript (strict)
- Plain CSS with CSS variables (no CSS framework)
- ESLint 9 with `eslint-config-next`
- Deployed on Vercel

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint     # ESLint
npm run build    # production build
npm run start    # serve the production build
```

## Editing content

Text and lists (contacts, certifications, tech stack, projects, journey) live in `lib/data.ts`. Edit the data there instead of inside the components.

## Project structure

```
app/          routes (home, /journey) and global CSS
components/   Chrome (nav + palette), Stack, Projects, GithubContributions, etc.
lib/data.ts   all site content
public/       images, project screenshots, resume PDF
```