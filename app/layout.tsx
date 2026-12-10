import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Anybody, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://joshhurlburt.com"),
  title: "Josh Hurlburt, full-stack developer",
  description: "Whole web apps and custom tools, from first sketch to shipped. React, TypeScript, Python, C++, SQL. Open for work.",
};

export const viewport: Viewport = { themeColor: "#2433c4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
