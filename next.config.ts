import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/api/inquiries",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
    ];
  },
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
