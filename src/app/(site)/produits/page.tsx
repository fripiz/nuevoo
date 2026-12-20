import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { getProducts, type Product } from "@/lib/fidelityapp";
import { slugify } from "@/lib/slug";
import { HEALTH_WARNING, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  // À personnaliser : « Pains, viennoiseries et pâtisseries » plutôt que « Nos produits ».
  title: "La sélection : maison, animaux, bien-être, cuisine",
  description: `Toute la sélection ${SITE_NAME} : objets pratiques pour la maison, les animaux, le bien-être et la cuisine. Livraison suivie.`,
  alternates: { canonical: "/produits" },
};

const OTHER_CATEGORY = "Autres";

// Regroupe par catégorie dans l'ordre d'apparition de l'API, « Autres » en dernier.
function groupByCategory(products: Product[]) {
  const groups = new Map<string, Product[]>();
  const others: Product[] = [];
  for (const product of products) {
    const category = product.category?.trim();
    if (!category) {
      others.push(product);
      continue;
    }
    groups.set(category, [...(groups.get(category) ?? []), product]);
  }
  const result = [...groups].map(([name, items]) => ({ name, items }));
  if (others.length > 0) result.push({ name: OTHER_CATEGORY, items: others });

  // Ancre de chaque groupe (cible des sous-rubriques du menu), unique sur la page.
  const usedIds = new Set<string>();
  return result.map((group, index) => {
    const base = slugify(group.name) || `categorie-${index + 1}`;
    let id = base;
    for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
    usedIds.add(id);
    return { ...group, id };
  });
}

export default async function ProductsPage() {
  const groups = groupByCategory(await getProducts());

  return (
    <section className="section tone-brown-light page">
      <div className="container">
        <p className="eyebrow">La sélection</p>
        <h1 className="page__title">Toutes nos trouvailles</h1>

        {groups.length > 0 ? (
          groups.map((group) => (
            <section key={group.id} className="product-group" aria-labelledby={group.id}>
              <h2 id={group.id} className="product-group__title">
                {group.name}
              </h2>
              <ul className="product-grid">
                {group.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            </section>
          ))
        ) : (
          <p className="empty">Nos produits seront bientôt présentés ici.</p>
        )}

        {HEALTH_WARNING && <p className="health-warning">{HEALTH_WARNING}</p>}
      </div>
    </section>
  );
}
