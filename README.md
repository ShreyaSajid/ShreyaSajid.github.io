# shreyasajid.github.io

Personal research site of Shreya Sajid, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- Static HTML and CSS. The only JavaScript is two tiny inline scripts: the theme toggle and the BibTeX copy button. Everything works with JS off.
- Content (papers, projects, news) lives in Markdown files under `src/content/`. Personal details live in `src/data/`.
- Colors, type and spacing are all in **`src/styles/tokens.css`**.

Open placeholders are listed in [`TODO.md`](TODO.md).

---

## Run it locally

Requires Node.js 22.23+ or 24 (CI uses Node 24).

```bash
npm install
npm run dev        # http://localhost:4321
```

Other scripts:

| command             | what it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run build`     | builds the static site into `dist/`                |
| `npm run preview`   | serves `dist/` locally                             |
| `npm run check`     | type-checks `.astro`/`.ts` files                   |
| `npm run linkcheck` | crawls `dist/` for broken links (run after build)  |

---

## Project layout

```
src/
  content/
    research/      one .md per paper    → /research/<file-name>/
    projects/      one .md per project  → "other projects" cards
    news/          one .md per news item
    blog/          one .md/.mdx per post → /blog/<file-name>/
  data/
    profile.ts     name, role, intro bio, links, footer one-liners
    experience.ts  work + teaching timeline
    education.ts   degrees
  styles/
    tokens.css     colors (light + dark), type scale, spacing  ← re-theme here
    global.css     base styles
  components/      Hero (intro), ResearchCard, ProjectCard, Timeline, Footer, ...
  layouts/Base.astro   <head> (SEO, Open Graph), nav, footer
  pages/           index, news, cv, 404, research/[slug], blog/index, blog/[slug]
public/            served as-is: favicon, og.png, robots.txt, images/, cv/
scripts/           make-assets.mjs + og.html (regenerate og.png and icons)
```

Any value that starts with `<TODO` (for example `code: '<TODO>'` or `scholar: '<TODO: SCHOLAR_URL>'`) counts as "not set" and is **hidden on the site**, so placeholders never show up as broken links.

---

## Quality checks

The site was checked with:

- `npm run build` (no warnings) and `npm run check` (0 errors, 0 warnings)
- `npm run linkcheck` (no broken links)
- Lighthouse, mobile and desktop, on `/`, `/research/*`, `/cv/` and `/news/`: 96–100 performance, 100 accessibility, 100 best practices, 100 SEO
- Layouts at 375, 768 and 1280 px, in light and dark themes

Design credit: inspired by the feel of minimal designer portfolios. All code, graphics and copy are original.
