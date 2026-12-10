# Swiss Neo-Brutalist AI, Data Science & Linux Student Portfolio (with Pokémon Features)

Transform the existing Swiss neo-brutalist pixel-grid site into a distinctive portfolio for an AI Engineering, Data Science, and Linux Systems student—preserving every signature visual rule of the current sodium-pink, ink, and paper layout while introducing filterable engineering projects, a Pokédex-styled skills and tools index, an interactive Linux/Pokémon CLI terminal, a reactive pixel partner Pokémon, and hidden grid Easter eggs.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All core visual and feature preferences from our alignment are locked in below. Review the blueprint and click **Proceed** to begin implementation, or request any adjustments first.

- **Confirmed — Visual Palette**: Preserve the exact existing Swiss neo-brutalist color system (`#F3ACF0` sodium-pink, `#0A0A0A` ink, `#FFFFFF` paper, and chromatic accent blocks `#2370E8`, `#D873B3`, `#2BA676`, `#A98BF7`, `#FF5A5A`, `#22C98A`) with zero border-radius, crisp 1px/2px rules, and stepped pixel motion.
- **Confirmed — Identity & Customizability**: Use a clean, realistic placeholder student profile (e.g., `ALEX.SH` / `ALEX/ML` — Computer Science & Data Science student targeting AI Engineering and Linux Systems) backed by a centralized configuration object so name, handle, university, projects, and links can be edited in one place.
- **Confirmed — Core Engineering Showcase**: Prioritize a deeply filterable **AI, Data Science, and Linux Tools** project archive with domain filtering, language/stack filtering, keyword search, and detailed architectural breakdowns.
- **Confirmed — Pokémon Integrations (All 4 Selected)**:
  1. **Pokédex-style cards & type badges** mapping core AI, Data Science, and Linux skills/tools to themed Pokémon entries with pixel sprites and base-stat bars.
  2. **Interactive pixel partner Pokémon** that reacts contextually as visitors navigate sections and can be swapped anytime.
  3. **Interactive Linux Terminal CLI** supporting real Linux/portfolio commands alongside Pokémon `scan`, `catch`, `pokedex`, `inspect`, and `party` commands.
  4. **Subtle pixel sprite Easter eggs** hidden inside the interactive generative pattern wall and grid coordinates, tracked as discoverable collectibles.

---

## 1. Overview & Core Concept

- **What It Does**: A multi-view, editorial Swiss neo-brutalist personal portfolio that showcases a student's work across Machine Learning, Data Science, Linux system administration, and custom CLI developer tooling—enriched with cohesive 8-bit/pixel Pokémon mechanics that feel native to the site's raster visual language rather than tacked on.
- **Target Audience / Persona**: Technical recruiters, AI/ML engineering leads, open-source maintainers, and fellow Linux/systems enthusiasts evaluating a student candidate's technical depth, system literacy, and personality.
- **Key Value**: Combines immediate, scannable engineering credibility (filterable projects, concrete architecture notes, reproducible tool specs) with memorable interactive craft (an actual Linux shell mini-game, Pokédex skill matrix, and hidden pixel discoveries) that makes the portfolio stand out in under 10 seconds.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **First Impression (Hero & Overview)**:
   - Visitors land on the signature `sodium` (`#F3ACF0`) full-viewport hero featuring an oversized, interactive **pixel-matrix canvas** spelling the student handle (`ALEX/ML`). Clicking the canvas cycles through `ALEX/ML`, `DATA+AI`, `LINUX`, and `PORYGON` with stepped pixel transitions.
   - Asymmetric Swiss grid metadata frames the student's target role (*AI Engineer · Data Scientist · Linux Systems*), availability, and a crisp split-line positioning statement.
   - The **Pixel Partner Pokémon** (defaulting to Porygon) rests unobtrusively near the bottom corner and displays a brief, dismissible contextual reaction line as visitors scroll through sections.
2. **Exploring Filterable Projects (`Home Preview` → `#/projects` → `#/projects/:id`)**:
   - Visitors can jump straight into any of the **4 Chromatic Engineering Domains** (*Machine Learning*, *Data Science*, *Linux Systems*, *CLI & Dev Tools*) from the `ink` domain panels, or browse the dedicated **Projects** view.
   - Inside **Projects**, visitors filter simultaneously by **Domain** (styled with sharp 0px-radius segmented toggle buttons), **Tech Stack** (`Python`, `PyTorch`, `Linux`, `Rust`, `Bash`, `SQL`), and **live keyword search**, with instant filtered counts and a one-click reset when empty.
   - Clicking any project opens a full technical specification view detailing problem statement, system architecture, quantitative results, Linux/deployment stack, and an associated Pokédex-style classification tag.
