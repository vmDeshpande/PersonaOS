import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@personaos/shared", "@personaos/types", "@personaos/ui"]
};

export default nextConfig;
