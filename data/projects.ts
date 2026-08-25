export type Metric = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  positioning: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  metrics: Metric[];
  architecture?: { layer: string; detail: string }[];
  problem?: string;
  solution?: string;
  decisions?: string[];
  security?: string[];
  result?: string;
};

export const projects: Project[] = [
  {
    slug: "findmystore",
    name: "FindMyStore",
    positioning: "Full-stack store directory and analytics platform",
    description:
      "A scalable store-locator platform with role-based access for Admin, Owner and Customer users.",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "RBAC"],
    github: "https://github.com/PratikD-09/",
    featured: true,
    metrics: [
      { label: "Lighthouse Best Practices", value: "100" },
      { label: "LCP", value: "1.464s" },
      { label: "TTFB", value: "0.195s" },
      { label: "CLS", value: "0.004" },
    ],
    architecture: [
      { layer: "Frontend", detail: "React + TypeScript" },
      { layer: "Backend", detail: "Node.js + Express" },
      { layer: "Database", detail: "PostgreSQL" },
      { layer: "Authorization", detail: "Role-based access control (RBAC)" },
    ],
    problem:
      "Store directories with multiple stakeholder types typically flatten every user into the same permission level, which either over-exposes owner data or under-serves admins who need account-wide visibility.",
    solution:
      "Designed a role-based access model with three distinct permission tiers — Admin, Owner and Customer — enforced at the API layer, paired with owner-facing dashboards for real-time store performance.",
    decisions: [
      "Enforced RBAC at the API boundary rather than the client, so permission logic cannot be bypassed by inspecting frontend code.",
      "Structured REST endpoints around resources and roles to keep authorization checks predictable and testable.",
      "Wrote optimized PostgreSQL queries with targeted indexing to keep dashboard analytics fast as data volume grows.",
      "Reduced unnecessary data fetching by scoping queries to what each role is authorized to see.",
    ],
    security: [
      "Role-based access control across Admin, Owner and Customer scopes.",
      "Server-side authorization checks on every protected route.",
    ],
    result:
      "Shipped with a 100 Lighthouse Best Practices score and strong web vitals across the board, validating the frontend performance work alongside the backend architecture.",
  },
  {
    slug: "bookwhiz",
    name: "BookWhiz",
    positioning: "Full-stack e-commerce platform",
    description:
      "A MERN e-commerce platform for browsing, purchasing and tracking book orders, with JWT authentication and centralized state management.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "Redux Toolkit", "JWT"],
    github: "https://github.com/PratikD-09/",
    featured: true,
    metrics: [
      { label: "Lighthouse Best Practices", value: "100" },
      { label: "LCP", value: "1.439s" },
      { label: "Page weight", value: "677 KB" },
    ],
    architecture: [
      { layer: "Frontend", detail: "React.js + TypeScript + Redux Toolkit" },
      { layer: "Backend", detail: "Node.js + Express.js REST APIs" },
      { layer: "Database", detail: "MongoDB" },
      { layer: "Auth", detail: "JWT-based authentication" },
    ],
    problem:
      "E-commerce flows involve cart state, auth state and order state that easily become inconsistent when managed ad hoc across components.",
    solution:
      "Centralized application state with Redux Toolkit and backed it with a JWT-authenticated REST API, covering book browsing, search, cart management, checkout and order tracking.",
    decisions: [
      "Used Redux Toolkit to keep cart, auth and order state predictable and testable across the app.",
      "Issued and verified JWTs on the backend to protect checkout and order endpoints.",
      "Kept the page weight under 700 KB by controlling bundle size and avoiding unnecessary client dependencies.",
    ],
    security: [
      "JWT authentication on protected routes.",
      "Server-side validation of cart and order data before checkout.",
    ],
    result:
      "Reached 100 Lighthouse Best Practices with a 1.439s LCP and a 677 KB total page weight.",
  },
  {
    slug: "inkgenie-ai",
    name: "InkGenie AI",
    positioning: "Stateful AI application",
    description:
      "A stateful AI chatbot built on Next.js and FastAPI, using LangGraph to orchestrate multi-step prompt and workflow logic.",
    stack: ["Next.js", "FastAPI", "Python", "LangGraph"],
    github: "https://github.com/PratikD-09/",
    featured: true,
    metrics: [
      { label: "Lighthouse Performance", value: "100" },
      { label: "TTFB", value: "Excellent" },
    ],
    architecture: [
      { layer: "Frontend", detail: "Next.js (SSR)" },
      { layer: "Backend", detail: "FastAPI (Python)" },
      { layer: "Orchestration", detail: "LangGraph workflow state machine" },
    ],
    problem:
      "Conversational AI features need workflow state — where a request is in a multi-step reasoning process — tracked reliably across a request/response cycle split between a Python backend and a JavaScript frontend.",
    solution:
      "Used LangGraph to model the conversation as an explicit state graph on the FastAPI backend, and built a server-rendered Next.js frontend to communicate with it over a defined API contract.",
    decisions: [
      "Chose LangGraph to make workflow state explicit and inspectable rather than implicit in chained prompt calls.",
      "Kept the orchestration logic in Python (FastAPI) and the interface in Next.js, integrated through a typed API contract.",
      "Prioritized SSR on the frontend to keep initial load fast despite the AI backend's variable response times.",
    ],
    result:
      "Achieved 100 Lighthouse Performance and excellent TTFB on the frontend, demonstrating that an AI-backed product doesn't have to compromise on load performance.",
  },
  {
    slug: "travel-diaries",
    name: "Travel Diaries",
    positioning: "Full-stack blog application",
    description: "A full-stack blog application built around RESTful CRUD operations.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/PratikD-09/",
    featured: false,
    metrics: [],
    decisions: [
      "Built full Create, Read, Update and Delete flows against a REST API backed by MongoDB.",
      "Structured the frontend around reusable React components for post listings, entries and editing.",
    ],
  },
  {
    slug: "blogapp",
    name: "BlogApp",
    positioning: "Full CRUD blogging platform",
    description:
      "A modular blogging platform with full CRUD operations, REST APIs and MongoDB persistence.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/PratikD-09/",
    featured: false,
    metrics: [],
    decisions: [
      "Structured Express routes and MongoDB models around a clear CRUD resource model.",
      "Built modular, reusable React components for a responsive authoring and reading experience.",
    ],
  },
  {
    slug: "smartcal",
    name: "SmartCal",
    positioning: "Calorie expenditure estimation model",
    description:
      "A machine learning model for estimating calorie expenditure from physiological data, using linear regression and XGBoost.",
    stack: ["Python", "Machine Learning", "Linear Regression", "XGBoost"],
    github: "https://github.com/PratikD-09/",
    featured: false,
    metrics: [],
    decisions: [
      "Compared a linear regression baseline against an XGBoost model to estimate calorie expenditure from physiological inputs.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
