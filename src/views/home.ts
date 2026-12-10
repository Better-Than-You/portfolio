import { openSkillModal, showDiscoveryToast } from "../components/partner";
import { EASTER_EGGS, getEggById, SKILL_DEX } from "../data/pokedex";
import { DOMAINS, PROFILE_CONFIG, type DomainId } from "../data/profile";
import { PROJECTS } from "../data/projects";
import {
  esc,
  getWeaveFn,
  initHeroCanvas,
  renderSpriteToCanvas,
  spriteToSvg,
  svgBitmapText,
  TOKENS,
  weaveBasket,
  weaveCross,
  weavePlus,
  weaveTartan
} from "../engine/pixel";
import { store } from "../engine/state";

export function renderHome(main: HTMLElement): void {
  document.title = `${PROFILE_CONFIG.heroWordmark} — ${PROFILE_CONFIG.roleHeadline}`;

  const caughtCount = store.persisted.caughtIds.length;
  const eggCount = store.persisted.discoveredEggs.length;

  main.innerHTML = `
    <section class="hero-sec" id="hero" data-surface="sodium" data-section="hero">
      <h1 class="visually-hidden">${esc(PROFILE_CONFIG.displayName)} — ${esc(PROFILE_CONFIG.roleHeadline)}</h1>
      <div class="grid" style="padding-inline:0;">
        <div class="hero-top-address t-lead reveal-text">
          <div>${esc(PROFILE_CONFIG.displayName)}</div>
          <div>${esc(PROFILE_CONFIG.degree)} · ${esc(PROFILE_CONFIG.graduationYear)}</div>
        </div>
        <div class="hero-top-meta t-micro">
          <div>${esc(PROFILE_CONFIG.availability)}</div>
          <div style="margin-top:4px;">${esc(PROFILE_CONFIG.university)} · ${esc(PROFILE_CONFIG.location)}</div>
        </div>
      </div>

      <figure class="hero-display-wrap">
        <canvas class="hero-canvas" id="hero-canvas" role="button" tabindex="0" aria-label="Interactive pixel display showing ${esc(PROFILE_CONFIG.heroWordmark)}. Press to cycle states."></canvas>
        <div class="grid hero-sub-row" style="padding-inline:0;">
          <figcaption class="hero-caption t-micro" id="hero-cycle-caption">${esc(PROFILE_CONFIG.heroCycle[0].caption)}</figcaption>
          <div class="hero-cta-inline">
            <a class="btn-primary btn-sm t-small" href="#/projects"><span>Explore Projects (${PROJECTS.length})</span></a>
            <a class="btn-secondary btn-sm t-small" href="#/pokedex">Skill Pokédex</a>
          </div>
        </div>
      </figure>

      <div class="grid hero-bottom-row" style="padding-inline:0;">
        <div class="hero-split-wrap t-lead reveal-text">
          ${PROFILE_CONFIG.heroSplit
            .map(
              (line) =>
                `<div class="split-line"><span>${esc(line.left)}</span><span class="frag-right">${esc(line.right)}</span></div>`
            )
            .join("")}
        </div>
        <p class="hero-final-wrap t-small">${esc(PROFILE_CONFIG.heroFinal)}</p>
      </div>
    </section>

    <section class="sec" id="about" data-surface="sodium" data-section="about">
      <div class="grid">
        <p class="col-1-3 t-micro">(About)</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(PROFILE_CONFIG.aboutLead)}</h2>
      </div>
      <div class="grid about-paras">
        <p class="about-para-1 t-body">${esc(PROFILE_CONFIG.aboutP1)}</p>
        <p class="about-para-2 t-body">${esc(PROFILE_CONFIG.aboutP2)}</p>
      </div>
      <div class="grid about-specs-row">
        ${PROFILE_CONFIG.linuxSpecs
          .map(
            (spec) => `
          <div class="spec-cell">
            <div class="t-micro">${esc(spec.label)}</div>
            <div class="t-small spec-value">${esc(spec.value)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </section>

    <section class="sec" id="numbers" data-surface="ink" data-section="numbers">
      <h2 class="visually-hidden">Portfolio metrics and Pokédex completion progress</h2>
      <div class="grid">
        <p class="col-1-3 t-micro">(In numbers)</p>
      </div>
      <div class="grid">
        <div class="stats-items" id="stats-items"></div>
      </div>

      <div class="grid dex-matrix-block">
        <div class="col-1-4">
          <p class="t-micro">(Skill Pokédex &amp; Hidden Grid Matrix)</p>
          <p class="t-small t-paper" style="margin-top:8px;" id="dex-matrix-summary">
            ${caughtCount} of ${SKILL_DEX.length} skill Pokémon caught · ${eggCount} of ${EASTER_EGGS.length} hidden sprites found.
          </p>
        </div>
        <div class="col-5-12">
          <div class="dex-matrix-grid" id="dex-matrix-grid"></div>
          <div class="dex-matrix-legend t-micro">
            <span class="legend-item"><span class="legend-swatch" style="background:var(--sodium);border-color:var(--sodium);"></span>Caught Skill (${caughtCount})</span>
            <span class="legend-item"><span class="legend-swatch" style="background:transparent;border-color:var(--sodium);"></span>Wild in CLI (${SKILL_DEX.length - caughtCount})</span>
            <span class="legend-item"><span class="legend-swatch" style="background:var(--mint);border-color:var(--mint);"></span>Hidden Egg Found (${eggCount}/${EASTER_EGGS.length})</span>
            <a class="btn-text t-micro u-anim" href="#/terminal" style="margin-left:auto;">Open CLI to catch more →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="domains" data-surface="ink" data-section="domains">
      <div class="grid">
        <p class="col-1-3 t-micro">(Core Domains)</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">Four kinds of work, mapped like Pokémon types.</h2>
      </div>
      <div class="grid tracks-grid" id="tracks-grid"></div>
    </section>

    <section class="sec" id="projects-preview" data-surface="paper" data-section="projects">
      <div class="grid">
        <p class="col-1-3 t-micro">(Selected Projects)</p>
        <h2 class="col-5-12 t-h2 reveal-text">Offline AI, retrieval systems, and full-stack apps, built end to end.</h2>
      </div>
      <div class="grid featured-cols" id="featured-cols"></div>
      <div class="grid" style="margin-top:40px;">
        <div class="col-full" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
          <a class="btn-primary t-small" href="#/projects"><span>Browse &amp; Filter All ${PROJECTS.length} Projects</span></a>
          <a class="btn-text t-small u-anim" href="#/terminal">Inspect builds via Linux shell →</a>
        </div>
      </div>
    </section>

    <section class="sec" id="pokedex-preview" data-surface="sodium" data-section="pokedex">
      <div class="grid">
        <p class="col-1-3 t-micro">(Skill &amp; Tool Pokédex)</p>
        <h2 class="col-5-12 t-h2 reveal-text">Tools and skills from my six projects, self-rated with base stats.</h2>
        <div class="col-full pokedex-preview-grid" id="home-pokedex-grid"></div>
        <div class="col-full" style="margin-top:36px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;">
          <a class="btn-primary t-small" href="#/pokedex"><span>Open Full Skill Pokédex (${SKILL_DEX.length})</span></a>
          <a class="btn-text t-small u-anim" href="#/terminal">Catch wild entries with 'scan' &amp; 'catch' →</a>
        </div>
      </div>
    </section>

    <section class="sec" id="poster" data-surface="paper" data-section="poster">
      <div class="grid">
        <div class="poster-head-left t-small">
          <div>${esc(PROFILE_CONFIG.graduationYear)}</div>
          <div>${esc(PROFILE_CONFIG.heroWordmark)}</div>
          <div>Linux &amp; AI Lab</div>
          <div>Pixel Weave Spec</div>
        </div>
        <h2 class="poster-head-right t-h2">
          <div>Interactive system poster wall.</div>
          <div>Click tiles to shuffle patterns and uncover hidden pixel sprites.</div>
        </h2>
      </div>
      <div class="grid">
        <figure class="col-full">
          <div class="poster-wall-wrap" id="poster-wall"></div>
          <figcaption class="poster-caption t-micro">
            <span>(Click any geometric weave tile to cycle its palette. Hint: 3 hidden Pokémon sprites live inside specific weaves when clicked 3 times.)</span>
            <span class="t-mono fw-600" id="poster-egg-counter">Hidden Sprites Found: ${eggCount} / ${EASTER_EGGS.length}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="sec" id="home-cta" data-surface="sodium" data-section="contact">
      <div class="grid">
        <p class="col-1-3 t-micro">(Next Steps)</p>
        <div class="col-5-12">
          <h2 class="t-h2">Hiring an AI/ML, data, or software intern?</h2>
          <p class="t-body" style="margin-top:16px;">
            I am open to AI/ML, data and software internships, and remote work is fine. Run <span class="t-mono fw-600">neofetch</span> in the terminal to see my setup, or go straight to the contact page for my email, coursework and links.
          </p>
          <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:14px;">
            <a class="btn-primary t-small" href="#/terminal"><span>Open the Terminal</span></a>
            <a class="btn-secondary t-small" href="#/contact">Contact &amp; Profile</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // 1. Hero Canvas + MissingNo Easter Egg hook
  const heroCanvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  const heroCaption = document.getElementById("hero-cycle-caption");
  if (heroCanvas && heroCaption) {
    const cleanupHero = initHeroCanvas(heroCanvas, heroCaption, () => {
      const egg = getEggById("egg-missingno");
      if (egg && store.discoverEgg(egg.id)) {
        showDiscoveryToast(
          `Hidden Sprite Found: ${egg.pokemonName}`,
          `${egg.dexNumber} · Unlocked via Hero Pixel Matrix cycle!`,
          spriteToSvg(egg.sprite, egg.palette)
        );
      }
    });
    heroCanvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        heroCanvas.click();
      }
    });
    store.routeCleanup.push(cleanupHero);
  }

  // 2. Giant Bitmap Stats + Interactive Dex Matrix
  const renderStatsAndMatrix = () => {
    const statsWrap = document.getElementById("stats-items");
    const matrixWrap = document.getElementById("dex-matrix-grid");
    const matrixSummary = document.getElementById("dex-matrix-summary");
    if (!statsWrap || !matrixWrap) return;

    const cCount = store.persisted.caughtIds.length;
    const eCount = store.persisted.discoveredEggs.length;

    const statsData = [
      { val: PROJECTS.length, label: "projects built" },
      { val: DOMAINS.length, label: "core domains" },
      { val: SKILL_DEX.length, label: "skill dex entries" },
      { val: cCount, label: "party caught" },
      { val: eCount, label: "hidden sprites" }
    ];

    statsWrap.innerHTML = statsData
      .map(
        (s) => `
      <div class="stat-item">
        <div>${svgBitmapText(String(s.val).padStart(2, "0"), 9, TOKENS.sodium, { className: "stat-svg", ariaHidden: true })}</div>
        <p class="t-small t-sodium stat-label">${esc(s.label)}</p>
      </div>
    `
      )
      .join("");

    if (matrixSummary) {
      matrixSummary.textContent = `${cCount} of ${SKILL_DEX.length} skill Pokémon caught · ${eCount} of ${EASTER_EGGS.length} hidden sprites found.`;
    }

    const skillCells = SKILL_DEX.map((sk) => {
      const caught = store.isCaught(sk.id);
      return `
        <button
          type="button"
          class="dex-cell-btn${caught ? " is-caught" : ""}"
          data-open-skill="${esc(sk.id)}"
          title="${esc(sk.dexNumber)} ${esc(sk.pokemonName)} — ${esc(sk.skillName)} (${caught ? "Caught" : "Wild"})"
          aria-label="${esc(sk.pokemonName)}, ${esc(sk.skillName)}, ${caught ? "caught" : "wild"}"
        >
          ${spriteToSvg(sk.sprite, sk.palette, { silhouette: !caught, silhouetteColor: TOKENS.sodium })}
        </button>
      `;
    }).join("");

    const eggCells = EASTER_EGGS.map((egg) => {
      const found = store.persisted.discoveredEggs.includes(egg.id);
      return `
        <button
          type="button"
          class="dex-cell-btn is-egg${found ? " is-caught" : ""}"
          data-egg-jump="true"
          title="${found ? `${egg.dexNumber} ${egg.pokemonName} — Discovered` : `Hidden Sprite — Clue: ${egg.clue}`}"
          aria-label="${found ? `${egg.pokemonName} discovered` : "Undiscovered hidden sprite"}"
        >
          ${
            found
              ? spriteToSvg(egg.sprite, egg.palette)
              : `<span class="t-mono fw-600" style="font-size:1rem;">?</span>`
          }
        </button>
      `;
    }).join("");

    matrixWrap.innerHTML = skillCells + eggCells;
    matrixWrap.querySelectorAll<HTMLButtonElement>("[data-open-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.openSkill) openSkillModal(btn.dataset.openSkill);
      });
    });
    matrixWrap.querySelectorAll<HTMLButtonElement>("[data-egg-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("poster")?.scrollIntoView({ behavior: store.persisted.motionOn ? "smooth" : "auto" });
      });
    });
  };

  renderStatsAndMatrix();
  const unsubMatrix = store.subscribe((ev) => {
    if (ev === "dex" || ev === "egg") {
      renderStatsAndMatrix();
      const counter = document.getElementById("poster-egg-counter");
      if (counter) counter.textContent = `Hidden Sprites Found: ${store.persisted.discoveredEggs.length} / ${EASTER_EGGS.length}`;
    }
  });
  store.routeCleanup.push(unsubMatrix);

  // 3. 4 Chromatic Domain Panels (with animated SVG pixel weaves)
  initDomainPanels();

  // 4. Selected Projects 3-column preview
  initFeaturedProjectsPreview();

  // 5. Skill Pokédex Preview (first 8 entries)
  renderHomePokedexPreview();
  const unsubDex = store.subscribe((ev) => {
    if (ev === "dex") renderHomePokedexPreview();
  });
  store.routeCleanup.push(unsubDex);

  // 6. Interactive Poster Wall + 3 Hidden Weave Easter Eggs
  initPosterWall();
}