3. **Inspecting the Skill & Tool Pokédex (`Home Preview` → `#/pokedex`)**:
   - Presents core AI, ML, Data Science, and Linux tools as crisp pixel-canvas **Pokédex cards** paired with iconic tech-fitting Pokémon (e.g., `#137 Porygon → PyTorch & Tensor Ops`, `#479 Rotom → Linux & systemd`, `#376 Metagross → Distributed ML Pipelines`, `#081 Magnemite → Networking & Firewalls`, `#065 Alakazam → NLP & LLM Inference`, `#212 Scizor → Rust & CLI Utilities`).
   - Visitors filter by Pokémon Type (`Psychic`, `Electric`, `Steel`, `Grass`, `Ghost`, `Normal`) or toggle *Caught Only*, and click any card to open a detailed Pokédex modal/panel showing segmented pixel **Base Stat bars** (Proficiency, Systems Depth, Production Use, Tooling Speed), type matchups ("Super effective against…"), and projects using that skill.
4. **Using the Linux & Pokémon CLI Terminal (`#/terminal` or Header Quick Launch)**:
   - Opens an `ink`-surface interactive Linux terminal (`alex@arch-lab:~$`) with command history (`↑`/`↓`), tab-completion hints, and clickable quick-command chips.
   - Supports Linux & portfolio commands (`help`, `whoami`, `neofetch`, `ls`, `cat README.md`, `projects`, `skills`, `uname -a`, `clear`) alongside Pokémon CLI commands (`scan` to encounter a wild Pokémon in the kernel/network, `catch [pokeball|greatball|ultraball]` with stepped capture-shake feedback, `pokedex`, `inspect <name>`, `party`, and `partner <name>` to swap the active roaming companion).
5. **Discovering Hidden Pixel Easter Eggs (`Poster Wall` & Grid)**:
   - Preserves the signature interactive **Generative Pattern Poster Wall** (`paper` surface) where clicking woven geometric tiles shuffles algorithmic patterns—and subtly conceals **4 hidden pixel Pokémon Easter eggs** (e.g., Shiny Porygon, Unown-L, Rotom-Fan, MissingNo) inside specific tile interactions and pattern states.
   - Finding an Easter egg unlocks it in the visitor's persistent Pokédex tracker and triggers a sharp neo-brutalist discovery toast.
6. **Recruiter & Contact View (`#/contact`)**:
   - Clean, scannable student profile sheet with education, coursework, Linux homelab specs, copy-to-clipboard email/SSH/GitHub handles, and a validated contact message form with instant confirmation state.

### Visual Identity & Theme

- **Aesthetic Direction**: **Swiss Neo-Brutalism / Editorial Pixel Brutalism**—strict mathematical 12-column grid, razor-sharp 0px corners (`border-radius: 0`), 1px and 2px solid ink rules, high-contrast alternating surfaces, and authentic raster pixel geometry.
- **Color Palette & Surface Rhythm** (Preserved exactly from existing design):
  - `--sodium` (`#F3ACF0`): Primary signature canvas surface for Hero, About, Skill Dex preview, and Contact highlights.
  - `--ink` (`#0A0A0A`): High-contrast dark surface for Key Numbers, 4 Engineering Domain Panels, Terminal Emulator, and Footer (`--sodium` and `--paper` foreground text with optical legibility).
  - `--paper` (`#FFFFFF`): Crisp editorial light surface for Filterable Projects, Project Specs, and the Generative Poster Wall.
  - **Chromatic Signal Blocks** (Mapped to the 4 Engineering Domains & Pokémon Types):
    - `--pink` (`#D873B3`) → Machine Learning / Psychic
    - `--green` (`#2BA676`) → Data Science / Grass
    - `--blue` (`#2370E8`) → Linux Systems / Electric-Kernel
    - `--lavender` (`#A98BF7`) → CLI & Dev Tools / Steel-Ghost
    - `--coral` (`#FF5A5A`) → Capture alerts / Fire / Warnings
    - `--mint` (`#22C98A`) → Capture success / Online / Verified states
