export interface Skill {
  name: string;
  level: number; // percentage 1-100
  iconName: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  tagline: string;
  icon: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  featured?: boolean;
  highlights?: string[];
}

export interface ExperienceItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  badges: string[];
  status?: 'completed' | 'current' | 'future';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verifyUrl: string;
  badgeIcon: string;
  color: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  author: string;
  imageUrl: string;
}

export const PERSONAL_INFO = {
  name: "Chrison Mathew Joju",
  initials: "CMJ",
  title: "Cybersecurity Enthusiast & Full-Stack Developer",
  subtitles: [
    "Cybersecurity Enthusiast",
    "Full-Stack Developer",
    "Aspiring SOC Analyst & Penetration Tester"
  ],
  bioShort: "Building intelligent systems, secure applications, cybersecurity toolkits, and modern web solutions.",
  bioLong: "I'm Chrison Mathew Joju, a B.Sc. Mathematics & Computer Science student passionate about Cybersecurity, Ethical Hacking, AI, and Full Stack Development. Currently building CyberX (Friday), my personal cybersecurity toolkit, while continuously improving my cybersecurity and software engineering skills through real-world projects.",
  location: "India",
  email: "chrisonmj@gmail.com",
  github: "https://github.com/chrison7",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  twitter: "https://x.com",
  status: "Building CyberX (Friday)",
  availability: "Open for SOC & Security Roles"
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Artificial Intelligence",
    tagline: "Neural architectures, LLMs, and autonomous agents",
    icon: "Brain",
    skills: [
      { name: "Python", level: 95, iconName: "FileCode", description: "Advanced PyTorch, NumPy, async pipelines" },
      { name: "OpenAI API", level: 92, iconName: "Sparkles", description: "Function calling, embeddings, fine-tuning" },
      { name: "Prompt Engineering", level: 96, iconName: "Terminal", description: "Chain-of-thought, ReAct, systemic prompt design" },
      { name: "LLMs", level: 90, iconName: "Cpu", description: "Llama 3, DeepSeek, Claude, Quantization, RAG" },
      { name: "Automation", level: 94, iconName: "Bot", description: "Autonomous workflow agents, web scrapers, task execution" }
    ]
  },
  {
    title: "Cybersecurity",
    tagline: "Offensive security, network defense & threat mitigation",
    icon: "ShieldAlert",
    skills: [
      { name: "Kali Linux", level: 94, iconName: "Terminal", description: "Penetration testing environment configuration & tooling" },
      { name: "Nmap", level: 92, iconName: "Radar", description: "Network discovery, port scanning & vulnerability scripts" },
      { name: "Metasploit", level: 88, iconName: "Zap", description: "Exploit execution, payload craft & post-exploitation" },
      { name: "Burp Suite", level: 90, iconName: "Globe", description: "Web app vulnerability analysis & interception" },
      { name: "Microsoft Sentinel", level: 86, iconName: "Eye", description: "SIEM log analytics, threat hunting & incident response" },
      { name: "Linux System Hardening", level: 95, iconName: "Lock", description: "Kernel tuning, SSH security, PAM & SELinux policies" }
    ]
  },
  {
    title: "Web Development",
    tagline: "High-performance full stack web applications",
    icon: "Code2",
    skills: [
      { name: "Next.js 15", level: 92, iconName: "Layers", description: "App Router, Server Components, SSR, Edge runtime" },
      { name: "React", level: 94, iconName: "Atom", description: "Hooks, custom state management, Concurrent React" },
      { name: "Node.js", level: 90, iconName: "Server", description: "Express, Fastify, REST APIs, WebSockets" },
      { name: "Laravel", level: 85, iconName: "Box", description: "PHP MVC architecture, Eloquent ORM, Blade" },
      { name: "PHP", level: 86, iconName: "Code", description: "Backend scripting, custom API endpoints" },
      { name: "MongoDB", level: 88, iconName: "Database", description: "NoSQL document aggregation & schema design" },
      { name: "MySQL", level: 90, iconName: "Table", description: "Relational database indexing, queries & normalization" },
      { name: "Tailwind CSS", level: 96, iconName: "Palette", description: "Custom design systems, glassmorphism, responsive UI" }
    ]
  },
  {
    title: "Tools & Ecosystem",
    tagline: "Developer environments, containers & modern tooling",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 94, iconName: "GitBranch", description: "Branching strategies, rebase workflows, interactive rebase" },
      { name: "GitHub", level: 95, iconName: "Github", description: "CI/CD Actions, Releases, Security advisories" },
      { name: "Docker", level: 88, iconName: "Container", description: "Multi-stage builds, compose files, container isolation" },
      { name: "VS Code", level: 98, iconName: "Laptop", description: "Custom workspace scripts, debugging configurations" },
      { name: "Cursor", level: 96, iconName: "Command", description: "AI-assisted pair programming & rapid refactoring" },
      { name: "Antigravity", level: 95, iconName: "Sparkle", description: "Autonomous AI agent workflows & orchestration" }
    ]
  }
];

