"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { unitPriceLabel, type ProductVariant } from "@/lib/fidelityapp";

const priceFormat = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

type Props = {
  productId: string;
  name: string;
  price: number;
  unitPrice?: number | null;
  imageUrl: string | null;
  variants?: ProductVariant[];
};

// Bouton « Ajouter au panier », avec choix du format quand le produit en a plusieurs.
export function AddToCartButton({ productId, name, price, unitPrice = null, imageUrl, variants = [] }: Props) {
  const { add } = useCart();
  const options = variants.filter((v) => v.available);
  const [variantId, setVariantId] = useState(options[0]?.id ?? "");
  const [added, setAdded] = useState(false);

  if (variants.length > 0 && options.length === 0) {
    return <p className="product-card__unavailable">Indisponible pour le moment</p>;
  }

  function handleAdd() {
    const variant = options.find((v) => v.id === variantId);
    add({
      id: variant ? `${productId}::${variant.id}` : productId,
      productId,
      variantId: variant?.id,
      name: variant ? `${name} — ${variant.label}` : name,
      price: variant ? variant.price : price,
      unitPrice: variant ? variant.unitPrice ?? null : unitPrice,
      imageUrl,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="product-card__buy">
      {options.length > 0 && (
        <select
          className="product-card__variant"
          aria-label={`Format de ${name}`}
          value={variantId}
          onChange={(e) => setVariantId(e.target.value)}
        >
          {options.map((v) => (
            <option key={v.id} value={v.id}>
              {v.label} — {priceFormat.format(v.price)}
              {unitPriceLabel(v.price, v.unitPrice) ? ` ${unitPriceLabel(v.price, v.unitPrice)}` : ""}
            </option>
          ))}
        </select>
      )}
      <button type="button" className="btn btn--small product-card__add" onClick={handleAdd}>
        {added ? "Ajouté ✓" : "Ajouter au panier"}
      </button>
    </div>
  );
}
