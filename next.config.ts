import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["*.space-z.ai"],
  // Proxy /api/v1/* requests to Render Go backend
  // Vercel handles the proxying at the edge — no CORS issues
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: "https://dak-os-backend.onrender.com/api/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
