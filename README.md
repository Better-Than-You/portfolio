# Sujatro Chakraborty — Portfolio

Personal portfolio for AI/ML, data science and Linux work. The design is Swiss neo-brutalist on a pixel grid, with a Pokémon-themed Skill Dex, an interactive terminal and a pixel partner. Built with Vite and TypeScript, no framework, no backend.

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
- `src/data/pokedex.ts`: Skill Dex entries and Easter eggs

The contact form opens a `mailto:` draft in the visitor's mail client. There is no server.

## Design references

See `docs/design-refs/`.

## Plan

See `openspec/changes/personalize-portfolio-sujatro/`.
