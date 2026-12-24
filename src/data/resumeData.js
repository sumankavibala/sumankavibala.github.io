export const personalInfo = {
  name: "SUMAN K B",
  title: "Full Stack & AI Engineer",
  subtitle: "Specialized in Node.js, React.js, Vue.js, Nuxt 3, TypeScript, PostgreSQL, MongoDB, AWS & GenAI Systems",
  location: "Erode, Tamil Nadu, India",
  email: "sumankavibala@gmail.com",
  phone: "+91 90808 79199",
  github: "https://github.com/sumankavibala",
  linkedin: "https://www.linkedin.com/in/sumankavibala",
  resumeUrl: "/resume.pdf",
  availability: "Immediate Joiner",
  experienceYears: "3",
  summary: "Full Stack Developer with 3 years of experience architecting high-performance distributed applications and cloud-native solutions on AWS. Expert in Node.js, React, Vue/Nuxt 3, PostgreSQL, MongoDB, and cutting-edge GenAI/RAG architectures handling 100K+ records and high-frequency concurrent traffic."
};

export const skills = {
  top: [
    { name: "Node.js & Express", level: 95, icon: "Server", color: "from-green-500 to-emerald-400", tag: "Backend" },
    { name: "React.js", level: 92, icon: "Code2", color: "from-cyan-500 to-blue-500", tag: "Frontend" },
    { name: "TypeScript", level: 90, icon: "FileCode", color: "from-blue-600 to-cyan-400", tag: "Languages" },
    { name: "PostgreSQL & pgvector", level: 88, icon: "Database", color: "from-indigo-500 to-purple-500", tag: "Database" },
    { name: "MongoDB", level: 85, icon: "Database", color: "from-emerald-500 to-green-400", tag: "Database" },
    { name: "AWS Cloud Infrastructure", level: 86, icon: "Cloud", color: "from-amber-500 to-orange-500", tag: "Cloud" },
  ],
  proficient: [
    { name: "Vue.js & Nuxt 3 (PWA)", level: 84, tag: "Frontend" },
    { name: "Python", level: 80, tag: "Languages" },
    { name: "OpenAI API & Claude", level: 90, tag: "AI/GenAI" },
    { name: "RAG, CrewAI & MCP", level: 86, tag: "AI/GenAI" },
    { name: "Redis Caching", level: 88, tag: "Backend" },
    { name: "OIDC / OAuth 2.0 & BFF", level: 85, tag: "Architecture" },
    { name: "Docker & CI/CD", level: 84, tag: "DevOps" },
    { name: "Microservices & SQS", level: 86, tag: "Architecture" },
  ]
};

export const projects = [
  {
    id: "ssense-wms",
    title: "SSENSE Warehouse Management System (WMS)",
    location: "Canada",
    category: "High-Scale Backend & Cloud",
    techStack: ["Node.js", "PostgreSQL", "React.js", "Redis", "AWS SQS", "AWS Lambda", "Docker"],
    metrics: [
      "100K+ SKUs Handled",
      "30% Query Optimization",
      "Zero API Blocking via SQS queues",
      "5K+ Concurrent Users"
    ],
    description: "Architected high-scale inventory management and order processing modules. Designed batch processing pipelines and implemented Redis caching layer & database query indexing to handle peak warehouse loads with high availability.",
    architecture: {
      client: "React.js SPA",
      api: "Node.js / Express Cluster",
      db: "PostgreSQL + Redis Cache",
      asyncQueue: "AWS SQS Asynchronous Worker Queue",
    }
  },
  {
    id: "healpros",
    title: "HealPros Health Sector AI App",
    location: "USA",
    category: "AI & GenAI Systems",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "pgvector", "AWS", "OpenAI API", "RAG", "Embeddings"],
    metrics: [
      "35% Reduction in Slot Conflicts",
      "Sub-second Vector Search Latency",
      "RAG Knowledge Chatbot",
      "Controlled Concurrency Locking"
    ],
    description: "Built an end-to-end Healthcare portal with appointment scheduling logic avoiding race conditions. Built a state-of-the-art AI Chatbot utilizing OpenAI API, pgvector semantic search, and RAG pipeline for documentation querying.",
    architecture: {
      client: "React.js + Tailwind UI",
      api: "Node.js LLM Orchestrator",
      vectorDb: "PostgreSQL + pgvector",
      aiModel: "OpenAI Text Embeddings & GPT-4"
    }
  },
  {
    id: "oidc-server",
    title: "OIDC & OAuth 2.0 Authorization Server",
    location: "Open Source",
    category: "Security, Auth & DevOps",
    techStack: ["Node.js", "OIDC", "OAuth 2.0", "JWT", "JWKS", "Docker", "GitHub Actions"],
    metrics: [
      "GHCR Docker CI/CD Pipeline",
      "Automated AI PR Review Workflow",
      "Discovery & JWKS Endpoints",
      "Protected Main Branch"
    ],
    description: "Custom OpenID Connect (OIDC) and OAuth 2.0 authorization server with discovery routes, JWKS public key publishing, Docker containerization, and automated GitHub Actions workflows. Repo: https://github.com/sumankavibala/oidc-poc",
    githubUrl: "https://github.com/sumankavibala/oidc-poc",
    architecture: {
      client: "OAuth 2.0 Client",
      api: "Node.js OIDC Server",
      security: "JWKS & RSA Public Key",
      cicd: "Docker + GHCR + AI PR Review"
    }
  },
  {
    id: "nuxt-pwa-tracker",
    title: "Nuxt 3 Express PWA Expense Tracker",
    location: "Open Source",
    category: "Full-Stack PWA & BFF",
    techStack: ["Nuxt 3", "Vue.js", "Express.js", "TypeScript", "PWA", "BFF", "CrewAI"],
    metrics: [
      "Installable Progressive Web App",
      "Full-Stack TypeScript",
      "BFF Pattern (BFF-React-Nodejs)",
      "Multi-Agent AI POC (CREW-AI-POC)"
    ],
    description: "Full-stack Progressive Web App built with Nuxt 3, Vue.js, Express.js, and TypeScript. Complemented by BFF-React-Nodejs and CREW-AI-POC on GitHub. Repo: https://github.com/sumankavibala/Nuxt-3-Express-Pwa-Expense-Tracker",
    githubUrl: "https://github.com/sumankavibala/Nuxt-3-Express-Pwa-Expense-Tracker",
    architecture: {
      client: "Nuxt 3 / Vue.js PWA",
      api: "Express.js + TypeScript API",
      pattern: "BFF & Modular REST",
      ai: "CrewAI Multi-Agent Workflows"
    }
  }
];

