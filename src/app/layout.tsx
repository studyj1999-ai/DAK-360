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
  title: "DAK 360 — Postal Knowledge & Learning",
  description:
    "Exam prep, verified Nov 2026 postal rates, small savings, IPPB, PLI/RPLI and every India Post product — study manuals, calculators, PYQ drills and DAK AI. Free for aspirants and counter staff.",
  keywords: [
    "India Post",
    "postal exam",
    "MTS",
    "Postman",
    "Mail Guard",
    "GDS",
    "PA SA",
    "postage rates",
    "Speed Post",
    "small savings",
    "IPPB",
    "PLI RPLI",
    "postal study material",
    "DAK 360",
  ],
  authors: [{ name: "DAK 360" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "DAK 360 — Postal Knowledge & Learning",
    description:
      "Verified Nov 2026 rates, 14 study manuals, 16 calculators, 50 PYQ drills and DAK AI — the complete India Post study companion.",
    siteName: "DAK 360",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DAK 360 — Postal Knowledge & Learning",
    description:
      "Verified Nov 2026 rates, study manuals, calculators, PYQ drills and DAK AI — free for postal aspirants and counter staff.",
  },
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
