import type { NextConfig } from "next";

/**
 * When `CAPACITOR_BUILD=1` the app is emitted as a fully static bundle
 * (`out/`) that Capacitor copies into the native Android/iOS project.
 * On Vercel the regular server build is used instead.
 */
const isMobileBuild = process.env.CAPACITOR_BUILD === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isMobileBuild ? "export" : undefined,
  // The app ships its own pre-rendered assets (icons, splash screens) and never
  // loads remote images, so the Image Optimizer is not required. This also keeps
  // the static Capacitor bundle self-contained.
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  eslint: {
    dirs: ["src"],
  },
};

export default nextConfig;
