# Proposal

## Why

The site is an AI Studio template filled with a made-up student ("Alex Rivera", ALEX/ML) and 12 invented projects. Sujatro wants it as his own portfolio: the same Swiss neo-brutalist, pixel-grid, Pokémon-themed design, but with his real identity, projects, skills and links. Recruiters will see it alongside the resume, so every claim on it must match the resume and the repos.

## What Changes

- Replace all placeholder identity data (name, wordmark, handle, university, links, bio, Linux specs, coursework) with Sujatro's details. Wordmark becomes **SUJATRO**.
- Replace the 12 invented projects with 6 of his projects: Dex, Live News RAG, Smart MCQ Solver, Recovr, Battle Policy Competition (pcsd-victim-cg), TrekBase. Open-source contributions (Atlas, Wormhole) are not shown. Metrics are limited to figures already in the resume blocks or repos.
- Show no achievements, ranks, medals or scholarships anywhere on the site.
- Rename the four engineering domains to match his actual work (AI & LLM systems, data science & evaluation, Linux & C++ systems, full-stack & automation), keeping their colours, Pokémon types and weave patterns.
- Keep every Pokémon feature (Skill Dex, pixel partner, terminal `scan`/`catch`, hidden grid eggs). Remap the 12 Skill Dex entries to his evidence-backed skill clusters, reusing the existing 16×16 sprites.
- Point the CLI terminal (`whoami`, `neofetch`, `cat README.md`, prompt) at his real identity and setup (CachyOS/Arch, Hyprland).
- Contact: the form composes a `mailto:` to his public email instead of faking a send. Show GitHub, LinkedIn and Kaggle. No phone number, no CGPA.
- Remove AI Studio leftovers: the unused `@google/genai` dependency, the AI Studio README, `metadata.json` wording and the localStorage key named after Alex. **BREAKING** for visitors only: renaming the storage key resets saved Pokémon progress, which is acceptable before launch.
- No hosting setup in this change; `npm run build` must still produce a static `dist/`.

## Capabilities

### New Capabilities
- `portfolio-identity`: who the site presents (name, wordmark, hero cycle, about copy, education, links, Linux specs, coursework, page metadata) and the rule that it comes from one config object.
- `project-showcase`: the project archive, domains, filters and project detail pages, and the rule that every listed metric is sourced.
- `skill-dex`: the Pokédex skill index, its mapping of real skills to Pokémon entries, and its links to projects.
- `cli-terminal`: the interactive shell's identity-bearing commands and Pokémon commands.
- `contact-channel`: how a visitor reaches Sujatro (mailto form, copy buttons, public links).

### Modified Capabilities
- None (no existing specs in this repo).

## Impact

- Data: `src/data/profile.ts`, `src/data/projects.ts`, `src/data/pokedex.ts` (rewritten content, same types).
- Views with hard-coded copy: `src/views/home.ts`, `projects.ts`, `pokedex.ts`, `terminal.ts`, `contact.ts`; `src/components/partner.ts` reactions.
- Shell: `index.html` (title, meta, OG tags), `src/engine/state.ts` (storage key), `package.json` (name, drop `@google/genai`), `README.md`, `metadata.json`.
- Assets: `public/assets/aistudio/*` are unused design references; move them to `docs/design-refs/`.
- No backend, no new runtime dependencies.
