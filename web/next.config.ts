import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The scroll-driven About page used to be previewed at /about-new.
    return [{ source: "/about-new", destination: "/about", permanent: false }];
  },
};

export default nextConfig;
