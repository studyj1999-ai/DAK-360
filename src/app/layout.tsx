import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const manrope = Manrope({
	variable: "--font-manrope",
	subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
	variable: "--font-space-grotesk",
	subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DAK OS — Postal Intelligence & Learning Operating System",
  description:
    "The Digital Brain of India Post. Unified platform for postal aspirants, employees, trainers, administrators, and knowledge managers. AI-powered knowledge engine, exam intelligence, learning suite, circular intelligence, analytics, calculators, and knowledge graph.",
  keywords: [
    "DAK OS",
    "India Post",
    "Postal Intelligence",
    "Postal Exam",
    "Knowledge Graph",
    "RAG",
    "Postal Manuals",
    "PO Guide",
    "SB Orders",
    "PLI",
    "IPPB",
  ],
  authors: [{ name: "Shankar Jadhav" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
		className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
