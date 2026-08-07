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
  title: "Aspiring SOC Analyst | Penetration Tester | Full-Stack Developer",
  subtitles: [
    "Aspiring SOC Analyst",
    "Penetration Tester",
    "Full-Stack Developer"
  ],
  bioShort: "Aspiring SOC Analyst and Penetration Tester with a Full-Stack Development background. Currently pursuing an Advanced Diploma in Information Security while building CyberX (Friday), solving Hack The Box and TryHackMe labs, and developing secure applications.",
  bioLong: "I started my programming journey in 2021, exploring software development and problem solving. Over the years I expanded into full-stack development before specializing in cybersecurity. I am currently pursuing an Advanced Diploma in Information Security while completing practical labs on Hack The Box and TryHackMe. I enjoy building secure applications, researching cybersecurity, learning AI Security, and developing my personal cybersecurity toolkit, CyberX (Friday). My long-term goal is to become a SOC Analyst, Penetration Tester, and AI Security Engineer.",
  location: "Kannur, Kerala, India",
  phone: "8075169589",
  email: "chrisonmj@gmail.com",
  github: "https://github.com/chrison7",
  linkedin: "https://linkedin.com/in/chrisonjoju",
  instagram: "https://www.instagram.com/x_hris.7",
  status: "Building CyberX (Friday)",
  availability: "Open for SOC & Pentesting Roles"
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    tagline: "Core software engineering & backend languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 95, iconName: "FileCode", description: "Advanced scripting, automation & security tools" },
      { name: "PHP", level: 90, iconName: "Code", description: "Backend web development, MVC frameworks & CRUD APIs" },
      { name: "Java", level: 85, iconName: "Layers", description: "Object-oriented programming & enterprise concepts" },
      { name: "JavaScript", level: 92, iconName: "Atom", description: "Modern ES6+, async programming & web frontends" },
      { name: "SQL", level: 90, iconName: "Database", description: "Relational database queries, indexing & secure schemas" },
      { name: "C++", level: 84, iconName: "Terminal", description: "System programming, memory management & algorithms" }
    ]
  },
  {
    title: "Cybersecurity",
    tagline: "Offensive security, SOC monitoring & vulnerability defense",
    icon: "ShieldAlert",
    skills: [
      { name: "Network Security", level: 92, iconName: "Radar", description: "Firewalls, packet inspection & network topology defense" },
      { name: "SOC Monitoring", level: 90, iconName: "Eye", description: "Log analysis, SIEM monitoring & incident detection" },
      { name: "Vulnerability Assessment", level: 94, iconName: "Lock", description: "Automated scanning, threat discovery & risk mitigation" },
      { name: "Web Penetration Testing", level: 92, iconName: "Globe", description: "OWASP Top 10 auditing, Burp Suite & web exploitation" },
      { name: "Mobile Security", level: 86, iconName: "Zap", description: "Mobile app auditing, port verification & API security" },
      { name: "Malware Analysis", level: 85, iconName: "Terminal", description: "Behavioral analysis, reverse engineering fundamentals" },
      { name: "Secure Coding", level: 95, iconName: "ShieldCheck", description: "Input sanitization, parameterized queries & defense-in-depth" },
      { name: "ISO 27001 Basics", level: 88, iconName: "Award", description: "Information security management systems & compliance" }
    ]
  },
  {
    title: "Tools & Ecosystem",
    tagline: "Ethical hacking platforms, OS environments & dev tools",
    icon: "Wrench",
    skills: [
      { name: "Kali Linux", level: 96, iconName: "Terminal", description: "Offensive Linux OS environment & penetration testing suites" },
      { name: "Burp Suite", level: 92, iconName: "Globe", description: "Web application proxying & vulnerability inspection" },
      { name: "Nmap", level: 95, iconName: "Radar", description: "Port scanning, service enumeration & OS fingerprinting" },
      { name: "Wireshark", level: 90, iconName: "Eye", description: "Network packet capture, protocol dissection & traffic analysis" },
      { name: "Hack The Box", level: 94, iconName: "Box", description: "Practical machine exploitation, CTF labs & active targets" },
      { name: "TryHackMe", level: 96, iconName: "Terminal", description: "Offensive & defensive security learning paths & rooms" },
      { name: "Git", level: 94, iconName: "GitBranch", description: "Version control, branching strategies & collaborative workflows" },
      { name: "GitHub", level: 95, iconName: "Github", description: "Repositories, CI/CD Actions, and open-source projects" },
      { name: "VS Code", level: 98, iconName: "Laptop", description: "Primary IDE environment with custom security extensions" },
      { name: "Linux", level: 96, iconName: "Server", description: "Advanced bash scripting, user permissions & system administration" }
    ]
  }
];

