import { openSkillModal } from "../components/partner";
import { getSkillById } from "../data/pokedex";
import { DOMAINS, PROFILE_CONFIG, type DomainId } from "../data/profile";
import { ALL_STACK_FILTERS, PROJECTS } from "../data/projects";
import { esc, spriteToSvg } from "../engine/pixel";
import { store } from "../engine/state";

function domainLabel(id: DomainId): string {
  return DOMAINS.find((d) => d.id === id)?.label || id;
}

export function renderProjectsArchive(main: HTMLElement): void {
  document.title = `Projects — ${PROFILE_CONFIG.heroWordmark}`;

  main.innerHTML = `
    <section class="sub-sec" data-surface="paper" data-section="projects">
      <div class="grid">
        <p class="col-1-3 t-micro">(Projects Archive)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">AI, Data Science &amp; Linux Builds</h1>
          <p class="t-body" style="margin-top:14px;">
            Filter across offline voice and Linux tooling, retrieval and transformer models, benchmark-driven evaluation, and full-stack apps.
          </p>
        </div>
      </div>

      <div class="filter-bar">
        <div class="grid">
          <div class="col-full">
            <div class="filter-bar-row">
              <div class="seg-group" role="group" aria-label="Filter projects by domain" id="domain-filter-group">
                <button type="button" class="chip-toggle t-micro" data-domain-filter="all" aria-pressed="true">All Domains (${PROJECTS.length})</button>
                ${DOMAINS.map((d) => {
                  const cnt = PROJECTS.filter((p) => p.domain === d.id).length;
                  return `<button type="button" class="chip-toggle t-micro" data-domain="${esc(d.id)}" data-domain-filter="${esc(d.id)}" aria-pressed="false">${esc(d.label)} (${cnt})</button>`;
                }).join("")}
              </div>

              <label class="filter-search-wrap">
                <span class="visually-hidden">Search projects by keyword</span>
                <input type="search" id="project-search-input" class="filter-search-input" placeholder="Search title, stack, metric..." value="${esc(store.projectFilters.query)}">
              </label>
            </div>

            <div class="filter-stack-row" role="group" aria-label="Filter projects by technology stack" id="stack-filter-group">
              <span class="t-micro t-muted" style="margin-right:4px;">Stack:</span>
              <button type="button" class="chip-toggle t-micro" data-stack-filter="all" aria-pressed="true">Any</button>
              ${ALL_STACK_FILTERS.map(
                (st) => `<button type="button" class="chip-toggle t-micro" data-stack-filter="${esc(st)}" aria-pressed="false">${esc(st)}</button>`
              ).join("")}
              <span class="t-micro t-mono" id="project-count-readout" style="margin-left:auto;"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-full" id="projects-results-container"></div>
      </div>
    </section>
  `;

  const domainBtns = main.querySelectorAll<HTMLButtonElement>("[data-domain-filter]");
  const stackBtns = main.querySelectorAll<HTMLButtonElement>("[data-stack-filter]");
  const searchInput = document.getElementById("project-search-input") as HTMLInputElement | null;
  const countEl = document.getElementById("project-count-readout");
  const listContainer = document.getElementById("projects-results-container");

  function syncButtons(): void {
    domainBtns.forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.domainFilter === store.projectFilters.domain ? "true" : "false");
    });
    stackBtns.forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.stackFilter === store.projectFilters.stack ? "true" : "false");
    });
  }

  function renderList(): void {
    if (!listContainer) return;
    syncButtons();

    const q = store.projectFilters.query.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      if (store.projectFilters.domain !== "all" && p.domain !== store.projectFilters.domain) return false;
      if (store.projectFilters.stack !== "all" && !p.stack.includes(store.projectFilters.stack)) return false;
      if (q) {
        const hay = `${p.title} ${p.summary} ${p.stack.join(" ")} ${p.dexCode} ${p.pokemonType} ${p.metrics.map((m) => m.label + " " + m.value).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} builds`;
    }

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state-box">
          <h2 class="t-lead">No builds match those filters.</h2>
          <p class="t-small t-muted">Try clearing the search query or switching back to all engineering domains.</p>
          <button type="button" class="btn-primary btn-sm t-small" id="reset-project-filters"><span>Reset all filters</span></button>
        </div>
      `;
      document.getElementById("reset-project-filters")?.addEventListener("click", () => {
        store.projectFilters = { domain: "all", stack: "all", query: "" };
        if (searchInput) searchInput.value = "";
        renderList();
      });
      return;
    }

    listContainer.innerHTML = `
      <div class="project-list-grid">
        ${filtered
          .map(
            (p) => `
          <article class="project-row-card">
            <div style="display:flex;flex-direction:column;gap:6px;">
              <span class="t-micro t-mono fw-600">${esc(p.dexCode)}</span>
              <span class="type-block domain-${esc(p.domain)}">${esc(p.pokemonType)}</span>
              <span class="t-micro t-muted">${esc(p.year)}</span>
            </div>

            <div>
              <h2 class="t-lead"><a class="u-anim" href="#/projects/${esc(p.id)}">${esc(p.title)}</a></h2>
              <p class="t-small" style="margin-top:8px;max-width:62ch;">${esc(p.summary)}</p>
              <div class="t-micro t-muted" style="margin-top:10px;">
                ${esc(domainLabel(p.domain))} · ${esc(p.stack.join(" · "))}
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
              ${p.metrics
                .slice(0, 2)
                .map(
                  (m) => `
                <div style="border-left:1px solid var(--ink);padding-left:10px;">
                  <div class="t-micro t-muted">${esc(m.label)}</div>
                  <div class="t-small t-mono fw-600">${esc(m.value)}</div>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="project-row-actions">
              <a class="btn-primary btn-sm t-micro" href="#/projects/${esc(p.id)}"><span>Inspect Spec</span></a>
              <button type="button" class="btn-secondary btn-sm t-micro" data-cli-cmd="${esc(p.demoCommand)}">CLI</button>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    listContainer.querySelectorAll<HTMLButtonElement>("[data-cli-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.pendingTerminalCommand = btn.dataset.cliCmd || "projects";
        window.location.hash = "#/terminal";
      });
    });
  }

  domainBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      store.projectFilters.domain = (btn.dataset.domainFilter as "all" | DomainId) || "all";
      renderList();
    });
  });

  stackBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      store.projectFilters.stack = btn.dataset.stackFilter || "all";
      renderList();
    });
  });

  searchInput?.addEventListener("input", () => {
    store.projectFilters.query = searchInput.value;
    renderList();
  });

  renderList();
}

