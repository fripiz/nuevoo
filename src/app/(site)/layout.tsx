import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/lib/cart";
import { FEATURES } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <p className="annonce">
        <span>Livraison suivie</span>
        <span aria-hidden="true">·</span>
        <span>Paiement sécurisé</span>
        <span aria-hidden="true">·</span>
        <span>14 jours pour changer d&apos;avis</span>
      </p>
      <Header />
      <main>{children}</main>
      <Footer />
      {/* Vente d'alcool : fenêtre « Êtes-vous majeur ? » par-dessus la page (jamais une redirection, sinon Google ne voit rien). */}
      {FEATURES.alcool && <AgeGate />}
    </CartProvider>
  );
}
