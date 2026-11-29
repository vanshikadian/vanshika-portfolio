export type Project = {
  id: string;
  tag: string;
  title: string;
  description: string;
  tech: string[];
  featured?: boolean;
  badge?: string;
  links?: {
    live?: string;
    repo?: string;
  };
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export const projects: Project[] = [
  {
    id: "spreadlab",
    tag: "★ Quant Research",
    title: "SpreadLab",
    description:
      "Statistical arbitrage research platform for energy and commodity futures pairs. Cointegration tests, Kalman hedge ratios and GARCH built from scratch, walk-forward backtesting with no in-sample contamination, VaR and CVaR risk analytics.",
    tech: ["Python", "Streamlit", "statsmodels", "GARCH", "Kalman Filter"],
    featured: true,
    badge: "★ Quant Research",
    links: {
      live: "https://vanshikadian-spreadlab.streamlit.app/",
      repo: "https://github.com/vanshikadian/spreadlab",
    },
  },
  {
    id: "cmg-earnings-nlp",
    tag: "NLP · Finance",
    title: "CMG Earnings NLP",
    description:
      "FinBERT pipeline over seven quarters of Chipotle earnings calls testing whether management tone predicts traffic. Q&A sentiment led next-quarter transactions (r approx 0.87). Note: seven-quarter sample is small. Equity memo in the repo.",
    tech: ["Python", "FinBERT", "Transformers", "Pandas"],
    links: {
      repo: "https://github.com/vanshikadian/cmg-earnings-nlp",
    },
  },
  {
    id: "churner",
    tag: "ML · Product",
    title: "ChurnShield",
    description:
      "Churn prediction and intervention. Gradient boosting plus Thompson sampling to personalize retention actions without retraining.",
    tech: ["FastAPI", "PostgreSQL", "Redis", "scikit-learn", "Python"],
    links: {
      repo: "https://github.com/vanshikadian/churner",
    },
  },
  {
    id: "skincare-price-vs-ingredients",
    tag: "Data Analysis",
    title: "Skincare: Price vs Ingredients",
    // TODO(vanshika): add the finding and method in one line in description below
    description:
      "Does Sephora skincare price predict rating once ingredients are controlled for? Python.",
    tech: ["Python", "Pandas", "Statsmodels", "Regression"],
    links: {
      repo: "https://github.com/vanshikadian/skincare-price-vs-ingredients",
    },
  },
  {
    id: "revenuedesk",
    tag: "Data Engineering",
    title: "RevenueDesk",
    description:
      "Account risk monitoring. Signal engine over CRM and usage data, LLM-written next actions, Slack alerts.",
    tech: ["FastAPI", "DuckDB", "htmx", "LLMs", "Python"],
    links: {
      live: "https://revenuedesk.onrender.com",
      repo: "https://github.com/vanshikadian/revenuedesk",
    },
  },
  {
    id: "kohler-multi-agent",
    tag: "★ Capstone · Kohler Co.",
    title: "Kohler Multi-Agent Supply Chain",
    description:
      "Multi-agent supply chain system using blackboard-style agent memory and conflict detection. Azure Databricks and Microsoft Fabric data integration, FastAPI orchestration. Projected to reduce buyer analysis time by 40%.",
    tech: ["Python", "FastAPI", "Azure Databricks", "Microsoft Fabric", "Multi-Agent AI"],
    featured: true,
    badge: "★ Capstone · Kohler Co.",
  },
  {
    id: "behavioral-health-fhir-pipeline",
    tag: "Health · NLP",
    title: "Behavioral Health FHIR Pipeline",
    description:
      "Synthetic transcripts to SOAP/DAP notes, payer-style audit, validated FHIR R4 bundle. LLM limited to the language step.",
    tech: ["Python", "FHIR R4", "LLMs", "NLP"],
    links: {
      repo: "https://github.com/vanshikadian/behavioral-health-fhir-pipeline",
    },
  },
  {
    id: "semantic-search-engine",
    tag: "Search · NLP",
    title: "Semantic Search Engine",
    description:
      "100K MS MARCO passages, Sentence Transformers, FAISS, FastAPI, Next.js.",
    tech: ["Python", "Sentence Transformers", "FAISS", "FastAPI", "Next.js"],
    links: {
      repo: "https://github.com/vanshikadian/semantic-search-engine",
    },
  },
  {
    id: "codenet-code-similarity",
    tag: "ML · Code",
    title: "CodeNet Code Similarity",
    description:
      "Structure-aware code similarity on Project CodeNet. Token n-grams plus AST features, benchmarked against TF-IDF and CodeBERT.",
    tech: ["Python", "AST", "scikit-learn", "CodeBERT"],
    links: {
      repo: "https://github.com/vanshikadian/codenet-code-similarity",
    },
  },
  {
    id: "patient-identity-matching-system",
    tag: "Health · ML",
    title: "Patient Identity Matching",
    description:
      "Hybrid ML record matching with optional LLM fallback.",
    tech: ["Python", "scikit-learn", "FastAPI", "LLMs"],
    links: {
      repo: "https://github.com/vanshikadian/patient-identity-matching-system",
    },
  },
  // TODO(vanshika): options market-making simulator — add repo link when ready, then uncomment
  // {
  //   id: "options-market-making-simulator",
  //   tag: "Quant · Trading",
  //   title: "Options Market-Making Simulator",
  //   description: "",
  //   tech: ["Python"],
  //   links: { repo: "" },
  // },
];

export const experience: Experience[] = [
  {
    id: "waggoner",
    company: "Waggoner Financial",
    role: "Software Engineering Intern",
    period: "Sept – Dec 2025",
    location: "Lansing, MI",
    bullets: [
      "Architected GraphQL APIs in Nest.js + TypeScript backed by PostgreSQL to power portfolio analytics dashboards",
      "Designed ETL pipelines for financial metrics aggregation, reducing manual reporting effort by 35%",
      "Reduced API latency 30% with Redis caching and query optimization",
      "Hardened CI workflows with schema validation and automated testing",
    ],
  },
  {
    id: "bosch",
    company: "Bosch Global Software Technologies",
    role: "Machine Learning Intern",
    period: "Jun – Aug 2024",
    location: "India",
    bullets: [
      "Built CNN object detection pipelines for Advanced Emergency Braking Systems: +25% detection accuracy, -30% inference latency",
      "Engineered features across 500K+ accident records: AEBS accuracy +20%, false positives -15%",
      "Applied transformer NLP to 100K+ customer feedback records",
      "Built automated Python + SQL retraining pipelines for reproducible deployment",
    ],
  },
  {
    id: "jmc",
    company: "James Madison College, MSU",
    role: "Research Assistant",
    period: "Apr 2025 – Present",
    location: "East Lansing, MI",
    bullets: [
      "Built geopolitical risk research pipelines spanning 190 countries, integrating economic, military, and diplomatic indicators",
      "Developed ETL pipelines merging structured data with unstructured PDFs for retrieval-augmented generation (RAG)",
      "Applied NLP and clustering to identify risk patterns across longitudinal datasets",
    ],
  },
  {
    id: "elsamex",
    company: "Elsamex Ltd",
    role: "Backend Developer Intern",
    period: "May – Jul 2024",
    location: "Remote",
    bullets: [
      "Designed relational SQL schemas for 5,000+ operational assets: retrieval speed +40%, load time -35%",
      "Built secure Django + Flask APIs with RBAC, audit logging, and real-time reporting endpoints",
      "Automated asset ingestion and reporting workflows for predictive maintenance infrastructure",
    ],
  },
  {
    id: "msu-nso",
    company: "MSU New Student Orientation",
    role: "App Developer",
    period: "May – Sep 2024",
    location: "East Lansing, MI",
    bullets: [
      // TODO(vanshika): confirm app user count before publishing
      "Developed cross-platform React Native + Firebase app for MSU incoming students",
      "Implemented analytics-driven navigation increasing event participation 25%",
      "Executed end-to-end QA across iOS + Android using Xcode + Android Studio",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "all",
    label: "All",
    skills: [
      "Regression", "Time Series", "Bayesian Methods", "Cointegration", "GARCH", "Kalman Filter",
      "A/B Testing", "Hypothesis Testing", "Causal Inference", "VaR / CVaR", "Panel Data",
      "Walk-Forward Backtesting", "Risk Analytics",
      "PyTorch", "TensorFlow", "Scikit-learn", "CNNs", "Transformers", "LLMs", "Embeddings",
      "NLP", "FAISS", "FinBERT", "RAG Pipelines", "Feature Engineering", "Computer Vision",
      "Multi-Agent AI",
      "PostgreSQL", "DuckDB", "MongoDB", "Redis", "ETL Pipelines", "Docker", "Azure",
      "Databricks", "CI/CD", "Git", "Linux", "Firebase", "Data Modeling", "Query Optimization",
      "Python", "SQL", "R", "TypeScript", "JavaScript", "C++",
      "FastAPI", "Nest.js", "Django", "Flask", "GraphQL", "React", "React Native", "Next.js",
    ],
  },
  {
    id: "stats",
    label: "Statistics & Modeling",
    skills: [
      "Regression", "Time Series", "Bayesian Methods", "Cointegration", "GARCH", "Kalman Filter",
      "A/B Testing", "Hypothesis Testing", "Causal Inference", "VaR / CVaR", "Panel Data",
      "Walk-Forward Backtesting", "Risk Analytics",
    ],
  },
  {
    id: "ml",
    label: "ML & NLP",
    skills: [
      "PyTorch", "TensorFlow", "Scikit-learn", "CNNs", "Transformers", "LLMs", "Embeddings",
      "NLP", "FAISS", "FinBERT", "RAG Pipelines", "Feature Engineering", "Computer Vision",
      "Multi-Agent AI",
    ],
  },
  {
    id: "data",
    label: "Data Engineering",
    skills: [
      "PostgreSQL", "DuckDB", "MongoDB", "Redis", "ETL Pipelines", "Docker", "Azure",
      "Databricks", "CI/CD", "Git", "Linux", "Firebase", "Data Modeling", "Query Optimization",
    ],
  },
  {
    id: "software",
    label: "Software",
    skills: [
      "Python", "SQL", "R", "TypeScript", "JavaScript", "C++",
      "FastAPI", "Nest.js", "Django", "Flask", "GraphQL", "React", "React Native", "Next.js",
    ],
  },
];
