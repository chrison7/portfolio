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

export interface ProjectDetail {
  overview: string;
  features: string[];
  architecture: string;
  challenges: string[];
  whatILearned: string[];
  futureImprovements: string[];
  screenshots: { url: string; caption: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status?: string;
  description: string;
  longDescription?: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  featured?: boolean;
  highlights?: string[];
  details?: ProjectDetail;
}

export interface ExperienceItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  impactBullets?: string[];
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
  bioShort: "Building secure applications, AI-powered security tools, and practical cybersecurity solutions while specializing in SOC Operations, Penetration Testing, and Full-Stack Development.",
  bioLong: "I started my programming journey in 2021, exploring software development and problem solving. Over the years I expanded into full-stack development before specializing in cybersecurity. I am currently pursuing an Advanced Diploma in Information Security while completing practical labs on Hack The Box and TryHackMe. I enjoy building secure applications, researching cybersecurity, learning AI Security, and developing my personal cybersecurity toolkit, CyberX (Friday). My long-term goal is to become a SOC Analyst, Penetration Tester, and AI Security Engineer.",
  location: "Kannur, Kerala, India",
  email: "chrisonmj@gmail.com",
  github: "https://github.com/chrison7",
  linkedin: "https://linkedin.com/in/chrisonjoju",
  instagram: "https://www.instagram.com/x_hris.7",
  status: "Building CyberX (Friday)",
  availability: "Open for SOC & Pentesting Roles"
};

export const CURRENTLY_LEARNING = [
  { name: "Malware Analysis", category: "Reverse Engineering & Behavior", icon: "Terminal" },
  { name: "Active Directory Security", category: "Domain Security & Kerberos", icon: "Shield" },
  { name: "SIEM & Log Ingestion", category: "Microsoft Sentinel & Splunk", icon: "Eye" },
  { name: "Azure Security", category: "Cloud Security Posture", icon: "Cloud" },
  { name: "AWS Security", category: "IAM, GuardDuty & CloudTrail", icon: "Cloud" },
  { name: "Cloud Pentesting", category: "Offensive Cloud Auditing", icon: "Radar" }
];

export const CYBERX_ROADMAP = [
  { version: "Version 1", title: "Basic Security Toolkit", status: "completed", description: "Initial CLI scripts for network scanning, port enumeration, and system diagnostics." },
  { version: "Version 2", title: "Reconnaissance Engine", status: "completed", description: "Automated multi-threaded Nmap & Scapy wrapper for service discovery and banner grabbing." },
  { version: "Version 3", title: "AI Security Assistant", status: "completed", description: "LLM-assisted security assistant providing instant vulnerability analysis and remediation advice." },
  { version: "Version 4", title: "SOC Dashboard", status: "current", description: "Real-time log ingestion, alert triage interface, and active telemetry monitoring dashboard." },
  { version: "Version 5", title: "Threat Intelligence Engine", status: "future", description: "Automated IOC enrichment, MITRE ATT&CK mapping, and incident report generation." }
];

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
      { name: "TypeScript", level: 90, iconName: "Code2", description: "Type-safe full-stack web development with Next.js" },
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
    title: "Cloud",
    tagline: "Cloud security posture, containers & infrastructure",
    icon: "Brain",
    skills: [
      { name: "Docker", level: 90, iconName: "Box", description: "Containerized application deployment & payload isolation" },
      { name: "AWS Security Fundamentals", level: 85, iconName: "Cloud", description: "IAM policies, Security Groups & S3 bucket access audits" },
      { name: "Azure Security Basics", level: 84, iconName: "Cloud", description: "Azure Active Directory identity & Cloud Defender telemetry" },
      { name: "Cloud Pentesting", level: 86, iconName: "Radar", description: "Audit of misconfigured cloud buckets and IAM roles" }
    ]
  },
  {
    title: "Tools",
    tagline: "Ethical hacking platforms & software development suites",
    icon: "Wrench",
    skills: [
      { name: "Burp Suite", level: 92, iconName: "Globe", description: "Web application proxying & vulnerability inspection" },
      { name: "Nmap", level: 95, iconName: "Radar", description: "Port scanning, service enumeration & OS fingerprinting" },
      { name: "Wireshark", level: 90, iconName: "Eye", description: "Network packet capture, protocol dissection & traffic analysis" },
      { name: "Hack The Box", level: 94, iconName: "Box", description: "Practical machine exploitation, CTF labs & active targets" },
      { name: "TryHackMe", level: 96, iconName: "Terminal", description: "Offensive & defensive security learning paths & rooms" },
      { name: "Git & GitHub", level: 95, iconName: "GitBranch", description: "Version control, branching strategies & CI/CD workflows" },
      { name: "VS Code", level: 98, iconName: "Laptop", description: "Primary IDE environment with custom security extensions" }
    ]
  },
  {
    title: "Operating Systems",
    tagline: "Offensive Linux OS environments & administration",
    icon: "Terminal",
    skills: [
      { name: "Kali Linux", level: 96, iconName: "Terminal", description: "Offensive Linux OS environment & penetration testing suites" },
      { name: "Ubuntu / Debian", level: 94, iconName: "Server", description: "Server administration, systemd services & bash scripting" },
      { name: "Linux Bash Scripting", level: 95, iconName: "Terminal", description: "Automated shell utilities, log parsing & cron schedules" },
      { name: "Windows Security", level: 88, iconName: "Shield", description: "Event Viewer log audit, PowerShell & Group Policy basics" }
    ]
  }
];