export const FEATURED_PROJECT: Project = {
  id: "cyberx-friday",
  title: "CyberX (Friday)",
  category: "Cybersecurity Toolkit & Threat Intelligence",
  description: "Personal cybersecurity toolkit built for threat intelligence, network discovery, automated vulnerability auditing, payload generation, and security analysis.",
  longDescription: "CyberX (Friday) is an advanced personal cybersecurity toolkit and threat intelligence system designed for security analysis, network reconnaissance, automated vulnerability scanning, and ethical hacking automation.",
  image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
  techStack: ["Python", "Bash", "Kali Linux", "Scapy", "Nmap", "Docker", "REST API", "Tailwind CSS"],
  githubUrl: "https://github.com/chrison7",
  demoUrl: "https://cyberx.demo",
  featured: true,
  highlights: [
    "Automated Vulnerability Audit & Port Scanning Engine",
    "Network Reconnaissance & Packet Parsing Protocol",
    "Custom Payload Generation & Exploit Testing Sandbox",
    "Integrated Security Dashboard & Live Telemetry",
    "Linux Hardening & Threat Mitigation Automation"
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "cyberx-friday",
    title: "CyberX (Friday)",
    category: "Cybersecurity & Ethical Hacking",
    description: "Personal cybersecurity toolkit built for threat intelligence, network discovery, automated vulnerability auditing, payload generation, and system security analysis.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    techStack: ["Python", "Bash", "Kali Linux", "Scapy", "Nmap", "Docker"],
    githubUrl: "https://github.com/chrison7",
    demoUrl: "https://cyberx.demo"
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full-Stack Web App",
    description: "Comprehensive healthcare management portal streamlining patient registration, appointment scheduling, doctor availability, and electronic medical records.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/chrison7/Hospital-Management-System",
    demoUrl: "https://hospital-mgmt.demo"
  },
  {
    id: "ayurveda-ai",
    title: "Ayurveda AI",
    category: "AI & Healthcare Tech",
    description: "AI-powered Ayurvedic health consultation platform analyzing symptoms, recommending personalized natural remedies, and providing holistic wellness insights using LLMs.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    techStack: ["Python", "OpenAI API", "React", "Next.js", "FastAPI", "Tailwind CSS"],
    githubUrl: "https://github.com/chrison7/ayurveda_ai",
    demoUrl: "https://ayurveda-ai.demo"
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Creative Web Design",
    description: "Award-winning futuristic portfolio featuring Three.js aurora backgrounds, glassmorphism design, interactive command palette, and zero-error responsive layout.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
    githubUrl: "https://github.com/chrison7",
    demoUrl: "https://chrisonjoju.dev"
  }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    year: "2021",
    title: "Started Programming & Technology Exploration",
    organization: "Self-Taught & Foundations",
    description: "Began my technology journey exploring computer science fundamentals, programming logic, and script automation.",
    badges: ["Python", "Logic & Problem Solving", "Tech Foundations"],
    status: "completed"
  },
  {
    year: "2022",
    title: "Built First Programming Projects & Learned Web Development",
    organization: "Web & Software Development",
    description: "Learned core web technologies, built initial full-stack web applications, and mastered relational database fundamentals.",
    badges: ["HTML/CSS", "JavaScript", "React", "Node.js", "SQL"],
    status: "completed"
  },
  {
    year: "2023",
    title: "Started B.Sc. Mathematics & Computer Science",
    organization: "University Education",
    description: "Enrolled in B.Sc. Mathematics & Computer Science, focusing on computational mathematics, algorithms, and system architecture.",
    badges: ["Computational Math", "Data Structures", "Algorithms", "Linear Algebra"],
    status: "completed"
  },
  {
    year: "2025",
    title: "Completed Full-Stack Internship & Built Real Projects",
    organization: "Industry Experience & Projects",
    description: "Successfully completed a full-stack engineering internship, delivering production web applications and custom software solutions.",
    badges: ["Next.js", "Full-Stack Dev", "REST APIs", "Database Optimization"],
    status: "completed"
  },
  {
    year: "2026",
    title: "Started Advanced Diploma in Information Security, Microsoft Learn, Hack The Box, and TryHackMe",
    organization: "Specialized Cybersecurity Focus",
    description: "Immersed in advanced information security, ethical hacking labs, Microsoft Learn security certifications, and hands-on penetration testing across Hack The Box and TryHackMe.",
    badges: ["Information Security", "Microsoft Learn", "Hack The Box", "TryHackMe", "Penetration Testing"],
    status: "current"
  },
  {
    year: "Future",
    title: "SOC Analyst → Penetration Tester → AI & Cybersecurity Engineer",
    organization: "Career Roadmap & Aspirations",
    description: "Progressing along a structured security career path starting as a SOC Analyst, advancing to Penetration Tester, and culminating as an AI & Cybersecurity Engineer.",
    badges: ["SOC Analyst", "Penetration Tester", "AI & Cybersecurity Engineer"],
    status: "future"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ms-cert",
    name: "Security, Compliance & Identity Fundamentals",
    issuer: "Microsoft",
    issueDate: "2026",
    credentialId: "MS-SEC-984210",
    verifyUrl: "https://learn.microsoft.com/credentials",
    badgeIcon: "ShieldCheck",
    color: "#00A4EF"
  },
  {
    id: "cisco-cert",
    name: "Cybersecurity Essentials & Network Defense",
    issuer: "Cisco",
    issueDate: "2026",
    credentialId: "CSCO-NET-77192",
    verifyUrl: "https://netacad.com",
    badgeIcon: "Network",
    color: "#1BA0D7"
  },
  {
    id: "google-cert",
    name: "Google Cybersecurity Professional",
    issuer: "Google",
    issueDate: "2025",
    credentialId: "GOOG-SEC-55419",
    verifyUrl: "https://coursera.org/verify/google-sec",
    badgeIcon: "Lock",
    color: "#4285F4"
  },
  {
    id: "oracle-cert",
    name: "Oracle Cloud Infrastructure Security Foundations",
    issuer: "Oracle",
    issueDate: "2025",
    credentialId: "OCI-SEC-33291",
    verifyUrl: "https://oracle.com/education",
    badgeIcon: "Database",
    color: "#F80000"
  },
  {
    id: "thm-cert",
    name: "Top 1% Rank & Offensive Pentesting Track",
    issuer: "TryHackMe",
    issueDate: "2026",
    credentialId: "THM-RANK-18492",
    verifyUrl: "https://tryhackme.com",
    badgeIcon: "Terminal",
    color: "#22B573"
  },
  {
    id: "htb-cert",
    name: "Offensive Security & Penetration Testing Labs",
    issuer: "Hack The Box",
    issueDate: "2026",
    credentialId: "HTB-LAB-99210",
    verifyUrl: "https://hackthebox.com",
    badgeIcon: "Box",
    color: "#9FEF00"
  }
];

