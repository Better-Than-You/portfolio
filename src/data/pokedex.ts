import type { DomainId } from "./profile";

export type PokemonType =
  | "Psychic"
  | "Electric"
  | "Steel"
  | "Grass"
  | "Ghost"
  | "Normal"
  | "Bug"
  | "Poison"
  | "Glitch";

export interface SkillDexEntry {
  id: string;
  dexNumber: string;
  pokemonName: string;
  speciesTitle: string;
  skillName: string;
  domain: DomainId;
  types: PokemonType[];
  catchRate: number; // 0.35 - 0.85
  baseStats: {
    proficiency: number; // 0 - 100
    systems: number;
    production: number;
    speed: number;
  };
  description: string;
  effectiveAgainst: string;
  relatedProjectIds: string[];
  stageBg: string;
  palette: Record<string, string>;
  sprite: string[]; // 16x16 matrix
  reactions: Record<string, string>;
}

export interface EasterEggEntry {
  id: string;
  dexNumber: string;
  pokemonName: string;
  title: string;
  clue: string;
  locationLabel: string;
  types: PokemonType[];
  palette: Record<string, string>;
  sprite: string[];
}

export const SKILL_DEX: SkillDexEntry[] = [
  {
    id: "porygon",
    dexNumber: "#137",
    pokemonName: "Porygon",
    speciesTitle: "Virtual Tensor Pokémon",
    skillName: "PyTorch & Deep Learning",
    domain: "ml",
    types: ["Psychic", "Normal"],
    catchRate: 0.7,
    baseStats: { proficiency: 92, systems: 86, production: 84, speed: 88 },
    description:
      "Constructed entirely from crisp tensors and computational graphs. Drives custom training loops, mixed-precision fine-tuning, and ONNX quantization.",
    effectiveAgainst: "Unstructured text, vanishing gradients, slow inference loops.",
    relatedProjectIds: ["kernel-rag", "quant-eval", "torchbench-cuda", "transit-cast"],
    stageBg: "#F3ACF0",
    palette: {
      K: "#0A0A0A",
      P: "#FF5A79",
      B: "#25B5E8",
      W: "#FFFFFF",
      D: "#C93556"
    },
    sprite: [
      "................",
      "......KKKK......",
      ".....KPPPPK.....",
      "....KPPPPPPK....",
      "...KPPWKPPPK....",
      "..KBBBBKPPPK....",
      ".KBBBBBBKPPPK...",
      "..KKBBBBKPPPK...",
      "....KKKKPPPPP...",
      "...KPPPPPPBPPK..",
      "..KPPBBBBBBPPK..",
      "..KPPBBBBBBPK...",
      "...KKKBBBBKK....",
      "....KBBKKBBK....",
      "...KBBK..KBBK...",
      "...KKK....KKK..."
    ],
    reactions: {
      hero: "Porygon synced with the hero pixel matrix. Click the banner to morph it!",
      about: "Porygon approves of reproducible Linux ML workstations.",
      numbers: "Porygon counted all 12 builds. Zero NaN losses detected.",
      domains: "Psychic-type Machine Learning is super effective on noisy datasets.",
      projects: "Porygon scanned the selected builds. Inspect KernelRAG or QuantEval!",
      pokedex: "Porygon feels right at home inside the Skill Dex.",
      poster: "Porygon senses hidden sprites tucked inside the pattern weave...",
      terminal: "Porygon is waiting in stdout. Try running 'scan' or 'neofetch'!",
      contact: "Porygon verified all contact endpoints. Ready for recruiter handshake."
    }
  },
  {
    id: "rotom",
    dexNumber: "#479",
    pokemonName: "Rotom",
    speciesTitle: "Plasma Daemon Pokémon",
    skillName: "Linux & systemd Ops",
    domain: "linux",
    types: ["Electric", "Ghost"],
    catchRate: 0.65,
    baseStats: { proficiency: 94, systems: 96, production: 90, speed: 92 },
    description:
      "Inhabits kernels, init systems, and homelab nodes. Handles Arch/Debian administration, systemd timers, journald triage, and cgroup resource limits.",
    effectiveAgainst: "Flaky deployments, zombie processes, mysterious boot failures.",
    relatedProjectIds: ["nix-dot-lab", "systemd-cage", "log-sieve", "syspulse-tui"],
    stageBg: "#A98BF7",
    palette: {
      K: "#0A0A0A",
      O: "#FF6A2B",
      C: "#38D9FF",
      W: "#FFFFFF",
      Y: "#FFD43B"
    },
    sprite: [
      ".......KK.......",
      "......KCK.......",
      ".....KCCK.......",
      "....KCOOK.......",
      "..KKCOOOOCKK....",
      ".KCCKOOOOKCCK...",
      "KCCKOWKKWOKCCK..",
      ".KKKOWKKWOKKK...",
      "...KOOOOOOK.....",
      "..KC KOOOK CK...",
      ".KCCKOOOOKCCK...",
      "..KK.KOOOK.KK...",
      ".....KOYOK......",
      "......KCK.......",
      ".......K........",
      "................"
    ],
    reactions: {
      hero: "Rotom jumped into the framebuffer! Everything running at 60Hz.",
      about: "Arch Linux + systemd + Proxmox: Rotom's favorite habitat.",
      numbers: "Rotom checked system telemetry. All services active (running).",
      domains: "Electric-type Linux Systems keep the entire stack humming.",
      projects: "Rotom patched NixDotLab and LogSieve without a reboot.",
      pokedex: "Rotom can possess any daemon in this Skill Dex.",
      poster: "Rotom crackles near the Basket Weave tile—try clicking it 3 times!",
      terminal: "Rotom has root prompt energy. Type 'scan' to find wild tools!",
      contact: "Rotom verified the SSH fingerprint. Zero packet loss."
    }
  },
  {
    id: "metagross",
    dexNumber: "#376",
    pokemonName: "Metagross",
    speciesTitle: "Supercomputer Pokémon",
    skillName: "Distributed ML & GPU Compute",
    domain: "ml",
    types: ["Steel", "Psychic"],
    catchRate: 0.45,
    baseStats: { proficiency: 88, systems: 92, production: 86, speed: 82 },
    description:
      "Four linked neural cores operating as one compute node. Powers CUDA profiling, quantized inference benchmarking, and multi-GPU batch scheduling.",
    effectiveAgainst: "VRAM OOM crashes, unbatched inference bottlenecks, thermal throttling.",
    relatedProjectIds: ["quant-eval", "torchbench-cuda", "syspulse-tui"],
    stageBg: "#2370E8",
    palette: {
      K: "#0A0A0A",
      B: "#3B82C4",
      S: "#E5E7EB",
      R: "#FF4A4A",
      D: "#1E4C7A"
    },
    sprite: [
      "................",
      "....KKKKKKKK....",
      "...KBBBBBBBBK...",
      "..KBBSSBBSSBBK..",
      "..KBBBSBBBSBBK..",
      ".KBRRBBSSBB R K.",
      ".KBBBBSSBBBBB K.",
      "KDBBBSSBBSSBBBDK",
      "KDBKBBBBBBBBKBDK",
      "KDK.KKKKKKKK.KDK",
      "KDK..KBBBBK..KDK",
      "KDK.KDB..BDK.KDK",
      "KK..KDK..KDK..KK",
      "....KDK..KDK....",
      "....KK....KK....",
      "................"
    ],
    reactions: {
      hero: "Metagross allocated 4 tensor cores to render this viewport.",
      about: "Metagross respects disciplined hardware-aware engineering.",
      numbers: "Four linked brains confirm the benchmark numbers check out.",
      domains: "Steel + Psychic: compute efficiency meets deep learning rigor.",
      projects: "Metagross benchmarked 24 quantized models with zero thermal throttle.",
      pokedex: "Base stat total looking solid across the entire engineering party.",
      poster: "Metagross calculated a 99.4% chance of hidden patterns on this wall.",
      terminal: "Metagross is profiling your shell latency. Sub-millisecond.",
      contact: "Metagross recommends reaching out for AI Engineering roles."
    }
  },
  {
    id: "magnemite",
    dexNumber: "#081",
    pokemonName: "Magnemite",
    speciesTitle: "Packet Filter Pokémon",
    skillName: "Networking, SSH & nftables",
    domain: "linux",
    types: ["Electric", "Steel"],
    catchRate: 0.78,
    baseStats: { proficiency: 86, systems: 91, production: 85, speed: 84 },
    description:
      "Balances WireGuard tunnels, firewall zones, and SSH bastion configs with atomic precision and zero dropped packets.",
    effectiveAgainst: "Misconfigured ports, accidental SSH lockouts, exposed dev sockets.",
    relatedProjectIds: ["netguard-nft", "nix-dot-lab"],
    stageBg: "#22C98A",
    palette: {
      K: "#0A0A0A",
      S: "#CBD5E1",
      R: "#FF5A5A",
      B: "#2370E8",
      W: "#FFFFFF"
    },
    sprite: [
      ".......KK.......",
      "......KSSK......",
      ".......KK.......",
      "..KK..KKKK..KK..",
      ".KRKKKSSSSKKKBK.",
      ".KRRKSSWWSSKBBK.",
      ".KSSKSWKKWSKSSK.",
      ".KSSKSWKKWSKSSK.",
      ".KBBKSSWWSSKRRK.",
      ".KBKKKSSSSKKKRK.",
      "..KK..KKKK..KK..",
      ".....K.KK.K.....",
      ".....KK..KK.....",
      "................",
      "................",
      "................"
    ],
    reactions: {
      hero: "Magnemite locked onto port 3000. All packets clean.",
      projects: "NetGuard-NFT passed dry-run validation with zero lockouts.",
      terminal: "Magnemite is listening on eth0. Run 'scan' to ping wild sprites!",
      poster: "Magnemite detects electromagnetic anomalies in the Cross Weave."
    }
  },
  {
    id: "alakazam",
    dexNumber: "#065",
    pokemonName: "Alakazam",
    speciesTitle: "Inference Pokémon",
    skillName: "NLP, RAG & LLM Systems",
    domain: "ml",
    types: ["Psychic"],
    catchRate: 0.52,
    baseStats: { proficiency: 90, systems: 82, production: 86, speed: 94 },
    description:
      "High-IQ semantic indexing, hybrid BM25 + dense vector retrieval, structured prompt evaluation, and grounded citation pipelines.",
    effectiveAgainst: "Hallucinated citations, bloated context windows, stale knowledge bases.",
    relatedProjectIds: ["kernel-rag", "quant-eval"],
    stageBg: "#D873B3",
    palette: {
      K: "#0A0A0A",
      Y: "#F5C542",
      B: "#8B5A2B",
      S: "#E2E8F0",
      W: "#FFFFFF"
    },
    sprite: [
      "..K..........K..",
      "..KK..KKKK..KK..",
      "...KKKYYYYKKK...",
      "....KYYYYYYK....",
      "...KYYKYYKYYK...",
      "..KSKYWYYWYKSK..",
      "..KSKYYYYYYKSK..",
      "..KSKYYBBYYKSK..",
      "..KK.KBBBBK.KK..",
      "....KBBBBBBK....",
      "...KYYBBBBYYK...",
      "..KYYKBBBBKYYK..",
      "...KK.KYYK.KK...",
      ".....KYYKYYK....",
      "....KYYK.KYYK...",
      "....KKK...KKK..."
    ],
    reactions: {
      hero: "Alakazam indexed every pixel on this page in 42 milliseconds.",
      projects: "KernelRAG fuses BM25 with ONNX embeddings for 0.91 MRR@5.",
      terminal: "Alakazam predicts your next command before you press Tab."
    }
  },
  {
    id: "scizor",
    dexNumber: "#212",
    pokemonName: "Scizor",
    speciesTitle: "Zero-Cost CLI Pokémon",
    skillName: "Rust & High-Speed Tooling",
    domain: "tools",
    types: ["Steel", "Bug"],
    catchRate: 0.55,
    baseStats: { proficiency: 85, systems: 90, production: 84, speed: 95 },
    description:
      "Slices through gigabyte traces and `/proc` metrics with memory-safe Rust binaries, Ratatui dashboards, and millisecond startup times.",
    effectiveAgainst: "Sluggish wrapper scripts, race conditions, bloated Electron monitors.",
    relatedProjectIds: ["syspulse-tui", "netguard-nft", "torchbench-cuda", "pokeshell-cli"],
    stageBg: "#FF5A5A",
    palette: {
      K: "#0A0A0A",
      R: "#E63946",
      W: "#F8FAFC",
      Y: "#FFD43B",
      G: "#334155"
    },
    sprite: [
      ".....KK..KK.....",
      "....KRRKKRRK....",
      "....KRRRRRRK....",
      ".KK..KRYYRK..KK.",
      "KRRK.KRRRRK.KRRK",
      "KRWK.KKGGKK.KWRK",
      "KRRKKRRRRRRKKRRK",
      ".KK.KRRRRRRK.KK.",
      "...KWWKKKKWWK...",
      "..KWWKRRRRKWWK..",
      "...KK.KGGK.KK...",
      ".....KRRRRK.....",
      "....KRRKKRRK....",
      "...KRRK..KRRK...",
      "...KGGK..KGGK...",
      "...KKK....KKK..."
    ],
    reactions: {
      hero: "Scizor compiled the entire portfolio with zero warnings.",
      projects: "SysPulse-TUI boots in 11ms and sips 0.5% CPU.",
      terminal: "Scizor loves fast CLI flags. Try 'projects tools'."
    }
  },
  {
    id: "pikachu",
    dexNumber: "#025",
    pokemonName: "Pikachu",
    speciesTitle: "Automation Pokémon",
    skillName: "Python & FastAPI Services",
    domain: "tools",
    types: ["Electric"],
    catchRate: 0.8,
    baseStats: { proficiency: 96, systems: 84, production: 92, speed: 93 },
    description:
      "The dependable glue of modern AI engineering: typed Python 3.12, async FastAPI microservices, pytest harnesses, and rapid prototyping.",
    effectiveAgainst: "Manual repetitive tasks, fragile notebooks, untyped glue scripts.",
    relatedProjectIds: ["quant-eval", "dotsync-sh", "pokeshell-cli"],
    stageBg: "#F5B700",
    palette: {
      K: "#0A0A0A",
      Y: "#FFD43B",
      R: "#FF4A4A",
      B: "#8B5A2B",
      W: "#FFFFFF"
    },
    sprite: [
      "..KK........KK..",
      "..KKK......KKK..",
      "...KYY....YYK...",
      "...KYYKKKKYYK...",
      "....KYYYYYYK....",
      "...KYYKYYKYYK...",
      "...KYRYYYYRYK...",
      "....KYYYYYYK.KK.",
      "...KYYYYYYYYKYK.",
      "..KYYYYYYYYKYK..",
      "..KYYYYYYYYKK...",
      "...KYYYYYYK.....",
      "...KYYYYYYK.....",
      "...KYYKKYYK.....",
      "..KBBK..KBBK....",
      "..KKK....KKK...."
    ],
    reactions: {
      hero: "Pikachu sparked up Python 3.12 and FastAPI in record time!",
      projects: "Typed Python + automated evals = super effective builds.",
      terminal: "Pika! Try catching more skills with 'scan' and 'catch'!"
    }
  },
  {
    id: "gengar",
    dexNumber: "#094",
    pokemonName: "Gengar",
    speciesTitle: "Sandbox Shadow Pokémon",
    skillName: "Linux Security & Isolation",
    domain: "linux",
    types: ["Ghost", "Poison"],
    catchRate: 0.58,
    baseStats: { proficiency: 84, systems: 91, production: 82, speed: 90 },
    description:
      "Audits attack surfaces from the shadows using rootless containers, seccomp filters, `systemd-analyze security`, and least-privilege policies.",
    effectiveAgainst: "Overprivileged daemons, leaked env secrets, lateral container escapes.",
    relatedProjectIds: ["systemd-cage", "netguard-nft", "log-sieve"],
    stageBg: "#A98BF7",
    palette: {
      K: "#0A0A0A",
      P: "#6B46C1",
      R: "#FF4A4A",
      W: "#FFFFFF",
      D: "#4C2889"
    },
    sprite: [
      ".KK..........KK.",
      ".KPK..K..K..KPK.",
      ".KPPKKPKKPKKPPK.",
      "..KPPPPPPPPPPK..",
      "..KPPPPPPPPPPK..",
      ".KPPKRKPPKRKPPK.",
      ".KPPPRKPPKRPPPK.",
      ".KPPPPPPPPPPPPK.",
      ".KPPKWWWWWWKPPK.",
      ".KPPKWKWWKWKPPK.",
      ".KPPPKKKKKKPPPK.",
      "..KPPPPPPPPPPK..",
      "..KPPPDDDDPPPK..",
      "...KPPK..KPPK...",
      "..KPPK....KPPK..",
      "..KKK......KKK.."
    ],
    reactions: {
      hero: "Gengar audited the CSP and systemd sandboxes. All locked down.",
      projects: "Systemd-Cage dropped daemon exposure scores from 9.2 to 1.6.",
      terminal: "Gengar lurks in /var/log/auth.log. Try 'eggs' for secret hints."
    }
  },
  {
    id: "bulbasaur",
    dexNumber: "#001",
    pokemonName: "Bulbasaur",
    speciesTitle: "Data Pipeline Pokémon",
    skillName: "Polars, SQL & DuckDB ETL",
    domain: "data",
    types: ["Grass", "Poison"],
    catchRate: 0.78,
    baseStats: { proficiency: 93, systems: 85, production: 90, speed: 87 },
    description:
      "Turns raw gigabytes of messy Parquet, CSV, and TimescaleDB streams into clean analytical tables with vectorized Polars and DuckDB SQL.",
    effectiveAgainst: "Slow pandas `.apply()` loops, schema drift, OOM joins.",
    relatedProjectIds: ["drift-watch", "transit-cast"],
    stageBg: "#2BA676",
    palette: {
      K: "#0A0A0A",
      G: "#2BA676",
      T: "#4FD1C5",
      R: "#FF5A5A",
      W: "#FFFFFF"
    },
    sprite: [
      "......KKKK......",
      ".....KGGGGK.....",
      "....KGGGGGGK....",
      "...KGGGGGGGGK...",
      "..KKKGGGGGGKK...",
      ".KTTTKKKKKKTTK..",
      "KTTTTTTTTTTTTTK.",
      "KTTWKRTTTRKWTTK.",
      "KTTKTTTTTTTKTTK.",
      "KTTTTTTTTTTTTTK.",
      ".KTTTKKKKKKTTK..",
      ".KTTTTTTTTTTTK..",
      "..KTTKTTTTKTTK..",
      "..KTTK.KK.KTTK..",
      "..KKK......KKK..",
      "................"
    ],
    reactions: {
      hero: "Bulbasaur vectorized the entire dataset with Polars LazyFrames.",
      projects: "DriftWatch crunches 12M rows in 3.1 seconds on one VM.",
      terminal: "Bulbasaur loves clean SQL queries. Run 'skills' to inspect!"
    }
  },
  {
    id: "eevee",
    dexNumber: "#133",
    pokemonName: "Eevee",
    speciesTitle: "Adaptive Model Pokémon",
    skillName: "Scikit-Learn & Stats",
    domain: "data",
    types: ["Normal"],
    catchRate: 0.75,
    baseStats: { proficiency: 91, systems: 80, production: 88, speed: 86 },
    description:
      "Evolves to fit any modeling problem—from Bayesian A/B testing and calibration curves to LightGBM ensembles and Isolation Forests.",
    effectiveAgainst: "Overfitted neural nets on small tabular data, p-hacking, leakage.",
    relatedProjectIds: ["transit-cast", "drift-watch", "log-sieve"],
    stageBg: "#F3ACF0",
    palette: {
      K: "#0A0A0A",
      B: "#B57B4C",
      C: "#F6E7CB",
      W: "#FFFFFF",
      D: "#7A4E2D"
    },
    sprite: [
      "..KK........KK..",
      ".KBBK......KBBK.",
      ".KBDK......KDBK.",
      "..KBBKKKKKKBBK..",
      "...KBBBBBBBBK...",
      "..KBBKBBBBKBBK..",
      "..KBBWBBBBWBBK..",
      "...KBBBBBBBBK...",
      "..KKCCCCCCCCKK..",
      ".KCCCCCCCCCCCCK.",
      "..KKCCCCCCCCKK..",
      "...KBBBBBBBBK...",
      "...KBBKBBKBBK...",
      "...KBBK..KBBK...",
      "...KKK....KKK...",
      "................"
    ],
    reactions: {
      hero: "Eevee adapts cleanly between tabular ML, stats, and forecasting.",
      projects: "Strong baselines first! TransitCast beat ARIMA by 21.4%.",
      terminal: "Eevee is curious about your next terminal command."
    }
  },
  {
    id: "magnezone",
    dexNumber: "#462",
    pokemonName: "Magnezone",
    speciesTitle: "Reproducible Build Pokémon",
    skillName: "Docker, Podman & Nix",
    domain: "linux",
    types: ["Electric", "Steel"],
    catchRate: 0.54,
    baseStats: { proficiency: 87, systems: 94, production: 89, speed: 80 },
    description:
      "Eliminates 'works on my machine' forever using declarative Nix flakes, rootless Podman containers, and deterministic multi-stage builds.",
    effectiveAgainst: "Dependency hell, CUDA version drift, snowflakes servers.",
    relatedProjectIds: ["nix-dot-lab", "systemd-cage", "dotsync-sh"],
    stageBg: "#2370E8",
    palette: {
      K: "#0A0A0A",
      S: "#94A3B8",
      Y: "#FFD43B",
      R: "#FF4A4A",
      B: "#2370E8"
    },
    sprite: [
      ".......KK.......",
      "......KYYK......",
      ".....KKKKKK.....",
      "...KKSSSSSSKK...",
      "..KSSSSSSSSSSK..",
      ".KSSKSSRRSSKSSK.",
      "KBBKSSSSSSSSKRRK",
      "KSSKSSRRRRSSKSSK",
      "KRRKSSSSSSSSKBBK",
      ".KSSKSSSSSSKSSK.",
      "..KKSSSSSSSSKK..",
      "....KKKKKKKK....",
      "...KSSK..KSSK...",
      "...KKK....KKK...",
      "................",
      "................"
    ],
    reactions: {
      hero: "Magnezone pinned every dependency hash for bit-identical builds.",
      projects: "NixDotLab restores a full CUDA workstation in 14 minutes.",
      terminal: "Magnezone keeps the devShell deterministic."
    }
  },
  {
    id: "snorlax",
    dexNumber: "#143",
    pokemonName: "Snorlax",
    speciesTitle: "Warehouse & Batch Pokémon",
    skillName: "PostgreSQL & Data Warehousing",
    domain: "data",
    types: ["Normal"],
    catchRate: 0.48,
    baseStats: { proficiency: 89, systems: 88, production: 91, speed: 72 },
    description:
      "Absorbs massive batch workloads without flinching: PostgreSQL indexing, TimescaleDB partitioning, Parquet compression, and Redis caching.",
    effectiveAgainst: "Full table scans, lock contention, unpartitioned time-series tables.",
    relatedProjectIds: ["drift-watch", "transit-cast"],
    stageBg: "#22C98A",
    palette: {
      K: "#0A0A0A",
      T: "#1E5B6B",
      C: "#F6E7CB",
      W: "#FFFFFF"
    },
    sprite: [
      "....KK....KK....",
      "...KTTKKKKTTK...",
      "...KTTTTTTTTK...",
      "..KTTCCCCCC TTK.",
      "..KTCCKCCKCC TK.",
      "..KTTCCCCCC TTK.",
      ".KTTTTKKKKTTTTK.",
      "KTTTTCCCCCC TTTK",
      "KTTTCCCCCCCC TTK",
      "KTTTCCCCCCCC TTK",
      "KTTTCCCCCCCC TTK",
      ".KTTTCCCCCC TTTK",
      "..KTTTTTTTTTTTK.",
      ".KCCKTTTTTTKCCK.",
      ".KCCK..KK..KCCK.",
      "..KK........KK.."
    ],
    reactions: {
      hero: "Snorlax calmly indexed 68 million transit rows before lunch.",
      projects: "TimescaleDB + composite B-tree indexes keep queries snooze-fast.",
      terminal: "Snorlax is caching your command history."
    }
  }
];

