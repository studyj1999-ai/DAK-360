import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ServiceWorkerRegister from "@/components/dakos/ServiceWorkerRegister";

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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://dak-360.vercel.app"),
  title: "DAK 360 — Postal Knowledge, Services & Learning",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/dak360-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/dak360-icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dak-360.vercel.app",
    siteName: "DAK 360",
    title: "DAK 360 — Postal Knowledge, Services & Learning",
    description:
      "Unified India Post Knowledge Platform — Official Postal Academy, Counter Tariffs, POSB Schemes, PLI/RPLI Calculators, and Directorate Circulars.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DAK 360 — India Post Knowledge Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DAK 360 — Postal Knowledge, Services & Learning",
    description:
      "Unified India Post Knowledge Platform — Official Postal Academy, Counter Tariffs, POSB Schemes, and Circular Intelligence.",
    images: ["/og-image.png"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "DAK 360",
  },
  description:
    "Postal Knowledge, Services & Learning. Unified platform for postal aspirants, employees, trainers, administrators, and knowledge managers. AI-powered knowledge engine, exam intelligence, learning suite, circular intelligence, analytics, calculators, and knowledge graph.",
  keywords: [
    "DAK 360",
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
  // Browser tab icon (PNG favicon — supported by every modern browser) and the
  // iOS home-screen icon: Safari ignores manifest icons and reads
  // apple-touch-icon instead — without this, iPhone users get a screenshot
  // tile instead of the DAK 360 post mark.
};

export const viewport: Viewport = {
  themeColor: "#dc2626",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint — no flash of the wrong mode */}
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=localStorage.getItem('dakos-theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();",
          }}
        />
      </head>
      <body
                className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
