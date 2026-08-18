import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — fully compatible with Cloudflare Pages (deploy the /out folder)
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
