import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Phase 1 URLs → Phase 2 catalogue routes (permanent, keeps old links working). */
  async redirects() {
    return [
      { source: "/products", destination: "/shop", permanent: true },
      { source: "/category/:slug", destination: "/shop/:slug", permanent: true },
      { source: "/offers", destination: "/collections/offers", permanent: true },
      { source: "/search", destination: "/shop", permanent: true },
    ];
  },
};

export default nextConfig;
