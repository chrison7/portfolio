import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuroraBackground } from "@/components/background/AuroraBackground";
import { FloatingParticles } from "@/components/background/FloatingParticles";
import { CustomCursor } from "@/components/background/CustomCursor";
import { FloatingProgress } from "@/components/navigation/FloatingProgress";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Chrison Mathew Joju | Cybersecurity Portfolio",
  description: "Portfolio of Chrison Mathew Joju showcasing Cybersecurity, Full Stack Development, AI Security, SOC, Penetration Testing, Certifications, Projects, and Technical Skills.",
  keywords: [
    "Chrison Mathew Joju",
    "Cybersecurity Portfolio",
    "SOC Analyst",
    "Penetration Tester",
    "Full Stack Development",
    "AI Security",
    "CyberX (Friday)",
    "Hack The Box",
    "TryHackMe"
  ],
  authors: [{ name: "Chrison Mathew Joju" }],
  openGraph: {
    title: "Chrison Mathew Joju | Cybersecurity Portfolio",
    description: "Portfolio of Chrison Mathew Joju showcasing Cybersecurity, Full Stack Development, AI Security, SOC, Penetration Testing, Certifications, Projects, and Technical Skills.",
    url: "https://chrisonjoju.dev",
    siteName: "Chrison Mathew Joju Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chrison Mathew Joju | Cybersecurity Portfolio",
    description: "Portfolio of Chrison Mathew Joju showcasing Cybersecurity, Full Stack Development, AI Security, SOC, Penetration Testing, Certifications, Projects, and Technical Skills.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Chrison Mathew Joju",
    "jobTitle": "Aspiring SOC Analyst | Penetration Tester | Full-Stack Developer",
    "url": "https://chrisonjoju.dev",
    "sameAs": [
      "https://github.com/chrison7",
      "https://linkedin.com/in/chrisonjoju",
      "https://www.instagram.com/x_hris.7"
    ],
    "knowsAbout": [
      "Cybersecurity",
      "SOC Operations",
      "Penetration Testing",
      "AI Security",
      "Full-Stack Web Development",
      "Python",
      "PHP",
      "Next.js"
    ]
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#050816] text-white min-h-screen relative font-sans selection:bg-cyan-500/30 selection:text-cyan-300 antialiased">
        <AuroraBackground />
        <FloatingParticles />
        <CustomCursor />
        <FloatingProgress />
        {children}
      </body>
    </html>
  );
}
