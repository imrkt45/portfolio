export type ProjectCategory =
  | "all"
  | "frontend"
  | "fullstack"
  | "ai"
  | "mobile";

export type Project = {
  title: string;
  category: Exclude<ProjectCategory, "all">;
  summary: string;
  stack: string[];
  highlights: string[];
  href?: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  metrics?: { value: string; label: string }[];
};

export const profile = {
  name: "Raj Kumar Tiwari",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer | AI & LLM Integration",
  location: "Noida, Uttar Pradesh 201301, India",
  phone: "+91 81782 23608",
  email: "info.rajtiwari45@gmail.com",
  github: "https://github.com/imrkt45",
  linkedin: "https://www.linkedin.com/in/raj-kumar-tiwari-187441204/",
  leetcode: "https://leetcode.com/u/imrkt45/",
  resume: "/raj-kumar-tiwari-resume.html",
  summary:
    "Full Stack Developer with 2.5+ years of experience designing and shipping responsive, high-performance web applications using React.js, Next.js, TypeScript, Redux, and Material UI, backed by Node.js, Express.js, and MongoDB. Experienced in delivering production AI features through Retrieval-Augmented Generation (RAG), LangChain, and OpenAI integration, and hands-on with Python, FastAPI, Redis, and Docker. Strong foundation in Data Structures & Algorithms and C++, with a track record of turning complex requirements into scalable architecture and measurable performance gains.",
};

export const stats = [
  { label: "Engineering Experience", value: "2.5+ yrs" },
  { label: "Faster API Response", value: "~35%" },
  { label: "Faster AI Response Processing", value: "~40%" },
  { label: "Featured Projects", value: "7" },
];