export const FEATURED_PROJECT: Project = {
  id: "cyberx-friday",
  title: "CyberX (Friday)",
  category: "AI-Powered Cybersecurity Toolkit",
  description: "CyberX (Friday) is my personal AI-powered cybersecurity toolkit designed to automate security workflows, vulnerability assessments, reconnaissance, SOC utilities, AI-powered assistants, and penetration testing tools.",
  longDescription: "CyberX (Friday) is my personal AI-powered cybersecurity toolkit designed to automate security workflows, vulnerability assessments, reconnaissance, SOC utilities, AI-powered assistants, and penetration testing tools.",
  image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
  techStack: ["Python", "Bash", "Kali Linux", "Scapy", "Nmap", "Docker", "REST API", "Tailwind CSS"],
  githubUrl: "https://github.com/chrison7",
  demoUrl: "https://cyberx.demo",
  featured: true,
  highlights: [
    "Automated Security Workflows & Vulnerability Assessments",
    "Reconnaissance & Network Auditing Engine",
    "SOC Utilities & AI-Powered Security Assistants",
    "Penetration Testing & Exploit Simulation Tools",
    "Linux System Hardening & Malware Diagnostics"
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "cyberx-friday",
    title: "CyberX (Friday)",
    category: "In Development",
    description: "CyberX (Friday) is my personal AI-powered cybersecurity toolkit designed to automate security workflows, vulnerability assessments, reconnaissance, SOC utilities, AI-powered assistants, and penetration testing tools.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    techStack: ["Python", "Bash", "Kali Linux", "Scapy", "Nmap", "Docker"],
    githubUrl: "https://github.com/chrison7",
    demoUrl: "https://cyberx.demo"
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full-Stack Web App",
    description: "Role-based Hospital Management System built using PHP and MySQL with authentication, CRUD functionality, and secure database management.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/chrison7/Hospital-Management-System",
    demoUrl: "https://hospital-mgmt.demo"
  },
  {
    id: "ayurveda-ai",
    title: "Ayurveda AI",
    category: "AI & Web App",
    description: "AI-powered Ayurvedic recommendation platform developed using PHP, MySQL, HTML, CSS, and JavaScript.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/chrison7/ayurveda_ai",
    demoUrl: "https://ayurveda-ai.demo"
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Creative Web Design",
    description: "Personal portfolio developed using Next.js, TypeScript, Framer Motion, Three.js, and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Three.js", "Tailwind CSS"],
    githubUrl: "https://github.com/chrison7/portfolio",
    demoUrl: "https://chrisonjoju.dev"
  }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    year: "2021",
    title: "Started Programming",
    organization: "Self-Taught & Technology Foundations",
    description: "Explored software development, programming logic, algorithms, and problem solving fundamentals.",
    badges: ["Python", "Logic & Problem Solving", "Tech Foundations"],
    status: "completed"
  },
  {
    year: "2022",
    title: "Built First Web Projects",
    organization: "Web & Software Development",
    description: "Developed first full-stack web applications, learned core frontend/backend development and database management.",
    badges: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
    status: "completed"
  },
  {
    year: "2023",
    title: "Started B.Sc Mathematics & Computer Science",
    organization: "University Education",
    description: "Enrolled in B.Sc Mathematics & Computer Science, focusing on computational mathematics, algorithms, and discrete structures.",
    badges: ["Discrete Math", "Data Structures", "Algorithms", "Linear Algebra"],
    status: "completed"
  },
  {
    year: "2025",
    title: "Completed Full Stack Development Internship",
    organization: "Innovate Intern (May 2025 – July 2025)",
    description: "Developed InstituteHub using PHP, MySQL, HTML, CSS, and JavaScript while applying secure coding practices.",
    badges: ["Full Stack Intern", "InstituteHub", "PHP", "MySQL", "Secure Coding"],
    status: "completed"
  },
  {
    year: "2026",
    title: "Advanced Diploma in Information Security",
    organization: "Specialized Security Focus",
    description: "Pursuing Advanced Diploma in Information Security while completing practical labs on Hack The Box and TryHackMe.",
    badges: ["Information Security", "Hack The Box", "TryHackMe", "Penetration Testing"],
    status: "current"
  },
  {
    year: "Future",
    title: "SOC Analyst → Penetration Tester → AI Security Engineer",
    organization: "Career Roadmap & Goals",
    description: "Targeting Blue Team & Red Team security roles, progressing from SOC Analyst to Penetration Tester and AI Security Engineer.",
    badges: ["SOC Analyst", "Penetration Tester", "AI Security Engineer"],
    status: "future"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cisco-cert",
    name: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco",
    issueDate: "Completed",
    verifyUrl: "https://netacad.com",
    badgeIcon: "ShieldCheck",
    color: "#1BA0D7"
  },
  {
    id: "ms-cert",
    name: "Microsoft Learn",
    issuer: "Microsoft",
    issueDate: "Completed",
    verifyUrl: "https://learn.microsoft.com",
    badgeIcon: "ShieldCheck",
    color: "#00A4EF"
  },
  {
    id: "google-ai-cert",
    name: "Google Introduction to AI",
    issuer: "Google",
    issueDate: "Completed",
    verifyUrl: "https://coursera.org",
    badgeIcon: "Brain",
    color: "#4285F4"
  },
  {
    id: "sap-sql-cert",
    name: "SAP Introduction to SQL",
    issuer: "SAP",
    issueDate: "Completed",
    verifyUrl: "https://sap.com",
    badgeIcon: "Database",
    color: "#F0AB00"
  },
  {
    id: "htb-cert",
    name: "Hack The Box",
    issuer: "Hack The Box",
    issueDate: "Active Practitioner",
    verifyUrl: "https://hackthebox.com",
    badgeIcon: "Box",
    color: "#9FEF00"
  },
  {
    id: "thm-cert",
    name: "TryHackMe",
    issuer: "TryHackMe",
    issueDate: "Active Practitioner",
    verifyUrl: "https://tryhackme.com",
    badgeIcon: "Terminal",
    color: "#22B573"
  }
];

export const GITHUB_STATS = {
  username: "chrison7",
  profileUrl: "https://github.com/chrison7",
  languages: [
    { name: "PHP", color: "#4F5D95" },
    { name: "Python", color: "#3572A5" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "HTML / CSS", color: "#E34F26" }
  ],
  pinnedRepos: [
    { name: "CyberX", description: "Personal AI-powered cybersecurity toolkit & security automation", language: "Python", url: "https://github.com/chrison7" },
    { name: "Hospital-Management-System", description: "Role-based Hospital Management System built using PHP & MySQL", language: "PHP", url: "https://github.com/chrison7/Hospital-Management-System" },
    { name: "ayurveda_ai", description: "AI-powered Ayurvedic recommendation platform built using PHP & JS", language: "PHP", url: "https://github.com/chrison7/ayurveda_ai" },
    { name: "portfolio", description: "Personal portfolio built with Next.js, TypeScript & Tailwind CSS", language: "TypeScript", url: "https://github.com/chrison7/portfolio" }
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
