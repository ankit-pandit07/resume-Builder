import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
   url: process.env.url, // no NEXT_PUBLIC_ means server-side only
  },
};

export default nextConfig;
