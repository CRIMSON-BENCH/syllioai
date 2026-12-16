import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/marketplace",
        destination: "/tutors",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
