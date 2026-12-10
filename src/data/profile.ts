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
  kaggle: string;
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
  displayName: "Sujatro Chakraborty",
  heroWordmark: "SUJATRO",
  handle: "better-than-you",
  shellHost: "cachyos",
  roleHeadline: "AI/ML Engineering, Data Science & Linux Systems",
  targetRoles: ["AI/ML Engineer Intern", "Data Science Intern", "Software Engineer Intern"],
  university: "IIT Madras",
  degree: "BS in Data Science and Applications",
  graduationYear: "2024 – present",
  location: "Baruipur, West Bengal, India · Open to remote",
  availability: "Open to AI/ML, data and software internships",
  email: "sujatrochakraborty99@gmail.com",
  github: "github.com/Better-Than-You",
  linkedin: "linkedin.com/in/sujatro-chakraborty-b389b8337",
  kaggle: "kaggle.com/sujatrochakraborty",
  heroCycle: [
    {
      desktop: "SUJATRO",
      mobile: ["SUJA", "TRO"],
      caption: "(Press the pixel grid to cycle display states · Data Science student at IIT Madras)"
    },
    {
      desktop: "LLM/RAG",
      mobile: ["LLM/", "RAG"],
      caption: "(Offline speech and language models, cited-answer retrieval, fine-tuned transformers)"
    },
    {
      desktop: "LINUX",
      mobile: ["LIN", "UX"],
      caption: "(CachyOS, Hyprland, fish, and a Teaching Assistant seat for System Commands)"
    },
    {
      desktop: "PORYGON",
      mobile: ["PORY", "GON"],
      caption: "(Full cycle complete — open the CLI terminal or the Skill Dex to catch more)"
    }
  ],
  heroSplit: [
    { left: "Running voice and LLMs", right: "fully offline on Linux." },
    { left: "Answering questions from news", right: "with sources you can check." },
    { left: "Fine-tuning transformers", right: "and testing them honestly." }
  ],
  heroFinal: "Offline voice assistant · Cited-answer RAG · Fine-tuned transformers · Linux tools.",
  aboutLead: "Data Science student at IIT Madras who builds AI that runs offline and tools that run on Linux.",
  aboutP1:
    "I build models end to end, from fine-tuning transformers in PyTorch to running speech and language models offline in C++. My main project is Dex, a Linux voice assistant that does speech-to-text and a small LLM on the device. I also build RAG that answers news questions with citations, and I write my own Arch and Hyprland tools, like a screenshot-to-text tool and a cache-based file search.",
  aboutP2:
    "I am a Teaching Assistant for System Commands (SE2001) in the IIT Madras BS programme, where I help 10+ students with Linux, VMs, shell and regex. I like Pokémon, so the skills below are a Skill Dex. Try the terminal or open an entry. I am looking for AI/ML, data and software internships.",
  linuxSpecs: [
    { label: "Workstation OS", value: "CachyOS (Arch-based)" },
    { label: "Window & Shell", value: "Hyprland (Wayland) · fish" },
    { label: "On-device AI", value: "llama.cpp · ONNX · sherpa-onnx · GGUF" },
    { label: "Core Stack", value: "Python · PyTorch · C++20 · Qt6 · Docker" }
  ],
  coursework: [
    "Deep Learning & GenAI",
    "Tools in Data Science",
    "Modern Application Development",
    "System Commands",
    "Database Management Systems"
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
    label: "AI & LLM Systems",
    pokemonType: "Psychic",
    desc: "Cited news RAG with hybrid search and reranking, plus fine-tuned BERT, RoBERTa and DeBERTa question answering.",
    colA: "#F3ACF0",
    colB: "#FF5A36",
    band: "#F3ACF0",
    weaveType: "plus"
  },
  {
    id: "data",
    label: "Data Science & Evaluation",
    pokemonType: "Grass",
    desc: "Seeded benchmark harnesses, held-out validation, and simulation-driven policy tuning.",
    colA: "#18B47E",
    colB: "#2370E8",
    band: "#18B47E",
    weaveType: "cross"
  },
  {
    id: "linux",
    label: "Linux & C++ Systems",
    pokemonType: "Electric",
    desc: "Offline C++20/Qt6 voice tooling on Arch and Hyprland, plus teaching Linux commands as a TA.",
    colA: "#2370E8",
    colB: "#F3ACF0",
    band: "#A98BF7",
    weaveType: "tartan"
  },
  {
    id: "tools",
    label: "Full-Stack & Automation",
    pokemonType: "Steel",
    desc: "React, Vue and Flask apps with Redis caching, Celery jobs, and n8n workflows driving a local LLM.",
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
