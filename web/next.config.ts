import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The shared demo store lives in ../mobile/shared, so the workspace root is the prototype folder.
  turbopack: {
    root: path.join(__dirname, ".."),
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // The exported mobile app is a single page: unknown paths under /mobile load it, real files are served first.
  async rewrites() {
    return { beforeFiles: [], afterFiles: [{ source: "/mobile", destination: "/mobile/index.html" }, { source: "/mobile/:path*", destination: "/mobile/index.html" }], fallback: [] };
  },
};

export default nextConfig;
