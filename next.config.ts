import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["*.space-z.ai"],
  async rewrites() {
    const pythonBackendUrl = process.env.PYTHON_BACKEND_URL;
    if (!pythonBackendUrl) return [];
    return [
      {
        source: "/api/v1/:path*",
        destination: `${pythonBackendUrl}/api/v1/:path*`,
      },
      {
        source: "/backend-health",
        destination: `${pythonBackendUrl}/health`,
      },
    ];
  },
};

export default nextConfig;
