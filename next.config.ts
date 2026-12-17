import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the project root so a stray lockfile in a parent folder
    // doesn't get picked up as the workspace root.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
