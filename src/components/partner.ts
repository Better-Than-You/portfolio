import { EASTER_EGGS, getSkillById, SKILL_DEX } from "../data/pokedex";
import { PROJECTS } from "../data/projects";
import { esc, renderSpriteToCanvas, spriteToSvg } from "../engine/pixel";
import { store } from "../engine/state";

export function showDiscoveryToast(title: string, subtitle: string, spriteSvg?: string): void {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const card = document.createElement("div");
  card.className = "toast-card";
  card.innerHTML = `
    ${spriteSvg || ""}
    <div>
      <div class="t-small fw-600" style="color:var(--mint);">${esc(title)}</div>
      <div class="t-micro" style="margin-top:3px;color:var(--paper);">${esc(subtitle)}</div>
    </div>
  `;
  region.appendChild(card);
  window.setTimeout(() => {
    card.remove();
  }, 4600);
}

export function openSkillModal(skillId: string): void {
  const root = document.getElementById("modal-root");
  const skill = getSkillById(skillId);
  if (!root || !skill) return;

  const caught = store.isCaught(skill.id);
  const isPartner = store.persisted.activePartnerId === skill.id;
  const related = PROJECTS.filter((p) => skill.relatedProjectIds.includes(p.id));

  const renderStatBar = (label: string, val: number) => {
    const filled = Math.round(val / 10);
    let segs = "";
    for (let i = 0; i < 10; i++) {
      segs += `<span class="stat-bar-seg${i < filled ? " is-filled" : ""}"></span>`;
    }
    return `
      <div class="stat-bar-row">
        <span class="t-micro">${esc(label)}</span>
        <span class="t-micro t-mono fw-600">${val}</span>
        <div class="stat-bar-track" aria-label="${esc(label)} ${val} out of 100">${segs}</div>
      </div>
    `;
  };

  root.innerHTML = `
    <div class="modal-backdrop" id="skill-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="skill-modal-title">
      <div class="modal-panel">
        <div class="modal-header">
          <div>
            <div class="t-micro t-mono">${esc(skill.dexNumber)} · ${esc(skill.speciesTitle)} · ${caught ? "Caught in Party" : "Wild — Catch in CLI"}</div>
            <h2 id="skill-modal-title" class="t-h2" style="margin-top:6px;">${esc(skill.pokemonName)} — ${esc(skill.skillName)}</h2>
          </div>
          <button type="button" class="btn-secondary btn-sm t-micro" id="skill-modal-close" aria-label="Close Pokedex entry">Close (ESC)</button>
        </div>

        <div class="modal-grid">
          <div>
            <div class="modal-sprite-frame" style="background-color:${esc(skill.stageBg)};">
              <canvas id="skill-modal-canvas" role="img" aria-label="${esc(skill.pokemonName)} pixel sprite"></canvas>
            </div>
            <div class="dex-card-types" style="margin-top:12px;">
              ${skill.types.map((t) => `<span class="type-block type-${esc(t)}">${esc(t)}</span>`).join("")}
            </div>
            <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;">
              ${
                caught
                  ? `<button type="button" class="btn-primary btn-sm t-small" id="modal-set-partner" ${isPartner ? "disabled" : ""}><span>${isPartner ? "Active Partner" : "Set as Active Partner"}</span></button>`
                  : `<button type="button" class="btn-primary btn-sm t-small" id="modal-hunt-cli"><span>Track & Catch in CLI</span></button>`
              }
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:18px;">
            <p class="t-body">${esc(skill.description)}</p>
            <div style="padding-top:12px;border-top:1px solid var(--ink);">
              <div class="t-micro fw-600" style="margin-bottom:6px;">Super Effective Against</div>
              <p class="t-small">${esc(skill.effectiveAgainst)}</p>
            </div>
            <div style="padding-top:12px;border-top:1px solid var(--ink);">
              <div class="t-micro fw-600" style="margin-bottom:10px;">Engineering Base Stats</div>
              <div class="stat-bars-list">
                ${renderStatBar("Proficiency", skill.baseStats.proficiency)}
                ${renderStatBar("Systems Depth", skill.baseStats.systems)}
                ${renderStatBar("Production", skill.baseStats.production)}
                ${renderStatBar("Tooling Speed", skill.baseStats.speed)}
              </div>
              <p class="t-micro t-muted" style="margin-top:10px;">Base stats are self-rated.</p>
            </div>
            ${
              related.length > 0
                ? `<div style="padding-top:12px;border-top:1px solid var(--ink);">
                    <div class="t-micro fw-600" style="margin-bottom:8px;">Used in Portfolio Builds</div>
                    <div style="display:flex;flex-wrap:wrap;gap:10px;">
                      ${related
                        .map(
                          (p) =>
                            `<a class="btn-text t-small u-anim" href="#/projects/${esc(p.id)}" data-close-modal="true">${esc(p.dexCode)} ${esc(p.title.split(" — ")[0])} →</a>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </div>
      </div>
    </div>
  `;

  document.documentElement.classList.add("modal-open");
  const canvas = document.getElementById("skill-modal-canvas") as HTMLCanvasElement | null;
  if (canvas) renderSpriteToCanvas(canvas, skill.sprite, skill.palette);

  const close = () => {
    root.innerHTML = "";
    document.documentElement.classList.remove("modal-open");
    document.removeEventListener("keydown", onEsc);
  };
  const onEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };
  document.addEventListener("keydown", onEsc);

  document.getElementById("skill-modal-close")?.addEventListener("click", close);
  document.getElementById("skill-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) close();
  });
  root.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", close));

  document.getElementById("modal-set-partner")?.addEventListener("click", () => {
    store.setPartner(skill.id);
    showDiscoveryToast(
      `${skill.pokemonName} is now your partner`,
      `Active across all sections (${skill.skillName})`,
      spriteToSvg(skill.sprite, skill.palette)
    );
    close();
  });

  document.getElementById("modal-hunt-cli")?.addEventListener("click", () => {
    store.pendingTerminalCommand = `scan ${skill.id}`;
    close();
    window.location.hash = "#/terminal";
  });
}

