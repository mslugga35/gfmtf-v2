import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Cloudflare Pages serves the static out/ folder; without this the Pages build published nothing (404)
};

export default nextConfig;
