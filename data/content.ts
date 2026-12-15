export type DomainId = "frontend" | "backend" | "ai" | "data" | "devops" | "systems";

export const DOMAINS: { id: DomainId; label: string; blurb: string; tools: string[] }[] = [
  { id: "frontend", label: "Full-Stack", blurb: "From pixel to database, one person, one PR.", tools: ["React", "Next.js", "TypeScript", "Node.js", "Streamlit"] },
  { id: "backend", label: "Backend & APIs", blurb: "Event-driven services and real-time systems.", tools: ["FastAPI", "Node.js", "WebSockets", "RabbitMQ", "REST", "Go"] },
  { id: "ai", label: "AI & Agents", blurb: "Multi-agent systems that call tools and ship.", tools: ["MCP", "LangChain", "LangGraph", "CrewAI", "Gemini API", "Claude Code", "RAG"] },
  { id: "data", label: "Data Science & ML", blurb: "Modeling, retrieval, evaluation and the databases beneath.", tools: ["Python", "TensorFlow", "FAISS", "ChromaDB", "Statistical Modeling", "PostgreSQL", "MySQL", "MongoDB"] },
  { id: "devops", label: "MLOps · AIOps · DevOps", blurb: "Pipelines, containers, and AI that triages production alerts.", tools: ["AWS", "Docker", "Jenkins", "SonarQube", "Datadog", "MCP", "Git"] },
  { id: "systems", label: "Low-Latency & Systems", blurb: "Fast, lean and correct, from sockets to algorithms.", tools: ["C", "C++", "Java", "WebSockets", "RabbitMQ", "OS", "Computer Networks", "DSA"] },
];

