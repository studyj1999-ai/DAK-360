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
  title: "DAK Platform — India Post Exam Preparation Hub",
  description:
    "Comprehensive exam preparation platform for India Post employees. Covers GDS to MTS, Postman, Mail Guard, Postal Assistant, Inspector of Posts (IP), and ASP exams with manuals, mock tests, flashcards, PYQs, and AI study assistant.",
  keywords: [
    "India Post",
    "DAK Platform",
    "Postal Exam",
    "GDS to MTS",
    "Postman Exam",
    "Mail Guard",
    "Postal Assistant",
    "Inspector of Posts",
    "ASP Exam",
    "PO Guide",
    "Postal Manual",
  ],
  authors: [{ name: "DAK Platform Team" }],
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
