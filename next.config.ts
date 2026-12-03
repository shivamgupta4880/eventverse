import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build -> plain HTML/JS/CSS in out/, with relative
// asset paths so the folder can be hosted from any sub-path.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport ? { output: "export", assetPrefix: "./", images: { unoptimized: true } } : {}),
  // Tree-shake the big icon and 3D helper packages so only what we use ships.
  experimental: {
    optimizePackageImports: ["lucide-react", "@react-three/drei"],
  },
};

export default nextConfig;
