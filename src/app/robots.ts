import type { MetadataRoute } from "next";
import { SHOW_DRAFT } from "@/lib/draft";
import { SITE_URL } from "@/lib/site";

// Production : exploration autorisée (sauf panier). Local et previews : tout interdit.
export default function robots(): MetadataRoute.Robots {
  if (SHOW_DRAFT) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/panier"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
