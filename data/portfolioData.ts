export type SectionId = "subject" | "fieldops" | "casefiles" | "arsenal" | "comms";

export interface DesktopIcon {
  id: SectionId;
  fileId: string;
  label: string;
  meta: string;
  index: string;
}

export const DESKTOP_ICONS: DesktopIcon[] = [
  { id: "subject",   fileId: "01_SUBJECT.profile", label: "Subject Profile",   meta: "About · Education · Leadership", index: "01" },
  { id: "fieldops",  fileId: "02_FIELD_OPS.log",   label: "Field Operations",  meta: "PayPal · Research",             index: "02" },
  { id: "casefiles", fileId: "03_CASE_FILES.dir",  label: "Case Files",        meta: "Projects · Builds",             index: "03" },
  { id: "arsenal",   fileId: "04_ARSENAL.sys",     label: "Arsenal",           meta: "Skills · Achievements",         index: "04" },
  { id: "comms",     fileId: "05_COMMS.enc",       label: "Comms",             meta: "Contact · Dispatch",            index: "05" },
];

export const SUBJECT = {
  name: "Swarnendu Banerjee",
  base: "Kolkata, West Bengal, India",
  handles: { github: "Pookie-n-Rookie", linkedin: "Swarnendu Banerjee", leetcode: "Guardian" },
  education: {
    degree: "B.E. in Information Technology",
    institution: "Jadavpur University",
    period: "Oct 2023 – May 2027",
    cgpa: "9.0 / 10",
    coursework: ["DSA", "OOP", "DBMS", "Computer Networks", "OS", "Computer Architecture", "AI", "Probability & Statistics"],
  },
  bio: [
    "Information Technology undergraduate at Jadavpur University. Builds autonomous incident-response agents, multi-agent AI systems, and production-grade distributed infrastructure.",
    "Worked on AI-driven orchestration at PayPal (FDNL Comms / UNP division) and multi-agent RAG research at Jadavpur University. Interested in AIOps, Agentic Systems, and Systems Design.",
  ],
  leadership: [
    { role: "Treasurer & AI/ML Team Lead", org: "Code Club JUSL", status: "Current" },
    { role: "Former Technical Lead", org: "ACM Student Chapter, JU", status: "Former" },
    { role: "Point of Contact (POC)", org: "Sherlocked @ Srijan 2026", status: "Current" },
  ],
  uvNotes: [
    "Drafted the entire MCP orchestration architecture solo in week 1.",
    "CGPA maintained under a 20-credit semester — no sleep was harmed.",
    "Built Crawlr in 72h between two exams.",
  ],
};

export const FIELD_OPS = [
  {
    id: "paypal",
    role: "Software Engineering Intern",
    company: "PayPal",
    division: "Foundational Commons (FDNL Comms) — Unified Notification Platform",
    period: "May 2026 – Aug 2026",
    location: "Bengaluru, India",
    stamps: ["1000+ DAILY ALERTS", "−75% MTTR", "170+ COUNTRIES"],
    points: [
      "Architected an AI-driven incident orchestration framework using Model Context Protocol (MCP), integrating Slack, PAL, Datadog, and ELMO for tool-calling—triaging 1,000+ daily production alerts and reducing MTTR by 75%+ to under 6 minutes.",
      "Used Claude Code to accelerate internal tooling, orchestration logic, MCP integrations, and test-harness development for alert-handling workflows.",
      "Engineered parallel telemetry analysis workflows to classify incidents into Noise, Vendor Escalation, or Traffic Switching—reducing repetitive L1/L2 intervention.",
      "Designed a data-driven traffic allocation model using statistical conversion and delivery-success trends to optimize vendor traffic across 170+ countries.",
      "Built a 3-stage recovery probing mechanism with sequential health validation to confirm vendor stabilization before traffic redistribution, mitigating premature switches and alert flapping.",
    ],
    tags: ["MCP", "Claude Code", "Datadog", "AI Orchestration", "Statistical Modeling", "Python"],
    uvNote: "The 3-stage recovery probe idea came from a production postmortem at 2am.",
  },
  {
    id: "ju",
    role: "Research Intern",
    company: "Jadavpur University",
    division: "Supervisor: Prof. Pawan Kumar Singh",
    period: "Jan 2025 – May 2025",
    location: "Kolkata, India",
    stamps: ["MULTI-AGENT RAG", "−40% LATENCY"],
    points: [
      "Co-developed a multi-agent RAG framework using CrewAI and Tavily, orchestrating autonomous retrieval agents, tool-calling, and LLM-driven response synthesis over dynamic web knowledge.",
      "Engineered a semantic web-retrieval pipeline using Trafilatura and vector search to ingest, retrieve, and ground real-time knowledge for context-aware generation.",
      "Built a quantitative RAG evaluation framework measuring groundedness, faithfulness, and context relevance, reducing end-to-end latency by 40%.",
    ],
    tags: ["Python", "CrewAI", "Tavily", "RAG", "LLMs", "Vector Search", "Trafilatura"],
    uvNote: "The faithfulness metric caught a hallucination rate of 18% in baseline — fixed with re-ranking.",
  },
];

