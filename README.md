# Chrison Mathew Joju — Cybersecurity & Full-Stack Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> A production-ready, glassmorphic portfolio showcasing **Cybersecurity Engineering**, **SOC Operations**, **Penetration Testing**, and **Full-Stack Software Development**.

---

## 🎯 Overview

This portfolio serves as an authentic technical showcase for **Chrison Mathew Joju**. Designed specifically for technical recruiters and security engineering teams (CrowdStrike, Palo Alto Networks, Microsoft, Google, Cisco, Deloitte), it provides deep technical breakdowns of personal security toolkits, live GitHub activity feeds, dedicated project case studies, and verified credentials.

- **Live Site**: [chrisonjoju.dev](https://chrisonjoju.dev)
- **GitHub Profile**: [github.com/chrison7](https://github.com/chrison7)
- **Primary Repository**: [github.com/chrison7/portfolio](https://github.com/chrison7/portfolio)

---

## ✨ Features & Architecture

- 🛡️ **CyberX (Friday) Flagship Showcase & Roadmap**: Detailed architectural analysis of a modular AI-powered Python cybersecurity toolkit with a 5-phase evolution roadmap.
- 📁 **Dedicated Project Case Study Pages**: SSG prerendered routes (`/projects/cyberx`, `/projects/hospital-management-system`, `/projects/ayurveda-ai`, `/projects/portfolio`) featuring system architecture, challenges, lessons learned, and future enhancements.
- 🖼️ **Interactive Screenshot Lightbox Gallery**: Modal image view with smooth transitions for deep project inspection.
- ⚡ **Real GitHub API Activity Feed**: Live REST API ingestion showcasing authentic public repositories, star counts, fork metrics, and language breakdowns.
- 📄 **Interactive Resume Modal & Verified PDF Download**: Direct access to the official resume (`/Chrison_Mathew_Joju_Resume.pdf`) and structured background breakdown.
- 🚀 **SEO & Performance Engineering**: Built-in `sitemap.xml`, `robots.txt`, Schema.org `Person` JSON-LD metadata, and OpenGraph/Twitter card integration.

---

## 🛠️ Complete Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Languages** | Python, PHP, Java, JavaScript (ES6+), TypeScript, SQL, C++ |
| **Frameworks & UI** | Next.js 16 (App Router), React 19, Tailwind CSS, Framer Motion, Three.js |
| **Security & Pentesting** | Kali Linux, Burp Suite, Wireshark, Nmap, Scapy, Docker |
| **Platforms & Practical Labs** | Hack The Box, TryHackMe, Cisco Networking Academy, Microsoft Learn |
| **Databases & Tooling** | MySQL, Git, GitHub Actions, VS Code, Linux (Bash) |

---

## 📁 Directory Structure

```text
d:/Protfolio/
├── public/
│   ├── Chrison_Mathew_Joju_Resume.pdf  # Official Downloadable PDF Resume (25.4 KB)
│   └── portrait.png                   # High-Resolution Headshot Portrait (120.9 KB)
├── src/
│   ├── app/
│   │   ├── globals.css                # Global CSS & Glassmorphism Utilities
│   │   ├── layout.tsx font            # Root Layout, JSON-LD Schema & Metadata
│   │   ├── page.tsx                   # Main Portfolio Landing Page
│   │   ├── robots.ts                  # Search Engine Robots Configuration
│   │   ├── sitemap.ts                 # Dynamic XML Sitemap Generator
│   │   └── projects/
│   │       └── [id]/
│   │           └── page.tsx           # Dynamic SSG Project Case Study Route
│   ├── components/
│   │   ├── background/                # Aurora Background & Particle Canvas
│   │   ├── icons/                     # SVG Social & Tech Icons
│   │   ├── navigation/                # Navbar, Command Palette, Progress Bar
│   │   ├── sections/                  # Hero, About, Skills, Featured, Projects, Timeline, Certifications, GitHub, Blog, Contact, Footer
│   │   └── ui/                        # GlassCard, GlowingButton, Badge, ResumeModal, ProjectGallery
│   └── data/
│       └── portfolioData.ts           # Centralized Data Schema & Project Metadata
├── package.json
└── README.md
```

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Step-by-Step Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/chrison7/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Production Build & Verification

To run ESLint type-checking and compile the optimized production static bundle:

```bash
# Run ESLint validation (0 errors, 0 warnings)
npm run lint

# Build production bundle with static prerendering
npm run build
```

---

## 👤 Author & Contact Information

**Chrison Mathew Joju**
- **Target Roles**: SOC Analyst | Penetration Tester | AI Security Engineer
- **Email**: [chrisonmj@gmail.com](mailto:chrisonmj@gmail.com)
- **GitHub**: [github.com/chrison7](https://github.com/chrison7)
- **LinkedIn**: [linkedin.com/in/chrisonjoju](https://linkedin.com/in/chrisonjoju)
- **Instagram**: [instagram.com/x_hris.7](https://www.instagram.com/x_hris.7)

---

## 📜 License

This project is open-source and licensed under the [MIT License](LICENSE).
