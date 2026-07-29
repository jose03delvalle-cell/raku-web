import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/astrologia",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
