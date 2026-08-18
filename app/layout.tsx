import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-terminal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KARTIK SURU — PLAYER ONE",
  description:
    "Frontend engineer & design-engineer in Magdeburg, Germany. Interactive UIs, 3D web experiences, and things that feel as good as they look. Insert coin to continue.",
  keywords: ["Kartik Suru", "frontend engineer", "portfolio", "Three.js", "Next.js", "creative developer"],
  openGraph: {
    title: "KARTIK SURU — PLAYER ONE",
    description: "A playable portfolio. Scroll to start.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable}`}>
      <body>{children}</body>
    </html>
  );
}
