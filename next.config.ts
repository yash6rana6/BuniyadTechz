import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdfkit loads its standard fonts from its own package folder at runtime,
  // so it must stay in node_modules instead of being bundled.
  serverExternalPackages: ["pdfkit"],
};
export default nextConfig;