export interface Project {
  id: string;
  title: string;
  year: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  stack: string[];
  domains: DomainId[];
  github?: string;
  demo?: string;
  award?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "aurasync",
    title: "AuraSync",
    year: "2026",
    summary: "Gamified agentic AI interview-practice platform with live coaching, real-time messaging and AI-generated performance reports.",
    highlights: [
      "Event-driven full-stack architecture on WebSockets and RabbitMQ.",
      "Gemini-powered coaching with optimised retrieval pipelines.",
    ],
    metrics: ["−45% messaging latency", "+25% retrieval speed"],
    stack: ["TypeScript", "React", "Node.js", "WebSockets", "RabbitMQ", "Gemini"],
    domains: ["frontend", "backend", "ai"],
    github: "https://github.com/Pookie-n-Rookie/hacktropica-Stackedup",
    award: "2nd Runner-up · MLH Hacktropica",
  },
  {
    id: "buyceps",
    title: "BUYCEPS",
    year: "2025",
    summary: "Multi-agent visual product recommender combining voice queries, vision and retrieval-based suggestions.",
    highlights: [
      "CrewAI agents behind a FastAPI backend, Next.js frontend.",
      "Whisper for voice transcription, LLaMA 4 Maverick with FAISS retrieval.",
    ],
    metrics: ["+35% search speed"],
    stack: ["Next.js", "FastAPI", "CrewAI", "FAISS", "Whisper", "LLaMA 4"],
    domains: ["frontend", "backend", "ai", "data"],
  },
  {
    id: "diagknowsis",
    title: "DiagKnowSis",
    year: "2026",
    summary: "Medical diagnosis web system: matches reported symptoms against 100+ diseases and returns ranked, calmly worded summaries with home-care guidance.",
    highlights: [
      "Prevalence-weighted scoring ranks likely conditions; LLaMA 3 on Groq writes the non-alarmist summary.",
      "Next.js frontend, FastAPI backend, MySQL on Aiven.",
    ],
    metrics: ["100+ diseases", "Live on Vercel"],
    stack: ["Next.js", "TypeScript", "FastAPI", "LLaMA 3", "Groq", "MySQL"],
    domains: ["frontend", "backend", "ai", "data"],
    github: "https://github.com/Pookie-n-Rookie/DiagKnowsis",
    demo: "https://diagknowsis.vercel.app",
  },
  {
    id: "at-your-service",
    title: "AT-YOUR-SERVICE",
    year: "2025",
    summary: "End-to-end LLMOps pipeline: LangGraph agents shipped through real CI/CD with quality gates.",
    highlights: [
      "Jenkins builds Docker images, runs SonarQube gates and deploys.",
      "Tool-calling LangGraph agents on Groq inference in containers.",
    ],
    metrics: ["Full CI/CD + quality gates"],
    stack: ["LangGraph", "Docker", "Jenkins", "SonarQube", "Groq", "Python"],
    domains: ["devops", "ai", "backend"],
    github: "https://github.com/Pookie-n-Rookie/AT-YOUR-SERVICE",
  },
  {
    id: "chaotic-compass",
    title: "Chaotic Compass",
    year: "2025",
    summary: "Travel-planning agent that builds multi-step itineraries through a LangGraph state machine.",
    highlights: [
      "State graph with tool use and conversational memory.",
      "Low-latency generation on Groq inference.",
    ],
    metrics: ["Live on HF Spaces"],
    stack: ["Python", "LangChain", "LangGraph", "Groq"],
    domains: ["ai"],
    github: "https://github.com/Pookie-n-Rookie/Chaotic-Compass",
    demo: "https://huggingface.co/spaces/PookienRookie/Travel_agent_Advanced",
  },
  {
    id: "neuronarchive",
    title: "NeuronArchive",
    year: "2025",
    summary: "Semantic knowledge archive: vector search over documents with context-aware generation.",
    highlights: [
      "FAISS vector search with HuggingFace embeddings.",
      "LangChain orchestration, served through Streamlit.",
    ],
    metrics: ["Deployed & live"],
    stack: ["Python", "FAISS", "LangChain", "HuggingFace", "Streamlit"],
    domains: ["data", "ai", "frontend"],
    github: "https://github.com/Pookie-n-Rookie/NeuronArchive",
    demo: "https://neuron-archive.streamlit.app/",
  },
  {
    id: "crawlr",
    title: "Crawlr",
    year: "2025",
    summary: "Multi-agent web crawler that extracts clean content and suggests documents with an LLM.",
    highlights: [
      "Crawler and synthesizer agents orchestrated with CrewAI.",
      "Trafilatura strips boilerplate for downstream RAG.",
    ],
    metrics: ["Built in 72 hours"],
    stack: ["Python", "CrewAI", "LangChain", "Tavily", "Trafilatura"],
    domains: ["ai", "data", "backend"],
    github: "https://github.com/Pookie-n-Rookie/Crawlr",
  },
  {
    id: "adoptimizers",
    title: "Adobe India Hackathon",
    year: "2025",
    summary: "Team lead for 'The Adoptimizers': a multilingual PDF structure parser (Round 1A) extended into persona-driven document intelligence (Round 1B).",
    highlights: [
      "Detects titles and H1–H4 headings from font, style and layout signals, including Japanese, Chinese, Arabic and Cyrillic documents.",
      "Round 1B ranks the most relevant sections of a document set for a given persona and task. Both rounds ship in Docker.",
    ],
    metrics: ["Team lead", "Round 1A + 1B"],
    stack: ["Python", "Docker", "PDF parsing", "NLP"],
    domains: ["ai", "data", "devops"],
    github: "https://github.com/Pookie-n-Rookie/The-Adoptimizers-Part1a",
  },
  {
    id: "dns-server",
    title: "DNS Server",
    year: "2024",
    summary: "A DNS server built from the RFC 1035 wire format: parses queries and answers from zone files, plus a DNS enumeration tool.",
    highlights: [
      "Handles A, AAAA, NS and SOA records and reverse lookups.",
      "Builds response bytes (header, question, answer, authority) by hand.",
    ],
    metrics: ["RFC 1035"],
    stack: ["Python", "Networking", "DNS"],
    domains: ["systems", "backend"],
    github: "https://github.com/Pookie-n-Rookie/DNS_SERVER",
  },
  {
    id: "repliqate",
    title: "Repliqate",
    year: "2025",
    summary: "Digital clipboard that stores text, images and screenshots, with history and paste-latest or previous entry.",
    highlights: [
      "Go HTTP backend with copy, paste and clear endpoints, backed by Supabase.",
      "Dark-themed vanilla JS frontend with a slide-in history window.",
    ],
    metrics: ["Go + Supabase"],
    stack: ["Go", "Supabase", "JavaScript", "HTML/CSS"],
    domains: ["frontend", "backend", "data"],
    github: "https://github.com/Pookie-n-Rookie/Repliqate",
  },
];

