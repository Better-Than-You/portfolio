import type { DomainId } from "./profile";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  dexCode: string;
  title: string;
  domain: DomainId;
  pokemonType: string;
  year: string;
  stack: string[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: ProjectMetric[];
  repoUrl: string;
  demoCommand: string;
  relatedSkillIds: string[];
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "kernel-rag",
    dexCode: "#001",
    title: "KernelRAG — Offline Linux Man-Page & Docs Retriever",
    domain: "ml",
    pokemonType: "Psychic",
    year: "2026",
    stack: ["Python", "PyTorch", "Linux", "SQL"],
    summary:
      "Hybrid BM25 + dense vector retrieval engine indexing 18,000 local Linux man-pages, kernel docs, and systemd specs with zero cloud calls.",
    problem:
      "Debugging obscure kernel flags or nftables rules offline or inside air-gapped lab VMs requires sifting through fragmented man-pages and mailing lists.",
    architecture: `man-pages / kernel-docs (.rst, .gz)
   │
   ▼  Chunker (Section-aware AST parser)
   ├──► SQLite FTS5 (BM25 lexical index)
   └──► BGE-small-en-v1.5 (INT8 ONNX embeddings)
             │
             ▼  Reciprocal Rank Fusion (k=60)
             └──► Local Llama.cpp / CLI citation pager`,
    highlights: [
      "Runs entirely on CPU in under 190 MB RAM using INT8 quantized ONNX embeddings.",
      "Preserves exact man-page section numbers and CLI flag tables during chunking.",
      "Achieved 0.91 MRR@5 on a 400-question custom Linux sysadmin evaluation set."
    ],
    metrics: [
      { label: "Indexed Docs", value: "18,400" },
      { label: "P95 Query Latency", value: "42 ms" },
      { label: "MRR@5 Eval", value: "0.91" },
      { label: "RAM Footprint", value: "184 MB" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/kernel-rag",
    demoCommand: "inspect alakazam",
    relatedSkillIds: ["alakazam", "porygon", "rotom"],
    featured: true
  },
  {
    id: "quant-eval",
    dexCode: "#002",
    title: "QuantEval — Consumer GPU LLM Quantization Harness",
    domain: "ml",
    pokemonType: "Psychic",
    year: "2026",
    stack: ["Python", "PyTorch", "Linux"],
    summary:
      "Reproducible benchmarking suite comparing FP16, GPTQ, AWQ, and GGUF Q4_K_M models across perplexity, tokens/sec, and VRAM spikes.",
    problem:
      "Student and indie ML teams rarely have accurate accuracy-vs-throughput curves for 3B–14B models on single 8GB–16GB GPUs.",
    architecture: `YAML Eval Manifest ──► CUDA Sandbox Runner
                           ├──► Perplexity & MMLU-Pro subset
                           ├──► NVML telemetry sampler (20Hz)
                           └──► Parquet results ──► Calibration plots`,
    highlights: [
      "Samples real-time GPU power, temperature, and peak allocator fragmentation via NVML.",
      "Exports deterministic Parquet reports and Markdown comparison matrices.",
      "Identified 18% throughput gains with KV-cache quantization at <0.4% accuracy drop."
    ],
    metrics: [
      { label: "Models Profiled", value: "24" },
      { label: "Quant Formats", value: "6" },
      { label: "Telemetry Rate", value: "20 Hz" },
      { label: "Peak Speedup", value: "2.7×" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/quant-eval",
    demoCommand: "inspect metagross",
    relatedSkillIds: ["porygon", "metagross", "pikachu"],
    featured: true
  },
  {
    id: "torchbench-cuda",
    dexCode: "#003",
    title: "TorchBench-CUDA — Operator Latency & Memory Profiler",
    domain: "ml",
    pokemonType: "Psychic",
    year: "2025",
    stack: ["Python", "PyTorch", "Rust"],
    summary:
      "Lightweight PyTorch hook + Rust trace parser highlighting attention bottlenecks, host-to-device stalls, and activation memory peaks.",
    problem:
      "Full Chrome trace dumps from PyTorch Profiler frequently exceed 1 GB and stall browser viewers on student laptops.",
    architecture: `PyTorch Autograd Hooks ──► Binary Ring Buffer
                                  │
                                  ▼  Rust Stream Aggregator
                                  └──► Top-K Bottleneck TUI & CSV`,
    highlights: [
      "Reduces raw profiler trace sizes by 94% using streaming aggregation in Rust.",
      "Flags implicit CPU sync calls (`.item()`, unpinned DataLoader transfers) automatically."
    ],
    metrics: [
      { label: "Trace Compression", value: "94%" },
      { label: "Parse Speed", value: "1.4 GB/s" },
      { label: "Overhead", value: "<1.8%" },
      { label: "Detected Sync Bugs", value: "19" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/torchbench-cuda",
    demoCommand: "inspect porygon",
    relatedSkillIds: ["porygon", "scizor", "metagross"],
    featured: false
  },
  {
    id: "drift-watch",
    dexCode: "#004",
    title: "DriftWatch — Streaming Feature Drift & Calibration Suite",
    domain: "data",
    pokemonType: "Grass",
    year: "2026",
    stack: ["Python", "SQL", "Linux"],
    summary:
      "Polars and DuckDB pipeline computing PSI, Kolmogorov–Smirnov tests, and Expected Calibration Error across daily inference batches.",
    problem:
      "Tabular classifiers silently decay after schema changes or seasonal distribution shifts weeks before ground-truth labels arrive.",
    architecture: `Parquet Inference Logs ──► Polars LazyFrame Engine
                               ├──► PSI & KS Feature Tests
                               ├──► ECE Calibration Bins
                               └──► DuckDB History + Webhook Alerts`,
    highlights: [
      "Processes 12M prediction rows in 3.1 seconds on a single 6-core Linux VM.",
      "Zero Spark overhead: runs as a scheduled systemd timer writing compact DuckDB snapshots."
    ],
    metrics: [
      { label: "Throughput", value: "3.8M rows/s" },
      { label: "Tests Computed", value: "48 / batch" },
      { label: "Run Time (12M)", value: "3.1 s" },
      { label: "False Alert Rate", value: "<2%" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/drift-watch",
    demoCommand: "inspect bulbasaur",
    relatedSkillIds: ["bulbasaur", "eevee", "snorlax"],
    featured: true
  },
  {
    id: "transit-cast",
    dexCode: "#005",
    title: "TransitCast — Spatio-Temporal Urban Ridership Forecasting",
    domain: "data",
    pokemonType: "Grass",
    year: "2025",
    stack: ["Python", "PyTorch", "SQL"],
    summary:
      "Graph-attention + gradient-boosted ensemble predicting 15-minute bus and rail crowding using open GTFS feeds and weather covariates.",
    problem:
      "Purely local time-series models miss cascading upstream station delays during rainstorms and stadium events.",
    architecture: `GTFS-RT + NOAA Weather ──► PostgreSQL / TimescaleDB
                                  │
                                  ▼  Spatio-Temporal Feature Graph
                                  ├──► LightGBM Baseline
                                  └──► Temporal GNN Residual Head`,
    highlights: [
      "Reduced peak-hour MAE by 21.4% compared to seasonal ARIMA and standalone LightGBM.",
      "Includes reproducible rolling-origin cross-validation across 14 months of transit logs."
    ],
    metrics: [
      { label: "Peak MAE Drop", value: "-21.4%" },
      { label: "Stations Modeled", value: "312" },
      { label: "Forecast Horizon", value: "15–120m" },
      { label: "Dataset Size", value: "68M rows" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/transit-cast",
    demoCommand: "inspect eevee",
    relatedSkillIds: ["eevee", "bulbasaur", "porygon"],
    featured: true
  },
  {
    id: "log-sieve",
    dexCode: "#006",
    title: "LogSieve — Unsupervised journald Anomaly Detector",
    domain: "data",
    pokemonType: "Grass",
    year: "2025",
    stack: ["Python", "Linux", "Bash"],
    summary:
      "Streaming Drain3 log template miner paired with Isolation Forests to surface novel Linux kernel and SSH daemon anomalies.",
    problem:
      "Homelab and student cluster servers emit tens of thousands of routine systemd lines daily, hiding early disk or auth failures.",
    architecture: `journalctl -f -o json ──► Drain3 Template Parser
                                  │
                                  ▼  Sliding 5-Min Window Vectors
                                  └──► Isolation Forest Scorer ──► TUI Alert`,
    highlights: [
      "Separates known cron/systemd chatter from rare kernel OOM and smartd warnings.",
      "Trained strictly unsupervised on 7 days of normal server operation."
    ],
    metrics: [
      { label: "Events / Sec", value: "14,000" },
      { label: "Recall (Injected)", value: "96.2%" },
      { label: "Memory Cap", value: "92 MB" },
      { label: "Config Lines", value: "38" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/log-sieve",
    demoCommand: "inspect rotom",
    relatedSkillIds: ["eevee", "rotom", "gengar"],
    featured: false
  },
  {
    id: "nix-dot-lab",
    dexCode: "#007",
    title: "NixDotLab — Declarative Linux ML Workstation & Homelab",
    domain: "linux",
    pokemonType: "Electric",
    year: "2026",
    stack: ["Linux", "Bash"],
    summary:
      "Reproducible Arch & Nix flake configuration provisioning CUDA drivers, Hyprland, Neovim, Podman, and WireGuard across 3 machines.",
    problem:
      "Rebuilding an ML workstation after a kernel/CUDA mismatch used to cost an entire weekend of manual package troubleshooting.",
    architecture: `Git Flake Repo ──► Host Profiles (laptop / gpu-rig / proxmox-vm)
                         ├──► CUDA + PyTorch devShells
                         ├──► Hardened systemd units
                         └──► Encrypted WireGuard mesh`,
    highlights: [
      "Rebuilds a fresh workstation from ISO to GPU-ready training environment in 14 minutes.",
      "Pins per-project Python, Rust, and CUDA toolchains cleanly via Nix devShells."
    ],
    metrics: [
      { label: "Provision Time", value: "14 min" },
      { label: "Managed Hosts", value: "3" },
      { label: "Rollback Time", value: "18 s" },
      { label: "Declarative Units", value: "42" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/nix-dot-lab",
    demoCommand: "neofetch",
    relatedSkillIds: ["magnezone", "rotom", "magnemite"],
    featured: true
  },
  {
    id: "netguard-nft",
    dexCode: "#008",
    title: "NetGuard-NFT — Declarative Linux nftables Firewall CLI",
    domain: "linux",
    pokemonType: "Electric",
    year: "2026",
    stack: ["Linux", "Rust", "Bash"],
    summary:
      "Safe atomic nftables ruleset compiler with automatic dead-man's-switch SSH rollback and live packet-drop inspection.",
    problem:
      "A single typo in remote server firewall rules can lock out SSH access to lab machines hosted off-campus.",
    architecture: `TOML Zone Policy ──► Rust Validator & Diff Engine
                           │
                           ▼  nft -c (dry-run) ──► Atomic Swap
                           └──► 60s Confirm Timer (auto-revert on timeout)`,
    highlights: [
      "Validates syntax via `nft -c` and verifies active SSH port reachability before committing.",
      "Auto-reverts to the previous snapshot if operator confirmation isn't received within 60s."
    ],
    metrics: [
      { label: "Atomic Swap", value: "4 ms" },
      { label: "Rollback Safety", value: "60 s" },
      { label: "Binary Size", value: "2.1 MB" },
      { label: "Lockouts", value: "0" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/netguard-nft",
    demoCommand: "inspect magnemite",
    relatedSkillIds: ["magnemite", "gengar", "scizor"],
    featured: true
  },
  {
    id: "systemd-cage",
    dexCode: "#009",
    title: "Systemd-Cage — Rootless Sandbox Auditor for ML Services",
    domain: "linux",
    pokemonType: "Electric",
    year: "2025",
    stack: ["Linux", "Bash", "Python"],
    summary:
      "Automated hardening generator producing least-privilege systemd unit directives (`ProtectSystem`, seccomp, cgroup caps) for FastAPI & worker daemons.",
    problem:
      "Self-hosted model inference endpoints frequently run with overly broad filesystem and network capabilities.",
    architecture: `Target Binary / Python Service ──► strace + Capability Profiler
                                         │
                                         ▼  Policy Synthesizer
                                         └──► Hardened .service + Score Diff`,
    highlights: [
      "Lowers `systemd-analyze security` exposure scores from 9.2 (UNSAFE) to under 1.8 (OK).",
      "Enforces strict memory-max and CPUQuota cgroup v2 ceilings for runaway training jobs."
    ],
    metrics: [
      { label: "Avg Exposure Score", value: "1.6 / 10" },
      { label: "Hardened Daemons", value: "11" },
      { label: "Cgroup Overhead", value: "0.2%" },
      { label: "Runtime Deps", value: "0" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/systemd-cage",
    demoCommand: "inspect gengar",
    relatedSkillIds: ["gengar", "rotom", "magnezone"],
    featured: false
  },
  {
    id: "syspulse-tui",
    dexCode: "#010",
    title: "SysPulse-TUI — Rust Linux Thermal, GPU & Process Monitor",
    domain: "tools",
    pokemonType: "Steel",
    year: "2026",
    stack: ["Rust", "Linux"],
    summary:
      "Zero-flicker Ratatui terminal monitor unifying `/proc`, NVML GPU thermals, cgroup memory pressure, and systemd service health.",
    problem:
      "Monitoring long PyTorch training runs required juggling `htop`, `nvidia-smi`, and `journalctl` across three terminal splits.",
    architecture: `/proc + /sys/class/hwmon + NVML ──► Async Rust Collectors (250ms)
                                          │
                                          ▼  Lock-free Ring Buffers
                                          └──► Ratatui Neo-Brutalist TUI`,
    highlights: [
      "Uses under 0.6% CPU and 9 MB resident memory at 4 Hz refresh.",
      "Supports Vim navigation (`j`/`k`), live process filtering, and one-key CSV telemetry export."
    ],
    metrics: [
      { label: "CPU Usage", value: "0.5%" },
      { label: "Memory Usage", value: "8.8 MB" },
      { label: "Refresh Rate", value: "4 Hz" },
      { label: "Startup Time", value: "11 ms" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/syspulse-tui",
    demoCommand: "inspect scizor",
    relatedSkillIds: ["scizor", "rotom", "metagross"],
    featured: true
  },
  {
    id: "dotsync-sh",
    dexCode: "#011",
    title: "DotSync — Zero-Dependency POSIX Dotfile Orchestrator",
    domain: "tools",
    pokemonType: "Steel",
    year: "2025",
    stack: ["Bash", "Linux"],
    summary:
      "Single-file POSIX shell symlink manager with SHA-256 drift checks, conflict backups, and host-profile templating.",
    problem:
      "Bootstrapping fresh cloud GPU instances or lab containers shouldn't require installing Python or Perl just to link `.vimrc` and `.tmux.conf`.",
    architecture: `manifest.tsv ──► POSIX sh Parser
                      ├──► SHA-256 Diff & Backup (.bak)
                      ├──► Host Variable Substitution
                      └──► Atomic Symlink Verification`,
    highlights: [
      "Verified with ShellCheck strict mode across Dash, Bash, Zsh, and Alpine BusyBox.",
      "Zero external runtime dependencies beyond standard POSIX coreutils."
    ],
    metrics: [
      { label: "Script Size", value: "290 LOC" },
      { label: "Dependencies", value: "0" },
      { label: "Supported Shells", value: "4" },
      { label: "Deploy Time", value: "0.3 s" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/dotsync",
    demoCommand: "cat dotfiles.conf",
    relatedSkillIds: ["rotom", "pikachu", "magnezone"],
    featured: true
  },
  {
    id: "pokeshell-cli",
    dexCode: "#012",
    title: "PokeShell — Gamified Linux Build Watcher & Sprite Companion",
    domain: "tools",
    pokemonType: "Steel",
    year: "2026",
    stack: ["Rust", "Python", "Linux"],
    summary:
      "Terminal wrapper for long-running ML training jobs and `cargo`/`pytest` suites that renders pixel Pokémon reactions on exit codes.",
    problem:
      "Watching silent 40-minute epoch loops in terminal multiplexers is monotonous—and easy to forget when a job finishes or OOMs.",
    architecture: `Command Wrapper (pokeshell -- python train.py)
   ├──► Parses stderr/stdout loss & progress
   ├──► Sends desktop D-Bus notification on completion
   └──► Awards terminal Pokédex XP on green test runs`,
    highlights: [
      "Inspired the interactive Linux + Pokémon CLI embedded directly inside this portfolio.",
      "Works over SSH and inside Tmux sessions with pure ANSI block-pixel rendering."
    ],
    metrics: [
      { label: "Pixel Sprites", value: "16" },
      { label: "Wrapper Overhead", value: "<2 ms" },
      { label: "ANSI Modes", value: "Truecolor" },
      { label: "Fun Factor", value: "100%" }
    ],
    repoUrl: "https://github.com/alex-ml-sys/pokeshell",
    demoCommand: "scan",
    relatedSkillIds: ["porygon", "pikachu", "scizor"],
    featured: false
  }
];

export const ALL_STACK_FILTERS = ["Python", "PyTorch", "Linux", "Rust", "Bash", "SQL"];
