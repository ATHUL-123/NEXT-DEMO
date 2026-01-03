import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental : {
     turbopackFileSystemCacheForDev : true
  },
  reactStrictMode : false
};

export default nextConfig;
