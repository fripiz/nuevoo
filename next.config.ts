import type { NextConfig } from "next";
import { site } from "./src/site.config";

// Le site ne peut être affiché dans une iframe que par lui-même et par le
// dashboard FidélityApp (aperçu « Mon site »). Protège contre le clickjacking.
const FRAME_ANCESTORS = "frame-ancestors 'self' https://fidelityapp.fr https://*.fidelityapp.fr";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Environnement Vercel figé au build : le mode brouillon (« à compléter »)
  // n'apparaît jamais en production.
  env: {
    NEXT_PUBLIC_SITE_ENV: process.env.VERCEL_ENV ?? "development",
  },
  // Photos FidélityApp (Supabase) optimisées par Vercel : AVIF/WebP, bonnes tailles, cache 1 mois.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  // Refonte : anciennes adresses → nouvelles pages (301), listées dans site.config.ts.
  async redirects() {
    return site.redirections.map(({ ancienne, nouvelle }) => ({
      source: ancienne,
      destination: nouvelle,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: FRAME_ANCESTORS },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