export const FEATURED_PROJECT: Project = {
  id: "cyberx-friday",
  title: "CyberX (Friday)",
  category: "AI-Powered Cybersecurity Toolkit",
  description: "CyberX (Friday) is my personal AI-powered cybersecurity toolkit designed to automate security workflows, vulnerability assessments, reconnaissance, SOC utilities, AI-powered assistants, and penetration testing tools.",
  longDescription: "CyberX (Friday) is an intelligent, modular cybersecurity framework built in Python to bridge automated network reconnaissance, threat detection, vulnerability assessment, and interactive AI security assistance.",
  image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
  techStack: ["Python", "Kali Linux", "Nmap", "Docker", "Scapy", "Tailwind CSS"],
  githubUrl: "https://github.com/chrison7",
  demoUrl: "",
  featured: true,
  highlights: [
    "Automated Security Workflows & Vulnerability Assessments",
    "Reconnaissance & Network Auditing Engine",
    "SOC Utilities & AI-Powered Security Assistants",
    "Penetration Testing & Exploit Simulation Tools",
    "Linux System Hardening & Malware Diagnostics"
  ],
  details: {
    overview: "CyberX (Friday) is designed to streamline defensive and offensive security tasks into a unified dashboard. By coupling network port scanners with LLM vulnerability analyzers, security analysts get rapid actionable intelligence.",
    features: [
      "Automated multi-threaded Nmap service discovery and port auditing",
      "Network packet sniffing and protocol dissection using Scapy",
      "AI Security Assistant providing instant CVE mitigation advice",
      "SOC event logging interface with risk scoring telemetry",
      "Containerized sandbox environment for isolated payload analysis"
    ],
    architecture: "CyberX operates on a modular Python core architecture. The backend service layer triggers multi-threaded subprocesses for CLI tools (Nmap, Scapy, Gobuster) and streams structured JSON data to the frontend rendering pipeline.",
    challenges: [
      "Parsing unformatted raw CLI output from network tools into clean structured JSON",
      "Preventing API key exposure during local AI security inference",
      "Managing concurrent thread pools without exhausting Kali Linux system memory"
    ],
    whatILearned: [
      "Deep understanding of TCP/UDP handshakes, ICMP probing, and raw socket manipulation",
      "Designing resilient fallback mechanisms when scanning protected or firewalled targets",
      "Structuring clean Python OOP abstractions for plug-and-play security modules"
    ],
    futureImprovements: [
      "Integration with Microsoft Sentinel KQL and Splunk HEC endpoints",
      "Automated MITRE ATT&CK tactic & technique mapping for discovered findings",
      "Exportable executive PDF report generator with remediation priority scoring"
    ],
    screenshots: [
      { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop", caption: "CyberX Framework Terminal Dashboard Interface" },
      { url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop", caption: "Vulnerability Scan & AI Remediation Engine" },
      { url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop", caption: "SOC Monitoring & Network Telemetry Panel" }
    ]
  }
};

export const PROJECTS: Project[] = [
  {
    id: "cyberx",
    title: "CyberX (Friday)",
    category: "AI-Powered Cybersecurity Toolkit",
    status: "In Development",
    description: "CyberX (Friday) is my personal AI-powered cybersecurity toolkit designed to automate security workflows, vulnerability assessments, reconnaissance, SOC utilities, AI-powered assistants, and penetration testing tools.",
    longDescription: "CyberX (Friday) is an intelligent, modular cybersecurity framework built in Python to bridge automated network reconnaissance, threat detection, vulnerability assessment, and interactive AI security assistance.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    techStack: ["Python", "Kali Linux", "Nmap", "Docker", "Scapy"],
    githubUrl: "https://github.com/chrison7",
    demoUrl: "",
    details: {
      overview: "CyberX (Friday) is designed to streamline defensive and offensive security tasks into a unified dashboard. By coupling network port scanners with LLM vulnerability analyzers, security analysts get rapid actionable intelligence.",
      features: [
        "Automated multi-threaded Nmap service discovery and port auditing",
        "Network packet sniffing and protocol dissection using Scapy",
        "AI Security Assistant providing instant CVE mitigation advice",
        "SOC event logging interface with risk scoring telemetry",
        "Containerized sandbox environment for isolated payload analysis"
      ],
      architecture: "CyberX operates on a modular Python core architecture. The backend service layer triggers multi-threaded subprocesses for CLI tools (Nmap, Scapy, Gobuster) and streams structured JSON data to the frontend rendering pipeline.",
      challenges: [
        "Parsing unformatted raw CLI output from network tools into clean structured JSON",
        "Preventing API key exposure during local AI security inference",
        "Managing concurrent thread pools without exhausting Kali Linux system memory"
      ],
      whatILearned: [
        "Deep understanding of TCP/UDP handshakes, ICMP probing, and raw socket manipulation",
        "Designing resilient fallback mechanisms when scanning protected or firewalled targets",
        "Structuring clean Python OOP abstractions for plug-and-play security modules"
      ],
      futureImprovements: [
        "Integration with Microsoft Sentinel KQL and Splunk HEC endpoints",
        "Automated MITRE ATT&CK tactic & technique mapping for discovered findings",
        "Exportable executive PDF report generator with remediation priority scoring"
      ],
      screenshots: [
        { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop", caption: "CyberX Framework Terminal Dashboard Interface" },
        { url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop", caption: "Vulnerability Scan & AI Remediation Engine" },
        { url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop", caption: "SOC Monitoring & Network Telemetry Panel" }
      ]
    }
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full-Stack Web App",
    status: "Completed",
    description: "Role-based Hospital Management System built using PHP and MySQL with authentication, CRUD functionality, and secure database management.",
    longDescription: "A comprehensive web application engineered to digitize hospital administration operations. Features multi-role access controls for administrators, doctors, and patients, appointment scheduling, and medical records management.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/chrison7/Hospital-Management-System",
    demoUrl: "",
    details: {
      overview: "Built to streamline patient records, doctor scheduling, and administrative billing. The system enforces strict role-based access control (RBAC) to ensure medical data privacy.",
      features: [
        "Role-Based Access Control (Admin, Doctor, Patient portals)",
        "Secure session authentication with bcrypt password hashing",
        "Appointment scheduling and prescription history management",
        "PDO Parameterized database queries mitigating SQL Injection",
        "Responsive Bootstrap & CSS dashboard interface"
      ],
      architecture: "Structured using classic MVC patterns in procedural PHP with PDO database abstraction layers. Session tokens are securely managed with HTTP-only cookies.",
      challenges: [
        "Ensuring data isolation between doctor and patient views",
        "Sanitizing rich text prescription notes against Cross-Site Scripting (XSS)",
        "Optimizing relational schema indexing for high-volume appointment queries"
      ],
      whatILearned: [
        "Best practices for secure session handling and authentication mechanics in PHP",
        "Designing normalized relational database schemas in MySQL",
        "Enforcing OWASP web security principles during full-stack web development"
      ],
      futureImprovements: [
        "Migration from procedural PHP to Laravel MVC framework",
        "Integration of automated SMS/Email appointment reminders",
        "HIPAA-compliant data encryption at rest using AES-256"
      ],
      screenshots: [
        { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop", caption: "Hospital Admin Portal Dashboard View" },
        { url: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop", caption: "Doctor Appointment Scheduler & Patient Records" }
      ]
    }
  },
  {
    id: "ayurveda-ai",
    title: "Ayurveda AI",
    category: "AI & Web App",
    status: "Open Source",
    description: "AI-powered Ayurvedic recommendation platform developed using PHP, MySQL, HTML, CSS, and JavaScript.",
    longDescription: "An intelligent wellness and herbal recommendation web platform combining traditional Ayurvedic health principles with modern algorithmic decision trees.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/chrison7/ayurveda_ai",
    demoUrl: "",
    details: {
      overview: "Ayurveda AI provides personalized dietary and lifestyle recommendations based on user symptom inputs and Dosha assessment questionnaires.",
      features: [
        "Interactive Dosha evaluation quiz and symptom analyzer",
        "Personalized herbal remedy recommendations",
        "Searchable database of natural remedies and herbs",
        "User profile saving for health progress tracking",
        "Mobile-friendly responsive UI layout"
      ],
      architecture: "PHP backend processing user quiz inputs, querying a normalized MySQL database of Ayurvedic formulations, and rendering dynamic HTML pages.",
      challenges: [
        "Designing an accurate algorithmic scoring model for multi-symptom assessments",
        "Structuring complex multi-table joins in MySQL for herbal pairings"
      ],
      whatILearned: [
        "Translating domain knowledge into computational logic rules",
        "Building interactive multi-step dynamic web forms with JavaScript validation",
        "Database normalization and dynamic query optimization"
      ],
      futureImprovements: [
        "Integration with Gemini AI API for natural language health consultations",
        "Mobile application build using React Native",
        "Community forum for user discussion and herbalist verification"
      ],
      screenshots: [
        { url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop", caption: "Ayurveda AI Home Page & Assessment Wizard" },
        { url: "https://images.unsplash.com/photo-1512290900676-26c2a4d4b5b3?q=80&w=1200&auto=format&fit=crop", caption: "Herbal Remedies Database & Recommendation Results" }
      ]
    }
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    category: "Creative Web Design",
    status: "Open Source",
    description: "Personal portfolio developed using Next.js, TypeScript, Framer Motion, Three.js, and Tailwind CSS.",
    longDescription: "A high-performance modern developer portfolio showcasing cybersecurity projects, technical skills, certifications, and open-source contributions with sleek glassmorphism and interactive animations.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Three.js", "Tailwind CSS"],
    githubUrl: "https://github.com/chrison7/portfolio",
    demoUrl: "https://chrisonjoju.dev",
    details: {
      overview: "Designed to present technical credentials, project architectures, and cybersecurity expertise to recruiters and engineering teams in an engaging, interactive UI.",
      features: [
        "Next.js 16 App Router with SSG static prerendering",
        "Interactive Command Palette (Ctrl+K) navigation",
        "Three.js particle canvas & ambient Aurora gradient background",
        "Interactive Resume Modal with direct PDF download",
        "Real-time GitHub REST API integration for authentic repository statistics",
        "JSON-LD structured data and Open Graph SEO metadata"
      ],
      architecture: "Built with Next.js 16 and React 19 using TypeScript for full type safety. Modular component organization separated into background, navigation, sections, and UI primitives.",
      challenges: [
        "Maintaining fluid 60fps canvas particle rendering alongside Framer Motion scroll triggers",
        "Configuring zero-error ESLint and Next.js static export pipelines",
        "Implementing clean dark mode glassmorphism without compromising accessibility contrast ratios"
      ],
      whatILearned: [
        "Advanced Next.js App Router architecture and static site generation (SSG)",
        "Integrating Canvas and Three.js elements smoothly inside React component lifecycles",
        "Designing recruiter-first UI components focused on clarity and authentic verification"
      ],
      futureImprovements: [
        "Interactive web terminal emulator for executing simulated CyberX CLI commands",
        "Dark/Light theme toggle switch",
        "Automated GitHub action triggering site rebuilds on new repository commits"
      ],
      screenshots: [
        { url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop", caption: "Portfolio Hero Terminal & Aurora UI" },
        { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop", caption: "Projects Grid & Detail View" }
      ]
    }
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
    description: "Full Stack Web Development Intern at Innovate Intern / InstituteHub.",
    impactBullets: [
      "Developed InstituteHub using PHP & MySQL for institute activity management.",
      "Designed and implemented secure frontend & backend authentication components with input validation.",
      "Improved operational efficiency and platform usability through responsive UI design."
    ],
    badges: ["Full Stack Intern", "InstituteHub", "PHP", "MySQL", "Secure Coding"],
    status: "completed"
  },
  {
    year: "2026",
    title: "Advanced Diploma in Information Security",
    organization: "Specialized Security Focus",
    description: "Pursuing Advanced Diploma in Information Security while completing practical labs on Hack The Box and TryHackMe.",
    impactBullets: [
      "Completed practical security rooms on TryHackMe and Hack The Box focusing on web exploitation & network enumeration.",
      "Building CyberX (Friday), an AI-powered modular cybersecurity toolkit for vulnerability assessment.",
      "Studying ISO 27001 compliance standards, SIEM log monitoring, and threat analysis."
    ],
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
    id: "building-cyberx-friday",
    title: "Building CyberX (Friday): Architecture of an AI-Powered Cybersecurity Toolkit",
    excerpt: "Designing a modular cybersecurity framework for automated vulnerability assessment, reconnaissance, SOC utilities, and AI threat assistance.",
    content: `Building CyberX (Friday) required architecting modular Python security engines capable of threat intelligence gathering and vulnerability auditing.

Key Architectural Pillars:
1. Reconnaissance Engine: Automated service enumeration, port auditing, and network discovery.
2. Sandboxed Analysis Pipeline: Dynamic payload testing inside isolated containers with real-time log ingestion.
3. AI Security Assistant: Large Language Model wrappers providing instant remediation advice for detected vulnerabilities.`,
    date: "July 2026",
    readTime: "6 min read",
    category: "Cybersecurity",
    tags: ["CyberX", "Ethical Hacking", "Python", "Automation"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "beginners-guide-soc-monitoring",
    title: "A Beginner's Guide to SOC Monitoring and Threat Detection",
    excerpt: "Understanding security information and event management (SIEM), log analysis, rule creation, and incident triage for aspiring SOC analysts.",
    content: `Security Operations Centers (SOC) form the backbone of modern enterprise defense. Monitoring network traffic, endpoint logs, and user behavior requires systematic analysis.

Core SOC Fundamentals:
- Log Ingestion: Collecting Syslog, Windows Event logs, and Firewall telemetry.
- Alert Triage: Differentiating benign anomalies from true positive security breaches.
- Incident Response: Following standard operating procedures to isolate compromised nodes.`,
    date: "June 2026",
    readTime: "7 min read",
    category: "SOC Operations",
    tags: ["SOC", "SIEM", "Log Analysis", "Threat Detection"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "lessons-from-thm-htb",
    title: "What I Learned from Practical Labs on TryHackMe and Hack The Box",
    excerpt: "Key insights gained from solving practical machines, CTF challenges, privilege escalation rooms, and defensive rooms.",
    content: `Hands-on platforms like TryHackMe and Hack The Box bridge theoretical knowledge with practical exploitation skills.

Key Takeaways:
1. Enumeration is Everything: Comprehensive scanning with Nmap and Gobuster uncovers overlooked attack vectors.
2. Methodology over Tools: Understanding protocol vulnerabilities yields consistent results over running automated scripts blindly.
3. Documentation Habits: Detailed note-taking and reporting build crucial communication skills for security assessments.`,
    date: "May 2026",
    readTime: "5 min read",
    category: "Penetration Testing",
    tags: ["HackTheBox", "TryHackMe", "CTF", "Ethical Hacking"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "essential-secure-coding-practices",
    title: "Essential Secure Coding Practices for Full-Stack Web Developers",
    excerpt: "Mitigating OWASP Top 10 vulnerabilities through input validation, parameterized SQL queries, authentication safeguards, and secure session state.",
    content: `Building web applications with PHP, MySQL, and JavaScript requires security embedded directly into the development lifecycle.

Essential Defense Rules:
- Parameterized Queries: Eliminating SQL Injection through PDO prepared statements.
- Input Sanitization & Output Encoding: Preventing XSS attacks via context-aware escaping.
- Role-Based Access Control (RBAC): Enforcing strict authorization checks on every sensitive endpoint.`,
    date: "April 2026",
    readTime: "8 min read",
    category: "Secure Development",
    tags: ["Secure Coding", "OWASP", "PHP", "Web Security"],
    author: "Chrison Mathew Joju",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  }
];