function initDomainPanels(): void {
  const grid = document.getElementById("tracks-grid");
  if (!grid) return;

  grid.innerHTML = DOMAINS.map((d) => {
    const count = PROJECTS.filter((p) => p.domain === d.id).length;
    return `
      <div class="track-fig">
        <button type="button" class="track-panel-btn" data-domain-btn="${esc(d.id)}" style="--track-band:${esc(d.band)}" aria-label="${esc(d.label)} domain (${count} ${count === 1 ? "project" : "projects"}). Open filtered projects.">
          <svg class="track-panel-svg" viewBox="0 0 80 72" shape-rendering="crispEdges" aria-hidden="true"></svg>
          <div class="track-card-body">
            <div>
              <span class="type-block type-${esc(d.pokemonType)}">${esc(d.pokemonType)} Type</span>
              <p class="track-card-title" style="margin-top:10px;">${esc(d.label)}</p>
              <p class="t-small track-card-desc">${esc(d.desc)}</p>
            </div>
            <div class="track-card-foot">
              <span class="t-micro">${count} builds</span>
              <span class="t-small fw-600" aria-hidden="true">↗</span>
            </div>
          </div>
        </button>
      </div>
    `;
  }).join("");

  DOMAINS.forEach((d) => {
    const btn = grid.querySelector<HTMLButtonElement>(`[data-domain-btn="${d.id}"]`);
    const svg = btn?.querySelector("svg");
    if (!btn || !svg) return;

    const weave = getWeaveFn(d.weaveType);
    const cell = 4;
    const cols = 20;
    const rows = 18;
    let busy = false;
    let timer = 0;

    const draw = (phase: number) => {
      let out = `<rect x="0" y="0" width="${cols * cell}" height="${rows * cell}" fill="${d.colA}"/>`;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (weave(x, y, phase) === 1) {
            out += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${d.colB}"/>`;
          }
        }
      }
      svg.innerHTML = out;
    };
    draw(0);

    const play = () => {
      if (!store.persisted.motionOn || busy) return;
      busy = true;
      let step = 0;
      timer = window.setInterval(() => {
        step++;
        draw(step % 6);
        if (step >= 6) {
          window.clearInterval(timer);
          draw(0);
          busy = false;
        }
      }, 85);
    };

    btn.addEventListener("mouseenter", play);
    btn.addEventListener("focus", play);
    btn.addEventListener("click", () => {
      store.projectFilters.domain = d.id as DomainId;
      store.projectFilters.stack = "all";
      store.projectFilters.query = "";
      window.location.hash = "#/projects";
    });

    store.routeCleanup.push(() => window.clearInterval(timer));
  });
}