export const experience = [
  {
    role: "Technical Cloud Engineer (Full Stack Developer)",
    company: "iResponsive Solutions",
    location: "Tamil Nadu, India",
    period: "Jan 2024 – Present",
    highlights: [
      "Architected and developed scalable full-stack applications using React.js, Vue.js, Node.js, Express.js, and PostgreSQL supporting 5K+ concurrent users.",
      "Enhanced RESTful APIs with efficient query handling, reducing response time by 30% under peak load.",
      "Deployed and managed production cloud applications on AWS (EC2, ECS, RDS, S3, Lambda, SNS, SQS) ensuring 99.9% uptime.",
      "Engineered frontend performance optimizations (lazy loading, memoization, code splitting) reducing page load times by 40%.",
      "Integrated Redis caching layer to lower database load and accelerate frequent API query responses."
    ]
  }
];

export const certifications = [
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/3yur2wwspa5j",
    validity: "Does not expire"
  },
  {
    title: "Building with the Claude API",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/jhddc525yvnk",
    validity: "Does not expire"
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/3eh4htq63gqc",
    validity: "Does not expire"
  },
  {
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/9hst4atqj9i8",
    validity: "Does not expire"
  }
];

export const education = {
  degree: "Bachelor of Civil Engineering",
  institution: "Velalar College of Engineering and Technology",
  year: "2017"
};

export const ragKnowledgeBase = [
  {
    topic: "Node.js Experience",
    response: "Suman has 3 years of deep experience in Node.js and Express.js! He built high-throughput backend services handling 100K+ SKUs for SSENSE WMS and reduced API response times by 30% using Redis caching and indexing."
  },
  {
    topic: "React & Vue",
    response: "Suman is an expert in React.js and proficient in Vue.js / Nuxt 3 (PWA). He implemented frontend code splitting, Zustand/Redux/Pinia state management, and optimized page load times by 40%."
  },
  {
    topic: "AWS Cloud Skills",
    response: "Suman is a Technical Cloud Engineer experienced in AWS EC2, ECS, RDS, Lambda, SQS, SNS, S3, VPC, API Gateway, CloudFront, and CloudWatch, maintaining 99.9% application uptime."
  },
  {
    topic: "RAG, Claude & AI",
    response: "Suman implemented an end-to-end RAG pipeline using OpenAI API, document embeddings, and pgvector for HealPros Healthcare, explored CrewAI multi-agent workflows, and holds 4 Anthropic certifications (Claude Code, Claude API, MCP, Agent Skills)."
  },
  {
    topic: "PostgreSQL & MongoDB",
    response: "Suman specializes in PostgreSQL (including pgvector and query optimization), MongoDB, MySQL, Oracle SQL, and Redis caching."
  },
  {
    topic: "Links & Resume",
    response: "GitHub: https://github.com/sumankavibala | LinkedIn: https://www.linkedin.com/in/sumankavibala | Resume PDF: https://sumankavibala-github-io.vercel.app/resume.pdf"
  }
];
