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
  title: "Chrison Mathew Joju — Cybersecurity Enthusiast & Full-Stack Developer",
  description: "Portfolio of Chrison Mathew Joju. B.Sc. Mathematics & Computer Science student building CyberX (Friday) cybersecurity toolkit, SOC Analyst & Penetration Tester, Full Stack Developer.",
  keywords: [
    "Chrison Mathew Joju",
    "Cybersecurity Enthusiast",
    "Full-Stack Developer",
    "SOC Analyst",
    "Penetration Tester",
    "CyberX (Friday)",
    "Ethical Hacking",
    "Next.js 15 Portfolio",
    "Python Developer"
  ],
  authors: [{ name: "Chrison Mathew Joju" }],
  openGraph: {
    title: "Chrison Mathew Joju — Cybersecurity & Web Development Portfolio",
    description: "Building intelligent systems, secure applications, cybersecurity toolkits, and modern web solutions.",
    url: "https://chrisonjoju.dev",
    siteName: "Chrison Mathew Joju Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chrison Mathew Joju — Cybersecurity Enthusiast & Full-Stack Developer",
    description: "Building CyberX (Friday) Cybersecurity Toolkit & Advanced Security Solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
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