export function renderProjectDetail(main: HTMLElement, projectId: string): void {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  if (idx === -1) {
    window.location.hash = "#/projects";
    return;
  }

  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const relatedSkills = p.relatedSkillIds
    .map((id) => getSkillById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  document.title = `${p.title} — ${PROFILE_CONFIG.heroWordmark}`;

  main.innerHTML = `
    <section class="sub-sec" data-surface="paper" data-section="projects">
      <div class="grid">
        <div class="col-full" style="margin-bottom:24px;">
          <a class="btn-text t-micro u-anim" href="#/projects">← Back to all projects</a>
        </div>

        <div class="col-1-3">
          <div class="t-micro t-mono fw-600">${esc(p.dexCode)} · ${esc(p.year)}</div>
          <div style="margin-top:8px;">
            <span class="type-block domain-${esc(p.domain)}">${esc(domainLabel(p.domain))} · ${esc(p.pokemonType)}</span>
          </div>
          <div class="t-micro t-muted" style="margin-top:14px;">Stack: ${esc(p.stack.join(" · "))}</div>
        </div>

        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">${esc(p.title)}</h1>
          <p class="t-lead" style="margin-top:18px;">${esc(p.summary)}</p>
        </div>
      </div>

      <div class="grid">
        <div class="col-full">
          <div class="spec-metrics-grid" style="--metric-cols:${Math.min(Math.max(p.metrics.length, 1), 4)};">
            ${p.metrics
              .map(
                (m) => `
              <div class="spec-metric-box">
                <div class="t-micro t-muted">${esc(m.label)}</div>
                <div class="t-h2 t-mono" style="margin-top:6px;">${esc(m.value)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:48px;row-gap:32px;">
        <div class="col-1-5">
          <h2 class="t-lead">Problem Context</h2>
          <p class="t-body" style="margin-top:12px;">${esc(p.problem)}</p>

          <h2 class="t-lead" style="margin-top:32px;">Engineering Highlights</h2>
          <ul style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
            ${p.highlights
              .map((h, i) => `<li class="t-small"><strong>0${i + 1}.</strong> ${esc(h)}</li>`)
              .join("")}
          </ul>

          <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;">
            <button type="button" class="btn-primary btn-sm t-small" id="detail-run-cli"><span>Run '${esc(p.demoCommand)}' in CLI</span></button>
            ${
              p.demoUrl
                ? `<a class="btn-secondary btn-sm t-small" href="${esc(p.demoUrl)}" target="_blank" rel="noopener">Live demo ↗</a>`
                : ""
            }
            <a class="btn-secondary btn-sm t-small" href="${esc(p.repoUrl)}" target="_blank" rel="noopener">View source on GitHub ↗</a>
            <a class="btn-secondary btn-sm t-small" href="#/contact">Ask about this build</a>
          </div>
        </div>

        <div class="col-7-12">
          <h2 class="t-lead">System Architecture</h2>
          <div class="arch-box">
            <pre>${esc(p.architecture)}</pre>
          </div>

          <h2 class="t-lead" style="margin-top:32px;">Skill Pokédex Party Used</h2>
          <div style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
            ${relatedSkills
              .map(
                (sk) => `
              <button type="button" class="btn-secondary" style="height:auto;padding:10px 12px;justify-content:flex-start;gap:12px;text-align:left;white-space:normal;min-width:0;" data-detail-skill="${esc(sk.id)}">
                <span style="width:40px;height:40px;background:${esc(sk.stageBg)};padding:3px;border:1px solid var(--ink);display:inline-flex;flex-shrink:0;">
                  ${spriteToSvg(sk.sprite, sk.palette)}
                </span>
                <span>
                  <span class="t-micro t-mono" style="display:block;">${esc(sk.dexNumber)} ${esc(sk.pokemonName)}</span>
                  <span class="t-small fw-600" style="display:block;">${esc(sk.skillName)}</span>
                </span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:64px;padding-top:24px;border-top:var(--rule);">
        <div class="col-1-6">
          <a class="btn-text t-small u-anim" href="#/projects/${esc(prev.id)}">← ${esc(prev.dexCode)} ${esc(prev.title.split(" — ")[0])}</a>
        </div>
        <div class="col-7-12" style="text-align:right;">
          <a class="btn-text t-small u-anim" href="#/projects/${esc(next.id)}">${esc(next.dexCode)} ${esc(next.title.split(" — ")[0])} →</a>
        </div>
      </div>
    </section>
  `;

  document.getElementById("detail-run-cli")?.addEventListener("click", () => {
    store.pendingTerminalCommand = p.demoCommand;
    window.location.hash = "#/terminal";
  });

  main.querySelectorAll<HTMLButtonElement>("[data-detail-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.detailSkill) openSkillModal(btn.dataset.detailSkill);
    });
  });
}
