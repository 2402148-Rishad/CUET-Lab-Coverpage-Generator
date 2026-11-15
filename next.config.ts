import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set STATIC_EXPORT=1 for static hosts (e.g. Cloudflare Pages); Vercel builds normally.
  ...(process.env.STATIC_EXPORT ? { output: "export" as const } : {}),
};

export default nextConfig;
