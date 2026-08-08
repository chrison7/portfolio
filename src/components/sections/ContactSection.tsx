"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle, MapPin, Sparkles, User, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Badge } from "@/components/ui/Badge";

const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "mppaqrze";
const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_FORM_ID}`;

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [gotcha, setGotcha] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const [touched, setTouched] = useState({ name: false, email: false, message: false });

  const isNameInvalid = touched.name && formData.name.trim() === "";
  const isEmailInvalid = touched.email && (!formData.email.includes("@") || formData.email.trim() === "");
  const isMessageInvalid = touched.message && (formData.message.trim().length < 10 || formData.message.trim() === "");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    // Honeypot spam check: if filled, pretend success without submitting
    if (gotcha) {
      setSubmissionStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
      return;
    }

    setTouched({ name: true, email: true, message: true });

    if (!formData.name.trim() || !formData.email.trim() || formData.message.trim().length < 10) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus("idle");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setSubmissionStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTouched({ name: false, email: false, message: false });
      } else {
        setSubmissionStatus("error");
      }
    } catch {
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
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
                <p className="text-xs font-mono text-cyan-400">Secure Contact Channel</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot Spam Protection Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-gotcha">Do not fill this out</label>
                  <input
                    type="text"
                    id="contact-gotcha"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={gotcha}
                    onChange={(e) => setGotcha(e.target.value)}
                    style={{ display: "none" }}
                  />
                </div>

                {/* Animated Status Notifications */}
                <AnimatePresence mode="wait">
                  {submissionStatus === "success" && (
                    <motion.div
                      key="success-message"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs sm:text-sm font-mono flex items-start gap-3 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      role="status"
                      aria-live="polite"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-emerald-200">
                          Message transmitted successfully. I&apos;ll get back to you soon.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {submissionStatus === "error" && (
                    <motion.div
                      key="error-message"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-300 text-xs sm:text-sm font-mono flex items-start gap-3 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
                      role="alert"
                      aria-live="assertive"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-rose-200">
                          Transmission failed. Please try again or contact me directly at{" "}
                          <a href={`mailto:${PERSONAL_INFO.email}`} className="underline hover:text-white font-bold">
                            {PERSONAL_INFO.email}
                          </a>
                          .
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Name Input */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-xs font-mono text-slate-300 flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-cyan-400" /> Your Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (submissionStatus !== "idle") setSubmissionStatus("idle");
                    }}
                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                    aria-invalid={isNameInvalid ? "true" : "false"}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                      isNameInvalid ? "border-rose-500 focus:border-rose-400 focus:ring-rose-400" : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                    } text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:ring-1 transition-all`}
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-xs font-mono text-slate-300 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" /> Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (submissionStatus !== "idle") setSubmissionStatus("idle");
                    }}
                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                    aria-invalid={isEmailInvalid ? "true" : "false"}
                    placeholder="e.g. alex@company.com"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                      isEmailInvalid ? "border-rose-500 focus:border-rose-400 focus:ring-rose-400" : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                    } text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:ring-1 transition-all`}
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-mono text-slate-300 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Message Payload
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    rows={5}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (submissionStatus !== "idle") setSubmissionStatus("idle");
                    }}
                    onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                    aria-invalid={isMessageInvalid ? "true" : "false"}
                    placeholder="Describe your project, security inquiry, or collaboration idea..."
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border ${
                      isMessageInvalid ? "border-rose-500 focus:border-rose-400 focus:ring-rose-400" : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                    } text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:ring-1 transition-all resize-none`}
                  />
                </div>

                {/* Submit Button */}
                <GlowingButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  icon={isSubmitting ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  className="w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Transmitting..." : "Transmit Message"}
                </GlowingButton>
              </form>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
