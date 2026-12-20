import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartView } from "@/components/CartView";
import { MinorsBanner } from "@/components/MinorsBanner";
import { getShopPayment } from "@/lib/fidelityapp";
import { FEATURES, SHOW_CART } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mon panier",
  robots: { index: false, follow: true },
};

export default async function CartPage() {
  // Page inexistante tant que le panier est masqué (NEXT_PUBLIC_SHOW_CART).
  if (!SHOW_CART) notFound();
  // Modes de paiement proposés (le paiement en ligne apparaît quand Stripe est connecté).
  const payment = await getShopPayment();

  return (
    <>
    <section className="section tone-beige page">
      <div className="container">
        <h1 className="page__title">Mon panier</h1>
        <CartView payment={payment} />
      </div>
    </section>
    {FEATURES.alcool && <MinorsBanner />}
    </>
  );
}
