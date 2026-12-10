/**
 * CENTRALIZED STUDENT PORTFOLIO CONFIGURATION
 * Edit these fields to customize your name, hero display handle, university,
 * Linux environment, and contact links in one place.
 */
export interface ProfileConfig {
  displayName: string;
  heroWordmark: string;
  handle: string;
  shellHost: string;
  roleHeadline: string;
  targetRoles: string[];
  university: string;
  degree: string;
  graduationYear: string;
  location: string;
  availability: string;
  email: string;
  github: string;
  linkedin: string;
  sshFingerprint: string;
  heroCycle: Array<{ desktop: string; mobile: string[]; caption: string }>;
  heroSplit: Array<{ left: string; right: string }>;
  heroFinal: string;
  aboutLead: string;
  aboutP1: string;
  aboutP2: string;
  linuxSpecs: Array<{ label: string; value: string }>;
  coursework: string[];
}

export const PROFILE_CONFIG: ProfileConfig = {
  displayName: "Alex Rivera",
  heroWordmark: "ALEX/ML",
  handle: "alex-ml",
  shellHost: "arch-lab",
  roleHeadline: "AI Engineering, Data Science & Linux Systems",
  targetRoles: ["AI Engineer", "Data Scientist", "ML Systems / Linux Tooling"],
  university: "State University of Technology",
  degree: "B.S. Data Science & Computer Systems",
  graduationYear: "Class of 2027",
  location: "Open to Remote & Relocation",
  availability: "Available for AI / Data Internships & New Grad Roles",
  email: "alex.rivera@example.dev",
  github: "github.com/alex-ml-sys",
  linkedin: "linkedin.com/in/alex-rivera-ml",
  sshFingerprint: "SHA256:9xK4mN2pQ8rT1vW7yZ3bC6dF0hJ5lP8s",
  heroCycle: [
    {
      desktop: "ALEX/ML",
      mobile: ["ALEX/", "ML"],
      caption: "(Press the pixel grid to cycle display states · Custom student profile ready to edit)"
    },
    {
      desktop: "DATA+AI",
      mobile: ["DATA", "+AI"],
      caption: "(Machine learning pipelines, model evaluation, and applied statistical systems)"
    },
    {
      desktop: "LINUX",
      mobile: ["LIN", "UX"],
      caption: "(Arch & Debian systems, systemd automation, networking, and Rust/Bash CLI tools)"
    },
    {
      desktop: "PORYGON",
      mobile: ["PORY", "GON"],
      caption: "(Full cycle complete — open the CLI terminal or click the Poster Wall to catch more)"
    }
  ],
  heroSplit: [
    { left: "Training compact models", right: "that actually ship." },
    { left: "Building Linux CLI tools", right: "that stay fast under load." },
    { left: "Turning messy telemetry", right: "into reproducible pipelines." }
  ],
  heroFinal: "Student portfolio · Open source builds · Interactive Pokédex.",
  aboutLead: "Data science student bridging applied AI engineering with low-level Linux system management.",
  aboutP1:
    "I build reproducible machine learning workflows, statistical forecasting pipelines, and zero-bloat Linux utilities. Most of my time goes into evaluating models on real hardware constraints, automating Debian and Arch environments with declarative configs, and writing fast terminal tooling in Python, Rust, and POSIX shell.",
  aboutP2:
    "Outside coursework and homelab maintenance, I treat my engineering stack like a competitive Pokédex—every library, daemon, and CLI tool earns its slot through clear type strengths, measurable throughput, and clean failure modes. Try the interactive Linux shell or inspect the Skill Dex below.",
  linuxSpecs: [
    { label: "Workstation OS", value: "Arch Linux · Kernel 6.12 LTS" },
    { label: "Window & Shell", value: "Hyprland · Zsh + Tmux + Neovim" },
    { label: "Compute & Lab", value: "CUDA 12.6 · Proxmox 3-node homelab" },
    { label: "Core Stack", value: "PyTorch · Polars · Rust · Nix · Docker" }
  ],
  coursework: [
    "Statistical Learning & Inference",
    "Deep Learning Systems & Optimization",
    "Operating Systems & Kernel Internals",
    "Distributed Data Engineering",
    "Computer Networks & Linux Security",
    "Probabilistic Graphical Models"
  ]
};

export type DomainId = "ml" | "data" | "linux" | "tools";

export interface DomainConfig {
  id: DomainId;
  label: string;
  pokemonType: string;
  desc: string;
  colA: string;
  colB: string;
  band: string;
  weaveType: "plus" | "cross" | "basket" | "tartan";
}

export const DOMAINS: DomainConfig[] = [
  {
    id: "ml",
    label: "Machine Learning",
    pokemonType: "Psychic",
    desc: "Retrieval pipelines, quantized LLM evaluation, CUDA profiling, and sequence embeddings.",
    colA: "#F3ACF0",
    colB: "#FF5A36",
    band: "#F3ACF0",
    weaveType: "plus"
  },
  {
    id: "data",
    label: "Data Science",
    pokemonType: "Grass",
    desc: "Drift detection, spatio-temporal forecasting, Polars ETL, and statistical anomaly modeling.",
    colA: "#18B47E",
    colB: "#2370E8",
    band: "#18B47E",
    weaveType: "cross"
  },
  {
    id: "linux",
    label: "Linux Systems",
    pokemonType: "Electric",
    desc: "Declarative Arch/NixOS workstations, nftables firewalls, systemd hardening, and homelab ops.",
    colA: "#2370E8",
    colB: "#F3ACF0",
    band: "#A98BF7",
    weaveType: "tartan"
  },
  {
    id: "tools",
    label: "CLI & Dev Tools",
    pokemonType: "Steel",
    desc: "Rust eBPF terminal monitors, POSIX dotfile orchestrators, and reproducible ML CLIs.",
    colA: "#F5B700",
    colB: "#FF5A36",
    band: "#F5B700",
    weaveType: "basket"
  }
];

export const NAV_ITEMS = [
  { label: "Projects", href: "#/projects" },
  { label: "Skill Dex", href: "#/pokedex" },
  { label: "Terminal", href: "#/terminal" },
  { label: "Contact", href: "#/contact" }
];
