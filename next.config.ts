import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.ARTMONIA_BUILD_DIR || ".next",
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/mexfilik-siyaseti", destination: "/privacy-policy", permanent: true },
      { source: "/istifade-sertleri", destination: "/terms", permanent: true },
      { source: "/hesabi-sil", destination: "/delete-account", permanent: true }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mzdcmdvxmonpynssghmw.supabase.co",
        pathname: "/storage/v1/object/public/site-media/**"
      }
    ]
  }
};

export default nextConfig;