export type TimelineKind = "work" | "education" | "award" | "build" | "lead";

export const TIMELINE: { when: string; title: string; org: string; kind: TimelineKind; body?: string }[] = [
  {
    when: "May – Aug 2026",
    title: "Software Engineering Intern",
    org: "PayPal · Bengaluru",
    kind: "work",
    body: "Built an MCP-based incident orchestration framework triaging 1,000+ daily alerts and cutting MTTR by 75%+ to under 6 minutes. Designed a statistics-driven traffic allocation model across 170+ countries.",
  },
  {
    when: "Apr 2026",
    title: "MLH Hacktropica — 2nd Runner-up",
    org: "AuraSync",
    kind: "award",
  },
  {
    when: "2026",
    title: "Treasurer & AI/ML Team Lead",
    org: "Code Club JUSL · also POC, Sherlocked @ Srijan",
    kind: "lead",
    body: "Previously Technical Lead at the ACM Student Chapter, Jadavpur University.",
  },
  {
    when: "Jun 2025",
    title: "BUYCEPS",
    org: "Multimodal agentic recommender",
    kind: "build",
  },
  {
    when: "Jan – May 2025",
    title: "Research Intern",
    org: "Jadavpur University · Prof. Pawan Kumar Singh",
    kind: "work",
    body: "Co-developed a multi-agent RAG framework and an evaluation suite for groundedness and faithfulness, cutting end-to-end latency by 40%.",
  },
  {
    when: "2024",
    title: "COMSYS Hackathon IV — 4th · JBNSTS Scholarship",
    org: "BITS Pilani · West Bengal",
    kind: "award",
  },
  {
    when: "Oct 2023",
    title: "B.E. Information Technology",
    org: "Jadavpur University · CGPA 9.0 / 10 · graduating May 2027",
    kind: "education",
    body: "Admitted after JEE Mains (99th percentile) and WBJEE (rank 378).",
  },
];

export const PROOF = {
  leetcode: [
    { value: "2202", label: "Peak contest rating", note: "Guardian" },
    { value: "215", label: "Best global rank", note: "Biweekly 155" },
    { value: "1000", suffix: "+", label: "Problems solved", note: "and counting" },
  ],
  stamps: [
    { value: "SEMI", arc: "Flipkart GRID · AI Engineering", year: "FINALIST" },
    { value: "2ND", arc: "MLH Hacktropica · Runner-up", year: "2026" },
    { value: "4TH", arc: "COMSYS Hackathon IV · BITS Pilani", year: "2024" },
    { value: "AWARD", arc: "JBNSTS Senior Scholarship", year: "2024" },
    { value: "99%ile", arc: "JEE Mains · All India", year: "2023" },
    { value: "#378", arc: "WBJEE · State Rank", year: "2023" },
  ],
};

export const ABOUT = {
  lead: "I don't fit in one lane, and I've stopped apologising for it. Frontends, ML pipelines, production incidents, low-latency services: I learn whatever the problem needs, then get it done properly.",
  body: "Most recently I built AI-driven incident orchestration at PayPal. Before that I did multi-agent RAG research, and I've shipped hackathon projects end to end. I like problems that cross boundaries, where the UI, the queue, the model and the pipeline all have to agree.",
  facts: [
    ["Based in", "Kolkata, India"],
    ["Studying", "B.E. IT, Jadavpur University"],
    ["Strong at", "Learning fast, shipping, debugging"],
    ["Open to", "SWE · Data · ML/AIOps/MLOps · Systems"],
  ] as const,
};