- **Typography & Hierarchy**:
  - **Display & UI Sans**: Preserve the project's `Inter Tight` (weights 400, 500, 600, 700) with tight display tracking (`-0.035em` on H1, `-0.02em` on H2) and `text-wrap: balance` to eliminate orphan words.
  - **Monospace Outlier**: Add `JetBrains Mono` strictly for the interactive Linux terminal, CLI flags, code snippets, and tabular numerals (`font-variant-numeric: tabular-nums`).
  - **Editorial Discipline**: Zero decorative `//` comment prefixes, zero pulsing dots, zero rounded pill clouds on static metadata (metadata uses clean inline text with `·` separators; interactive filter controls and Pokémon Type identifiers use sharp 0px-radius neo-brutalist blocks with high-contrast text).
- **Top Bar Contract & Spatial Architecture**:
  - Single-row, 3-zone fixed header (`56px` mobile / `64px` desktop, respecting the $\le 15\%$ mobile sticky cap):
    - **Zone 1**: Crisp pixel-SVG brand wordmark (`ALEX/ML`).
    - **Zone 2**: 4 single-line text navigation links (`Projects`, `Skill Dex`, `Terminal`, `Contact`) with stepped underline hover and inverted active state.
    - **Zone 3**: Single primary CTA (`Launch CLI` / `Get in Touch`) plus accessible mobile `(Menu)` drawer. The `(Motion: on/off)` control moves cleanly into the footer and mobile menu so the desktop header remains strictly faithful to the 3-zone contract.

### Interactive Feedback & Motion

- **Quantized Pixel Motion**: Preserve stepped CSS transitions (`steps(6)`, `steps(8)`), pixel cursor trail canvas, and pixel-block route wipe transitions—all automatically disabled when `(Motion: off)` or `prefers-reduced-motion: reduce` is active.
- **Immediate Affordance Feedback ($\le 200\text{ms}$)**: Instant client-side project filtering, keyboard-accessible modal/drawer focus management, hover color fills on project rows mapped to their domain accent, and stepped Pokéball capture animations inside the terminal.
- **Resilient States**: Explicit empty states with reset actions for zero-match project/Pokédex searches, form validation feedback on the contact sheet, and non-blocking pixel notifications for Easter egg discoveries and caught Pokémon.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Custom Built-In Pixel-Matrix Sprite Engine vs. External PokéAPI Images**
  - *Chosen Approach*: Render all Pokémon sprites (Partner, Skill Dex cards, Terminal encounters, and Hidden Easter Eggs) using a built-in deterministic 16×16 crisp pixel-grid renderer (`<canvas>` / inline `<svg>`), matching the existing site's native bitmap glyph and portrait engine.
  - *Why*: Guarantees zero broken external URLs, zero CORS or rate-limit failures, razor-sharp integer pixel scaling at any DPI, and seamless palette harmony with the Swiss neo-brutalist surfaces.
  - *Alternatives Considered*: Fetching sprites live from PokéAPI or GitHub raw assets; passed over because external image hosts can fail or introduce blurry anti-aliased scaling that clashes with the crisp raster aesthetic.

- **Decision 2 — Single-Page Hash-Routed Architecture with Centralized Editable Profile Config**
  - *Chosen Approach*: Preserve the snappy client-side hash router (`#/`, `#/projects`, `#/projects/:id`, `#/pokedex`, `#/terminal`, `#/contact`) with pixel-wipe transitions, powered by a cleanly separated `PROFILE_CONFIG` + `PROJECTS` + `POKEDEX_SKILLS` data layer.
  - *Why*: Mirrors the exact structural craft and instant navigation feel of the original codebase while making it effortless for the student to replace placeholder name, bio, projects, and links in one predictable place.
  - *Alternatives Considered*: Heavy multi-page framework rewrite or backend database; unnecessary overhead for a fast, self-contained personal portfolio.

- **Decision 3 — Client-Side `localStorage` Persistence for Pokémon Progress**
  - *Chosen Approach*: Persist caught Pokémon, active partner choice, discovered Easter eggs, terminal command history, and motion preference in `localStorage`.
  - *Why*: Visitors who catch a Pokémon in the CLI or uncover a hidden grid sprite see their Skill Dex and Partner immediately update across routes and page refreshes, without requiring authentication or a server database.
  - *Alternatives Considered*: Session-only memory (loses caught progress on refresh) or cloud database (over-engineered for a visitor-facing portfolio).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                     PORTFOLIO APPLICATION SHELL                         │
