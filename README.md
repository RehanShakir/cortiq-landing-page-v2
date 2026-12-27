# Cortiq AI showcase page

A single page that shows what Cortiq AI does: a recording of the product, the three steps from a link to a script, and what it is built with. Next.js 15 and Tailwind CSS 4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

The page is `src/app/page.tsx`. The recording is `public/demo.mp4`, cut from the original launch video.

The app itself runs at https://cortiq-app.vercel.app, and its source is not in this repository. Links to the earlier demo at `/demo` are sent to the product page, https://cortiq-landing-eta.vercel.app.

`landing-page/` is a separate app: Cortiq's own product page, with its own dependencies and its own Vercel project. See its README.
