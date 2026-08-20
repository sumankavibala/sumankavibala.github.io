export const personalInfo = {
  name: "SUMAN K B",
  title: "Full Stack & AI Engineer",
  subtitle: "Specialized in Node.js, React.js, TypeScript, PostgreSQL, AWS & GenAI Systems",
  location: "Erode, Tamil Nadu, India",
  email: "sumankavibala@gmail.com",
  phone: "+91 90808 79199",
  availability: "Immediate Joiner",
  experienceYears: "2.7+",
  summary: "Full Stack Developer with 2.7+ years of experience architecting high-performance distributed applications and cloud-native solutions on AWS. Expert in Node.js, React, PostgreSQL, and cutting-edge GenAI/RAG architectures handling 100K+ records and high-frequency concurrent traffic."
};

export const skills = {
  top: [
    { name: "Node.js & Express", level: 95, icon: "Server", color: "from-green-500 to-emerald-400", tag: "Backend" },
    { name: "React.js", level: 92, icon: "Code2", color: "from-cyan-500 to-blue-500", tag: "Frontend" },
    { name: "TypeScript", level: 90, icon: "FileCode", color: "from-blue-600 to-cyan-400", tag: "Languages" },
    { name: "PostgreSQL & pgvector", level: 88, icon: "Database", color: "from-indigo-500 to-purple-500", tag: "Database" },
    { name: "AWS Cloud Infrastructure", level: 86, icon: "Cloud", color: "from-amber-500 to-orange-500", tag: "Cloud" },
  ],
  proficient: [
    { name: "Vue.js & Nuxt.js", level: 82, tag: "Frontend" },
    { name: "Python", level: 80, tag: "Languages" },
    { name: "OpenAI API Integration", level: 88, tag: "AI/GenAI" },
    { name: "RAG & Embeddings", level: 85, tag: "AI/GenAI" },
    { name: "Redis Caching", level: 88, tag: "Backend" },
    { name: "Docker & CI/CD", level: 82, tag: "DevOps" },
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

export const ragKnowledgeBase = [
  {
    topic: "Node.js Experience",
    response: "Suman has 2.7+ years of deep experience in Node.js and Express.js! He built high-throughput backend services handling 100K+ SKUs for SSENSE WMS and reduced API response times by 30% using Redis caching and indexing."
  },
  {
    topic: "React & Vue",
    response: "Suman is an expert in React.js and proficient in Vue.js / Nuxt.js. He implemented frontend code splitting, Zustand/Redux state management, and optimized page load times by 40%."
  },
  {
    topic: "AWS Cloud Skills",
    response: "Suman is a Technical Cloud Engineer experienced in AWS EC2, ECS, RDS, Lambda, SQS, SNS, S3, Amplify, AppSync, and CloudWatch, maintaining 99.9% application uptime."
  },
  {
    topic: "RAG & Vector Search",
    response: "Suman implemented an end-to-end RAG pipeline using OpenAI API, document embeddings, and pgvector vector database for the HealPros Healthcare application in the USA."
  },
  {
    topic: "PostgreSQL & Database",
    response: "Suman specializes in PostgreSQL, query optimization, batch indexing, and vector extension pgvector, as well as Oracle SQL & MongoDB."
  }
];
