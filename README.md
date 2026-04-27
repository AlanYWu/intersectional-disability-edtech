# Intersectional Disability & K–12 Ed-Tech

A research blog produced for **FGSS/ILRGL 4035: Intersectional Disability Studies** (Cornell University, Spring 2026). It explores the intersection of educational technology and disability justice in U.S. K–12 schools, organized around three research questions on equity, digital advocacy, and inclusion.

**Live site:** https://alanywu.github.io/intersectional-disability-edtech/

## Stack

- [Astro](https://astro.build/) (blog starter, TypeScript)
- Markdown content in `src/content/blog/`
- Deployed via GitHub Actions to GitHub Pages

## Local development

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into ./dist
npm run preview  # preview the production build locally
```

## Content workflow

- Each essay is a `.md` file in `src/content/blog/`.
- Frontmatter requires `title`, `description`, `pubDate`. `updatedDate` and `heroImage` are optional.
- Posts are sorted by `pubDate` on the home page.

## Deployment

Push to `main` triggers `.github/workflows/deploy.yml`, which builds and deploys to GitHub Pages.

## Accessibility

This site aims to follow WCAG 2.1 AA. See `src/pages/about.astro` for the public accessibility statement.

## Credit

Theme based on the [Astro Blog Starter](https://github.com/withastro/astro/tree/main/examples/blog), which is adapted from [Bear Blog](https://github.com/HermanMartinus/bearblog/).
