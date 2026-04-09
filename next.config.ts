import type { NextConfig } from "next";
import { resolve } from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: resolve("/Users/benmichals/ClaudeCodeTest/cloudpilot-weather"),
  },
};

export default nextConfig;
