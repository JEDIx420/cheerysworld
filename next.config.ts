import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/cheery-caricature",
        destination: "/cheery-fic",
      },
    ];
  },
};

export default nextConfig;
