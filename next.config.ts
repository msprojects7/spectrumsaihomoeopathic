import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  ...(process.env.VERCEL
    ? {}
    : {
        experimental: {
          turbopackPluginRuntimeStrategy: "forceWorkerThreads" as const,
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/homeopathic-medicine-for-asthma",
        destination: "/services/asthma",
        permanent: true,
      },
      {
        source: "/homeopathy-medicine-for-knee-joint-pain",
        destination: "/services/bones-and-joints",
        permanent: true,
      },
      {
        source: "/homeopathic-treatment-for-hair-fall",
        destination: "/special-treatments/hair-fall",
        permanent: true,
      },
      {
        source: "/dr-d-gopinath",
        destination: "/about#doctors",
        permanent: true,
      },
      {
        source: "/dr-sujatha-gopinath",
        destination: "/about#doctors",
        permanent: true,
      },
      {
        source: "/customer-cabinet",
        destination: "/appointment",
        permanent: true,
      },
      {
        source: "/hair-fall-after-pregnancy-can-homeopathy-help",
        destination: "/blog/hair-fall-after-pregnancy-can-homeopathy-help",
        permanent: true,
      },
      {
        source: "/knee-pain-when-climbing-stairs-homeopathy-can-help-fast",
        destination: "/blog/knee-pain-when-climbing-stairs-homeopathy-can-help-fast",
        permanent: true,
      },
      {
        source: "/homeopathic-treatment-for-hair-fall-causes-remedies-what-to-expect",
        destination: "/blog/homeopathic-treatment-for-hair-fall-causes-remedies-what-to-expect",
        permanent: true,
      },
      {
        source: "/why-choose-homeopathy-for-childhood-asthma-treatment",
        destination: "/blog/why-choose-homeopathy-for-childhood-asthma-treatment",
        permanent: true,
      },
      {
        source: "/homeopathy-treatment-for-hair-loss",
        destination: "/blog/homeopathy-treatment-for-hair-loss",
        permanent: true,
      },
      {
        source: "/homeopathy-treatment-for-knee-joint-pain",
        destination: "/blog/homeopathy-treatment-for-knee-joint-pain",
        permanent: true,
      },
      {
        source: "/homeopathy-treatment-for-asthma",
        destination: "/blog/homeopathy-treatment-for-asthma",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
