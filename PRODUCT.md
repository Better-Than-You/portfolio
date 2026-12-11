# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TypeScript, built to static files and hosted on GitHub Pages (branch `simple`). Content reused from `src/data/profile.ts` and `src/data/projects.ts`.

## Users

Recruiters and engineers screening Sujatro Chakraborty for AI/ML, data science and software internships. They arrive from a resume, LinkedIn or GitHub link, skim for under a minute, and want to know who Sujatro is, what they built, and how to reach them.

## Product Purpose

A very simple one-page portfolio: short intro, the six projects with repo/demo links, a skills list, and contact links. Success: a visitor can name the strongest project and find a repo or email within one scroll.

## Positioning

A Data Science student at IIT Madras who ships AI that runs offline on Linux (Dex voice assistant, cited-answer news RAG, fine-tuned transformers) and teaches Linux as a TA. Real metrics exist per project (e.g. Hit@1 0.883 → 0.957, 2.6 MB binary, 316 ms LLM cold start).

## Capabilities and Constraints

- Static site only; animations required (tasteful, respects reduced motion).
- Sections: About, Projects, Skills, Contact. No Skill Dex, terminal, or Pokémon theme on this branch.
- Must work at a GitHub Pages sub-path.

## Evidence on Hand

Profile, coursework, TA role and contact links in `src/data/profile.ts`; six projects with summaries, stacks, metrics and URLs in `src/data/projects.ts`. No headshot, testimonials or employer logos: do not invent them.

## Product Principles

- Recruiter-first: name, role, and best work visible in the first viewport.
- Prove with real numbers and links, never adjectives.
- Simple beats clever: one page, fast, readable.
