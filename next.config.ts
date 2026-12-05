
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/static-webpage",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
