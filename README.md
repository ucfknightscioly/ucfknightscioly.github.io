# Knights Science Olympiad Alumni Chapter website

Astro + Tailwind CSS + GSAP. Deploys to GitHub Pages on every push to `main`.

## Edit the chapter details

Everything still to fill in is in `src/site.ts`: join link, volunteer request form, chapter email and the student-run disclaimer. Leave a value empty and the site shows a highlighted `[PLACEHOLDER]` instead of a broken link.

Events are in the `events` list in the same file. Past dates hide themselves.

## Run it locally

```
npm install
npm run dev
```

`npm run build` builds to `dist/`, and `npm run check-links` fails if any link points to `#` or a missing page.

## Deploy

GitHub Pages, source set to **GitHub Actions** (Settings → Pages). The workflow in `.github/workflows/deploy.yml` builds, checks links and deploys. It also rebuilds daily.

## Custom domain (later)

Once the chapter approves the spending, buy the domain, add `public/CNAME` with the domain name, and set it under Settings → Pages.

## Handoff

The repo lives in a chapter-owned GitHub organization with at least two officers as owners. Pass org ownership on with the other chapter logins at officer turnover.
