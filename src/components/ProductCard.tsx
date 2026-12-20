import Image from "next/image";
import { skipOptimization } from "@/lib/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { PhotoFallback } from "@/components/PhotoFallback";
import { formatPrice, unitPriceLabel, type Product } from "@/lib/fidelityapp";
import { SHOW_CART } from "@/lib/site";

// Prix unitaire sur la carte : celui du produit, ou de sa variante unique / la moins chère.
function cardUnitLabel(product: Product): string | null {
  const variants = product.variants ?? [];
  if (variants.length === 0) return unitPriceLabel(product.price, product.unitPrice);
  const cheapest = variants.find((v) => v.price === product.price && v.available) ?? variants.find((v) => v.price === product.price);
  return cheapest ? unitPriceLabel(cheapest.price, cheapest.unitPrice) : null;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="product-card">
      <Link href={`/produits/${product.slug}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
        {product.imageUrl ? (
          <Image src={product.imageUrl} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" unoptimized={skipOptimization(product.imageUrl)} />
        ) : (
          <PhotoFallback />
        )}
      </Link>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <Link href={`/produits/${product.slug}`}>{product.name}</Link>
        </h3>
        {product.description && <p className="product-card__text product-card__text--clamp">{product.description}</p>}
        {product.price !== null && (
          <p className="product-card__price">
            {(product.variants?.length ?? 0) > 1 ? "dès " : ""}
            {formatPrice(product.price)}
            {cardUnitLabel(product) && <span className="unit-price"> {cardUnitLabel(product)}</span>}
          </p>
        )}
        {SHOW_CART && product.price !== null && (
          <AddToCartButton
            productId={product.id}
            name={product.name}
            price={product.price}
            unitPrice={product.unitPrice ?? null}
            imageUrl={product.imageUrl}
            variants={product.variants}
          />
        )}
      </div>
    </li>
  );
}
