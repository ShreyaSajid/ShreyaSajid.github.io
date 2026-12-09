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

## Add a paper

Create `src/content/research/my-paper.md`. The file name becomes the URL (`/research/my-paper/`).

```md
---
title: 'Full Paper Title: With Subtitle'
shortTitle: MyPaper            # shown on the card; defaults to title
authors:                       # in order; your name is highlighted automatically
  - Shreya Sajid
  - Co Author
venue: arXiv preprint          # full venue (used for Scholar + BibTeX)
venueShort: arXiv              # optional, shown on the card
status: accepted at ICASSP 2027  # optional
date: 2027-01-15
oneLiner: One sentence on what it does and why it matters.
arxiv: '2701.01234'            # just the id; PDF link is derived from it
pdf: '<TODO>'                  # optional explicit PDF (URL or /papers/x.pdf in public/)
code: https://github.com/ShreyaSajid/my-paper
doi: 10.1234/abcd              # optional
image: /images/research/my-paper.png  # optional key figure; replaces the token strip
imageAlt: Diagram of the method
featured: true                 # show on the home page
order: 1                       # lower = earlier among featured papers
# bibtex: |                    # optional: paste an exact entry to override the generated one
#   @inproceedings{...}
---

The abstract goes here, in normal Markdown.
```

If you don't paste a `bibtex` entry, one is generated from these fields. Each paper page also carries Google Scholar `citation_*` meta tags built from the same fields.

**Figures.** Put the full-resolution figure (PNG, JPG or PDF) in `figures-original/<paper-file-name>.<ext>` and run `node scripts/optimize-figures.mjs`. It writes web-sized copies to `public/images/research/`: a 2000 px version and a 1000 px version, which the site picks between automatically. PDFs are converted with `pdftocairo` from MiKTeX or poppler. Then set `image: /images/research/<name>.png` and a descriptive `imageAlt`. `figures-original/` is git-ignored, so the large originals stay on your machine. Until then, each card shows a "token strip": a decorative illustration of tokens being pruned across layers. It is seeded from the file name, so it looks the same on every build.

To recognise more spellings of your name in author lists, add them to `authorNames` in `src/data/profile.ts`.

## Add a news item

Create `src/content/news/2027-01-something.md`. The file name only needs to be unique; ordering comes from `date`.

```md
---
date: 2027-01-20
text: MyPaper accepted at ICASSP 2027.
link: /research/my-paper/      # optional, internal or external
---
```

The home page shows the latest 5. `/news/` shows everything, grouped by year.

## Add a blog post

Create `src/content/blog/my-post.mdx`. The file name becomes the URL (`/blog/my-post/`). Put its images in `public/images/blog/my-post/`.

```mdx
---
title: My post
description: One or two sentences for cards, search results and link previews.
date: 2027-01-15
thumbnail: /images/blog/my-post/thumbnail.webp   # optional; cards fall back to a token strip
thumbnailAlt: What the thumbnail shows
tags: [efficient AI]
draft: true                    # visible in `npm run dev`, left out of the build
---

import BlogFigure from '~/components/BlogFigure.astro';

Text in Markdown.

<BlogFigure src="/images/blog/my-post/fig.png" alt="What the figure shows" maxWidth="24rem">**Fig 1.** Caption, with a citation [[1]](#ref-1).</BlogFigure>
```

