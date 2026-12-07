# Placeholders to fill in

Values starting with `<TODO` are hidden on the site until you replace them, so nothing here produces a broken link in the meantime.

## Links (`src/data/profile.ts`)

- [ ] `links.scholar`: `'<TODO: SCHOLAR_URL>'` → your Google Scholar profile URL. Adds the **scholar** pill at the top of the page and a footer tile.
- [ ] `links.linkedin`: `'<TODO: LINKEDIN_URL>'` → your LinkedIn URL. Adds the **linkedin** pill and footer tile.
- [x] `links.github` is set to `https://github.com/ShreyaSajid`. Check it's right.

## Papers (`src/content/research/`)

- [ ] `audiotetris.md` → `code: '<TODO>'`: repo URL once public.
- [ ] `muting-tokens.md` → `code: '<TODO>'`: repo URL once public.
- [ ] `wind-forecasting.md`: **confirm title, author order and venue.** These were filled in from Crossref metadata for DOI 10.1080/15567036.2022.2143948: "Short term wind speed forecasting using time series techniques", by Shreya Sajid, Surender Reddy Salkuti, Praneetha C and Nisha K, in *Energy Sources, Part A* 44(4), 2022. Crossref lists the last two authors as "Praneetha c" and "Nisha k"; I capitalised them.
- [x] `wind-forecasting.md`: published abstract added.
- [ ] `audiotetris.md` and `muting-tokens.md`: the abstracts and author lists come from the arXiv pages. Give them a quick read against arXiv in case a character changed (for example the italic *k* in "top-*k*").
- [x] Key figures added for all three papers (originals kept in `figures-original/`, which is git-ignored).
- [ ] Optional: paste exact `bibtex:` entries if you want them to differ from the auto-generated ones. For example, once AudioTETRIS is accepted, switch it to `@inproceedings`.

## Files to drop in (`public/`)

- [x] Profile photo added.
- [ ] `public/cv/ShreyaSajid_CV.pdf`: your CV. The `/cv/` page picks it up automatically on the next build.

## Copy to review

- [ ] `src/content/projects/*.md`: titles were shortened slightly for the cards. Check that you're happy with them.
