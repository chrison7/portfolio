"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Check, FileText, Mail, Phone, MapPin, Award, Terminal, Shield, GraduationCap, Briefcase, ExternalLink, Globe } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/SocialIcons";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Chrison_Mathew_Joju_Resume.pdf";
    link.download = "Chrison_Mathew_Joju_Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl my-8 overflow-hidden rounded-3xl bg-[#0A0F24] border border-cyan-500/30 shadow-[0_0_60px_rgba(0,229,255,0.25)] z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#050816]/90 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
                  CHRISON JOJU — RESUME
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  Aspiring SOC Analyst | Penetration Tester
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <GlowingButton
                variant="primary"
                size="sm"
                icon={<Download className="w-3.5 h-3.5" />}
                onClick={handleDownload}
              >
                Download PDF
              </GlowingButton>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto font-sans text-slate-200 leading-relaxed">
            
            {/* Header / Contact Section */}
            <div className="p-6 rounded-2xl bg-[#050816]/80 border border-cyan-500/30 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-cyan-400/60 shadow-[0_0_15px_rgba(0,229,255,0.3)]">
                    <img
                      src="/portrait.png"
                      alt="Chrison Joju"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h1 className="text-3xl font-black text-white font-heading uppercase tracking-tight">
                      CHRISON JOJU
                    </h1>
                    <p className="text-sm font-mono font-bold text-cyan-300 mt-1">
                      Aspiring SOC Analyst | Penetration Tester
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5 text-cyan-400" />}
                    <span>{copied ? "Copied!" : PERSONAL_INFO.email}</span>
                  </button>

                  <a
                    href="tel:8075169589"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>8075169589</span>
                  </a>

                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Kannur, India</span>
                  </span>
                </div>
              </div>

              {/* External Profile Links */}
              <div className="flex flex-wrap gap-4 text-xs font-mono pt-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cyan-300 hover:underline"
                >
                  <GithubIcon className="w-4 h-4 text-cyan-400" />
                  <span>github.com/chrison7</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cyan-300 hover:underline"
                >
                  <LinkedinIcon className="w-4 h-4 text-cyan-400" />
                  <span>linkedin.com/in/chrisonjoju</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Shield className="w-4 h-4" /> Professional Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                Cybersecurity trainee pursuing an Advanced Diploma in Information Security at Offenso Hackers Academy (Kerala Startup Mission-recognized), with hands-on exposure to network security, offensive security, web/mobile penetration testing, malware analysis, and SOC operations. Practices technical skills through structured labs and CTF-style exercises on Hack The Box and TryHackMe, and brings a full-stack development background (PHP/MySQL) that supports secure coding awareness. Seeking an entry-level SOC Analyst or Penetration Tester role to apply hands-on security training in a real-world SOC/red-team environment.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Terminal className="w-4 h-4" /> Technical Skills
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Security Domains:</div>
                  <div className="text-slate-300 font-sans">
                    Network Security Fundamentals, Vulnerability Assessment, SOC Monitoring Basics, Malware Analysis (intro), Web/Mobile App Pentesting (in progress)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Tools & Platforms:</div>
                  <div className="text-slate-300 font-sans">
                    Kali Linux, Nmap, Wireshark, Burp Suite (learning), Hack The Box, TryHackMe
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Programming & Scripting:</div>
                  <div className="text-slate-300 font-sans">
                    Python, Java, C++, PHP, JavaScript, SQL
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Web / Database / Governance:</div>
                  <div className="text-slate-300 font-sans">
                    HTML, CSS, MySQL, CRUD operations, role-based access control | ISO 27001 Governance basics
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Experience
              </h3>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="text-sm font-bold font-heading text-white">Full Stack Web Development Intern</h4>
                    <div className="text-xs font-mono text-cyan-300">Innovate Intern — Remote</div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 w-fit">
                    05/2025 – 07/2025
                  </span>
                </div>

                <ul className="list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-1.5 font-sans leading-relaxed">
                  <li>
                    Developed and launched &quot;InstituteHub,&quot; a full-stack web application for institute activity management, improving operational efficiency and user engagement for staff and students.
                  </li>
                  <li>
                    Designed and implemented frontend and backend components using PHP, MySQL, HTML, CSS, and JavaScript, applying secure coding practices such as input validation and structured queries.
                  </li>
                </ul>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-4 h-4" /> Projects
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {/* Ayurveda AI */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white font-heading">Ayurveda AI (PHP)</h4>
                      <a
                        href="https://github.com/chrison7/ayurveda_ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        github.com/chrison7/ayurveda_ai <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <span className="text-xs font-mono text-slate-400">01/2026 – 03/2026</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 font-sans">
                    <li>Built a web-based recommendation system using PHP, MySQL, HTML, CSS, and JavaScript.</li>
                    <li>Implemented backend logic, CRUD operations, and form validation to ensure reliable, secure data handling.</li>
                  </ul>
                </div>

                {/* Hospital Management System */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white font-heading">Hospital Management System (PHP)</h4>
                      <a
                        href="https://github.com/chrison7/Hospital-Management-System"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        github.com/chrison7/Hospital-Management-System <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <span className="text-xs font-mono text-slate-400">10/2025 – 03/2026</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 font-sans">
                    <li>Developed a system to manage patient, doctor, and appointment records with secure login authentication and role-based access control.</li>
                    <li>Performed CRUD operations and structured relational database design using PHP and MySQL, reducing data redundancy.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Cybersecurity Practice & Labs */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Shield className="w-4 h-4" /> Cybersecurity Practice & Labs
              </h3>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300 font-sans">
                <ul className="list-disc list-inside space-y-1.5">
                  <li>Actively solving machines and rooms on Hack The Box and TryHackMe to build practical skills in enumeration, exploitation, and privilege escalation.</li>
                  <li>Performing network scanning and traffic analysis exercises using Nmap and Wireshark in a home Kali Linux lab environment.</li>
                </ul>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold text-white font-heading">Advanced Diploma in Information Security</h4>
                      <div className="text-xs font-mono text-cyan-300">Offenso Hackers Academy, Kochi</div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">2026 – Present</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    14-module program covering foundational IT, offensive security, web/network/mobile pentesting, malware analysis, AI security, governance (ISO 27001), and SOC operations. Capstone includes an internship, CTF component, and global certification track.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold text-white font-heading">BSc Computer Science and Mathematics</h4>
                      <div className="text-xs font-mono text-cyan-300">Kristu Jayanti College, Bangalore</div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">07/2023 – 05/2026</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    Core coursework: Data Structures, Algorithms, Operating Systems, Database Management. Programming proficiency in Python, Java, and C++.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Certifications */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Award className="w-4 h-4" /> Certifications
                </h3>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs font-sans text-slate-300">
                  <div>• <strong>Introduction to Cybersecurity</strong> — Cisco Networking Academy (07/2026)</div>
                  <div>• <strong>Introduction to AI</strong> — Google, via Coursera (04/2026)</div>
                  <div>• <strong>Full Stack Web Development</strong> — Innovate (05/2025 – 07/2025)</div>
                  <div>• <strong>Introduction to SQL</strong> — SAP (08/2025)</div>
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Languages
                </h3>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3 text-xs font-mono text-slate-200">
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800">English</span>
                  <span className="px-3 py-1.5 rounded-lg bg-purple-950 text-purple-300 border border-purple-800">Malayalam</span>
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800">Hindi</span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Bar */}
          <div className="px-6 py-4 bg-[#050816]/90 border-t border-slate-800 flex items-center justify-between shrink-0 text-xs font-mono text-slate-400">
            <span>Chrison Joju Official Resume</span>
            <GlowingButton variant="primary" size="sm" onClick={handleDownload} icon={<Download className="w-3.5 h-3.5" />}>
              Download Official PDF
            </GlowingButton>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
