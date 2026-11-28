import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swarnendu Banerjee — Software Engineer",
  description:
    "CS undergraduate and aspiring software engineer with interests in Software Engineering, Artificial Intelligence, Machine Learning, Data Structures & Algorithms and Systems Design.",
  keywords: [
    "software engineer",
    "computer science",
    "machine learning",
    "artificial intelligence",
    "full stack developer",
    "algorithms",
    "Swarnendu Banerjee",
  ],
  authors: [{ name: "Swarnendu Banerjee" }],
  openGraph: {
    title: "Swarnendu Banerjee — Software Engineer",
    description:
      "CS undergraduate and aspiring software engineer passionate about building reliable software systems and exploring machine learning.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swarnendu Banerjee — Software Engineer",
    description: "CS undergraduate and aspiring software engineer.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
