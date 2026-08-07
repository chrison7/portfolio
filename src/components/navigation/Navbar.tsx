"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, FileText, Sparkles, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlowingButton } from "@/components/ui/GlowingButton";

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenResumeModal?: () => void;
  activeSection?: string;
}

export function Navbar({ onOpenCommandPalette, onOpenResumeModal, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certificates" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050816]/80 backdrop-blur-xl border-b border-cyan-500/15 shadow-[0_10px_30px_rgba(5,8,22,0.8)] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] shadow-[0_0_15px_rgba(0,229,255,0.4)] group-hover:shadow-[0_0_25px_rgba(0,229,255,0.7)] transition-all duration-300">
              <div className="w-full h-full bg-[#0A0F24] rounded-[11px] flex items-center justify-center font-mono font-black text-sm text-white tracking-tighter">
                {PERSONAL_INFO.initials}
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400"></span>
              </span>
            </div>
            <div className="text-left hidden sm:block">
              <div className="font-heading font-bold text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Chrison Mathew Joju
              </div>
              <div className="text-[10px] font-mono text-cyan-400 tracking-wider flex items-center gap-1">
                <Terminal className="w-2.5 h-2.5" /> SOC & Security Specialist
              </div>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0A0F24]/80 backdrop-blur-lg border border-cyan-500/20 px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.4)]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-mono tracking-wide rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-cyan-300 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-cyan-500/15 border border-cyan-400/40 rounded-full -z-10 shadow-[0_0_10px_rgba(0,229,255,0.3)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Command Palette Trigger */}
            <button
              onClick={() => onOpenCommandPalette?.()}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,229,255,0.25)] transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-400 rounded border border-slate-700">
                ⌘K
              </kbd>
            </button>

            {/* Download Resume Button */}
            <GlowingButton
              variant="primary"
              size="sm"
              icon={<FileText className="w-3.5 h-3.5" />}
              onClick={() => (onOpenResumeModal ? onOpenResumeModal() : window.open("/Chrison_Mathew_Joju_Resume.pdf", "_blank"))}
              className="hidden sm:inline-flex"
            >
              Resume
            </GlowingButton>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white sm:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-[#0A0F24]/95 border-b border-cyan-500/30 backdrop-blur-2xl overflow-hidden px-4 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-sm font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 text-left transition-all"
                >
                  <span>{link.label}</span>
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 opacity-60" />
                </button>
              ))}

              <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
                <GlowingButton
                  variant="primary"
                  size="md"
                  icon={<FileText className="w-4 h-4" />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenResumeModal) {
                      onOpenResumeModal();
                    } else {
                      window.open("/Chrison_Mathew_Joju_Resume.pdf", "_blank");
                    }
                  }}
                  className="w-full"
                >
                  Download Resume
                </GlowingButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