// Section-aware fallback lines, used when a partner has no reaction of its own for a section.
const SECTION_REACTIONS: Record<string, (name: string) => string> = {
  hero: (n) => `${n} is watching the SUJATRO grid. Click it to change the display!`,
  about: (n) => `${n} read the About bit. A TA who runs voice models offline, noted.`,
  numbers: (n) => `${n} counted the builds and the Dex. All of them offline-friendly.`,
  domains: (n) => `${n} likes four tracks: AI, data, Linux and full-stack.`,
  projects: (n) => `${n} scanned the builds. Dex and the cited-answer RAG look fun.`,
  pokedex: (n) => `${n} feels at home in the Skill Dex.`,
  poster: (n) => `${n} senses hidden sprites in the weave...`,
  terminal: (n) => `${n} is waiting in the shell. Try 'neofetch' or 'scan'!`,
  contact: (n) => `${n} says: Sujatro is open to AI/ML, data and software internships.`
};

// Reactive Pixel Partner Dock
let partnerPopoverOpen = false;
let bubbleVisible = true;

export function initPartnerWidget(): void {
  const dock = document.getElementById("partner-dock");
  if (!dock) return;

  function getReactionText(partnerId: string, sectionKey: string): string {
    const partner = getSkillById(partnerId) || SKILL_DEX[0];
    return (
      partner.reactions[sectionKey] ||
      SECTION_REACTIONS[sectionKey]?.(partner.pokemonName) ||
      SECTION_REACTIONS.hero(partner.pokemonName)
    );
  }

  function render(): void {
    const partner = getSkillById(store.persisted.activePartnerId) || SKILL_DEX[0];
    const caughtList = SKILL_DEX.filter((s) => store.isCaught(s.id));
    const reaction = getReactionText(partner.id, store.currentSection);

    if (store.persisted.partnerMinimized) {
      dock!.innerHTML = `
        <button type="button" class="partner-bar t-micro" id="partner-expand-btn" aria-label="Show pixel partner ${esc(partner.pokemonName)}">
          <span>${esc(partner.pokemonName)} · ${caughtList.length}/${SKILL_DEX.length}</span>
        </button>
      `;
      document.getElementById("partner-expand-btn")?.addEventListener("click", () => {
        store.setPartnerMinimized(false);
      });
      return;
    }

    dock!.innerHTML = `
      ${
        partnerPopoverOpen
          ? `<div class="partner-popover" role="dialog" aria-label="Partner Pokemon controls">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="t-micro fw-600">Partner Party (${caughtList.length}/${SKILL_DEX.length})</span>
                <button type="button" class="btn-text t-micro u-anim" id="partner-pop-close">Close</button>
              </div>
              <p class="t-micro t-muted">Catch more skills in the CLI to unlock new roaming partners. Eggs found: ${store.persisted.discoveredEggs.length}/${EASTER_EGGS.length}.</p>
              <div class="partner-switch-list">
                ${caughtList
                  .map(
                    (s) => `
                    <button type="button" class="partner-pick-btn" data-pick-partner="${esc(s.id)}" aria-current="${s.id === partner.id ? "true" : "false"}">
                      <span>${esc(s.pokemonName)}</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--ink);">
                <button type="button" class="btn-text t-micro u-anim" id="partner-inspect-btn">Inspect Dex</button>
                <a class="btn-text t-micro u-anim" href="#/terminal" id="partner-cli-link">Catch in CLI</a>
                <button type="button" class="btn-text t-micro u-anim" id="partner-min-btn">Minimize</button>
              </div>
            </div>`
          : ""
      }
      ${
        bubbleVisible && !partnerPopoverOpen
          ? `<div class="partner-bubble" id="partner-bubble">
              <div style="display:flex;justify-content:space-between;align-items:start;gap:8px;">
                <span>${esc(reaction)}</span>
                <button type="button" class="t-micro" id="partner-bubble-dismiss" aria-label="Dismiss partner note" style="font-weight:700;padding:0 2px;">×</button>
              </div>
            </div>`
          : ""
      }
      <div class="partner-bar">
        <button type="button" class="partner-sprite-btn" id="partner-toggle-btn" aria-expanded="${partnerPopoverOpen ? "true" : "false"}">
          <canvas id="partner-canvas" class="is-hop" aria-hidden="true"></canvas>
          <div>
            <div class="t-micro fw-600" style="color:var(--paper);">${esc(partner.pokemonName)}</div>
            <div class="t-micro t-mono" style="font-size:0.7rem;">Dex ${caughtList.length}/${SKILL_DEX.length}</div>
          </div>
        </button>
      </div>
    `;

    const canvas = document.getElementById("partner-canvas") as HTMLCanvasElement | null;
    if (canvas) renderSpriteToCanvas(canvas, partner.sprite, partner.palette);

    document.getElementById("partner-toggle-btn")?.addEventListener("click", () => {
      partnerPopoverOpen = !partnerPopoverOpen;
      bubbleVisible = true;
      render();
    });
    document.getElementById("partner-pop-close")?.addEventListener("click", () => {
      partnerPopoverOpen = false;
      render();
    });
    document.getElementById("partner-bubble-dismiss")?.addEventListener("click", () => {
      bubbleVisible = false;
      render();
    });
    document.getElementById("partner-inspect-btn")?.addEventListener("click", () => {
      partnerPopoverOpen = false;
      render();
      openSkillModal(partner.id);
    });
    document.getElementById("partner-cli-link")?.addEventListener("click", () => {
      partnerPopoverOpen = false;
      render();
    });
    document.getElementById("partner-min-btn")?.addEventListener("click", () => {
      partnerPopoverOpen = false;
      store.setPartnerMinimized(true);
    });
    dock!.querySelectorAll<HTMLButtonElement>("[data-pick-partner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pickPartner;
        if (id) {
          store.setPartner(id);
          partnerPopoverOpen = false;
          bubbleVisible = true;
        }
      });
    });
  }

  render();
  store.subscribe((ev) => {
    if (ev === "partner" || ev === "dex" || ev === "egg" || ev === "section") {
      if (ev === "section") bubbleVisible = true;
      render();
    }
  });
}
