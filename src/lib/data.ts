export const profile = {
  name: "Abhinav Gautam",
  title: "Software Developer",
  tagline: "Building full-stack, backend, and AI-powered systems.",
  location: "Chandigarh, India",
  email: "abhigtm3003@gmail.com",
  phone: "+91 93173 28004",
  github: "https://github.com/abhigtm-cloud",
  linkedin: "https://www.linkedin.com/in/abhinav-gautam-4068a5287/",
  summary:
    "Software developer with hands-on experience in full-stack development, backend engineering, distributed systems, and AI-powered applications. I've built production-oriented work with Next.js, Node.js, PostgreSQL, Redis, Docker, Nginx, MQTT, RabbitMQ, WebSockets, REST APIs, webhooks, reverse proxies, sandbox environments, and multi-tenant application architectures — alongside AI integrations using LangChain, MCP, and Oracle MCP Server, across healthcare, management, automation, and AI workflows.",
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Flutter", "JavaScript", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Laravel", "API Integration", "Authentication"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase Firestore"],
  },
  {
    title: "DevOps & Infrastructure",
    skills: ["Docker", "Nginx", "Reverse Proxy", "Environment-based Config"],
  },
  {
    title: "Real-Time & Messaging",
    skills: ["WebSockets", "MQTT", "RabbitMQ", "Redis / Redis Cache"],
  },
  {
    title: "Integrations",
    skills: ["Webhooks", "Third-Party APIs", "Sandbox Environments"],
  },
  {
    title: "Architecture",
    skills: ["Multi-Tenant Systems", "Scalable Backends", "Async Communication"],
  },
  {
    title: "AI",
    skills: ["AI APIs", "Prompt Engineering", "LangChain", "MCP", "Oracle MCP Server"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code", "n8n"],
  },
];

export const projects = [
  {
    name: "MediLink",
    subtitle: "Healthcare Management & Emergency Assistance Platform",
    description:
      "A healthcare platform to discover hospitals, find doctors, book appointments, and access location-based healthcare services. Includes slot-based scheduling with real-time slot locking to prevent double-booking, role-based hospital administration, and Google Maps integration for hospital discovery and navigation.",
    role: "Owned application architecture and implementation using Flutter and Firebase.",
    stack: ["Flutter", "Firebase", "Firestore", "Google Maps API"],
    links: {},
  },
  {
    name: "Employee Management System",
    subtitle: "Full-Stack Web Application",
    description:
      "A full-stack platform for managing employee records, departments, attendance, payroll, and HR workflows, with search, filtering, pagination, and a real-time dashboard.",
    role: "Built the MERN application end-to-end: RESTful APIs with Node.js/Express, JWT-based role authentication, and MongoDB schema design.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    links: {},
  },
  {
    name: "AI Contact Finder",
    subtitle: "AI Workflow Automation",
    description:
      "An AI-powered workflow that automates contact discovery and prospect research based on company, role, and person — including data extraction, email identification, and direct email delivery for personalized outreach.",
    role: "Designed and built the automation workflow using n8n and AI APIs.",
    stack: ["n8n", "AI APIs", "Workflow Automation"],
    links: {},
  },
  {
    name: "Professional Engineering Work",
    subtitle: "Production Backend & AI Infrastructure (Confidential)",
    description:
      "Hands-on production experience across backend and infrastructure: Docker, Nginx, PostgreSQL, Redis, MQTT, RabbitMQ, WebSockets, reverse proxies, webhooks, sandbox environments, and multi-tenancy — plus AI engineering with LangChain, MCP, and Oracle MCP Server integration. Specific implementation details are confidential.",
    role: "Contributing engineer — architecture and implementation details withheld under NDA.",
    stack: ["Docker", "Nginx", "PostgreSQL", "Redis", "MQTT", "RabbitMQ", "LangChain", "MCP"],
    links: {},
    confidential: true,
  },
];

export const experience = [
  {
    company: "JVTECH",
    role: "Product Development & Marketing Intern",
    period: "June 2026 – Present",
    current: true,
    description:
      "Expanded practical understanding of modern software engineering — backend development, infrastructure, application integrations, distributed communication, and AI technologies. Gained hands-on exposure to Docker, Nginx, PostgreSQL, Redis, MQTT, RabbitMQ, WebSockets, webhooks, reverse proxies, multi-tenant architectures, and AI tooling. Specific company projects and implementation details are confidential.",
  },
  {
    company: "Netgen IT Solutions",
    role: "Web Development Intern",
    period: "December 2024 – January 2025",
    current: false,
    description:
      "Worked on web development and gained practical experience developing and integrating web-based applications.",
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Chandigarh University",
  period: "2023 – 2026",
  detail: "CGPA: 8.42",
};

export const certifications = [
  { name: "Postman API Fundamentals", issuer: "Postman" },
  { name: "SQL Bootcamp", issuer: "Let's Upgrade" },
  { name: "Introduction to AI", issuer: "Intel Corporation" },
  { name: "Introduction to Python", issuer: "IBM / Coursera" },
];