export const GITHUB_STATS = {
  username: "chrison7",
  totalContributions: 1482,
  currentStreak: 48,
  longestStreak: 112,
  publicRepos: 24,
  starsEarned: 310,
  languages: [
    { name: "Python", percentage: 42, color: "#3572A5" },
    { name: "TypeScript", percentage: 28, color: "#3178C6" },
    { name: "Dart", percentage: 14, color: "#00B4AB" },
    { name: "Shell / Bash", percentage: 10, color: "#89E051" },
    { name: "C++", percentage: 6, color: "#F34B7D" }
  ],
  pinnedRepos: [
    { name: "CyberX", description: "Personal cybersecurity toolkit & threat intelligence automation", stars: 142, forks: 28, language: "Python" },
    { name: "Hospital-Management-System", description: "Comprehensive healthcare management portal with Next.js & MongoDB", stars: 84, forks: 15, language: "TypeScript" },
    { name: "ayurveda_ai", description: "AI-powered Ayurvedic health consultation platform using LLMs", stars: 62, forks: 11, language: "Python" },
    { name: "portfolio-website", description: "Next.js 15 + Three.js futuristic portfolio design template", stars: 39, forks: 8, language: "TypeScript" }
  ]
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "architecting-cyberx-friday",
    title: "Architecting CyberX (Friday): Building a Personal Cybersecurity Toolkit",
    excerpt: "How I designed a modular cybersecurity toolkit and threat intelligence engine for automated vulnerability auditing and network analysis.",
    content: `Building CyberX (Friday) required designing lightweight yet powerful automated network auditing scripts and exploit simulation sandboxes.

Key Architectural Pillars:
1. Automated Vulnerability Engine: Rapid multi-threaded port scanning & service detection.
2. Sandboxed Execution Pipeline: Testing shell payloads inside isolated Docker containers with real-time telemetry.
3. Threat Intelligence Dashboard: Centralized logging and threat scoring for local network interfaces.`,
    date: "July 28, 2026",
    readTime: "6 min read",
    category: "Cybersecurity",
    tags: ["CyberX", "Ethical Hacking", "Python", "System Architecture"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "zero-trust-architecture-2026",
    title: "Zero-Trust Architecture for Next-Gen Web Applications",
    excerpt: "Implementing strict continuous identity verification, ephemeral session tokens, and encrypted transit in modern full stack apps.",
    content: `The paradigm shift from perimeter defense to Zero-Trust is no longer optional. Every API route, microservice boundary, and client transaction must operate under the assumption that the network is compromised.

In this deep dive, we explore:
- Mutual TLS (mTLS) for microservice communication.
- Short-lived JWTs paired with WebAuthn biometric challenges.
- Client-side payload encryption using the Web Crypto API before hitting server memory.`,
    date: "June 14, 2026",
    readTime: "8 min read",
    category: "Cybersecurity",
    tags: ["Zero Trust", "Web Security", "Encryption", "OAuth"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "offensive-security-ai-era",
    title: "Offensive Security in 2026: AI-Assisted Threat Vectors & Defensive Shielding",
    excerpt: "Analyzing automated pentesting scripts, AI-generated payload obfuscation, and how security teams can leverage model guardrails.",
    content: `As generative models become capable of analyzing disassembly code and synthesizing zero-day exploits, defenders must match automated attacks with autonomous threat hunting agents.

We cover:
- Automated fuzzing pipelines assisted by neural pattern matchers.
- Real-time log monitoring with Microsoft Sentinel KQL queries.
- Defensive AI wrappers that inspect API payloads for adversarial prompts.`,
    date: "May 02, 2026",
    readTime: "5 min read",
    category: "Ethical Hacking",
    tags: ["Cybersecurity", "AI Defense", "Metasploit", "Threat Intelligence"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop"
  }
];
