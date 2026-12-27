import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The interactive demo is a prebuilt static site in public/demo.
  async rewrites() {
    return [
      { source: "/demo", destination: "/demo/index.html" },
      { source: "/demo/:path*", destination: "/demo/:path*/index.html" },
    ];
  },
};

export default nextConfig;
