import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The scroll-driven About page used to be previewed at /about-new.
    // "Our Business" and "Facilities" are menus only (no page of their own).
    return [
      { source: "/about-new", destination: "/about", permanent: false },
      { source: "/our-business", destination: "/", permanent: false },
      { source: "/facilities/samail-2027", destination: "/facilities/samail-steel", permanent: true },
      { source: "/facilities", destination: "/facilities/sohar", permanent: false },
    ];
  },
};

export default nextConfig;
