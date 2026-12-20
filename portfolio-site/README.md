# Rafflesia Khan | Portfolio

An original green-and-ivory editorial portfolio built as a static Astro website. This folder does not replace the repository's existing profile README, images, or files.

## Local development

Use Node.js 22.12 or newer.

```sh
cd portfolio-site
npm ci
npm run dev
npm run build
npm run preview
```

## Editing

- `src/data/profile.ts`: change profile details, links, experience, projects, publications, skills and speaking items. Keep claims accurate and public.
- `src/pages/index.astro`: markup and section structure.
- `src/styles/site.css`: typography, colors, layout and responsive styles.
- Only use publicly shareable, approved photos of Raff alone. Do not copy images of other people or confidential work materials.
- Once an approved photo is ready, create `public/images/` and place an optimized image there. Set `profile.portrait` or the appropriate `speaking[].photo` to a relative path such as `images/raff-portrait.webp`. Leave the value `null` to display an intentional placeholder. The site handles the GitHub Pages base path.

## Deployment after review

The Pages workflow checks builds on pull requests and main updates. It does not publish on merge. To publish the approved draft, merge the PR, select **GitHub Actions** as the Pages source under Settings > Pages, then run **Portfolio Pages** manually from the main branch in Actions.

Expected project URL: https://rafflesiakhan.github.io/RafflesiaKhan/

The site uses no backend, paid service or API key. GitHub-hosted CI usage is subject to account allowances. The design uses optional Google Fonts with system fallbacks.
