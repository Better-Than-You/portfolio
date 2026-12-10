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
  demoUrl?: string;
  demoCommand: string;
  relatedSkillIds: string[];
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "dex",
    dexCode: "#001",
    title: "Dex — Offline Voice Assistant for Linux",
    domain: "linux",
    pokemonType: "Electric",
    year: "2026",
    stack: ["C++", "Qt", "ONNX", "llama.cpp", "Linux"],
    summary:
      "Voice launcher for Wayland desktops in C++20/Qt6. Speech-to-text and a small LLM run fully offline, so no audio or text leaves the machine.",
    problem:
      "Voice assistants usually send audio to a cloud service. I wanted spoken commands and quick maths on my own Arch/Hyprland desktop with nothing going over the network.",
    architecture: `Mic (16 kHz capture)
   │
   ▼  Lock-free SPSC ring buffer
Worker thread: Silero VAD ──► Parakeet TDT 0.6B (INT8, sherpa-onnx)
   │
   ▼  Command engine (text normaliser)
   ├──► commands.toml regex rules ──► desktop command
   └──► unmatched maths ──► Qwen 0.8B (llama.cpp, GBNF JSON)
             └──► deterministic parser fallback ──► clipboard`,
    highlights: [
      "Runs Silero VAD and Parakeet 0.6B (INT8, ONNX) on a worker thread fed by a lock-free audio ring buffer.",
      "Routes only unmatched maths phrases to Qwen 0.8B (llama.cpp) with grammar-constrained JSON output.",
      "Falls back to a deterministic parser whenever the small LLM fails.",
      "Wrote 9 QtTest suites and set up GitHub Actions CI with tagged releases."
    ],
    metrics: [
      { label: "Binary Size", value: "2.6 MB" },
      { label: "Test Suites", value: "9" },
      { label: "Speech Model", value: "0.6B INT8" },
      { label: "LLM Cold Start", value: "316 ms" }
    ],
    repoUrl: "https://github.com/Better-Than-You/dex/tree/showcase",
    demoCommand: "inspect metagross",
    relatedSkillIds: ["metagross", "scizor", "rotom", "magnemite", "magnezone"],
    featured: true
  },
  {
    id: "live-news-rag",
    dexCode: "#002",
    title: "Live News RAG — Question Answering with Cited Sources",
    domain: "ml",
    pokemonType: "Psychic",
    year: "2026",
    stack: ["Python", "FastAPI", "ChromaDB", "Streamlit", "GitHub Actions"],
    summary:
      "News question-answering app that ingests RSS feeds and answers with cited sources, using hybrid search and a cross-encoder reranker.",
    problem:
      "Answers about fast-moving news go stale or come without sources. This app keeps its own index fresh and shows where each answer came from.",
    architecture: `RSS feeds ──► Scrape & de-duplicate articles
                    │
                    ▼  Chunk + embed (all-MiniLM-L6-v2)
                 ChromaDB
                    │
                    ▼  BM25 + vector rank fusion
                    └──► Cross-encoder reranker
                              │
                              ▼  LLM answer with cited sources
                              └──► extractive fallback`,
    highlights: [
      "Built the question-answering app on RSS, ChromaDB and FastAPI; every answer cites its sources.",
      "Raised Hit@1 from 0.883 to 0.957 on 94 questions with hybrid search and reranking.",
      "Added 350+ tests and a 6-hourly ingestion job in GitHub Actions."
    ],
    metrics: [
      { label: "Hit@1", value: "0.883 → 0.957" },
      { label: "Eval Questions", value: "94" },
      { label: "Tests", value: "350+" },
      { label: "Ingestion", value: "Every 6 h" }
    ],
    repoUrl: "https://github.com/Better-Than-You/Live-NewsFeed-RAG",
    demoUrl: "https://live-newsfeed-rag-sujatro.streamlit.app/",
    demoCommand: "inspect alakazam",
    relatedSkillIds: ["alakazam", "pikachu", "bulbasaur", "magnezone"],
    featured: true
  },
  {
    id: "smart-mcq",
    dexCode: "#003",
    title: "Smart MCQ Solver — Transformer Question Answering",
    domain: "ml",
    pokemonType: "Psychic",
    year: "2026",
    stack: ["Python", "PyTorch", "Transformers", "Streamlit"],
    summary:
      "Fine-tuned transformers that pick the right answer among five options, compared across BERT, RoBERTa and DeBERTa-v3 and deployed as a Streamlit app.",
    problem:
      "Course project for Deep Learning and GenAI: predict the correct option A–E for a science question from 2,000 labelled examples.",
    architecture: `Question + options A–E
   │
   ▼  Repeat prompt per option ──► Tokenise (truncate)
AutoModelForMultipleChoice
   (BERT / RoBERTa / DeBERTa-v3, custom BPE model)
   │
   ▼  Softmax over per-option logits
   └──► Streamlit app: predicted option + confidence
        (fine-tuned BERT served from Hugging Face Hub)`,
    highlights: [
      "Fine-tuned and compared BERT, RoBERTa and DeBERTa-v3 on 2,000 five-option science questions.",
      "Ensembled BERT, RoBERTa and a custom BPE-tokenizer model.",
      "Tested LoRA, FAISS retrieval and test-time augmentation; deployed on Streamlit with Hugging Face Hub."
    ],
    metrics: [
      { label: "Training Questions", value: "2,000" },
      { label: "Models Compared", value: "3" },
      { label: "Answer Options", value: "5" }
    ],
    repoUrl: "https://github.com/Better-Than-You/smart-mcq-solver",
    demoUrl: "https://dl-project-deployment-lomyoxy3rydyttxx4v9ccf.streamlit.app/",
    demoCommand: "inspect porygon",
    relatedSkillIds: ["porygon", "eevee"],
    featured: true
  },
  {
    id: "battle-policy",
    dexCode: "#004",
    title: "Battle Policy Competition — Simulation and Evaluation",
    domain: "data",
    pokemonType: "Grass",
    year: "2026",
    stack: ["Python"],
    summary:
      "Competition entry for a Gen 4 Pokémon challenge: a rule-based battle policy with exact damage maths, tuned with a seeded benchmark harness.",
    problem:
      "Pick a six-Pokémon team under a 40-point budget and write a pure-Python policy that beats a scripted opponent across hidden variants.",
    architecture: `Battle state ──► choose_move(state)   (import-free Python)
                   ├──► Exact Gen 4 damage (level 50, STAB, type chart)
                   ├──► Stat stages + accuracy-weighted scoring
                   └──► Guarded switching rules

Headless benchmark harness ──► official engine × seeds × roster variants
                                   └──► Manifest: 38 team candidates,
                                        11 policy versions`,
    highlights: [
      "Wrote a rule-based battle policy with exact damage maths, winning 87.7% of 27,000 simulated battles.",
      "Built a seeded benchmark harness and only kept changes that held up on held-out seeds.",
      "Checked crit-odds sensitivity and a boss-mode replay, and logged rejected alternatives."
    ],
    metrics: [
      { label: "Win Rate", value: "87.7%" },
      { label: "Simulated Battles", value: "27,000" },
      { label: "Policy Versions", value: "11" }
    ],
    repoUrl: "https://github.com/Better-Than-You/pcsd-victim-cg",
    demoCommand: "inspect bulbasaur",
    relatedSkillIds: ["bulbasaur", "eevee"],
    featured: false
  },
  {
    id: "recovr",
    dexCode: "#005",
    title: "Recovr — LLM Case Allocation for Debt Collection",
    domain: "tools",
    pokemonType: "Steel",
    year: "2026",
    stack: ["Python", "Flask", "React", "TypeScript", "SQL", "n8n"],
    summary:
      "Full-stack platform that assigns overdue cases to collection agencies with a local LLM, built with a React front end and a Flask back end.",
    problem:
      "Overdue accounts were allocated to Debt Collection Agencies by hand in spreadsheets. Recovr automates the assignment and keeps an audit trail.",
    architecture: `React 19 + TypeScript UI (role-based pages)
   │  REST
   ▼
Flask + SQLAlchemy API ◄── CSV case upload
   ▲          ▲
   │          └── customer emails ──► case timeline events
   │
n8n workflow ──► LM Studio (local LLM)
                 capacity · performance · region · specialisation
                 └──► assignment + reasoning back to the API`,
    highlights: [
      "Built a React/TypeScript and Flask/SQLAlchemy platform with role-based views, CSV import and audit logs.",
      "Assigned cases to agencies with a local LLM (LM Studio via n8n) based on capacity, region and performance.",
      "Incoming emails update case timelines automatically.",
      "Wrote the allocation prompt and most of the code in a two-person team."
    ],
    metrics: [
      { label: "Commits Authored", value: "82%" },
      { label: "Team Size", value: "2" }
    ],
    repoUrl: "https://github.com/Better-Than-You/Recovr",
    demoCommand: "inspect magnezone",
    relatedSkillIds: ["pikachu", "snorlax", "magnezone", "gengar"],
    featured: false
  },
  {
    id: "trekbase",
    dexCode: "#006",
    title: "TrekBase — Full-Stack Trek Booking App",
    domain: "tools",
    pokemonType: "Steel",
    year: "2026",
    stack: ["Python", "Flask", "Vue", "SQL", "Redis", "Celery"],
    summary:
      "Booking and management app for a trekking business with separate admin, staff and user roles, a Flask API and a Vue 3 front end.",
    problem:
      "A trekking business needs one place to manage treks, bookings, staff and users, with each role seeing only its own tools.",
    architecture: `Vue 3 + Vite SPA ──► axios wrapper
   │  JWT
   ▼
Flask + SQLAlchemy REST API (admin / staff / user routes)
   ├──► Redis (cached trek listings)
   └──► Celery beat ──► SMTP emails
        (daily reminders, monthly admin report)`,
    highlights: [
      "Built a booking app with 3 roles (admin, staff, user) using Flask, Vue 3 and JWT login.",
      "Used Redis to cache trek listings and Celery beat for daily reminder emails and monthly admin reports."
    ],
    metrics: [
      { label: "User Roles", value: "3" },
      { label: "Reminder Emails", value: "Daily 07:00" },
      { label: "Admin Report", value: "Monthly 08:00" }
    ],
    repoUrl: "https://github.com/Better-Than-You/trekbase",
    demoCommand: "inspect snorlax",
    relatedSkillIds: ["pikachu", "snorlax", "gengar"],
    featured: false
  }
];

/** Unique stack tags across all projects, most used first, then alphabetical. */
export const ALL_STACK_FILTERS: string[] = (() => {
  const counts = new Map<string, number>();
  PROJECTS.forEach((p) => p.stack.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  return [...counts.keys()].sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0) || a.localeCompare(b));
})();