function initFeaturedProjectsPreview(): void {
  const wrap = document.getElementById("featured-cols");
  if (!wrap) return;

  const groups: Array<{ num: string; title: string; subtitle: string; domainFilter: DomainId; items: typeof PROJECTS }> = [
    {
      num: "01",
      title: "AI & LLM Systems",
      subtitle: "Cited news RAG & transformer question answering",
      domainFilter: "ml",
      items: PROJECTS.filter((p) => p.domain === "ml")
    },
    {
      num: "02",
      title: "Data Science & Evaluation",
      subtitle: "Seeded benchmarks & policy tuning",
      domainFilter: "data",
      items: PROJECTS.filter((p) => p.domain === "data")
    },
    {
      num: "03",
      title: "Linux Systems & Full-Stack",
      subtitle: "Offline C++ voice launcher, Flask, React & Vue apps",
      domainFilter: "linux",
      items: PROJECTS.filter((p) => p.domain === "linux" || p.domain === "tools").slice(0, 4)
    }
  ];

  wrap.innerHTML = groups
    .map(
      (g) => `
    <div class="featured-col">
      ${svgBitmapText(g.num, 7, TOKENS.ink, { className: "col-num-svg", ariaHidden: true })}
      <h3 class="t-lead">${esc(g.title)}</h3>
      <p class="t-micro t-muted" style="margin-top:4px;">${esc(g.subtitle)}</p>
      <div class="ruled-list">
        ${g.items
          .map(
            (p) => `
          <a class="ruled-row" href="#/projects/${esc(p.id)}" data-domain="${esc(p.domain)}">
            <div class="t-micro t-mono">${esc(p.dexCode)} · ${esc(p.year)} · ${esc(p.metrics[0]?.value || "")} ${esc(p.metrics[0]?.label || "")}</div>
            <div class="t-small ruled-row-title">${esc(p.title)}</div>
            <div class="t-micro ruled-row-meta">
              <span>${esc(p.stack.join(" · "))}</span>
            </div>
          </a>
        `
          )
          .join("")}
      </div>
      <div style="margin-top:14px;">
        <button type="button" class="btn-text t-micro u-anim" data-jump-domain="${esc(g.domainFilter)}">Filter ${esc(g.title)} →</button>
      </div>
    </div>
  `
    )
    .join("");

  wrap.querySelectorAll<HTMLButtonElement>("[data-jump-domain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.projectFilters.domain = (btn.dataset.jumpDomain as DomainId) || "all";
      store.projectFilters.stack = "all";
      store.projectFilters.query = "";
      window.location.hash = "#/projects";
    });
  });
}

