# kj5irq.radio

Personal site of Joshua Ford (KJ5IRQ). Static, built with [Astro](https://astro.build), hosted on GitHub Pages behind Cloudflare DNS.

## Develop

```sh
nvm use            # Node 22
npm install
npm run dev        # localhost:4321
```

## Build and checks

```sh
npm run build
```

`build` runs four things in order, and all must pass:

1. `astro build` (also validates content frontmatter against `src/content.config.ts`)
2. `scripts/privacy-grep.mjs`: rejects the build if private patterns (IPs, employer names, ZIP, project codenames, key-shaped strings) appear in `dist/`
3. `scripts/check-samples.mjs`: rejects the build if sample text appears in `dist/`
4. `scripts/check-links.mjs`: rejects the build on broken internal links

`npm run build:draft` shows the sample text too, for looking at the layout. It is refused on GitHub.

## Content

Projects live in `src/content/projects/*.md`. Frontmatter is typed and strict; every file must carry `publish: true` and `privacyReviewed: true` or the build fails. Statuses (`active`, `stable`, `experimental`, `archived`) and `updated` dates are shown on the site, so keep them honest.

Where the rest of the home page and index comes from:

- `src/data/bench.ts`: On the bench. The first three that apply are shown.
- `src/data/software.ts`: projects that live on GitHub and have no page here
- `src/data/talks.ts`: recorded talks. One without a recording link is not listed.
- `src/data/journal.ts` and `src/content/journal/*.md`: the Skyrim journal. An entry with `sample: true` never reaches the live site, and with no real entry the page does not exist and nothing links to it.

## Deploy

Push to `main` → `.github/workflows/deploy.yml` builds and deploys to GitHub Pages. The repo's Pages setting must be **Source: GitHub Actions**. Custom domain comes from `public/CNAME`; DNS is managed at Cloudflare.

Rollback: revert the offending commit on `main`; the action redeploys the previous state in minutes.

## House rules

- No analytics, no cookies, no third-party scripts.
- One accent color, the maroon in `src/styles/site.css`. Two typefaces, self-hosted in `public/fonts` with their licenses.
- Client JavaScript budget: the lights, the clock, and Astro’s link prefetch. The site reads fine without them.
- Each drawing has a wide and a tall version. Change both.
- No em dashes in site copy.

Redesign rationale and the full plan: `docs/website-redesign/`.