export const capabilities = [
  {
    title: "Frontend Engineering",
    description:
      "Responsive, high-performance React and Next.js interfaces with Redux, TypeScript, Material UI, HTML5/CSS3, and Web Workers — built for scalability, accessibility, and a consistent user experience.",
  },
  {
    title: "Full-Stack & Backend",
    description:
      "Production REST APIs and server-side logic with Node.js, Express.js, FastAPI, WebSockets, and Kafka — backed by MongoDB, Redis caching, and Docker-based deployments.",
  },
  {
    title: "AI & LLM Integration",
    description:
      "OpenAI-powered LLM features and Retrieval-Augmented Generation pipelines with LangChain and FAISS vector retrieval, plus tool-calling agents that ground responses in real data.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Redux",
      "Material UI",
      "HTML5",
      "CSS3",
      "Responsive UI",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Kafka",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "Redis", "PostgreSQL"],
  },
  {
    title: "AI & LLM",
    skills: ["RAG", "LangChain", "OpenAI APIs", "FAISS Vector Database"],
  },
  {
    title: "AI Tools",
    skills: ["Claude Code", "Codex", "Cursor", "Copilot"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Docker", "Git"],
  },
  {
    title: "Core Competencies",
    skills: [
      "Data Structures & Algorithms",
      "C++",
      "Object-Oriented Programming",
      "System Design Fundamentals",
      "Agile / Scrum",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Block Gemini",
    role: "Full Stack Developer",
    period: "Jun 2026 - Jul 2026",
    location: "Noida, India",
    points: [
      "Worked as a Full Stack Developer on a conversational AI platform that let users control their live website through natural-language chat — adding, removing, and editing pages, applying templates, and updating content without touching code.",
      "Built it as a single source of truth, so every change made in the chat interface reflected directly on the user's live site, contributing across both the frontend interface and backend services.",
    ],
  },
  {
    company: "Sense & Respond Software LLC",
    role: "Software Engineer",
    period: "Jan 2024 - Apr 2026",
    location: "Noida, India",
    metrics: [
      { value: "~35%", label: "faster API response" },
      { value: "~40%", label: "faster AI response processing" },
    ],
    points: [
      "Built responsive, scalable user interfaces with React.js, Redux, TypeScript, and Material UI, integrating REST APIs with centralized Redux state management to streamline data flow across modules.",
      "Implemented Web Workers to offload computationally intensive tasks, improving UI responsiveness by preventing main-thread blocking.",
      "Introduced Redis caching for frequently accessed data, cutting database queries and improving API response time by ~35% while improving overall scalability.",
      "Built a Retrieval-Augmented Generation (RAG) pipeline with LangChain and OpenAI that grounded responses in retrieved contextual documents, improving answer relevance and reducing hallucinations, while cutting response processing time by ~40% by retrieving only relevant chunks instead of processing full documents.",
      "Developed server-side logic and REST APIs with Node.js, Express.js, and MongoDB, and integrated OpenAI-powered LLM APIs to deliver intelligent, real-time features end to end.",
    ],
  },
  {
    company: "Sense & Respond Software LLC",
    role: "Software Engineer Intern",
    period: "Sep 2023 - Dec 2023",
    location: "Noida, India",
    points: [
      "Built reusable UI components using React.js, TypeScript, Redux, and Material UI, contributing to a scalable and consistent frontend architecture.",
      "Gained practical exposure to backend fundamentals including API handling, data flow, and frontend-backend integration.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Sniffer — Defect & Ticket Tracking Platform",
    category: "fullstack",
    summary:
      "Jira-style defect and ticket tracking platform with a drag-and-drop Kanban board, real-time dashboards, and third-party integrations.",
    stack: [
      "React.js",
      "TypeScript",
      "Redux",
      "Node.js",
      "MongoDB",
    ],
    highlights: [
      "Worked as a Full Stack Developer on a Jira-style defect and ticket tracking platform, with a drag-and-drop Kanban board (Backlog, Todo, In Progress, Blocked, Done), configurable grouping, filters, tags, and real-time dashboards for tracking task flow and activity.",
      "Built a multi-workspace, multi-project structure with role-based member management (Owner, Team Lead), user invitations, and Root Cause Analysis (RCA) configuration, and implemented third-party integrations (Jira, Slack, Teams).",
    ],
  },
  {
    title: "AllThingsAPI — API Lifecycle Management Platform",
    category: "fullstack",
    summary:
      "API lifecycle management platform, similar to Postman, for API development, testing, documentation, and governance.",
    stack: [
      "React.js",
      "TypeScript",
      "Redux",
      "Node.js",
      "MongoDB",
    ],
    highlights: [
      "Worked as a Full Stack Developer on AllThingsAPI, an API lifecycle management platform (similar to Postman) for API development, testing, and management — with API request execution, automated testing, mock servers, API documentation, version control, and governance.",
      "Supported team collaboration, Jira integration, and AI-powered capabilities to improve developer productivity.",
    ],
  },
  {
    title: "AI Agent with Retrieval-Augmented Generation (RAG)",
    category: "ai",
    summary:
      "Intelligent AI agent built with LangChain that draws on multiple data sources and tools to deliver context-aware, accurate responses.",
    stack: [
      "Python",
      "LangChain",
      "RAG",
      "FAISS",
      "ChatOllama",
      "Llama 3.1",
      "Wikipedia API",
      "arXiv API",
    ],
    highlights: [
      "Built an intelligent AI agent with LangChain and a RAG pipeline that loads web documents, chunks text, generates embeddings, and stores them in a FAISS vector database for semantic retrieval.",
      "Integrated external knowledge sources (Wikipedia, arXiv APIs) and built a custom retriever with dynamic tool selection via a tool-calling agent (ChatOllama / Llama 3.1).",
    ],
    href: "https://github.com/imrkt45/AI_agent",
  },
  {
    title: "Review Portal",
    category: "fullstack",
    summary:
      "Full-stack review management platform with separate user and admin portals, AI-powered review generation, screenshot proof uploads, and moderation workflows.",
    stack: [
      "React.js",
      "TypeScript",
      "Material UI",
      "Redux",
      "Node.js",
      "MongoDB",
      "OpenAI",
    ],
    highlights: [
      "Designed, built, and deployed a full stack review management platform with separate user and admin portals, covering both frontend and backend.",
      "User portal (React.js, TypeScript, Material UI, Redux) lets users generate reviews with OpenAI, submit them, and upload screenshots as proof.",
      "Admin dashboard to moderate submissions, verify uploaded screenshots, and approve or reject reviews.",
    ],
  },
  {
    title: "Product Inventory Management System",
    category: "fullstack",
    summary:
      "Full-stack inventory platform with a FastAPI + PostgreSQL backend and a React frontend for product, customer, and order management with real-time CRUD.",
    stack: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pydantic",
      "React.js",
      "Axios",
      "Docker",
    ],
    highlights: [
      "Developed RESTful APIs with FastAPI for product, customer, and order management, backed by relational data models using SQLAlchemy ORM and PostgreSQL.",
      "Implemented Pydantic validation, inventory tracking, stock validation, and automated order-processing workflows with transaction management and structured error handling.",
      "Containerized backend services with Docker for consistent, reproducible deployments across environments.",
      "Built a responsive React.js frontend integrated with backend APIs via Axios, delivering real-time CRUD operations through reusable form and table components.",
    ],
  },
  {
    title: "Trading View Platform",
    category: "frontend",
    summary:
      "Modern trading platform built with Next.js, focused on a high-performance, scalable frontend and real-time data visualization.",
    stack: ["Next.js", "TypeScript", "React", "Material UI", "Charts"],
    highlights: [
      "Developing a modern trading platform in Next.js with a high-performance, scalable frontend focused on a seamless user experience.",
      "Implementing dynamic UI components and real-time data visualization, with planned extension into backend services and APIs.",
    ],
    href: "https://github.com/imrkt45/trading-view",
  },
  {
    title: "CheckIn Mobile Application",
    category: "mobile",
    summary:
      "Cross-platform mobile application for check-in and check-out management with a lightweight local database and offline support.",
    stack: ["Flutter", "Dart", "Local JSON Storage"],
    highlights: [
      "Developed a cross-platform mobile application for check-in and check-out management.",
      "Used a lightweight local JSON-based database for data handling and offline support.",
    ],
    href: "https://github.com/imrkt45/checkin-project",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  school: "Galgotias University, Greater Noida, Uttar Pradesh, India",
  period: "2020 - 2024",
};