function renderHomePokedexPreview(): void {
  const grid = document.getElementById("home-pokedex-grid");
  if (!grid) return;

  const preview = SKILL_DEX.slice(0, 8);
  grid.innerHTML = preview
    .map((sk) => {
      const caught = store.isCaught(sk.id);
      return `
      <button type="button" class="dex-card" data-open-dex="${esc(sk.id)}" aria-label="Inspect ${esc(sk.pokemonName)} for ${esc(sk.skillName)}">
        <div class="dex-card-stage" style="background-color:${esc(sk.stageBg)};">
          <span class="dex-card-num t-micro t-mono">${esc(sk.dexNumber)}</span>
          <span class="dex-card-caught-tag t-micro${caught ? "" : " is-wild"}">${caught ? "Caught" : "Wild"}</span>
          <canvas data-sprite-id="${esc(sk.id)}" aria-hidden="true"></canvas>
        </div>
        <div class="dex-card-body">
          <div class="t-micro t-muted">${esc(sk.pokemonName)} · ${esc(sk.speciesTitle)}</div>
          <h3 class="t-small fw-600">${esc(sk.skillName)}</h3>
          <div class="dex-card-types">
            ${sk.types.map((t) => `<span class="type-block type-${esc(t)}">${esc(t)}</span>`).join("")}
          </div>
          <div class="dex-stat-mini t-micro">
            <span>Proficiency</span>
            <span class="t-mono fw-600">${sk.baseStats.proficiency} / 100</span>
          </div>
        </div>
      </button>
    `;
    })
    .join("");

  preview.forEach((sk) => {
    const canvas = grid.querySelector<HTMLCanvasElement>(`canvas[data-sprite-id="${sk.id}"]`);
    if (canvas) renderSpriteToCanvas(canvas, sk.sprite, sk.palette);
  });

  grid.querySelectorAll<HTMLButtonElement>("[data-open-dex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.openDex) openSkillModal(btn.dataset.openDex);
    });
  });
}

