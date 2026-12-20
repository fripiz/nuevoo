import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/fidelityapp";
import { FEATURES, SHOW_CART, SITE_URL } from "@/lib/site";

// Pages publiques selon les fonctionnalités activées + une page par produit.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "",
    ...(FEATURES.produits ? ["/produits"] : []),
    ...(FEATURES.actualites ? ["/actualites"] : []),
    ...(FEATURES.agenda ? ["/agenda"] : []),
    "/a-propos",
    "/contact",
    "/mentions-legales",
    ...(SHOW_CART ? ["/conditions-generales-de-vente"] : []),
    "/politique-de-confidentialite",
    "/politique-de-cookies",
  ];
  const products = FEATURES.produits ? await getProducts() : [];
  const now = new Date();
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now })),
    ...products.map((product) => ({ url: `${SITE_URL}/produits/${product.slug}`, lastModified: now })),
  ];
}
