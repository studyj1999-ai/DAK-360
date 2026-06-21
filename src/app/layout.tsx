import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "DAK OS — Postal Intelligence & Learning Operating System",
  description:
    "The Digital Brain of India Post. Unified platform for postal aspirants, employees, trainers, administrators, and knowledge managers. AI-powered knowledge engine, exam intelligence, learning suite, circular intelligence, analytics, calculators, and knowledge graph.",
  keywords: [
    "DAK OS",
    "India Post",
    "Postal Intelligence",
    "Postal Exam",
    "CEPT Mysore",
    "Knowledge Graph",
    "RAG",
    "Postal Manuals",
    "PO Guide",
    "SB Orders",
    "PLI",
    "IPPB",
  ],
  authors: [{ name: "DAK OS Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