`BlogFigure` takes `maxWidth` (so small diagrams aren't blown up) and `wide` (lets a detailed figure break out of the text column). For numbered references, end the post with `<ol class="refs"><li id="ref-1">…</li></ol>` and cite with `[[1]](#ref-1)`; see `data-centric-compression.mdx`. The home page shows the two newest posts; `/blog/` lists them all.

## Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: My project
year: '2027'
oneLiner: What it is, in one or two sentences.
link: https://github.com/...   # optional; adds an ↗ and makes the card clickable
image: /images/projects/x.jpg  # optional photo; fills the card (cropped to 4:3)
imageAlt: What the photo shows
imagePosition: center 80%      # optional: which part stays in frame when cropped
order: 4
---
```

## Edit the intro, links or timeline

- `src/data/profile.ts`: role line, intro paragraphs (the bio at the top of the page; write links as `[text](https://…)`), tagline (used for search results and link previews), email, social links, and footer "currently / previously".
- `src/data/experience.ts` and `src/data/education.ts`: the timeline. It is no longer on the home page (your CV PDF covers it) and only appears on `/cv/` if the PDF is missing.

## Swap the photo and the CV

- **Photo:** replace `public/images/profile-new.jpeg`, then run `node scripts/make-assets.mjs` to remake `profile-web.jpg`, the 640 px-wide copy shown in the intro. It keeps the photo's own proportions, with no cropping.
- **CV:** replace `public/cv/ShreyaSajid_CV.pdf` (keep the file name). Every `cv` link opens the PDF directly, and `/cv/` forwards to it. If the file is ever removed, `/cv/` falls back to an HTML timeline. Keep private details like your phone number out of this PDF, because it is public.

## Change colors and fonts

Everything is in `src/styles/tokens.css`. Each color is written as `light-dark(<light>, <dark>)`. To change the accent, edit the two values of `--accent`. Keep contrast at 4.5:1 or above against `--bg` in both themes; [WebAIM's checker](https://webaim.org/resources/contrastchecker/) helps.

## Tune the background network

The faint moving network behind the intro lives in `src/components/NetworkBackground.astro`. Its color is `--net` in `tokens.css`, and the pulses use `--accent`. Density, speed, link distance, pulse rate and the clear zone around your text are set in the `CONFIG` object at the top of its script. It pauses when off-screen, is off on phones, and shows a still frame for visitors who prefer reduced motion. To remove it, delete `<NetworkBackground />` from `src/components/Hero.astro`.

## Regenerate the social preview image and icons

`public/og.png` (1200×630), `favicon.ico` and `apple-touch-icon.png` are committed static files. To change them, edit `scripts/og.html` or `public/favicon.svg`, then run:

```bash
node scripts/make-assets.mjs     # needs Chrome or Edge installed (or set CHROME_PATH)
```

CI never runs this script, so no fonts or browsers are needed there.

---

## Deploy to GitHub Pages

The workflow `.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages` on every push to `main`. You can also start it by hand from the Actions tab.

**One-time setup:**

1. Create a **public** repository named exactly **`ShreyaSajid.github.io`** on GitHub, with no README, so it starts empty.
2. Push this project to it:
   ```bash
   git remote add origin https://github.com/ShreyaSajid/ShreyaSajid.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. If the first run started before step 3 and failed, click **Re-run all jobs**.
5. The site goes live at **https://shreyasajid.github.io** after a minute or two.

After that, every push to `main` redeploys automatically.

**Using a different repo name?** If the repo is something like `portfolio`, the site is served from `https://shreyasajid.github.io/portfolio/`. Set `base: '/portfolio'` in `astro.config.mjs`. Internal links in the components are root-relative (`/cv/`), so they would also need the base prefix. Using `ShreyaSajid.github.io` avoids all of this.

## Add a custom domain later

1. Buy the domain, then at your DNS provider add:
   - for an apex domain (`shreyasajid.com`): four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus optionally `AAAA` records for `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`
   - for a subdomain (`www.shreyasajid.com`): one `CNAME` record pointing to `shreyasajid.github.io`
2. Create `public/CNAME` containing just the domain on one line (e.g. `shreyasajid.com`). Astro copies it into the build, so each deploy keeps the domain set.
3. Change `site` in `astro.config.mjs` to `https://shreyasajid.com`, and update the `Sitemap:` line in `public/robots.txt` and the URL in `scripts/og.html` (then rerun the asset script).
4. Push. Then in **Settings → Pages**, enter the domain under **Custom domain**. Tick **Enforce HTTPS** once the certificate is issued, which can take up to about an hour.

It's worth [verifying the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) in your GitHub account settings, so nobody else can claim it.

---

## Quality checks

The site was checked with:

- `npm run build` (no warnings) and `npm run check` (0 errors, 0 warnings)
- `npm run linkcheck` (no broken links)
- Lighthouse, mobile and desktop, on `/`, `/research/*`, `/cv/` and `/news/`: 96–100 performance, 100 accessibility, 100 best practices, 100 SEO
- Layouts at 375, 768 and 1280 px, in light and dark themes

Design credit: inspired by the feel of minimal designer portfolios. All code, graphics and copy are original.
