import { openSkillModal } from "../components/partner";
import { EASTER_EGGS, SKILL_DEX } from "../data/pokedex";
import { PROFILE_CONFIG } from "../data/profile";
import { esc, renderSpriteToCanvas, spriteToSvg } from "../engine/pixel";
import { store } from "../engine/state";

const TYPE_FILTERS = ["all", "Psychic", "Electric", "Steel", "Grass", "Ghost", "Normal"];

export function renderPokedexView(main: HTMLElement): void {
  document.title = `Skill Pokédex — ${PROFILE_CONFIG.heroWordmark}`;

  main.innerHTML = `
    <section class="sub-sec" data-surface="sodium" data-section="pokedex">
      <div class="grid">
        <p class="col-1-3 t-micro">(Skill &amp; Tool Pokédex)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Engineering Stack Dex</h1>
          <p class="t-body" style="margin-top:14px;">
            Every core AI framework, data tool, and Linux subsystem mapped to a pixel-rendered Pokémon entry with base stats and type matchups. Catch wild entries inside the <a class="u-anim fw-600" href="#/terminal">CLI Terminal</a> to unlock them as your active roaming partner.
          </p>
        </div>
      </div>

      <div class="grid" style="margin-top:36px;">
        <div class="col-full" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding-block:14px;border-top:var(--rule);border-bottom:var(--rule);">
          <div class="seg-group" role="group" aria-label="Filter skills by Pokemon type" id="dex-type-filters">
            ${TYPE_FILTERS.map(
              (t) =>
                `<button type="button" class="chip-toggle t-micro" data-type="${esc(t)}" data-type-filter="${esc(t)}" aria-pressed="${store.pokedexFilters.type === t ? "true" : "false"}">${t === "all" ? `All Types (${SKILL_DEX.length})` : esc(t)}</button>`
            ).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
            <button type="button" class="chip-toggle t-micro" id="dex-caught-toggle" aria-pressed="${store.pokedexFilters.caughtOnly ? "true" : "false"}">Caught Only</button>
            <span class="t-micro t-mono fw-600" id="dex-progress-pill"></span>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-full" id="dex-cards-mount"></div>
      </div>

      <div class="grid" style="margin-top:72px;padding-top:40px;border-top:var(--rule-strong);">
        <p class="col-1-3 t-micro">(Hidden Grid Easter Eggs)</p>
        <div class="col-5-12">
          <h2 class="t-h2">Secret Pixel Sprites (${store.persisted.discoveredEggs.length} / ${EASTER_EGGS.length})</h2>
          <p class="t-small" style="margin-top:8px;">
            Four rare sprites are tucked across the Home Poster Wall weaves and Hero Pixel Matrix. Uncover them to complete the grid.
          </p>
        </div>
        <div class="col-full eggs-grid" id="dex-eggs-mount"></div>
      </div>
    </section>
  `;

  const typeBtns = main.querySelectorAll<HTMLButtonElement>("[data-type-filter]");
  const caughtToggle = document.getElementById("dex-caught-toggle") as HTMLButtonElement | null;
  const progressEl = document.getElementById("dex-progress-pill");
  const mount = document.getElementById("dex-cards-mount");
  const eggsMount = document.getElementById("dex-eggs-mount");

  function renderCards(): void {
    if (!mount) return;
    const caughtTotal = store.persisted.caughtIds.length;
    if (progressEl) {
      progressEl.textContent = `Caught: ${caughtTotal}/${SKILL_DEX.length} · Eggs: ${store.persisted.discoveredEggs.length}/${EASTER_EGGS.length}`;
    }

    typeBtns.forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.typeFilter === store.pokedexFilters.type ? "true" : "false");
    });
    caughtToggle?.setAttribute("aria-pressed", store.pokedexFilters.caughtOnly ? "true" : "false");

    const filtered = SKILL_DEX.filter((sk) => {
      if (store.pokedexFilters.type !== "all" && !sk.types.includes(store.pokedexFilters.type as never)) return false;
      if (store.pokedexFilters.caughtOnly && !store.isCaught(sk.id)) return false;
      return true;
    });

    if (filtered.length === 0) {
      mount.innerHTML = `
        <div class="empty-state-box" style="background:var(--paper);">
          <h2 class="t-lead">No Pokédex entries match that filter.</h2>
          <p class="t-small t-muted">You can catch wild entries in the CLI Terminal or reset the filters below.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button type="button" class="btn-primary btn-sm t-small" id="dex-reset-btn"><span>Show All Entries</span></button>
            <a class="btn-secondary btn-sm t-small" href="#/terminal">Open CLI Terminal</a>
          </div>
        </div>
      `;
      document.getElementById("dex-reset-btn")?.addEventListener("click", () => {
        store.pokedexFilters = { type: "all", caughtOnly: false };
        renderCards();
      });
      return;
    }

    mount.innerHTML = `
      <div class="pokedex-preview-grid">
        ${filtered
          .map((sk) => {
            const caught = store.isCaught(sk.id);
            const isPartner = store.persisted.activePartnerId === sk.id;
            const totalStat =
              sk.baseStats.proficiency +
              sk.baseStats.systems +
              sk.baseStats.production +
              sk.baseStats.speed;
            return `
            <button type="button" class="dex-card" data-open-skill-card="${esc(sk.id)}" aria-label="Inspect ${esc(sk.pokemonName)} — ${esc(sk.skillName)}">
              <div class="dex-card-stage" style="background-color:${esc(sk.stageBg)};">
                <span class="dex-card-num t-micro t-mono">${esc(sk.dexNumber)}</span>
                <span class="dex-card-caught-tag t-micro${caught ? "" : " is-wild"}">${isPartner ? "Partner" : caught ? "Caught" : "Wild"}</span>
                <canvas data-dex-canvas="${esc(sk.id)}" aria-hidden="true"></canvas>
              </div>
              <div class="dex-card-body">
                <div class="t-micro t-muted">${esc(sk.pokemonName)} · ${esc(sk.speciesTitle)}</div>
                <h2 class="t-small fw-600">${esc(sk.skillName)}</h2>
                <div class="dex-card-types">
                  ${sk.types.map((t) => `<span class="type-block type-${esc(t)}">${esc(t)}</span>`).join("")}
                </div>
                <p class="t-micro t-muted" style="line-height:1.35;">${esc(sk.description.slice(0, 88))}...</p>
                <div class="dex-stat-mini t-micro">
                  <span>Base Stat Total</span>
                  <span class="t-mono fw-600">${totalStat} / 400</span>
                </div>
              </div>
            </button>
          `;
          })
          .join("")}
      </div>
    `;

    filtered.forEach((sk) => {
      const canvas = mount.querySelector<HTMLCanvasElement>(`canvas[data-dex-canvas="${sk.id}"]`);
      if (canvas) renderSpriteToCanvas(canvas, sk.sprite, sk.palette);
    });

    mount.querySelectorAll<HTMLButtonElement>("[data-open-skill-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.openSkillCard) openSkillModal(btn.dataset.openSkillCard);
      });
    });
  }

  function renderEggs(): void {
    if (!eggsMount) return;
    eggsMount.innerHTML = EASTER_EGGS.map((egg) => {
      const found = store.persisted.discoveredEggs.includes(egg.id);
      return `
        <div class="egg-card${found ? " is-found" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="t-micro t-mono fw-600">${found ? esc(egg.dexNumber) : "???"}</span>
            <span class="t-micro fw-600">${found ? "Discovered" : "Hidden"}</span>
          </div>
          <div style="width:84px;height:84px;border:1px solid var(--ink);background:var(--paper);padding:8px;display:flex;align-items:center;justify-content:center;">
            ${spriteToSvg(egg.sprite, egg.palette, { silhouette: !found, silhouetteColor: "#0A0A0A" })}
          </div>
          <h3 class="t-small fw-600">${found ? esc(egg.pokemonName) : "Undiscovered Pixel Sprite"}</h3>
          <p class="t-micro">${found ? esc(egg.locationLabel) : `Clue: ${esc(egg.clue)}`}</p>
        </div>
      `;
    }).join("");
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      store.pokedexFilters.type = btn.dataset.typeFilter || "all";
      renderCards();
    });
  });

  caughtToggle?.addEventListener("click", () => {
    store.pokedexFilters.caughtOnly = !store.pokedexFilters.caughtOnly;
    renderCards();
  });

  renderCards();
  renderEggs();

  const unsub = store.subscribe((ev) => {
    if (ev === "dex" || ev === "partner" || ev === "egg") {
      renderCards();
      renderEggs();
    }
  });
  store.routeCleanup.push(unsub);
}
