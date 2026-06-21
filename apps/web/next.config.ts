import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  transpilePackages: ["@travel-ai/ui", "@travel-ai/utils", "@travel-ai/types"],
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
}

export default nextConfig
