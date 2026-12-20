"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, unitPriceLabel, type ProductVariant } from "@/lib/fidelityapp";

type Props = {
  productId: string;
  name: string;
  price: number;
  unitPrice?: number | null;
  imageUrl: string | null;
  variants: ProductVariant[];
  canOrder: boolean;
};

const MAX_QTY = 99;

// Choix du format et de la quantité sur la page produit.
// Sans panier ouvert (canOrder = false), on montre les formats et les prix seulement.
export function ProductBuy({ productId, name, price, unitPrice: productUnitPrice = null, imageUrl, variants, canOrder }: Props) {
  const { add } = useCart();
  const options = variants.filter((v) => v.available);
  const [variantId, setVariantId] = useState(options[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = options.find((v) => v.id === variantId);
  // Prix d'un article (format choisi) et, à titre indicatif, son prix unitaire (carton, box…)
  const itemPrice = variant ? variant.price : price;
  const itemUnitLabel = unitPriceLabel(itemPrice, variant ? variant.unitPrice : productUnitPrice);
  const soldOut = variants.length > 0 && options.length === 0;

  function handleAdd() {
    add(
      {
        id: variant ? `${productId}::${variant.id}` : productId,
        productId,
        variantId: variant?.id,
        name: variant ? `${name} — ${variant.label}` : name,
        price: itemPrice,
        unitPrice: variant ? variant.unitPrice ?? null : productUnitPrice,
        imageUrl,
      },
      quantity,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="product-buy">
      {variants.length > 0 && (
        <fieldset className="product-buy__variants">
          <legend>Format</legend>
          {variants.map((v) => (
            <label key={v.id} className={`variant-pill${v.available ? "" : " variant-pill--off"}`}>
              <input
                type="radio"
                name="variant"
                value={v.id}
                checked={variantId === v.id}
                disabled={!v.available}
                onChange={() => setVariantId(v.id)}
              />
              <span className="variant-pill__label">{v.label}</span>
              <span className="variant-pill__price">
                {v.available ? formatPrice(v.price) : "Épuisé"}
                {v.available && unitPriceLabel(v.price, v.unitPrice) && (
                  <span className="unit-price unit-price--block">{unitPriceLabel(v.price, v.unitPrice)}</span>
                )}
              </span>
            </label>
          ))}
        </fieldset>
      )}

      <p className="product-buy__price">
        {formatPrice(itemPrice * (canOrder ? quantity : 1))}
        {itemUnitLabel && <span className="unit-price"> {itemUnitLabel}</span>}
      </p>

      {soldOut ? (
        <p className="product-buy__note">Indisponible pour le moment.</p>
      ) : canOrder ? (
        <div className="product-buy__actions">
          <div className="qty" role="group" aria-label="Quantité">
            <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Retirer un">
              −
            </button>
            <input
              type="number"
              min={1}
              max={MAX_QTY}
              value={quantity}
              aria-label="Quantité"
              onChange={(e) => setQuantity(Math.min(MAX_QTY, Math.max(1, Number(e.target.value) || 1)))}
            />
            <button type="button" onClick={() => setQuantity((q) => Math.min(MAX_QTY, q + 1))} aria-label="Ajouter un">
              +
            </button>
          </div>
          <button type="button" className="btn product-buy__add" onClick={handleAdd}>
            {added ? "Ajouté au panier ✓" : "Ajouter au panier"}
          </button>
          {added && (
            <Link href="/panier" className="product-buy__cart-link">
              Voir le panier
            </Link>
          )}
        </div>
      ) : (
        <p className="product-buy__note">
          Disponible sur place. <Link href="/contact">Nous contacter</Link>
        </p>
      )}
    </div>
  );
}
