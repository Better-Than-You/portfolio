# Tasks

Every checkbox is one commit on `main`, made by a subagent ([H] Haiku for mechanical work, [S] Sonnet for copy and code) and checked by the orchestrator before the next starts. Commit message in backticks. Author is BetterThanYou <phoenixb006@gmail.com>, no AI attribution lines. Before each commit: `npm run lint` and `npm run build` pass.

## 1. Setup and cleanup

- [x] 1.1 [H] Commit the OpenSpec setup and this plan (`openspec/`, `.claude/`, `.agents/`); verify `git status` is clean — `chore(openspec): add OpenSpec setup and portfolio plan`
- [x] 1.2 [H] Run `npm install`, add `package-lock.json`, confirm lint and build pass on the untouched template — `chore: add lockfile`
- [x] 1.3 [H] Remove `@google/genai`, rename package to `sujatro-portfolio`; verify `grep -r genai src` is empty — `chore: drop unused Gemini SDK and rename package`
- [x] 1.4 [H] Move `public/assets/aistudio/*` to `docs/design-refs/`, delete `.aistudio/`; verify `dist/` has no `aistudio` folder — `chore: move design references out of the build`
- [x] 1.5 [H] Change the storage key in `src/engine/state.ts` to `sujatro.portfolio.v1`; verify with grep — `chore: rename localStorage key`

## 2. Identity (portfolio-identity)

- [x] 2.1 [S] Rewrite `PROFILE_CONFIG` (name, SUJATRO hero cycle with mobile splits, handle `better-than-you`, host, headline, IIT Madras BS 2024–present, Baruipur, West Bengal / remote, email, GitHub, LinkedIn, Kaggle, about copy incl. TA role, CachyOS/Hyprland/fish specs, coursework); add `kaggle`, drop `sshFingerprint` and fix its uses so lint passes — `feat(profile): Sujatro identity config`
- [x] 2.2 [S] Update `index.html` title, description, OG tags, logo aria-label and `metadata.json`; verify built `dist/index.html` names Sujatro — `feat(profile): page metadata`
- [x] 2.3 [S] Rewrite hard-coded copy in `home.ts` (about, numbers, CTA) and the footer for Sujatro — `feat(home): personal home copy`
- [x] 2.4 [S] Rewrite partner reactions in `src/components/partner.ts` — `feat(partner): reactions for Sujatro's sections`

## 3. Projects (project-showcase)

- [x] 3.1 [S] Update `DOMAINS` labels and descriptions (ids unchanged) per design — `feat(projects): rename engineering domains`
- [x] 3.2 [S] Replace `PROJECTS` with the six projects, wording and numbers from `resumes/latex/blocks.tex` only (no MAP@3, no RAG latency), real repo and demo URLs; verify every metric against blocks.tex — `feat(projects): add Sujatro's six projects`
- [x] 3.3 [S] Detail view: handle 2–4 metric tiles and an optional live-demo link; verify on Battle Policy and Live News RAG — `feat(projects): flexible metrics and demo links`
- [x] 3.4 [S] Derive stack filter options from project data; verify every option matches ≥1 project and "C++" returns only Dex — `feat(projects): stack filter from data`
- [x] 3.5 [S] Update home "projects preview" and "domains" headings — `feat(home): project section headings`

## 4. Skill Dex (skill-dex)

- [x] 4.1 [S] Remap the 12 `SKILL_DEX` entries per the design table, keeping sprites, palettes and types; verify every `relatedProjectIds` exists with a node check — `feat(skill-dex): map entries to real skills`
- [x] 4.2 [S] Add a "self-rated" note to the Dex modal and update the home Dex preview heading — `feat(skill-dex): self-rated note and heading`

## 5. Terminal (cli-terminal)

- [x] 5.1 [S] Prompt, banner, `whoami`, `uname`, `neofetch`, `cat README.md`, `help` from Sujatro's data — `feat(terminal): identity commands`
- [x] 5.2 [S] Add `contact` command with help and tab completion; no SSH fingerprint anywhere — `feat(terminal): add contact command`

## 6. Contact (contact-channel)

- [x] 6.1 [S] Replace the SSH row with a Kaggle row; verify copy buttons — `feat(contact): Kaggle link replaces SSH key`
- [x] 6.2 [S] Form submit opens an encoded `mailto:` with an honest confirmation and copyable address; validation still blocks a missing email; verify with `& ? #` and line breaks — `feat(contact): mailto form`
- [x] 6.3 [S] Verify validation blocks a missing or invalid email with an inline accessible error and no mailto; add `aria-describedby`/`aria-invalid` — `test(contact): verify validation blocks missing email`

## 7. Docs and integration check

- [x] 7.1 [H] Rewrite `README.md` (what the site is, `npm run dev`, where to edit content); verify the commands run as written — `docs: README for local dev`
- [ ] 7.2 [H] Run lint, build, and the placeholder and achievement greps from the specs over `src/` and `dist/`; fix nothing, report results (no commit unless a fix task is added)
- [ ] 7.3 Browser walk of all five routes at 375px and 1440px with no console errors; fixes go in `fix:` commits
- [ ] 7.4 Show the user the rendered site and all new copy for approval

## Workflow follow-up

- Choose hosting later (GitHub Pages, Vercel or Netlify) as a separate change.
- Archive this change after the user approves the site.
