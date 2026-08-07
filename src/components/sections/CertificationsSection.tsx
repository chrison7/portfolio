"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, ExternalLink, CheckCircle2, Terminal } from "lucide-react";
import { CERTIFICATIONS, Certification } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<Award className="w-3.5 h-3.5" />}>
            Verified Credentials
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Certifications & <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Badges</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Industry-recognized credentials from Microsoft, Cisco, Google, Oracle, TryHackMe, and Hack The Box.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <GlassCard
              key={cert.id}
              glowColor="cyan"
              className="p-6 space-y-5 flex flex-col justify-between group hover:border-cyan-400/60"
            >
              <div className="space-y-4">
                {/* Header Icon + Issuer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white font-mono shadow-md"
                      style={{ backgroundColor: `${cert.color}20`, border: `1px solid ${cert.color}60` }}
                    >
                      <ShieldCheck className="w-5 h-5" style={{ color: cert.color }} />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                        {cert.issuer}
                      </span>
                      <div className="text-[10px] font-mono text-slate-500">Verified Badge</div>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                    {cert.issueDate}
                  </span>
                </div>

                {/* Certificate Name */}
                <h3 className="text-base font-bold font-heading text-white group-hover:text-cyan-300 transition-colors">
                  {cert.name}
                </h3>

                {/* Credential ID */}
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">ID:</span>
                  <span className="text-cyan-300 font-bold">{cert.credentialId}</span>
                </div>
              </div>

              {/* Verify Link */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Authenticated
                </span>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
}
