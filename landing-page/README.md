# Cortiq landing page

The product page for Cortiq AI, an AI scriptwriting tool for short-form video.
It is a separate Next.js app from the showcase page in the root of this
repository, with its own dependencies and its own Vercel project.

## Run it

```bash
cd landing-page
npm install
npm run dev
```

## What is where

- `src/app/page.tsx`: the page and its smooth scrolling (Lenis)
- `src/components/`: one file per section, animated with Framer Motion
- `src/constants/index.ts`: the links to the live demo and to rehanshakir.com
- `tailwind.config.ts`: colours, shadows and type sizes
- `public/launch.mp4`: the launch video, shortened and compressed

## Earlier version

The first version of this page, with its original text and all its sections, is
at commit `2edc707`.
