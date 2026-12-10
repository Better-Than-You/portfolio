# Design

## Context

Vite + vanilla TypeScript single-page app with a hash router. Content lives in three data files (`src/data/profile.ts`, `projects.ts`, `pokedex.ts`), but several views also hard-code copy (home section headings, terminal help/neofetch/README text, contact SSH row, partner reactions). The pixel engine (`src/engine/pixel.ts`) draws text from a 5×7 glyph set covering A–Z, 0–9 and `/ + - .`, so SUJATRO renders without new glyphs. Sources for facts: `~/Documents/internship-resumes/resumes/latex/blocks.tex` (canonical resume wording and numbers) and `knowledge-graph/PROFILE.md` (tiers, skill clusters, open discrepancies).

## Goals / Non-Goals

**Goals:**
- Keep the visual system untouched: colours, grid, type, stepped motion, surfaces, sprites.
- Move every remaining hard-coded identity string into `PROFILE_CONFIG` so the next edit is one file.

**Non-Goals:**
- New sprites, new sections, or layout changes.
- Hosting, CI, analytics, custom domain.
- Resolving the resume discrepancies; the site omits disputed numbers instead.

## Decisions

**1. Reuse existing sprites; remap meanings, not Pokémon.** Each of the 12 hand-drawn 16×16 sprites keeps its Pokémon; only `skillName`, `speciesTitle`, description, stats, related projects and reactions change. Drawing new sprites was rejected as out of scope for a content change.

Mapping (types/colours unchanged):

| Pokémon | New skill | Related projects |
|---|---|---|
| Porygon | PyTorch, Transformers & PEFT/LoRA | smart-mcq |
| Alakazam | RAG & retrieval (ChromaDB, FAISS, rerankers) | live-news-rag |
| Metagross | On-device AI (llama.cpp, ONNX, sherpa-onnx, GGUF) | dex |
| Scizor | C++20 & Qt6/QML | dex |
| Rotom | Linux, shell & Hyprland (TA, System Commands) | dex |
| Magnemite | Concurrency & real-time audio (lock-free ring buffer, worker threads) | dex |
| Pikachu | Python, FastAPI & Flask | live-news-rag, recovr, trekbase |
| Eevee | scikit-learn, LightGBM, XGBoost & ensembling | smart-mcq, battle-policy |
| Bulbasaur | Pandas, NumPy & evaluation (Hit@k, MRR, seeded benchmarks) | live-news-rag, battle-policy |
| Snorlax | Databases & caching (SQLAlchemy, SQLite, Redis, Celery) | trekbase, recovr |
| Magnezone | Automation & CI (n8n, LM Studio, GitHub Actions, Docker) | recovr, dex, live-news-rag |
| Gengar | React/TS, Vue 3 & reverse engineering | recovr, trekbase |

Base stats are self-ratings presented as playful, not claims; they are set relative to evidence (Dex/RAG skills highest).

**2. Domain ids stay `ml | data | linux | tools`; only labels and descriptions change.** Renaming ids would touch CSS selectors and routing for no visible gain.

| id | Label | Projects |
|---|---|---|
| ml | AI & LLM Systems | live-news-rag, smart-mcq |
| data | Data Science & Evaluation | battle-policy |
| linux | Linux & C++ Systems | dex |
| tools | Full-Stack & Automation | recovr, trekbase |

**3. Project ids** are kebab-case repo names: `dex`, `live-news-rag`, `smart-mcq`, `recovr`, `battle-policy`, `trekbase`. Each `architecture` block is an ASCII diagram written from the repo's README/structure, in the template's style. `demoCommand` points at the mapped Pokémon (`inspect metagross`).

**4. Contact form → `mailto:`** built with `encodeURIComponent` for subject and body, triggered via `location.href`. Chosen over Formspree (needs an account) per the user's choice. The SSH fingerprint row becomes a Kaggle row; `sshFingerprint` is removed from the config type. Add `kaggle` to `ProfileConfig`.

**5. Storage key** `alexml.portfolio.v1` → `sujatro.portfolio.v1`. No migration: the site is not launched.

**6. Remove `@google/genai`.** Nothing in `src/` imports it. Also update `package.json` name to `sujatro-portfolio`, rewrite README for local dev, and move `public/assets/aistudio/*` to `docs/design-refs/` so they are not shipped in `dist/`. Delete `.aistudio/` (template build plan); its design rules are captured in this change and in git history.

**7. Copy sources.** About text and hero split lines are drafted from the resume objective and the accomplishments note (offline voice assistant, RAG, fine-tuned transformers, TA, Arch/Hyprland tools). No achievements, ranks, medals, scholarships or open-source PRs.. The user reviews copy in the apply step before commit.

## Risks / Trade-offs

- [Stats bars read as factual claims] → Label the Dex as "self-rated" in the modal footer.
- [Unverified numbers slip in from the template's metric slots] → Projects with fewer sourced metrics show fewer metric tiles; the view must handle 2–4 tiles. Task includes a check.
- [Data and Linux domains have one project each] → Acceptable; Linux's description also references the TA role and Hyprland tooling. Adding more projects needs the user's OK.
- [mailto fails with no mail app configured] → The success message also shows the address with a copy button.

## Migration Plan

Commit straight to `main`, one commit per task in tasks.md, each made by a subagent (Haiku for mechanical work, Sonnet for copy and code) and checked before committing. Verify with `npm run lint`, `npm run build`, a placeholder grep over `src/` and `dist/`, and a browser pass on all five routes at mobile and desktop widths. Rollback is `git revert`.

