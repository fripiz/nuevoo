import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductGallery } from "@/components/ProductGallery";
import { getProductBySlug, getProducts } from "@/lib/fidelityapp";
import { HEALTH_WARNING, SHOW_CART, SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

// Description Google de 120 à 160 caractères : le texte du produit, complété
// quand il est court, coupé proprement quand il est long.
function productDescription(name: string, text: string | null): string {
  const base = (text ?? "").replace(/\s+/g, " ").trim();
  const suffix = `${name} chez ${SITE_NAME}, livraison suivie et paiement sécurisé.`;
  const full = base.length >= 110 ? base : [base, suffix].filter(Boolean).join(" ");
  if (full.length <= 160) return full;
  const cut = full.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Nos produits" };
  const description = productDescription(product.name, product.description);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/produits/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      images: product.images?.length ? product.images : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  // Produit retiré ou ancienne adresse inconnue : retour à la liste plutôt qu'une erreur.
  if (!product) redirect("/produits");

  const variants = product.variants ?? [];
  const available = variants.filter((v) => v.available);
  const prices = (available.length > 0 ? available : variants).map((v) => v.price);

  // Données structurées pour Google (nom, photo, prix).
  const jsonLd =
    product.price !== null
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description ?? undefined,
          image: product.images?.length ? product.images : undefined,
          brand: { "@type": "Brand", name: SITE_NAME },
          offers:
            prices.length > 1
              ? {
                  "@type": "AggregateOffer",
                  priceCurrency: "EUR",
                  lowPrice: Math.min(...prices),
                  highPrice: Math.max(...prices),
                  offerCount: prices.length,
                }
              : {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: prices[0] ?? product.price,
                  availability:
                    variants.length > 0 && available.length === 0
                      ? "https://schema.org/OutOfStock"
                      : "https://schema.org/InStock",
                  url: `${SITE_URL}/produits/${product.slug}`,
                },
        }
      : null;

  return (
    <section className="section tone-brown-light page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Fil d'Ariane">
          <Link href="/produits">Nos produits</Link>
          {product.category && <span aria-hidden="true"> / {product.category}</span>}
        </nav>

        <article className="product-page">
          <ProductGallery
            images={product.images ?? []}
            alt={`${product.name} — ${SITE_NAME}`}
          />

          <div className="product-page__body">
            <h1 className="product-page__title">{product.name}</h1>
            {product.description && (
              <div className="product-page__text">
                {product.description.split(/\n{2,}/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}

            {product.price !== null ? (
              <ProductBuy
                productId={product.id}
                name={product.name}
                price={product.price}
                unitPrice={product.unitPrice ?? null}
                imageUrl={product.imageUrl}
                variants={variants}
                canOrder={SHOW_CART}
              />
            ) : (
              <p className="product-buy__note">
                Prix sur demande. <Link href="/contact">Nous contacter</Link>
              </p>
            )}
          </div>
        </article>

        {HEALTH_WARNING && <p className="health-warning">{HEALTH_WARNING}</p>}
      </div>

      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
    </section>
  );
}
