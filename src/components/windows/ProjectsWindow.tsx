"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: "spreadlab",
    featured: true,
    name: "SpreadLab",
    subtitle: "Quant Research",
    tech: ["Python", "Streamlit", "statsmodels", "GARCH", "Kalman Filter"],
    desc: [
      "Statistical arbitrage research platform for energy and commodity futures pairs.",
      "Cointegration tests, Kalman hedge ratios and GARCH built from scratch. Walk-forward backtesting with no in-sample contamination.",
      "VaR and CVaR risk analytics. Full research pipeline from signal to risk report.",
    ],
    links: {
      live: "https://vanshikadian-spreadlab.streamlit.app/",
      repo: "https://github.com/vanshikadian/spreadlab",
    },
  },
  {
    id: "cmg-earnings-nlp",
    featured: false,
    name: "CMG Earnings NLP",
    subtitle: "NLP · Finance",
    tech: ["Python", "FinBERT", "Transformers", "Pandas"],
    desc: [
      "FinBERT pipeline over seven quarters of Chipotle earnings calls, testing whether management tone predicts traffic.",
      "Q&A sentiment led next-quarter transactions (r approx 0.87). Note: seven-quarter sample is small.",
      "Equity memo in the repo.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/cmg-earnings-nlp",
    },
  },
  {
    id: "churner",
    featured: false,
    name: "ChurnShield",
    subtitle: "ML · Product",
    tech: ["FastAPI", "PostgreSQL", "Redis", "scikit-learn", "Python"],
    desc: [
      "Churn prediction and intervention system.",
      "Gradient boosting plus Thompson sampling to personalize retention actions without retraining.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/churner",
    },
  },
  {
    id: "skincare",
    featured: false,
    name: "Skincare: Price vs Ingredients",
    subtitle: "Data Analysis",
    tech: ["Python", "Pandas", "Statsmodels", "Regression"],
    // TODO(vanshika): add the finding and method in one line in desc below
    desc: [
      "Does Sephora skincare price predict rating once ingredients are controlled for?",
    ],
    links: {
      repo: "https://github.com/vanshikadian/skincare-price-vs-ingredients",
    },
  },
  {
    id: "revenuedesk",
    featured: false,
    name: "RevenueDesk",
    subtitle: "Data Engineering",
    tech: ["FastAPI", "DuckDB", "htmx", "LLMs", "Python"],
    desc: [
      "Account risk monitoring platform.",
      "Signal engine over CRM and usage data, LLM-written next actions, Slack alerts.",
    ],
    links: {
      live: "https://revenuedesk.onrender.com",
      repo: "https://github.com/vanshikadian/revenuedesk",
    },
  },
  {
    id: "kohler",
    featured: true,
    name: "Kohler Multi-Agent Supply Chain",
    subtitle: "Capstone · Kohler Co.",
    tech: ["Python", "FastAPI", "Azure Databricks", "Microsoft Fabric", "Multi-Agent AI"],
    desc: [
      "Multi-agent supply chain system using blackboard-style agent memory and conflict detection.",
      "Azure Databricks and Microsoft Fabric data integration, FastAPI orchestration, React + Teams dashboard.",
      "Projected to reduce buyer analysis time by 40%.",
    ],
  },
  {
    id: "behavioral-health",
    featured: false,
    name: "Behavioral Health FHIR Pipeline",
    subtitle: "Health · NLP",
    tech: ["Python", "FHIR R4", "LLMs", "NLP"],
    desc: [
      "Synthetic transcripts to SOAP/DAP notes with payer-style audit.",
      "Validated FHIR R4 bundle output. LLM limited to the language step only.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/behavioral-health-fhir-pipeline",
    },
  },
  {
    id: "semantic-search",
    featured: false,
    name: "Semantic Search Engine",
    subtitle: "Search · NLP",
    tech: ["Python", "Sentence Transformers", "FAISS", "FastAPI", "Next.js"],
    desc: [
      "100K MS MARCO passages indexed with Sentence Transformers and FAISS.",
      "FastAPI backend with Next.js frontend for sub-second semantic search.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/semantic-search-engine",
    },
  },
  {
    id: "codenet",
    featured: false,
    name: "CodeNet Code Similarity",
    subtitle: "ML · Code",
    tech: ["Python", "AST", "scikit-learn", "CodeBERT"],
    desc: [
      "Structure-aware code similarity on Project CodeNet.",
      "Token n-grams plus AST features, benchmarked against TF-IDF and CodeBERT.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/codenet-code-similarity",
    },
  },
  {
    id: "patient-matching",
    featured: false,
    name: "Patient Identity Matching",
    subtitle: "Health · ML",
    tech: ["Python", "scikit-learn", "FastAPI", "LLMs"],
    desc: [
      "Hybrid ML record matching with optional LLM fallback for edge cases.",
    ],
    links: {
      repo: "https://github.com/vanshikadian/patient-identity-matching-system",
    },
  },
  // TODO(vanshika): options market-making simulator — uncomment when repo is ready
  // {
  //   id: "options-simulator",
  //   featured: false,
  //   name: "Options Market-Making Simulator",
  //   subtitle: "Quant · Trading",
  //   tech: ["Python"],
  //   desc: [],
  //   links: { repo: "" },
  // },
];