function initPosterWall(): void {
  const wall = document.getElementById("poster-wall");
  if (!wall) return;

  const CHIPS_LEFT = {
    tl: [
      { text: `${PROFILE_CONFIG.heroWordmark} · LINUX LAB`, indent: 0 },
      { text: "CachyOS · Hyprland · fish", indent: 1 },
      { text: "Offline voice assistant,", indent: 0 },
      { text: "C++20 · Qt6 · llama.cpp", indent: 2 }
    ],
    mr: [
      { text: "AI & DATA SCIENCE STACK", indent: 1 },
      { text: "PyTorch · Transformers · LoRA", indent: 0 },
      { text: "RAG with ChromaDB & FAISS", indent: 2 }
    ],
    bl: [
      { text: "MY OWN LINUX TOOLS", indent: 1 },
      { text: "Arch & Hyprland scripts", indent: 0 },
      { text: "Built for my own desktop", indent: 2 }
    ]
  };

  const CHIPS_RIGHT = {
    tl: [
      { text: "SKILL POKÉDEX · 12 ENTRIES", indent: 0 },
      { text: "Psychic: LLM & RAG systems", indent: 1 },
      { text: "Grass: Data & Evaluation", indent: 0 },
      { text: "Electric: Linux & C++ systems", indent: 2 }
    ],
    mr: [
      { text: "INTERACTIVE CLI TERMINAL", indent: 1 },
      { text: "Run 'scan' & 'catch' live", indent: 0 },
      { text: "Swap your pixel partner", indent: 2 }
    ],
    bl: [
      { text: "HIDDEN PIXEL GRID EGGS", indent: 1 },
      { text: "Click weaves 3× to reveal", indent: 0 },
      { text: "rare sprites inside tiles", indent: 2 }
    ]
  };

  const chipsHTML = (data: typeof CHIPS_LEFT) => `
    <div class="poster-chips-layer" aria-hidden="true">
      <div class="chip-group chip-group-tl">
        ${data.tl.map((c) => `<span class="poster-chip-line t-small chip-indent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
      <div class="chip-group chip-group-mr">
        ${data.mr.map((c) => `<span class="poster-chip-line t-small chip-rindent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
      <div class="chip-group chip-group-bl">
        ${data.bl.map((c) => `<span class="poster-chip-line t-small chip-indent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
    </div>
  `;

  wall.innerHTML = `
    <div class="poster-stack poster-stack-left" id="poster-left">
      <button type="button" class="poster-mod" id="mod-m1" aria-label="Shuffle Plus weave tile"></button>
      <button type="button" class="poster-mod" id="mod-m3" aria-label="Shuffle Basket weave tile"></button>
      <button type="button" class="poster-mod" id="mod-m4" aria-label="Shuffle Tartan weave tile"></button>
      ${chipsHTML(CHIPS_LEFT)}
    </div>
    <div class="poster-stack poster-stack-right" id="poster-right">
      <button type="button" class="poster-mod" id="mod-m6" aria-label="Shuffle Tartan weave top tile"></button>
      <button type="button" class="poster-mod" id="mod-m2" aria-label="Shuffle Cross weave tile"></button>
      <button type="button" class="poster-mod" id="mod-m5" aria-label="Shuffle Basket weave bottom tile"></button>
      ${chipsHTML(CHIPS_RIGHT)}
    </div>
  `;

  const syncU = () => {
    const left = document.getElementById("poster-left");
    if (left) {
      wall.style.setProperty("--poster-u", `${Math.round(left.getBoundingClientRect().width / 8)}px`);
    }
  };
  syncU();
  window.addEventListener("resize", syncU, { passive: true });
  store.routeCleanup.push(() => window.removeEventListener("resize", syncU));

  const PALETTES: Array<[string, string]> = [
    ["#F3ACF0", "#FF5A36"],
    ["#2370E8", "#18B47E"],
    ["#F5B700", "#FF5A36"],
    ["#F3ACF0", "#2370E8"],
    ["#18B47E", "#F5B700"],
    ["#A98BF7", "#FF5A36"]
  ];

  const MODULES: Array<{
    id: string;
    cols: number;
    rows: number;
    paletteIdx: number;
    weave: (x: number, y: number, p: number) => number;
    solidMask: (x: number, y: number) => number;
    eggId?: string;
  }> = [
    { id: "mod-m1", cols: 20, rows: 24, paletteIdx: 0, weave: weavePlus, solidMask: (_x, y) => (y < 6 ? 0 : -1), eggId: "egg-shiny-porygon" },
    { id: "mod-m2", cols: 20, rows: 24, paletteIdx: 1, weave: weaveCross, solidMask: (x) => (x >= 13 ? 1 : -1), eggId: "egg-unown-l" },
    { id: "mod-m3", cols: 20, rows: 20, paletteIdx: 2, weave: weaveBasket, solidMask: (_x, y) => (y >= 13 ? 0 : -1) },
    { id: "mod-m4", cols: 20, rows: 20, paletteIdx: 3, weave: weaveTartan, solidMask: (_x, y) => (y >= 15 ? 1 : -1) },
    { id: "mod-m5", cols: 20, rows: 20, paletteIdx: 4, weave: weaveBasket, solidMask: (x) => (x < 4 ? 0 : -1), eggId: "egg-rotom-fan" },
    { id: "mod-m6", cols: 20, rows: 20, paletteIdx: 5, weave: weaveTartan, solidMask: (_x, y) => (y < 4 ? 0 : -1) }
  ];

  MODULES.forEach((mod) => {
    const btn = document.getElementById(mod.id);
    if (!btn) return;
    const cell = 4;
    const w = mod.cols * cell;
    const h = mod.rows * cell;
    let palIdx = mod.paletteIdx;
    let phase = 0;
    let clicks = 0;
    let timer = 0;

    const draw = () => {
      const [colA, colB] = PALETTES[palIdx];
      let rects = `<rect x="0" y="0" width="${w}" height="${h}" fill="${colA}"/>`;
      for (let y = 0; y < mod.rows; y++) {
        for (let x = 0; x < mod.cols; x++) {
          const mask = mod.solidMask(x, y);
          const tone = mask !== -1 ? mask : mod.weave(x, y, phase);
          if (tone === 1) {
            rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${colB}"/>`;
          }
        }
      }

      // If this module holds an already-discovered Easter egg, embed its crisp pixel sprite subtly in the corner!
      const egg = mod.eggId ? getEggById(mod.eggId) : undefined;
      if (egg && store.persisted.discoveredEggs.includes(egg.id)) {
        const ox = (mod.cols - 16) * cell - 4;
        const oy = (mod.rows - 16) * cell - 4;
        rects += `<rect x="${ox - 2}" y="${oy - 2}" width="${16 * 3 + 4}" height="${16 * 3 + 4}" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1"/>`;
        for (let sy = 0; sy < egg.sprite.length; sy++) {
          for (let sx = 0; sx < egg.sprite[sy].length; sx++) {
            const ch = egg.sprite[sy][sx];
            if (ch === "." || ch === " ") continue;
            rects += `<rect x="${ox + sx * 3}" y="${oy + sy * 3}" width="3" height="3" fill="${egg.palette[ch] || "#0A0A0A"}"/>`;
          }
        }
      }

      btn.innerHTML = `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
    };

    draw();

    btn.addEventListener("click", () => {
      clicks++;
      palIdx = (palIdx + 1) % PALETTES.length;
      if (mod.eggId && clicks >= 3) {
        const egg = getEggById(mod.eggId);
        if (egg && store.discoverEgg(egg.id)) {
          showDiscoveryToast(
            `Hidden Sprite Found: ${egg.pokemonName}`,
            `${egg.dexNumber} · Discovered inside the ${egg.title}!`,
            spriteToSvg(egg.sprite, egg.palette)
          );
        }
      }

      if (!store.persisted.motionOn) {
        phase = (phase + 1) % 6;
        draw();
        return;
      }
      window.clearInterval(timer);
      let steps = 0;
      draw();
      timer = window.setInterval(() => {
        phase = (phase + 1) % 6;
        draw();
        steps++;
        if (steps >= 4) window.clearInterval(timer);
      }, 65);
    });

    store.routeCleanup.push(() => window.clearInterval(timer));
  });
}