export const CASE_FILES = [
  {
    id: "aurasync",
    caseNum: "CASE #01",
    title: "AuraSync",
    category: "AI · Full-Stack · Event-Driven Systems",
    date: "April 2026",
    stack: ["TypeScript", "WebSockets", "RabbitMQ", "Google Gemini", "Node.js", "React"],
    stamps: ["−45% MSG LATENCY", "+25% RETRIEVAL SPEED"],
    description: "Gamified agentic AI interview practice platform with live biometric-aware coaching, real-time WebSocket communication, and AI-generated performance reports with collectible reward badges.",
    points: [
      "Architected a full-stack, event-driven platform using WebSockets and RabbitMQ, reducing messaging latency by 45%.",
      "Engineered an AI-powered coaching system with Google Gemini, optimizing retrieval pipelines for 25% faster performance.",
    ],
    github: "https://github.com/Pookie-n-Rookie/hacktropica-Stackedup",
    demo: null,
    uvNote: "Won Second Runner-up @ MLH Hacktropica with this.",
  },
  {
    id: "buyceps",
    caseNum: "CASE #02",
    title: "BUYCEPS",
    category: "Agentic AI · Recommendation Systems",
    date: "June 2025",
    stack: ["Next.js", "Python", "CrewAI", "FastAPI", "FAISS", "Whisper", "LLaMA 4"],
    stamps: ["+35% SEARCH SPEED", "MULTIMODAL VOICE + VISION"],
    description: "Multi-agent visual product recommendation system combining conversational interaction, voice-query transcription, and retrieval-based recommendations powered by LLaMA 4 Maverick.",
    points: [
      "Built a multi-agent visual product recommendation system using CrewAI and a FastAPI backend.",
      "Integrated Whisper for voice-query transcription and LLaMA 4 Maverick with FAISS-based retrieval, improving search speed by 35%.",
    ],
    github: "#",
    demo: null,
    uvNote: "FAISS index with 50K product vectors — nearest-neighbor in <12ms.",
  },
  {
    id: "neuronarchive",
    caseNum: "CASE #03",
    title: "NeuronArchive",
    category: "AI · RAG · Knowledge Management",
    date: "2025",
    stack: ["Python", "FAISS", "LangChain", "HuggingFace", "Streamlit", "GenAI"],
    stamps: ["DEPLOYED & LIVE"],
    description: "Streamlit-powered knowledge archive combining FAISS vector search with HuggingFace embeddings and LangChain for semantic retrieval across document collections.",
    points: [
      "FAISS vector search with HuggingFace embeddings for semantic document retrieval.",
      "LangChain orchestration for context-aware generation over archived documents.",
    ],
    github: "https://github.com/Pookie-n-Rookie/NeuronArchive",
    demo: "https://neuron-archive.streamlit.app/",
    uvNote: "Live on Streamlit Cloud — 200+ documents indexed.",
  },
  {
    id: "compass",
    caseNum: "CASE #04",
    title: "Chaotic Compass",
    category: "Agentic AI · LLM Orchestration · Travel",
    date: "2025",
    stack: ["Python", "LangChain", "LangGraph", "Groq", "State Graph"],
    stamps: ["DEPLOYED ON HF SPACES"],
    description: "AI travel planning agent built with LangChain and LangGraph state graphs, powered by Groq inference, handling complex multi-step itinerary generation through agentic workflows.",
    points: [
      "LangGraph state machine orchestrating multi-step travel planning with tool use.",
      "Groq inference for low-latency itinerary generation with memory across conversation turns.",
    ],
    github: "https://github.com/Pookie-n-Rookie/Chaotic-Compass",
    demo: "https://huggingface.co/spaces/PookienRookie/Travel_agent_Advanced",
    uvNote: "Built in 2 days. The state graph has 11 nodes.",
  },
  {
    id: "atyourservice",
    caseNum: "CASE #05",
    title: "AT-YOUR-SERVICE",
    category: "LLMOps · DevOps · Agentic AI",
    date: "2025",
    stack: ["Python", "LangChain", "LangGraph", "Docker", "Jenkins", "SonarQube", "Groq"],
    stamps: ["FULL LLMOPS PIPELINE"],
    description: "Full LLMOps pipeline integrating LangChain and LangGraph agents with production-grade DevOps — Dockerized deployment, Jenkins CI/CD automation, and SonarQube code quality gates.",
    points: [
      "Full CI/CD pipeline: Jenkins builds Docker images, runs SonarQube gates, deploys automatically.",
      "LangGraph agents with tool-calling powered by Groq inference in production containers.",
    ],
    github: "https://github.com/Pookie-n-Rookie/AT-YOUR-SERVICE",
    demo: null,
    uvNote: "SonarQube gate rejects below 80% coverage — strict by design.",
  },
  {
    id: "crawlr",
    caseNum: "CASE #06",
    title: "Crawlr",
    category: "Agentic RAG · Web Intelligence",
    date: "2025",
    stack: ["Python", "CrewAI", "LangChain", "Tavily", "Trafilatura"],
    stamps: ["MULTI-AGENT CRAWL"],
    description: "Multi-agent web scraper combining deep crawling with LLM-powered document suggestion. CrewAI orchestration, Tavily for search, Trafilatura for content extraction.",
    points: [
      "CrewAI agents: crawler agent + synthesizer agent working in parallel.",
      "Trafilatura strips boilerplate — clean text extraction for downstream RAG.",
    ],
    github: "https://github.com/Pookie-n-Rookie/Crawlr",
    demo: null,
    uvNote: "Built in 72h between two end-semester exams.",
  },
];