export const EASTER_EGGS: EasterEggEntry[] = [
  {
    id: "egg-shiny-porygon",
    dexNumber: "#137★",
    pokemonName: "Shiny Porygon",
    title: "Plus Weave Anomaly",
    clue: "Shuffle the top-left Plus Weave tile on the Home Poster Wall 3 times.",
    locationLabel: "Home → Poster Wall (Plus Weave)",
    types: ["Psychic", "Normal"],
    palette: {
      K: "#0A0A0A",
      P: "#2370E8",
      B: "#A98BF7",
      W: "#FFFFFF"
    },
    sprite: [
      "................",
      "......KKKK......",
      ".....KPPPPK.....",
      "....KPPPPPPK....",
      "...KPPWKPPPK....",
      "..KBBBBKPPPK....",
      ".KBBBBBBKPPPK...",
      "..KKBBBBKPPPK...",
      "....KKKKPPPPP...",
      "...KPPPPPPBPPK..",
      "..KPPBBBBBBPPK..",
      "..KPPBBBBBBPK...",
      "...KKKBBBBKK....",
      "....KBBKKBBK....",
      "...KBBK..KBBK...",
      "...KKK....KKK..."
    ]
  },
  {
    id: "egg-unown-l",
    dexNumber: "#201-L",
    pokemonName: "Unown-L",
    title: "Kernel Glyph",
    clue: "Shuffle the middle-right Cross Weave tile on the Home Poster Wall 3 times.",
    locationLabel: "Home → Poster Wall (Cross Weave)",
    types: ["Psychic"],
    palette: {
      K: "#0A0A0A",
      W: "#FFFFFF",
      S: "#F3ACF0"
    },
    sprite: [
      ".....KKKK.......",
      ".....KSSK.......",
      ".....KSSK.......",
      "....KKKKKK......",
      "...KKWWWWKK.....",
      "...KWWKKWWK.....",
      "...KWWKKWWK.....",
      "...KKWWWWKK.....",
      "....KKKKKK......",
      ".....KSSK.......",
      ".....KSSK.......",
      ".....KSSK.......",
      ".....KSSSSSSSSK.",
      ".....KSSSSSSSSK.",
      ".....KKKKKKKKKK.",
      "................"
    ]
  },
  {
    id: "egg-rotom-fan",
    dexNumber: "#479-F",
    pokemonName: "Rotom-Fan",
    title: "Thermal Daemon",
    clue: "Shuffle the bottom-right Basket Weave tile on the Home Poster Wall 3 times.",
    locationLabel: "Home → Poster Wall (Basket Weave)",
    types: ["Electric", "Steel"],
    palette: {
      K: "#0A0A0A",
      O: "#FF6A2B",
      Y: "#FFD43B",
      C: "#38D9FF",
      W: "#FFFFFF"
    },
    sprite: [
      "......KKKK......",
      "....KKYYYYKK....",
      "...KYKOOOO KY...",
      "..KYKOOKKOOKYK..",
      "..KYKOWKKWOKYK..",
      "..KYKOOOOOOKYK..",
      "..KYKOYOOYOKYK..",
      "...KYKOOOOKYK...",
      "....KKYYYYKK....",
      "......KCCK......",
      ".....KCCCCK.....",
      "....KCCKKCCK....",
      ".....KKKKKK.....",
      "....KOOOOOOK....",
      "....KKKKKKKK....",
      "................"
    ]
  },
  {
    id: "egg-missingno",
    dexNumber: "#000",
    pokemonName: "MissingNo.",
    title: "Glitch Sector 0x00",
    clue: "Click the Hero Pixel Matrix banner 4 times to cycle through PORYGON, or run 'glitch' in the CLI.",
    locationLabel: "Home → Hero Pixel Banner (or CLI)",
    types: ["Glitch"],
    palette: {
      K: "#0A0A0A",
      S: "#F3ACF0",
      B: "#2370E8",
      M: "#22C98A",
      W: "#FFFFFF"
    },
    sprite: [
      "........KKKKKKKK",
      "........KSSWWBBK",
      "........KBBKSSKK",
      "........KWWMMBBK",
      "........KKSWWKKK",
      "........KMMKKWWK",
      "........KSSBBMMK",
      "....KKKKKKKKKKKK",
      "....KSSKKWWBBMMK",
      "....KWWBBSSKKWWK",
      "....KMMKKWWSSBBK",
      "....KBBSSMMKKWWK",
      "....KWWMMBBSSKKK",
      "....KSSKKWWMMBBK",
      "....KKKKKKKKKKKK",
      "................"
    ]
  }
];

export function getSkillById(id: string): SkillDexEntry | undefined {
  return SKILL_DEX.find((s) => s.id === id);
}

export function getEggById(id: string): EasterEggEntry | undefined {
  return EASTER_EGGS.find((e) => e.id === id);
}
