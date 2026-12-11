import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Brand moved out of the design system into its own section (Dec 9).
  async redirects() {
    return [
      { source: "/design-system/brand", destination: "/brand/logo", permanent: false },
      { source: "/design-system/brand/in-use", destination: "/brand/in-use", permanent: false },
      // The Actions group of components was renamed Buttons (Dec 10).
      { source: "/design-system/components/actions", destination: "/design-system/components/buttons", permanent: false },
    ]
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
