import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdfkit loads its standard fonts from its own package folder at runtime,
  // so it must stay in node_modules instead of being bundled.
  serverExternalPackages: ["pdfkit"],
  // Offer letter fonts, logo and signature are read from disk when the PDF is built.
  outputFileTracingIncludes: {
    "/api/admin/people/[id]/offer-letter": ["./modules/people/assets/**/*"],
    "/api/verify/[token]/certificate": ["./modules/people/assets/**/*"],
  },
};
export default nextConfig;
