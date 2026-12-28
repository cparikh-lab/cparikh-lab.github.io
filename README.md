# cparikh-lab.github.io

Personal engineering lab for [Chintan Parikh](https://cparikh-lab.github.io).

## Develop

```bash
npm install
npm run dev
```

## Add a lab project

Edit `src/data/projects.ts`. Keep `public/llms.txt` in sync with the same facts.

## Add a note

Edit `src/data/articles.ts`. On-site articles use `kind: 'article'` and a `body`. External notes use `kind: 'note'` and `href`.

## Deploy

Pushes to `main` build with Vite and publish `dist/` through `.github/workflows/pages.yml`.

In the repository Pages settings, set the source to **GitHub Actions**. The workflow cannot publish while Pages is still set to deploy from a branch.
