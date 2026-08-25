export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  focus: string[];
};

export const experience: Experience[] = [
  {
    company: "Bhojsoft Solutions",
    role: "Software Developer Intern",
    location: "Pune, Maharashtra",
    period: "July 2026 — Present",
    current: true,
    summary:
      "Developing and maintaining backend services for Career Counselling and Event Management products.",
    highlights: [
      "Developed and maintained Node.js/Express REST APIs for Career Counselling and Event Management platforms.",
      "Integrated PostgreSQL, SQL and Prisma ORM for structured, type-safe data access.",
      "Implemented AWS S3 storage and third-party payment gateway integrations.",
      "Built secure CRUD APIs with authentication, authorization, input validation and error handling.",
      "Tested endpoints with Postman and collaborated on production bug fixes.",
    ],
    focus: [
      "API Architecture",
      "Backend Development",
      "Authentication",
      "Authorization",
      "Database Design",
      "Cloud Storage",
      "Payment Integration",
      "Production Debugging",
    ],
  },
  {
    company: "Athena Automation",
    role: "Full Stack Developer Intern",
    location: "Pune, Maharashtra",
    period: "December 2024 — February 2025",
    summary:
      "Built the frontend and API layer for an industrial CNC autocorrection system.",
    highlights: [
      "Developed React.js frontend and Express.js REST APIs for an industrial CNC autocorrection system.",
      "Improved application performance by 20% through a Recharts migration and client-side caching.",
      "Contributed to component modularization and reusable UI patterns.",
      "Defined and maintained API contracts, improving scalability and maintainability.",
    ],
    focus: [
      "React",
      "Express",
      "REST APIs",
      "Performance Engineering",
      "Caching",
      "Component Architecture",
    ],
  },
];
