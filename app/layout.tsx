import type { Metadata } from "next";
import { Manrope, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono-var",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swarnendu Banerjee — AI Systems & Infrastructure Engineer",
  description:
    "AI Systems & Distributed Infrastructure Engineer. B.E. IT, Jadavpur University. Former SWE Intern @ PayPal. Builds autonomous AI agents, multi-agent systems, and production-grade distributed infrastructure.",
  keywords: [
    "Swarnendu Banerjee",
    "software engineer",
    "AI systems",
    "MCP",
    "PayPal",
    "Jadavpur University",
    "agentic AI",
    "LLMOps",
  ],
  authors: [{ name: "Swarnendu Banerjee" }],
  openGraph: {
    title: "Swarnendu Banerjee — AI Systems Engineer",
    description: "AI Systems & Distributed Infrastructure Engineer.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