export const ARSENAL = {
  skills: [
    { category: "Agentic AI",        items: ["Agent Orchestration", "Multi-Agent Systems", "MCP", "Tool Calling", "Claude Code"] },
    { category: "Languages",          items: ["Python", "C", "C++", "Java", "SQL", "TypeScript"] },
    { category: "ML / Statistics",    items: ["Statistical Modeling", "Model Evaluation", "TensorFlow", "Experiment Tracking"] },
    { category: "Databases",          items: ["MySQL", "PostgreSQL", "MongoDB", "FAISS", "ChromaDB"] },
    { category: "Frameworks & APIs",  items: ["LangChain", "LangGraph", "CrewAI", "FastAPI", "Gemini API", "ElevenLabs"] },
    { category: "Systems & Infra",    items: ["AWS", "Docker", "Jenkins", "SonarQube", "Git", "RabbitMQ", "WebSockets", "Datadog"] },
  ],
  achievements: [
    { title: "LeetCode Guardian", detail: "Peak rating 2202★ · Global Rank 215 (Biweekly 155) & 202 (Weekly 491) · 1000+ problems", stamp: "2202★" },
    { title: "Flipkart GRID", detail: "Semifinalist — AI Engineering track", stamp: "SEMI" },
    { title: "MLH Hacktropica", detail: "Second Runner-up (AuraSync)", stamp: "2ND RU" },
    { title: "COMSYS Hackathon IV, BITS Pilani 2024", detail: "4th Position — ML Competition", stamp: "4TH" },
    { title: "JBNSTS Senior Scholarship 2024", detail: "Prestigious state science scholarship", stamp: "AWARD" },
    { title: "JEE Mains 2023", detail: "99th Percentile", stamp: "99P" },
    { title: "WBJEE 2023", detail: "Rank 378", stamp: "#378" },
  ],
};

export const COMMS = {
  email: "redacted@example.com",
  phone: "redacted",
  github: "https://github.com/Pookie-n-Rookie",
  linkedin: "#",
  leetcode: "#",
  instagram: "#",
  resume: "#",
};
