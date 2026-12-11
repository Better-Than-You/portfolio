import type { DomainId } from "./profile";

export const SKILLS: Record<DomainId, string[]> = {
  ml: [
    "PyTorch, Transformers & PEFT/LoRA",
    "On-device AI (llama.cpp, ONNX, sherpa-onnx, GGUF)",
    "RAG & retrieval (ChromaDB, FAISS, rerankers)"
  ],
  data: [
    "Pandas, NumPy & evaluation (Hit@k, MRR, seeded benchmarks)",
    "scikit-learn, LightGBM, XGBoost & ensembling"
  ],
  linux: ["Linux, shell & Hyprland", "Concurrency & real-time audio", "C++20 & Qt6/QML"],
  tools: [
    "Python, FastAPI & Flask",
    "React/TS, Vue 3 & reverse engineering",
    "Automation & CI (n8n, LM Studio, GitHub Actions, Docker)",
    "Databases & caching (SQLAlchemy, SQLite, Redis, Celery)"
  ]
};