export default function ProjectsWindow() {
  const [expanded, setExpanded] = useState<string | null>("spreadlab");

  return (
    <div className="h-full flex flex-col">
      {/* Finder toolbar */}
      <div
        className="flex items-center gap-2 px-4 py-2 shrink-0 font-instrument text-[11px]"
        style={{
          background: "rgba(255,255,255,0.04)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.28)",
        }}
      >
        <span>Name</span>
        <span className="ml-auto">Tech Stack</span>
      </div>

      <div className="flex-1 overflow-y-auto window-scroll">
        {PROJECTS.map((p) => (
          <div key={p.id}>
            <button
              className="w-full text-left flex items-center gap-3 px-4 py-3 transition-colors"
              style={{
                background: expanded === p.id ? "rgba(191,106,74,0.1)" : "transparent",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
              onClick={() => setExpanded(expanded === p.id ? null : p.id)}
            >
              <span
                className="text-[10px] shrink-0 transition-transform duration-150"
                style={{
                  color: "rgba(255,255,255,0.32)",
                  transform: expanded === p.id ? "rotate(90deg)" : "rotate(0deg)",
                  display: "inline-block",
                }}
              >
                ▶
              </span>
              <span className="text-[15px] shrink-0">{p.featured ? "★" : "📄"}</span>
              <div className="flex-1 min-w-0">
                <p
                  className="font-instrument text-[13.5px] truncate"
                  style={{ color: p.featured ? "#CF7A5A" : "rgba(255,255,255,0.85)" }}
                >
                  {p.name}
                </p>
                <p className="font-instrument text-[11px] truncate" style={{ color: "rgba(255,255,255,0.28)" }}>
                  {p.subtitle}
                </p>
              </div>
              <span
                className="font-instrument text-[11px] hidden sm:block shrink-0 ml-2 max-w-[180px] truncate"
                style={{ color: "rgba(255,255,255,0.22)" }}
              >
                {p.tech.join(" · ")}
              </span>
            </button>

            <AnimatePresence>
              {expanded === p.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    className="px-11 py-4 font-instrument"
                    style={{
                      background: "rgba(255,255,255,0.025)",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <ul className="space-y-2 mb-3">
                      {p.desc.map((d, i) => (
                        <li key={i} className="text-[13px] leading-relaxed flex gap-2" style={{ color: "rgba(255,255,255,0.75)" }}>
                          <span className="shrink-0 mt-[5px]" style={{ color: "rgba(191,106,74,0.55)" }}>·</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded text-[11.5px]"
                          style={{
                            background: "rgba(191,106,74,0.12)",
                            color: "#CF7A5A",
                            border: "1px solid rgba(191,106,74,0.22)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.links && (p.links.live || p.links.repo) && (
                      <div className="flex gap-3">
                        {p.links.live && (
                          <a
                            href={p.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-instrument text-[12px] transition-colors"
                            style={{ color: "rgba(191,106,74,0.8)" }}
                          >
                            live ↗
                          </a>
                        )}
                        {p.links.repo && (
                          <a
                            href={p.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-instrument text-[12px] transition-colors"
                            style={{ color: "rgba(255,255,255,0.4)" }}
                          >
                            repo ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
