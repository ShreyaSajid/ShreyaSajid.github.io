# Placeholders to fill in

Values starting with `<TODO` are hidden on the site until you replace them, so nothing here produces a broken link in the meantime.

## Links (`src/data/profile.ts`)

- [ ] `links.scholar`: `'<TODO: SCHOLAR_URL>'` → your Google Scholar profile URL. Adds the **scholar** pill in the hero and a footer tile.
- [ ] `links.linkedin`: `'<TODO: LINKEDIN_URL>'` → your LinkedIn URL. Adds the **linkedin** pill and footer tile.
- [x] `links.github` is set to `https://github.com/ShreyaSajid`. Check it's right.

## Papers (`src/content/research/`)

- [ ] `audiotetris.md` → `code: '<TODO>'`: repo URL once public.
- [ ] `muting-tokens.md` → `code: '<TODO>'`: repo URL once public.
- [ ] `wind-forecasting.md`: **confirm title, author order and venue.** These were filled in from Crossref metadata for DOI 10.1080/15567036.2022.2143948: "Short term wind speed forecasting using time series techniques", by Shreya Sajid, Surender Reddy Salkuti, Praneetha C and Nisha K, in *Energy Sources, Part A* 44(4), 2022. Crossref lists the last two authors as "Praneetha c" and "Nisha k"; I capitalised them.
- [ ] `wind-forecasting.md`: the body is a summary I wrote from your CV, not the published abstract. Paste the real abstract.
- [ ] `audiotetris.md` and `muting-tokens.md`: the abstracts and author lists come from the arXiv pages. Give them a quick read against arXiv in case a character changed (for example the italic *k* in "top-*k*").
- [ ] Optional: add key figures to `public/images/research/` and set `image:` / `imageAlt:` in each paper. Until then, the token-strip placeholder is shown.
- [ ] Optional: paste exact `bibtex:` entries if you want them to differ from the auto-generated ones. For example, once AudioTETRIS is accepted, switch it to `@inproceedings`.

## Files to drop in (`public/`)

- [ ] `public/images/profile.jpg`: replace the placeholder with your photo, square, about 480 px or larger.
- [ ] `public/cv/ShreyaSajid_CV.pdf`: your CV. The `/cv/` page picks it up automatically on the next build.

## Copy to review

- [ ] `profile.ts → manifesto`: lines 1, 3 and 4 are my drafts. Line 2 uses your wording.
- [ ] `profile.ts → bio`: polished from your draft. It also mentions the TA role.
- [ ] `profile.ts → heroLine / heroAccent`: "i make audio language models **faster.**"
- [ ] `src/data/experience.ts`: I added the city "Daejeon" for Woosong University (your CV said only "KR"). Remove it if you'd rather not show it.
- [ ] `src/content/projects/*.md`: titles were shortened slightly for the cards. Check that you're happy with them.
