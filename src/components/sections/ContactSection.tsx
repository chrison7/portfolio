"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, MapPin, Sparkles, User, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Badge } from "@/components/ui/Badge";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSent(false), 4000);
    }, 1200);
  };

  const socialLinks = [
    { name: "GitHub", icon: GithubIcon, url: PERSONAL_INFO.github, color: "cyan" },
    { name: "LinkedIn", icon: LinkedinIcon, url: PERSONAL_INFO.linkedin, color: "purple" },
    { name: "Instagram", icon: InstagramIcon, url: PERSONAL_INFO.instagram, color: "emerald" },
    { name: "Email", icon: Mail, url: `mailto:${PERSONAL_INFO.email}`, color: "amber" },
  ];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<Mail className="w-3.5 h-3.5" />}>
            Get In Touch
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Let&apos;s Connect & <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Collaborate</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Open for SOC Analyst roles, Penetration Tester internships, AI Security opportunities, and security consultations.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard glowColor="mixed" className="p-8 space-y-6">
              <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-cyan-400" /> Contact Channels
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed font-sans">
                Whether you have an inquiry about <strong className="text-cyan-300">CyberX (Friday)</strong>, security research, or potential career opportunities, feel free to reach out.
              </p>

              {/* Currently Open For Availability */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-2">
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Currently Open For
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span> Internships
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span> Freelance
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span> Collaboration
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span> Open Source
                  </div>
                </div>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Direct Email</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs sm:text-sm font-mono font-bold text-cyan-300 hover:underline">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Location Base</div>
                    <div className="text-xs sm:text-sm font-mono font-bold text-white">
                      {PERSONAL_INFO.location} • Remote Global
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-800">
                <div className="text-xs font-mono text-slate-400 mb-3">Connect on Social Platforms:</div>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, idx) => {
                    const IconComp = social.icon;
                    return (
                      <a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all font-mono text-xs cursor-pointer group"
                      >
                        <IconComp className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span>{social.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Glassmorphism Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard glowColor="cyan" className="p-8 space-y-6 border-cyan-500/30">
              <div className="space-y-1">
                <h3 className="text-xl font-bold font-heading text-white">Send a Direct Message</h3>
                <p className="text-xs font-mono text-cyan-400">Encrypted Transmission Channel</p>
              </div>

              {isSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-cyan-950/40 border border-cyan-500/50 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="text-lg font-bold font-heading text-white">Message Transmitted!</h4>
                  <p className="text-xs font-mono text-cyan-300">
                    Thank you for reaching out, {formData.name || "friend"}. I will respond shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-cyan-400" /> Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" /> Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Message Payload
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, security inquiry, or collaboration idea..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <GlowingButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    icon={isSubmitting ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    className="w-full"
                  >
                    {isSubmitting ? "Transmitting Message..." : "Transmit Message"}
                  </GlowingButton>
                </form>
              )}
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
