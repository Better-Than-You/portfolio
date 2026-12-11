# Sujatro Chakraborty — Portfolio

Personal portfolio for AI/ML, data science and Linux work. This `simple` branch is a one-page version styled as an Indian Railways ticket and departures board: about, projects, skills and contact, with light animations that switch off under reduced motion. Built with Vite and TypeScript, no framework, no backend. The full Pokémon-themed site lives on `main`.

## Run locally

Requires Node.js.

```sh
npm install        # install dependencies
npm run dev        # dev server on http://localhost:3000
npm run build      # static site written to dist/
npm run lint       # type check (tsc --noEmit)
```

## Edit content

- `src/data/profile.ts`: identity, links, hero, about, domains
- `src/data/projects.ts`: projects
- `src/data/skills.ts`: skills grouped by domain
- `src/main.ts` and `src/simple.css`: the page and its styles

## Deploy

Pushing to `simple` runs `.github/workflows/pages.yml`, which builds and publishes `dist/` to GitHub Pages. In the repository settings, set Pages → Source to "GitHub Actions".

## Design references

See `docs/design-refs/`.

## Plan

See `openspec/changes/personalize-portfolio-sujatro/`.
