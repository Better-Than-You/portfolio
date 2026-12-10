import "./styles/portfolio.css";
import { initPartnerWidget, showDiscoveryToast } from "./components/partner";
import { NAV_ITEMS, PROFILE_CONFIG } from "./data/profile";
import { esc, initPixelTrail, playPixelWipe, svgBitmapText, TOKENS } from "./engine/pixel";
import { store } from "./engine/state";
import { renderContactView } from "./views/contact";
import { renderHome } from "./views/home";
import { renderPokedexView } from "./views/pokedex";
import { renderProjectDetail, renderProjectsArchive } from "./views/projects";
import { renderTerminalView } from "./views/terminal";

interface Route {
  view: "home" | "projects" | "project" | "pokedex" | "terminal" | "contact" | "404";
  param?: string;
  key: string;
}

function parseRoute(hash: string): Route {
  const clean = (hash || "#/").replace(/^#/, "");
  if (clean === "" || clean === "/") return { view: "home", key: "home" };
  const parts = clean.split("/").filter(Boolean);
  if (parts[0] === "projects" && parts.length === 1) return { view: "projects", key: "projects" };
  if (parts[0] === "projects" && parts.length === 2) return { view: "project", param: parts[1], key: `project:${parts[1]}` };
  if (parts[0] === "pokedex" && parts.length === 1) return { view: "pokedex", key: "pokedex" };
  if (parts[0] === "terminal" && parts.length === 1) return { view: "terminal", key: "terminal" };
  if (parts[0] === "contact" && parts.length === 1) return { view: "contact", key: "contact" };
  return { view: "404", key: "404" };
}

function renderNotFound(main: HTMLElement): void {
  document.title = `Not Found — ${PROFILE_CONFIG.heroWordmark}`;
  const ch = window.innerWidth >= 768 ? 14 : 8;
  main.innerHTML = `
    <section class="sub-sec" data-surface="sodium" data-section="hero">
      <div class="grid">
        <div class="col-full">
          <div style="margin-bottom:24px;">${svgBitmapText("404", ch, TOKENS.ink, { ariaHidden: true })}</div>
          <h1 class="t-h1" tabindex="-1">Address not found in this grid.</h1>
          <div style="margin-top:28px;">
            <a class="btn-primary t-small" href="#/"><span>Back to Front Page</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderHeaderLogo(surface: string): void {
  const logoLink = document.getElementById("header-logo-link");
  if (!logoLink) return;
  const fill = surface === "ink" ? TOKENS.sodium : TOKENS.ink;
  logoLink.innerHTML = svgBitmapText(PROFILE_CONFIG.heroWordmark, 2.6, fill, {
    className: "logo-svg",
    ariaHidden: true
  });
}

function initChrome(): void {
  const headerNav = document.getElementById("header-nav");
  const menuNav = document.getElementById("menu-nav");
  const footer = document.getElementById("site-footer");

  renderHeaderLogo("sodium");

  if (headerNav) {
    headerNav.innerHTML = NAV_ITEMS.map(
      (item) => `<a class="nav-link t-small u-anim" href="${esc(item.href)}">${esc(item.label)}</a>`
    ).join("");
  }

  if (menuNav) {
    menuNav.innerHTML = [
      { label: "Home", href: "#/" },
      ...NAV_ITEMS
    ]
      .map((item) => `<a class="t-h2" href="${esc(item.href)}">${esc(item.label)}</a>`)
      .join("");
  }

  // Mobile menu
  const menu = document.getElementById("menu");
  const openBtn = document.getElementById("menu-open-btn");
  const closeBtn = document.getElementById("menu-close-btn");

  const setMenuOpen = (open: boolean) => {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
    openBtn?.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) closeBtn?.focus();
  };

  openBtn?.addEventListener("click", () => setMenuOpen(true));
  closeBtn?.addEventListener("click", () => setMenuOpen(false));
  menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.classList.contains("is-open")) setMenuOpen(false);
  });

  // Footer
  if (footer) {
    footer.innerHTML = `
      <div class="grid footer-cols">
        <div class="col-1-5">
          <div>${svgBitmapText(PROFILE_CONFIG.heroWordmark, 3.2, TOKENS.sodium, { ariaHidden: true })}</div>
          <p class="t-small t-paper" style="margin-top:16px;max-width:40ch;">
            ${esc(PROFILE_CONFIG.displayName)} — ${esc(PROFILE_CONFIG.roleHeadline)}. ${esc(PROFILE_CONFIG.availability)}.
          </p>
        </div>

        <div class="col-5-8">
          <div class="t-micro" style="margin-bottom:12px;">Navigation</div>
          <ul style="display:flex;flex-direction:column;gap:8px;">
            <li><a class="btn-text t-small t-paper u-anim" href="#/">Overview</a></li>
            ${NAV_ITEMS.map((item) => `<li><a class="btn-text t-small t-paper u-anim" href="${esc(item.href)}">${esc(item.label)}</a></li>`).join("")}
          </ul>
        </div>

        <div class="col-9-12">
          <div class="t-micro" style="margin-bottom:12px;">Links</div>
          <ul style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px;">
            ${[
              ["GitHub", PROFILE_CONFIG.github],
              ["LinkedIn", PROFILE_CONFIG.linkedin],
              ["Kaggle", PROFILE_CONFIG.kaggle]
            ]
              .map(
                ([label, url]) =>
                  `<li><a class="btn-text t-small t-paper u-anim" href="https://${esc(url)}" target="_blank" rel="noopener">${label}</a></li>`
              )
              .join("")}
          </ul>
          <div class="t-micro" style="margin-bottom:12px;">Utilities</div>
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;">
            <button type="button" class="btn-text t-small t-paper u-anim" id="motion-toggle-footer" aria-pressed="true"></button>
            <button type="button" class="btn-text t-small t-paper u-anim" id="reset-dex-footer">Reset Pokédex &amp; Egg Progress</button>
            <button type="button" class="btn-text t-small t-paper u-anim" id="scroll-top-footer">Back to Top ↑</button>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-full footer-bottom t-micro">
          <span>${esc(PROFILE_CONFIG.displayName)} · ${esc(PROFILE_CONFIG.university)}</span>
          <span class="t-paper" style="opacity:0.75;">Open to AI/ML, data and software internships</span>
        </div>
      </div>
    `;
  }

  const syncMotionButtons = () => {
    const label = `(Motion: ${store.persisted.motionOn ? "on" : "off"})`;
    ["motion-toggle-mobile", "motion-toggle-footer"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.textContent = label;
        btn.setAttribute("aria-pressed", store.persisted.motionOn ? "true" : "false");
      }
    });
  };
  syncMotionButtons();

  ["motion-toggle-mobile", "motion-toggle-footer"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      store.setMotion(!store.persisted.motionOn);
    });
  });

  store.subscribe((ev) => {
    if (ev === "motion") syncMotionButtons();
  });

  document.getElementById("reset-dex-footer")?.addEventListener("click", () => {
    store.resetProgress();
    showDiscoveryToast("Progress Reset", "Restored starter party (Porygon, Rotom, Metagross) and cleared Easter eggs.");
  });

  document.getElementById("scroll-top-footer")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: store.persisted.motionOn ? "smooth" : "auto" });
  });
}

function updateActiveNav(route: Route): void {
  const mapHref: Record<Route["view"], string> = {
    home: "#/",
    projects: "#/projects",
    project: "#/projects",
    pokedex: "#/pokedex",
    terminal: "#/terminal",
    contact: "#/contact",
    "404": ""
  };
  const current = mapHref[route.view];
  document.querySelectorAll("#header-nav a, #menu-nav a").forEach((a) => {
    if (a.getAttribute("href") === current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  const cta = document.getElementById("header-cta") as HTMLAnchorElement | null;
  if (cta) {
    if (route.view === "terminal") {
      cta.href = "#/contact";
      cta.innerHTML = "<span>Contact Me</span>";
    } else {
      cta.href = "#/terminal";
      cta.innerHTML = "<span>Launch CLI</span>";
    }
  }
}

function setupSectionObservers(main: HTMLElement): void {
  const header = document.getElementById("site-header");
  const sections = Array.from(main.querySelectorAll<HTMLElement>("section[data-surface]"));

  const syncHeaderSurface = () => {
    if (!header || sections.length === 0) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    const probeY = header.offsetHeight + 12;
    let active = sections[0];
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        active = sec;
        break;
      }
    }
    const surface = active.dataset.surface || "sodium";
    if (header.getAttribute("data-surface") !== surface) {
      header.setAttribute("data-surface", surface);
      renderHeaderLogo(surface);
    }
    const secName = active.dataset.section || "hero";
    if (store.currentSection !== secName) {
      store.currentSection = secName;
      store.emit("section");
    }
  };

  syncHeaderSurface();
  window.addEventListener("scroll", syncHeaderSurface, { passive: true });
  store.routeCleanup.push(() => window.removeEventListener("scroll", syncHeaderSurface));

  // Stepped reveal for .reveal-text elements
  const revealEls = Array.from(main.querySelectorAll<HTMLElement>(".reveal-text"));
  if (store.persisted.motionOn && revealEls.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            entry.target.classList.add("is-shown");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-shown");
      } else {
        el.classList.add("is-pending");
        io.observe(el);
      }
    });
    store.routeCleanup.push(() => io.disconnect());
  }
}

let currentRouteKey: string | null = null;

function mountRoute(route: Route, skipWipe: boolean): void {
  const main = document.getElementById("main");
  if (!main) return;

  const swap = () => {
    while (store.routeCleanup.length > 0) {
      const fn = store.routeCleanup.pop();
      try {
        fn?.();
      } catch {
        // Ignore cleanup errors.
      }
    }

    if (route.view === "home") renderHome(main);
    else if (route.view === "projects") renderProjectsArchive(main);
    else if (route.view === "project" && route.param) renderProjectDetail(main, route.param);
    else if (route.view === "pokedex") renderPokedexView(main);
    else if (route.view === "terminal") renderTerminalView(main);
    else if (route.view === "contact") renderContactView(main);
    else renderNotFound(main);

    updateActiveNav(route);
    setupSectionObservers(main);
    window.scrollTo(0, 0);

    if (!skipWipe) {
      const h1 = main.querySelector<HTMLElement>("h1");
      h1?.focus({ preventScroll: true });
    }
  };

  if (skipWipe) swap();
  else playPixelWipe(swap);
}

function bootstrap(): void {
  initChrome();
  initPixelTrail();
  initPartnerWidget();

  const initial = parseRoute(window.location.hash);
  currentRouteKey = initial.key;
  mountRoute(initial, true);

  window.addEventListener("hashchange", () => {
    const next = parseRoute(window.location.hash);
    if (next.key === currentRouteKey) return;
    currentRouteKey = next.key;
    mountRoute(next, false);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
