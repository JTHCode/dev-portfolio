import type { Metadata, Viewport } from "next";
import { IM_Fell_English, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const fell = IM_Fell_English({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-fell" });
const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  title: "Josh Hurlburt, full-stack developer",
  description: "Whole web apps and custom tools, from first sketch to shipped. React, TypeScript, Python, C++, SQL. Open for work.",
};

export const viewport: Viewport = { themeColor: "#173528" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fell.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
