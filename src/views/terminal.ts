import { showDiscoveryToast } from "../components/partner";
import { EASTER_EGGS, getEggById, getSkillById, SKILL_DEX, type SkillDexEntry } from "../data/pokedex";
import { PROFILE_CONFIG } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { esc, spriteToSvg } from "../engine/pixel";
import { store } from "../engine/state";

const ALL_COMMANDS = [
  "help",
  "neofetch",
  "scan",
  "catch",
  "pokedex",
  "inspect",
  "party",
  "partner",
  "projects",
  "skills",
  "eggs",
  "ls",
  "cat",
  "whoami",
  "uname",
  "contact",
  "clear"
];

const SHELL_USER = PROFILE_CONFIG.heroWordmark.toLowerCase();
const PROMPT = `${SHELL_USER}@${PROFILE_CONFIG.shellHost}:~$`;

export function renderTerminalView(main: HTMLElement): void {
  document.title = `CLI Terminal — ${PROFILE_CONFIG.heroWordmark}`;

  let activeEncounter: { skill: SkillDexEntry; level: number } | null = null;
  let catchingBusy = false;
  let histCursor = store.persisted.terminalHistory.length;

  main.innerHTML = `
    <section class="sub-sec" data-surface="ink" data-section="terminal">
      <div class="grid">
        <p class="col-1-3 t-micro">(Interactive Linux &amp; Pokémon CLI)</p>
        <div class="col-5-12">
          <h1 class="t-h1 t-paper" tabindex="-1">${esc(SHELL_USER)}@${esc(PROFILE_CONFIG.shellHost)}:~</h1>
          <p class="t-body t-paper" style="margin-top:12px;opacity:0.88;">
            Look around my workstation, inspect projects, or run <span class="t-mono t-sodium">scan</span> and <span class="t-mono t-sodium">catch</span> to unlock wild skill Pokémon for your Skill Dex and roaming pixel partner.
          </p>
        </div>
      </div>

      <div class="grid">
        <div class="col-full">
          <div class="terminal-shell">
            <div class="terminal-topbar">
              <span class="t-micro t-mono fw-600">fish · ${esc(SHELL_USER)}@${esc(PROFILE_CONFIG.shellHost)} · CachyOS</span>
              <span class="t-micro t-mono fw-600" id="term-dex-status"></span>
            </div>

            <div class="terminal-quick-bar" aria-label="Quick commands">
              <button type="button" class="term-quick-btn" data-run="neofetch">neofetch</button>
              <button type="button" class="term-quick-btn" data-run="scan">scan</button>
              <button type="button" class="term-quick-btn" data-run="catch ultraball">catch ultraball</button>
              <button type="button" class="term-quick-btn" data-run="pokedex">pokedex</button>
              <button type="button" class="term-quick-btn" data-run="projects">projects</button>
              <button type="button" class="term-quick-btn" data-run="skills">skills</button>
              <button type="button" class="term-quick-btn" data-run="eggs">eggs</button>
              <button type="button" class="term-quick-btn" data-run="contact">contact</button>
              <button type="button" class="term-quick-btn" data-run="help">help</button>
              <button type="button" class="term-quick-btn" data-run="clear">clear</button>
            </div>

            <div class="terminal-output" id="term-output" role="log" aria-live="polite"></div>

            <form class="terminal-input-form" id="term-form" autocomplete="off">
              <label for="term-input" class="terminal-prompt">${esc(PROMPT)}</label>
              <input
                type="text"
                id="term-input"
                class="terminal-input"
                placeholder="Type 'help', 'neofetch', 'scan', or 'catch ultraball'..."
                spellcheck="false"
                autocapitalize="off"
                autocomplete="off"
              >
              <button type="submit" class="btn-primary btn-sm t-micro"><span>Run</span></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;

  const outputEl = document.getElementById("term-output");
  const statusEl = document.getElementById("term-dex-status");
  const form = document.getElementById("term-form") as HTMLFormElement | null;
  const input = document.getElementById("term-input") as HTMLInputElement | null;

  function updateStatus(): void {
    if (!statusEl) return;
    const partner = getSkillById(store.persisted.activePartnerId) || SKILL_DEX[0];
    statusEl.textContent = `Partner: ${partner.pokemonName} · Dex: ${store.persisted.caughtIds.length}/${SKILL_DEX.length} · Eggs: ${store.persisted.discoveredEggs.length}/${EASTER_EGGS.length}`;
  }

  function appendBlock(cmdLine: string | null, htmlBody: string): void {
    if (!outputEl) return;
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      ${cmdLine !== null ? `<div class="term-entry-cmd">${esc(PROMPT)} ${esc(cmdLine)}</div>` : ""}
      <div class="term-entry-body">${htmlBody}</div>
    `;
    outputEl.appendChild(wrap);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function findSkillByQuery(q: string): SkillDexEntry | undefined {
    const norm = q.trim().toLowerCase().replace(/^#/, "");
    return SKILL_DEX.find(
      (s) =>
        s.id.toLowerCase() === norm ||
        s.pokemonName.toLowerCase() === norm ||
        s.dexNumber.replace("#", "") === norm
    );
  }

  function runCommand(raw: string): void {
    const trimmed = raw.trim();
    if (!trimmed || catchingBusy) return;

    store.pushHistory(trimmed);
    histCursor = store.persisted.terminalHistory.length;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").trim();

    if (cmd === "clear") {
      if (outputEl) outputEl.innerHTML = "";
      return;
    }

    if (cmd === "help") {
      appendBlock(
        trimmed,
        [
          "LINUX & PORTFOLIO COMMANDS",
          "  neofetch                Show workstation specs & active pixel partner",
          "  ls                      List portfolio files in ~/workspace",
          "  cat README.md           Short intro (or 'cat dotfiles.conf')",
          "  projects [domain]       List builds (optional: ml, data, linux, tools)",
          "  skills                  Print the self-rated Skill Dex base-stat table",
          "  whoami | uname -a       Who I am, and the machine this shell pretends to run on",
          "  contact                 Email, GitHub, LinkedIn and Kaggle",
          "",
          "POKÉMON CLI COMMANDS",
          "  scan [name]             Scan the tall grass for a wild skill Pokémon",
          "  catch [ball]            Throw pokeball, greatball, ultraball, or masterball",
          "  pokedex                 Show full 12-entry Skill Dex & caught status",
          "  inspect &lt;name|#num&gt;     Display pixel sprite, base stats & type matchups",
          "  party                   List your caught party Pokémon",
          "  partner &lt;name&gt;          Swap your active roaming pixel partner",
          "  eggs                    Show clues & progress for hidden grid sprites",
          "  clear                   Clear terminal buffer"
        ].join("\n")
      );
      return;
    }

    if (cmd === "whoami") {
      appendBlock(
        trimmed,
        [
          `${esc(PROFILE_CONFIG.displayName)} (${esc(PROFILE_CONFIG.handle)})`,
          esc(PROFILE_CONFIG.roleHeadline),
          `${esc(PROFILE_CONFIG.degree)} · ${esc(PROFILE_CONFIG.university)} · ${esc(PROFILE_CONFIG.graduationYear)}`,
          `Teaching Assistant, System Commands (SE2001), IIT Madras BS programme`,
          `Status: ${esc(PROFILE_CONFIG.availability)}`
        ].join("\n")
      );
      return;
    }

    if (cmd === "contact") {
      const link = (u: string) => `<a href="https://${esc(u)}" target="_blank" rel="noopener noreferrer" style="color:var(--sodium);text-decoration:underline;">${esc(u)}</a>`;
      appendBlock(
        trimmed,
        [
          `Email:    <a href="mailto:${esc(PROFILE_CONFIG.email)}" style="color:var(--sodium);text-decoration:underline;">${esc(PROFILE_CONFIG.email)}</a>`,
          `GitHub:   ${link(PROFILE_CONFIG.github)}`,
          `LinkedIn: ${link(PROFILE_CONFIG.linkedin)}`,
          `Kaggle:   ${link(PROFILE_CONFIG.kaggle)}`,
          `Prefer a form? Open <a href="#/contact" style="color:var(--sodium);text-decoration:underline;">#/contact</a>.`
        ].join("\n")
      );
      return;
    }

    if (cmd === "uname") {
      appendBlock(
        trimmed,
        `Linux ${esc(PROFILE_CONFIG.shellHost)} x86_64 GNU/Linux`
      );
      return;
    }

    if (cmd === "ls") {
      appendBlock(
        trimmed,
        `README.md   dotfiles.conf   projects/   skill-dex.json   .secret-weave-notes`
      );
      return;
    }

    if (cmd === "cat") {
      const target = arg.toLowerCase();
      if (!target || target === "readme.md") {
        appendBlock(
          trimmed,
          [
            `${esc(PROFILE_CONFIG.displayName)} — ${esc(PROFILE_CONFIG.roleHeadline)}`,
            `${esc(PROFILE_CONFIG.aboutLead)}`,
            `Main project: Dex, an offline Linux voice assistant. Also cited-answer news RAG and fine-tuned transformers.`,
            `${esc(PROFILE_CONFIG.availability)}. Run 'contact' to reach me.`
          ].join("\n")
        );
      } else if (target === "dotfiles.conf") {
        appendBlock(
          trimmed,
          [
            "# ~/dotfiles/workstation.conf",
            "OS=CachyOS (Arch-based)",
            "WM=Hyprland (Wayland)",
            "SHELL=fish"
          ].join("\n")
        );
      } else if (target === ".secret-weave-notes") {
        appendBlock(
          trimmed,
          `FIELD NOTE: Three rare pixel sprites hide inside the Home Poster Wall (Plus, Cross, and Basket weaves — click each 3×).\nA fourth glitch sprite responds to cycling the Hero Pixel Banner or typing 'glitch' here.`
        );
      } else {
        appendBlock(trimmed, `cat: ${esc(arg)}: No such file or directory. Try 'ls'.`);
      }
      return;
    }

    if (cmd === "neofetch") {
      const partner = getSkillById(store.persisted.activePartnerId) || SKILL_DEX[0];
      const sprite = spriteToSvg(partner.sprite, partner.palette);
      const spec = (label: string) => PROFILE_CONFIG.linuxSpecs.find((x) => x.label === label)?.value ?? "";
      const specs = [
        `<strong style="color:var(--sodium);">${esc(SHELL_USER)}@${esc(PROFILE_CONFIG.shellHost)}</strong>`,
        `──────────────────────────────`,
        `OS:       ${esc(spec("Workstation OS"))}`,
        `WM/Shell: ${esc(spec("Window & Shell"))}`,
        `Focus:    AI Engineering · Data Science · Linux`,
        `Stack:    ${esc(spec("Core Stack"))}`,
        `On-device: ${esc(spec("On-device AI"))}`,
        `Partner:  ${esc(partner.dexNumber)} ${esc(partner.pokemonName)} (${esc(partner.skillName)})`,
        `SkillDex: ${store.persisted.caughtIds.length}/${SKILL_DEX.length} caught · ${store.persisted.discoveredEggs.length}/${EASTER_EGGS.length} hidden eggs`,
        `Status:   ${esc(PROFILE_CONFIG.availability)}`
      ].join("\n");

      appendBlock(
        trimmed,
        `<div class="term-sprite-row">${sprite}<div>${specs}</div></div>`
      );
      return;
    }

    if (cmd === "projects") {
      const filterDom = arg.toLowerCase();
      const matches = PROJECTS.filter((p) => !filterDom || p.domain === filterDom);
      if (matches.length === 0) {
        appendBlock(trimmed, `No projects in domain '${esc(arg)}'. Valid domains: ml, data, linux, tools.`);
        return;
      }
      const lines = matches
        .map(
          (p) =>
            `${esc(p.dexCode)} [${esc(p.domain.toUpperCase().padEnd(5, " "))}] <a href="#/projects/${esc(p.id)}" style="color:var(--sodium);text-decoration:underline;">${esc(p.title)}</a> — ${esc(p.stack.join(", "))}`
        )
        .join("\n");
      appendBlock(trimmed, `Found ${matches.length} builds (click any title to inspect spec):\n${lines}`);
      return;
    }

    if (cmd === "skills") {
      const rows = SKILL_DEX.map((s) => {
        const mark = store.isCaught(s.id) ? "[CAUGHT]" : "[ WILD ]";
        return `${esc(s.dexNumber)} ${esc(s.pokemonName.padEnd(10, " "))} ${mark}  ${esc(s.skillName.padEnd(28, " "))} PROF:${String(s.baseStats.proficiency).padStart(3, " ")}  SYS:${String(s.baseStats.systems).padStart(3, " ")}`;
      }).join("\n");
      appendBlock(trimmed, rows);
      return;
    }

    if (cmd === "pokedex") {
      const rows = SKILL_DEX.map((s) => {
        const caught = store.isCaught(s.id);
        const partner = store.persisted.activePartnerId === s.id ? " ★PARTNER" : "";
        return `${esc(s.dexNumber)} ${caught ? "●" : "○"} ${esc(s.pokemonName.padEnd(10, " "))} (${esc(s.types.join("/").padEnd(15, " "))}) → ${esc(s.skillName)}${partner}`;
      }).join("\n");
      appendBlock(
        trimmed,
        `SKILL POKÉDEX (${store.persisted.caughtIds.length}/${SKILL_DEX.length} caught)\n${rows}\n\nTip: Run 'inspect &lt;name&gt;' or 'scan' to encounter wild entries.`
      );
      return;
    }

    if (cmd === "inspect") {
      if (!arg) {
        appendBlock(trimmed, `Usage: inspect &lt;pokemon name or dex number&gt;  (e.g. 'inspect porygon' or 'inspect 479')`);
        return;
      }
      const sk = findSkillByQuery(arg);
      if (!sk) {
        appendBlock(trimmed, `No Skill Dex entry found for '${esc(arg)}'. Run 'pokedex' to list all 12 entries.`);
        return;
      }
      const caught = store.isCaught(sk.id);
      const sprite = spriteToSvg(sk.sprite, sk.palette);
      const bar = (v: number) => "█".repeat(Math.round(v / 10)) + "░".repeat(10 - Math.round(v / 10));
      const detail = [
        `<strong style="color:var(--sodium);">${esc(sk.dexNumber)} ${esc(sk.pokemonName)}</strong> — ${esc(sk.skillName)}`,
        `Types: ${esc(sk.types.join(" / "))} · Status: ${caught ? "CAUGHT" : "WILD (use 'scan " + esc(sk.id) + "')"}`,
        `Proficiency: ${bar(sk.baseStats.proficiency)} ${sk.baseStats.proficiency}`,
        `Systems:     ${bar(sk.baseStats.systems)} ${sk.baseStats.systems}`,
        `Production:  ${bar(sk.baseStats.production)} ${sk.baseStats.production}`,
        `Speed:       ${bar(sk.baseStats.speed)} ${sk.baseStats.speed}`,
        `Effective:   ${esc(sk.effectiveAgainst)}`
      ].join("\n");
      appendBlock(trimmed, `<div class="term-sprite-row">${sprite}<div>${detail}</div></div>`);
      return;
    }

    if (cmd === "party") {
      const party = SKILL_DEX.filter((s) => store.isCaught(s.id));
      const list = party
        .map((s) => {
          const active = s.id === store.persisted.activePartnerId ? "  <-- ACTIVE PARTNER" : "";
          return `  ${esc(s.dexNumber)} ${esc(s.pokemonName.padEnd(10, " "))} (${esc(s.skillName)})${active}`;
        })
        .join("\n");
      appendBlock(trimmed, `CAUGHT PARTY (${party.length}/${SKILL_DEX.length}):\n${list}\n\nRun 'partner &lt;name&gt;' to switch your roaming pixel companion.`);
      return;
    }

    if (cmd === "partner") {
      if (!arg) {
        appendBlock(trimmed, `Usage: partner &lt;caught pokemon name&gt;  (run 'party' to see unlocked options)`);
        return;
      }
      const sk = findSkillByQuery(arg);
      if (!sk) {
        appendBlock(trimmed, `Unknown Pokémon '${esc(arg)}'.`);
        return;
      }
      if (!store.isCaught(sk.id)) {
        appendBlock(trimmed, `${esc(sk.pokemonName)} is still wild! Run 'scan ${esc(sk.id)}' then 'catch ultraball' first.`);
        return;
      }
      store.setPartner(sk.id);
      updateStatus();
      appendBlock(trimmed, `Switched active pixel partner to ${esc(sk.pokemonName)} (${esc(sk.skillName)})!`);
      return;
    }

    if (cmd === "eggs") {
      const lines = EASTER_EGGS.map((e) => {
        const found = store.persisted.discoveredEggs.includes(e.id);
        return `${found ? "[FOUND]" : "[ ??? ]"} ${found ? esc(e.dexNumber + " " + e.pokemonName) : "Hidden Pixel Sprite"} — ${found ? esc(e.locationLabel) : "Clue: " + esc(e.clue)}`;
      }).join("\n");
      appendBlock(trimmed, `HIDDEN GRID EASTER EGGS (${store.persisted.discoveredEggs.length}/${EASTER_EGGS.length}):\n${lines}`);
      return;
    }

    if (cmd === "glitch") {
      const egg = getEggById("egg-missingno");
      if (egg) {
        const isNew = store.discoverEgg(egg.id);
        updateStatus();
        const svg = spriteToSvg(egg.sprite, egg.palette);
        if (isNew) {
          showDiscoveryToast(
            `Hidden Sprite Found: ${egg.pokemonName}`,
            `${egg.dexNumber} · Uncovered via CLI glitch sector!`,
            svg
          );
        }
        appendBlock(
          trimmed,
          `<div class="term-sprite-row">${svg}<div><strong style="color:var(--mint);">0x00 SECTOR BREACH: ${esc(egg.pokemonName)}</strong>\n${isNew ? "Added to your Hidden Grid Discoveries!" : "Already logged in your Hidden Grid Discoveries."}</div></div>`
        );
      }
      return;
    }

    if (cmd === "scan" || cmd === "tallgrass") {
      let chosen: SkillDexEntry | undefined;
      if (arg) {
        chosen = findSkillByQuery(arg);
        if (!chosen) {
          appendBlock(trimmed, `Scanner could not locate '${esc(arg)}'. Try plain 'scan' or check 'pokedex'.`);
          return;
        }
      } else {
        const wildPool = SKILL_DEX.filter((s) => !store.isCaught(s.id));
        const pool = wildPool.length > 0 ? wildPool : SKILL_DEX;
        chosen = pool[Math.floor(Math.random() * pool.length)];
      }

      const level = 22 + Math.floor(Math.random() * 28);
      activeEncounter = { skill: chosen, level };
      const already = store.isCaught(chosen.id);
      const sprite = spriteToSvg(chosen.sprite, chosen.palette);
      const info = [
        `<strong style="color:var(--mint);">WILD ENCOUNTER DETECTED IN /dev/tallgrass!</strong>`,
        `Lv.${level} ${esc(chosen.pokemonName)} (${esc(chosen.dexNumber)}) — ${esc(chosen.skillName)}`,
        `Types: ${esc(chosen.types.join(" / "))} · Dex Status: ${already ? "Already Caught" : "NEW ENTRY"}`,
        `Next: run <strong style="color:var(--sodium);">catch pokeball</strong>, <strong style="color:var(--sodium);">catch greatball</strong>, or <strong style="color:var(--sodium);">catch ultraball</strong>`
      ].join("\n");
      appendBlock(trimmed, `<div class="term-sprite-row">${sprite}<div>${info}</div></div>`);
      return;
    }

    if (cmd === "catch") {
      if (!activeEncounter) {
        appendBlock(trimmed, `No wild Pokémon on radar right now. Run 'scan' first to locate a target!`);
        return;
      }

      const ballArg = (arg || "pokeball").toLowerCase();
      const ballTable: Record<string, { label: string; bonus: number }> = {
        pokeball: { label: "Poké Ball", bonus: 0.15 },
        greatball: { label: "Great Ball", bonus: 0.35 },
        ultraball: { label: "Ultra Ball", bonus: 0.55 },
        masterball: { label: "Master Ball", bonus: 1.0 }
      };
      const ball = ballTable[ballArg] || ballTable.pokeball;
      const target = activeEncounter.skill;
      const chance = ballArg === "masterball" ? 1 : Math.min(0.96, target.catchRate + ball.bonus);
      const success = Math.random() <= chance;

      catchingBusy = true;
      const liveWrap = document.createElement("div");
      liveWrap.innerHTML = `<div class="term-entry-cmd">${esc(PROMPT)} ${esc(trimmed)}</div><div class="term-entry-body"></div>`;
      outputEl?.appendChild(liveWrap);
      const bodyEl = liveWrap.querySelector(".term-entry-body") as HTMLElement;

      const steps = [
        `Throwing ${ball.label} at Lv.${activeEncounter.level} ${target.pokemonName}...`,
        `[●──] wiggle...`,
        `[─●─] wiggle...`,
        `[──●] wiggle...`
      ];

      let i = 0;
      const finish = () => {
        catchingBusy = false;
        if (success) {
          const newlyCaught = store.catchPokemon(target.id);
          updateStatus();
          const svg = spriteToSvg(target.sprite, target.palette);
          bodyEl.innerHTML += `\n<strong style="color:var(--mint);">GOTCHA! ${esc(target.pokemonName)} (${esc(target.skillName)}) was caught!</strong>`;
          if (newlyCaught) {
            bodyEl.innerHTML += `\nRegistered ${esc(target.dexNumber)} in Skill Pokédex (${store.persisted.caughtIds.length}/${SKILL_DEX.length}). Run 'partner ${esc(target.id)}' to equip!`;
            showDiscoveryToast(
              `Caught ${target.pokemonName}!`,
              `${target.dexNumber} · Unlocked ${target.skillName} in Skill Dex`,
              svg
            );
          } else {
            bodyEl.innerHTML += `\n(${esc(target.pokemonName)} is already in your party!)`;
          }
          activeEncounter = null;
        } else {
          bodyEl.innerHTML += `\n<strong style="color:var(--coral);">Oh no! ${esc(target.pokemonName)} broke free!</strong> Try 'catch ultraball' or 'catch masterball'.`;
        }
        if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
      };

      if (!store.persisted.motionOn) {
        bodyEl.textContent = steps.join("\n");
        finish();
        return;
      }

      bodyEl.textContent = steps[0];
      const timer = window.setInterval(() => {
        i++;
        if (i < steps.length) {
          bodyEl.textContent += "\n" + steps[i];
          if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
        } else {
          window.clearInterval(timer);
          finish();
        }
      }, 280);
      store.routeCleanup.push(() => window.clearInterval(timer));
      return;
    }

    appendBlock(trimmed, `fish: Unknown command: ${esc(cmd)}. Type 'help' to see available commands.`);
  }

  // Initial welcome boot banner
  updateStatus();
  appendBlock(
    null,
    `Welcome to the ${esc(PROFILE_CONFIG.heroWordmark)} shell: a fish-flavoured Linux and Pokémon terminal.\nType <strong style="color:var(--sodium);">help</strong> for commands, <strong style="color:var(--sodium);">neofetch</strong> for my workstation, <strong style="color:var(--sodium);">contact</strong> to reach me, or <strong style="color:var(--sodium);">scan</strong> to catch wild Skill Dex entries.`
  );

  // Run pending command if navigated from a Project or Skill Dex card
  if (store.pendingTerminalCommand) {
    const cmd = store.pendingTerminalCommand;
    store.pendingTerminalCommand = null;
    runCommand(cmd);
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input) return;
    const val = input.value;
    input.value = "";
    runCommand(val);
    input.focus();
  });

  input?.addEventListener("keydown", (e) => {
    const hist = store.persisted.terminalHistory;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hist.length === 0) return;
      histCursor = Math.max(0, histCursor - 1);
      input.value = hist[histCursor] || "";
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      histCursor = Math.min(hist.length, histCursor + 1);
      input.value = hist[histCursor] || "";
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(val));
      if (match) input.value = match + (["inspect", "partner", "cat", "catch"].includes(match) ? " " : "");
    }
  });

  main.querySelectorAll<HTMLButtonElement>("[data-run]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.run) {
        runCommand(btn.dataset.run);
        input?.focus();
      }
    });
  });

  const unsub = store.subscribe((ev) => {
    if (ev === "dex" || ev === "partner" || ev === "egg") updateStatus();
  });
  store.routeCleanup.push(unsub);
}
