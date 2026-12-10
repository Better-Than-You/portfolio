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
    skillName: "PyTorch, Transformers & PEFT/LoRA",
    domain: "ml",
    types: ["Psychic", "Normal"],
    catchRate: 0.7,
    baseStats: { proficiency: 78, systems: 55, production: 62, speed: 68 },
    description:
      "Fine-tuning with PyTorch and Hugging Face Transformers. In Smart MCQ Solver I compared BERT, RoBERTa and DeBERTa-v3 on 2,000 five-option questions, ensembled them, and tried LoRA.",
    effectiveAgainst: "Untuned baselines, single-model guesses, overfitting on small datasets.",
    relatedProjectIds: ["smart-mcq"],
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
      about: "Porygon likes that the deep learning coursework turned into real fine-tuning runs.",
      numbers: "Porygon counted the models compared in Smart MCQ Solver. BERT, RoBERTa and DeBERTa-v3, all logged.",
      domains: "Psychic-type AI & LLM Systems: fine-tuned transformers sit right next to the RAG work.",
      projects: "Porygon scanned the builds. Inspect Smart MCQ Solver for the model comparison!",
      pokedex: "Porygon feels right at home inside the Skill Dex.",
      poster: "Porygon senses hidden sprites tucked inside the pattern weave...",
      terminal: "Porygon is waiting in stdout. Try running 'scan' or 'neofetch'!",
      contact: "Porygon checked the links. Open to AI/ML internships."
    }
  },
  {
    id: "rotom",
    dexNumber: "#479",
    pokemonName: "Rotom",
    speciesTitle: "Plasma Daemon Pokémon",
    skillName: "Linux, shell & Hyprland",
    domain: "linux",
    types: ["Electric", "Ghost"],
    catchRate: 0.65,
    baseStats: { proficiency: 85, systems: 72, production: 60, speed: 80 },
    description:
      "Daily driver on CachyOS with Hyprland and fish, plus a Teaching Assistant seat for System Commands (SE2001) at IIT Madras. I write my own small Arch tools and mentor 10+ students on shell, VMs and regex.",
    effectiveAgainst: "Mystery shell errors, broken regex, first-time VM setups.",
    relatedProjectIds: ["dex"],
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
      about: "CachyOS, Hyprland and fish: Rotom's favourite habitat, and the one the TA sessions run on.",
      numbers: "Rotom checked the telemetry. Six projects listed, all services active (running).",
      domains: "Electric-type Linux & C++ Systems: Dex lives here.",
      projects: "Rotom hopped into Dex, the offline voice launcher for Hyprland.",
      pokedex: "Rotom can possess any entry in this Skill Dex.",
      poster: "Rotom crackles near the Basket Weave tile. Try clicking it 3 times!",
      terminal: "Rotom has shell prompt energy. Type 'scan' to find wild skills!",
      contact: "Rotom checked the contact links. Email, GitHub, LinkedIn and Kaggle all respond."
    }
  },
  {
    id: "metagross",
    dexNumber: "#376",
    pokemonName: "Metagross",
    speciesTitle: "Supercomputer Pokémon",
    skillName: "On-device AI (llama.cpp, ONNX, sherpa-onnx, GGUF)",
    domain: "ml",
    types: ["Steel", "Psychic"],
    catchRate: 0.45,
    baseStats: { proficiency: 80, systems: 72, production: 65, speed: 70 },
    description:
      "Four linked cores running models locally. Dex runs Silero VAD and Parakeet 0.6B (INT8, sherpa-onnx) plus a Qwen 0.8B GGUF model in llama.cpp, with no audio or text leaving the machine.",
    effectiveAgainst: "Cloud round trips, always-on microphones that phone home, oversized models.",
    relatedProjectIds: ["dex"],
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
      hero: "Metagross allocated all four cores to render this viewport locally.",
      about: "Metagross respects AI that runs on your own machine.",
      numbers: "Four linked brains confirm Dex's models run fully offline.",
      domains: "Steel + Psychic: small quantised models that fit on a laptop.",
      projects: "Metagross loaded Parakeet INT8 and Qwen 0.8B for Dex. Zero network calls.",
      pokedex: "Base stat total looks modest and honest across the party.",
      poster: "Metagross calculated a good chance of hidden patterns on this wall.",
      terminal: "Metagross is profiling your shell latency. Try 'inspect metagross'.",
      contact: "Metagross recommends reaching out for on-device and applied AI roles."
    }
  },
  {
    id: "magnemite",
    dexNumber: "#081",
    pokemonName: "Magnemite",
    speciesTitle: "Ring Buffer Pokémon",
    skillName: "Concurrency & real-time audio",
    domain: "linux",
    types: ["Electric", "Steel"],
    catchRate: 0.78,
    baseStats: { proficiency: 68, systems: 66, production: 55, speed: 70 },
    description:
      "Keeps a live microphone stream moving. Dex captures 16 kHz audio into a lock-free single-producer ring buffer and drains it on a worker thread for voice detection and speech recognition.",
    effectiveAgainst: "Dropped audio frames, blocked UI threads, locks in the audio path.",
    relatedProjectIds: ["dex"],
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
      hero: "Magnemite locked onto the mic stream. All frames clean.",
      projects: "Magnemite passed audio through Dex's lock-free ring buffer without a drop.",
      terminal: "Magnemite is listening on the mic buffer. Run 'scan' to ping wild sprites!",
      poster: "Magnemite detects electromagnetic anomalies in the Cross Weave."
    }
  },
  {
    id: "alakazam",
    dexNumber: "#065",
    pokemonName: "Alakazam",
    speciesTitle: "Inference Pokémon",
    skillName: "RAG & retrieval (ChromaDB, FAISS, rerankers)",
    domain: "ml",
    types: ["Psychic"],
    catchRate: 0.52,
    baseStats: { proficiency: 82, systems: 60, production: 70, speed: 66 },
    description:
      "Retrieval pipelines that cite their sources. Live News RAG combines BM25 and vector search in ChromaDB with a cross-encoder reranker, and Hit@1 on 94 questions moved from 0.883 to 0.957.",
    effectiveAgainst: "Uncited answers, stale indexes, retrieval that misses the right article.",
    relatedProjectIds: ["live-news-rag"],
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
      hero: "Alakazam indexed every pixel on this page.",
      projects: "Alakazam fused BM25 with vector search in Live News RAG. Inspect it!",
      terminal: "Alakazam predicts your next command before you press Tab."
    }
  },
  {
    id: "scizor",
    dexNumber: "#212",
    pokemonName: "Scizor",
    speciesTitle: "Steel Claw Pokémon",
    skillName: "C++20 & Qt6/QML",
    domain: "linux",
    types: ["Steel", "Bug"],
    catchRate: 0.55,
    baseStats: { proficiency: 75, systems: 70, production: 58, speed: 72 },
    description:
      "Modern C++ with a Qt6/QML front end. Dex is a C++20 desktop app with a small footprint, 9 QtTest suites and CMake builds shipped through GitHub Actions releases.",
    effectiveAgainst: "Slow startup, untested native code, bloated desktop apps.",
    relatedProjectIds: ["dex"],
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
      hero: "Scizor compiled the portfolio with zero warnings.",
      projects: "Scizor built Dex with C++20 and Qt6. Inspect it for the architecture!",
      terminal: "Scizor loves fast CLI flags. Try 'projects linux'."
    }
  },
  {
    id: "pikachu",
    dexNumber: "#025",
    pokemonName: "Pikachu",
    speciesTitle: "Automation Pokémon",
    skillName: "Python, FastAPI & Flask",
    domain: "tools",
    types: ["Electric"],
    catchRate: 0.8,
    baseStats: { proficiency: 85, systems: 60, production: 72, speed: 80 },
    description:
      "The glue language for most of my work. Live News RAG serves answers through FastAPI, while Recovr and TrekBase are Flask APIs on SQLAlchemy.",
    effectiveAgainst: "Repetitive tasks, hand-rolled spreadsheets, untested glue scripts.",
    relatedProjectIds: ["live-news-rag", "recovr", "trekbase"],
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
      hero: "Pikachu sparked up Python and Flask in record time!",
      projects: "Python APIs behind Live News RAG, Recovr and TrekBase. Inspect any of them!",
      terminal: "Pika! Try catching more skills with 'scan' and 'catch'!"
    }
  },
  {
    id: "gengar",
    dexNumber: "#094",
    pokemonName: "Gengar",
    speciesTitle: "Shadow Interface Pokémon",
    skillName: "React/TS, Vue 3 & reverse engineering",
    domain: "tools",
    types: ["Ghost", "Poison"],
    catchRate: 0.58,
    baseStats: { proficiency: 68, systems: 52, production: 58, speed: 64 },
    description:
      "Front ends in React with TypeScript (Recovr) and Vue 3 (TrekBase), both talking to Flask APIs. Also reverse-engineered an old Nokia Java game, so I read other people's code for fun.",
    effectiveAgainst: "Role-specific UIs, undocumented formats, old binaries nobody documents.",
    relatedProjectIds: ["recovr", "trekbase"],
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
      hero: "Gengar slipped into the hero banner and rearranged a pixel.",
      projects: "Gengar haunts the React UI in Recovr and the Vue app in TrekBase.",
      terminal: "Gengar lurks in the history. Try 'eggs' for secret hints."
    }
  },
  {
    id: "bulbasaur",
    dexNumber: "#001",
    pokemonName: "Bulbasaur",
    speciesTitle: "Seed Data Pokémon",
    skillName: "Pandas, NumPy & evaluation (Hit@k, MRR, seeded benchmarks)",
    domain: "data",
    types: ["Grass", "Poison"],
    catchRate: 0.78,
    baseStats: { proficiency: 75, systems: 55, production: 60, speed: 62 },
    description:
      "Evaluation before opinions. Live News RAG is scored with Hit@k and MRR on a fixed question set, and Battle Policy runs a seeded harness over 27,000 simulated battles with held-out seeds.",
    effectiveAgainst: "Anecdotal results, unseeded runs, changes that only help on one example.",
    relatedProjectIds: ["live-news-rag", "battle-policy"],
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
      hero: "Bulbasaur planted a seeded benchmark in the pixel grid.",
      projects: "Bulbasaur benchmarked Battle Policy across 11 policy versions.",
      terminal: "Bulbasaur loves clean evaluation. Run 'skills' to inspect!"
    }
  },
  {
    id: "eevee",
    dexNumber: "#133",
    pokemonName: "Eevee",
    speciesTitle: "Adaptive Model Pokémon",
    skillName: "scikit-learn, LightGBM, XGBoost & ensembling",
    domain: "data",
    types: ["Normal"],
    catchRate: 0.75,
    baseStats: { proficiency: 72, systems: 50, production: 58, speed: 65 },
    description:
      "Classic models and ensembles for tabular and mixed problems. In Smart MCQ Solver I ensembled BERT, RoBERTa and a custom BPE model, and Battle Policy compared 38 team candidates and 11 policy versions.",
    effectiveAgainst: "Over-engineered models, single-model fragility, untested tweaks.",
    relatedProjectIds: ["smart-mcq", "battle-policy"],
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
      hero: "Eevee adapts cleanly between ML approaches.",
      projects: "Eevee compared models in Smart MCQ Solver and Battle Policy.",
      terminal: "Eevee is curious about your next terminal command."
    }
  },
  {
    id: "magnezone",
    dexNumber: "#462",
    pokemonName: "Magnezone",
    speciesTitle: "Pipeline Automation Pokémon",
    skillName: "Automation & CI (n8n, LM Studio, GitHub Actions, Docker)",
    domain: "tools",
    types: ["Electric", "Steel"],
    catchRate: 0.54,
    baseStats: { proficiency: 72, systems: 62, production: 68, speed: 60 },
    description:
      "Gluing services together. Recovr runs allocation through n8n and a local LM Studio model, Live News RAG ingests news every 6 hours on GitHub Actions, and Dex ships tagged releases the same way.",
    effectiveAgainst: "Manual hand-offs, stale data, unrepeatable releases.",
    relatedProjectIds: ["recovr", "dex", "live-news-rag"],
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
      hero: "Magnezone linked three pipelines to the pixel grid.",
      projects: "Magnezone routed Recovr cases through n8n and a local LLM.",
      terminal: "Magnezone keeps the pipeline running. Try 'projects tools'."
    }
  },
  {
    id: "snorlax",
    dexNumber: "#143",
    pokemonName: "Snorlax",
    speciesTitle: "Cache & Queue Pokémon",
    skillName: "Databases & caching (SQLAlchemy, SQLite, Redis, Celery)",
    domain: "tools",
    types: ["Normal"],
    catchRate: 0.48,
    baseStats: { proficiency: 70, systems: 58, production: 66, speed: 50 },
    description:
      "Steady backend data work. TrekBase caches trek listings in Redis and sends daily reminders and a monthly report through Celery beat, while Recovr stores cases, timelines and audit logs with SQLAlchemy.",
    effectiveAgainst: "Repeated slow queries, forgotten reminders, unlogged changes.",
    relatedProjectIds: ["trekbase", "recovr"],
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
      hero: "Snorlax is napping on the hero banner.",
      projects: "Snorlax cached TrekBase listings in Redis and woke Celery for the reminders.",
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
    title: "Unown Glyph",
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
    title: "Fan Daemon",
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
