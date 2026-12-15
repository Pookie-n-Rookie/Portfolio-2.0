import type { Metadata, Viewport } from "next";
import { Anton, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

const TITLE = "Swarnendu Banerjee — Software Engineer";
const DESC =
  "Software engineer for the job that needs doing: full-stack, data science, ML/AIOps/MLOps, AI agents and low-latency systems. B.E. IT at Jadavpur University, former SWE intern at PayPal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  authors: [{ name: "Swarnendu Banerjee" }],
  openGraph: { title: TITLE, description: DESC, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${jakarta.variable} ${mono.variable}`}>
      <body>
        <LenisProvider>{children}</LenisProvider>
        <CustomCursor />
      </body>
    </html>
  );
}