│  Fixed 3-Zone Header │ Pixel Wipe & Trail Canvases │ Partner Widget     │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ Hash Router (#/, #/projects, #/pokedex,
                                │              #/terminal, #/contact)
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────────┐ ┌───────────────────┐ ┌─────────────────────────────┐
│  CENTRAL DATA &   │ │  VIEW RENDERERS   │ │  PIXEL & INTERACTION ENGINE │
│  LOCAL STATE      │ │                   │ │                             │
│ • Profile Config  │ │ • Home Overview   │ │ • Hero Pixel-Matrix Canvas  │
│ • Projects Index  │ │ • Projects Filter │ │ • 16x16 Pokémon Sprite Lab  │
│ • Skill Pokédex   │ │   & Detail Spec   │ │ • Generative Pattern Wall   │
│ • Wild Encounters │ │ • Skill Pokédex   │ │   (+ 4 Hidden Easter Eggs)  │
│ • localStorage    │ │   & Stat Modal    │ │ • Linux + Pokémon CLI Shell │
│   (caught, eggs,  │ │ • Terminal View   │ │ • Partner Reaction Observer │
│    partner, prefs)│ │ • Contact Sheet   │ │                             │
└───────────────────┘ └───────────────────┘ └─────────────────────────────┘
```

### Data Model & State

- **Profile Config**: Editable identity fields (`displayName`, `heroWordmark`, `handle`, `role`, `university`, `location`, `availability`, `bio`, `links`, `linuxSpecs`).
- **Project Item**: `{ id, dexCode, title, domain, stack[], year, summary, architecture, metrics, repoUrl, demoUrl, pokemonType, featured }`.
- **Skill / Tool Pokédex Entry**: `{ dexNumber, pokemonName, speciesTitle, skillName, category, types[], baseStats: { proficiency, systems, production, speed }, description, effectiveAgainst, spriteMatrix, palette, relatedProjectIds[], catchRate }`.
- **Easter Egg Entry**: `{ id, pokemonName, clue, locationId, discovered }`.
- **Persistent Visitor State (`localStorage`)**: `{ caughtIds: string[], activePartnerId: string, discoveredEggs: string[], terminalHistory: string[], motionOn: boolean }`.

### Interactive Component & State Mapping

- **Hero Pixel Canvas**: Click/Enter cycles active display text (`ALEX/ML` → `DATA+AI` → `LINUX` → `PORYGON`) and redraws the quantized pixel grid.
- **Project Filter Bar (`#/projects`)**: Multi-axis filtering (Domain tabs + Stack toggles + live text search input) recalculates visible project rows in real time, updates result count, and provides a working "Reset filters" button on empty results.
- **Skill Pokédex Grid & Inspector (`#/pokedex`)**: Type filter toggles + "Caught Only" toggle filter the 12-entry Skill Dex; clicking any card opens a keyboard-trapped detail modal showing animated stepped stat bars, linked projects, and a "Set as Partner" button (enabled once caught or for starter entries).
- **Linux & Pokémon CLI (`#/terminal`)**: Form input + `keydown` (`ArrowUp`/`ArrowDown` history, `Tab` autocomplete) parses commands into deterministic stdout blocks; `scan` rolls a weighted wild encounter, `catch` executes stepped shake intervals and commits new catches to `localStorage` (instantly syncing the Pokédex count and Partner switcher).
- **Generative Poster Wall (`Home`)**: Clicking tiles shuffles deterministic SVG weave patterns; clicking specific secret tile indices or triggering a 3-click combo reveals hidden pixel sprite Easter eggs, updates `discoveredEggs`, and displays an accessible discovery toast.
- **Reactive Pixel Partner Widget**: Uses `IntersectionObserver` on page sections to update contextual one-line reactions; clicking toggles a compact quick-menu (Switch Partner, Inspect in Dex, Jump to Terminal, Hide/Minimize).
- **Contact & Recruiter Form (`#/contact`)**: Validates name, email, and message inline with clear accessible error states, displays a confirmation state on submit, and provides working one-click copy buttons for email and GitHub handles.
