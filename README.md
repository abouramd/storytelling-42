# 42, a school with no teachers

![The opening: 57 lights, one per campus, forming a 42](docs/cover.png)

A single-page, scroll-driven story about the 42 Network. Next.js, Tailwind, Motion and Lenis.

    npm install
    npm run dev

All copy and figures live in `lib/data.ts`, with the pages they came from under `sources`. Campuses need
`lat` and `lon`: the opening draws one light per campus, so adding a row there adds a dot to the "42" and the map.

`lib/land.ts` is a land mask sampled from Natural Earth. Nothing regenerates it.

## Deploying

Import the repo in Vercel, or run `vercel --prod`. No environment variables are needed. Social previews and the
sitemap use the production domain Vercel provides.

An independent tribute, not an official 42 website.
