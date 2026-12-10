import type { DomainId } from "../data/profile";

export interface ProjectFilters {
  domain: "all" | DomainId;
  stack: string;
  query: string;
}

export interface PokedexFilters {
  type: string;
  caughtOnly: boolean;
}

export interface PersistedState {
  caughtIds: string[];
  activePartnerId: string;
  discoveredEggs: string[];
  terminalHistory: string[];
  motionOn: boolean;
  partnerMinimized: boolean;
}

const STORAGE_KEY = "sujatro.portfolio.v1";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const DEFAULT_PERSISTED: PersistedState = {
  caughtIds: ["porygon", "rotom", "metagross"],
  activePartnerId: "porygon",
  discoveredEggs: [],
  terminalHistory: ["neofetch", "scan"],
  motionOn: !prefersReducedMotion(),
  partnerMinimized: false
};

function loadPersisted(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PERSISTED };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      caughtIds: Array.isArray(parsed.caughtIds) && parsed.caughtIds.length > 0
        ? Array.from(new Set(parsed.caughtIds))
        : [...DEFAULT_PERSISTED.caughtIds],
      activePartnerId: typeof parsed.activePartnerId === "string"
        ? parsed.activePartnerId
        : DEFAULT_PERSISTED.activePartnerId,
      discoveredEggs: Array.isArray(parsed.discoveredEggs)
        ? Array.from(new Set(parsed.discoveredEggs))
        : [],
      terminalHistory: Array.isArray(parsed.terminalHistory)
        ? parsed.terminalHistory.slice(-40)
        : [...DEFAULT_PERSISTED.terminalHistory],
      motionOn: typeof parsed.motionOn === "boolean"
        ? parsed.motionOn
        : DEFAULT_PERSISTED.motionOn,
      partnerMinimized: Boolean(parsed.partnerMinimized)
    };
  } catch {
    return { ...DEFAULT_PERSISTED };
  }
}

class PortfolioStore {
  public persisted: PersistedState;
  public projectFilters: ProjectFilters = { domain: "all", stack: "all", query: "" };
  public pokedexFilters: PokedexFilters = { type: "all", caughtOnly: false };
  public routeCleanup: Array<() => void> = [];
  public currentSection = "hero";
  public pendingTerminalCommand: string | null = null;
  private listeners = new Set<(event: string) => void>();

  constructor() {
    this.persisted = loadPersisted();
    this.syncMotionClass();
  }

  public save(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.persisted));
    } catch {
      // Ignore storage quota errors in restricted sandboxes.
    }
  }

  public subscribe(fn: (event: string) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  public emit(event: string): void {
    this.listeners.forEach((fn) => fn(event));
  }

  public syncMotionClass(): void {
    document.documentElement.classList.toggle("motion-on", this.persisted.motionOn);
  }

  public setMotion(on: boolean): void {
    this.persisted.motionOn = on;
    this.syncMotionClass();
    this.save();
    this.emit("motion");
  }

  public isCaught(id: string): boolean {
    return this.persisted.caughtIds.includes(id);
  }

  public catchPokemon(id: string): boolean {
    if (this.persisted.caughtIds.includes(id)) return false;
    this.persisted.caughtIds.push(id);
    this.save();
    this.emit("dex");
    return true;
  }

  public setPartner(id: string): boolean {
    if (!this.isCaught(id)) return false;
    this.persisted.activePartnerId = id;
    this.save();
    this.emit("partner");
    return true;
  }

  public setPartnerMinimized(min: boolean): void {
    this.persisted.partnerMinimized = min;
    this.save();
    this.emit("partner");
  }

  public discoverEgg(eggId: string): boolean {
    if (this.persisted.discoveredEggs.includes(eggId)) return false;
    this.persisted.discoveredEggs.push(eggId);
    this.save();
    this.emit("egg");
    return true;
  }

  public pushHistory(cmd: string): void {
    const clean = cmd.trim();
    if (!clean) return;
    if (this.persisted.terminalHistory[this.persisted.terminalHistory.length - 1] !== clean) {
      this.persisted.terminalHistory.push(clean);
      if (this.persisted.terminalHistory.length > 40) {
        this.persisted.terminalHistory.shift();
      }
      this.save();
    }
  }

  public resetProgress(): void {
    this.persisted = {
      ...DEFAULT_PERSISTED,
      caughtIds: [...DEFAULT_PERSISTED.caughtIds],
      discoveredEggs: [],
      terminalHistory: [...DEFAULT_PERSISTED.terminalHistory],
      motionOn: this.persisted.motionOn
    };
    this.save();
    this.emit("dex");
    this.emit("partner");
    this.emit("egg");
  }
}

export const store = new PortfolioStore();
