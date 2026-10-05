import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The scroll-driven About page used to be previewed at /about-new.
    // "Our Business" is a menu only (no page of its own).
    return [
      { source: "/about-new", destination: "/about", permanent: false },
      { source: "/our-business", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
