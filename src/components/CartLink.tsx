"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartLink() {
  const { count, ready } = useCart();
  const label = count > 0 ? `Mon panier, ${count} article${count > 1 ? "s" : ""}` : "Mon panier";
  return (
    <Link href="/panier" className="icon-link cart-link" aria-label={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h14l-1.2 12H6.2z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {ready && count > 0 && (
        <span className="cart-link__count" aria-hidden="true">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
