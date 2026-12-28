import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A demo with sample data used to be here. Its links lead to the product page now.
  async redirects() {
    return [
      {
        source: "/demo/:path*",
        destination: "https://cortiq-landing-eta.vercel.app",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
