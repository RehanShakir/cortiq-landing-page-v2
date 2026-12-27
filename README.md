# Cortiq AI showcase page

A single page that shows what Cortiq AI does: a recording of the product, the three steps from a link to a script, and what it is built with. Next.js 15 and Tailwind CSS 4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

The page is `src/app/page.tsx`. The recording is `public/demo.mp4`, cut from the original launch video.

`public/demo` is the interactive demo at `/demo`: a compiled static export of the Cortiq AI web app with sample data. It has no backend, accounts or keys. Its source is not in this repository, so don't edit those files by hand.

`landing-page/` is a separate app: Cortiq's own product page, with its own dependencies and its own Vercel project. See its README.
