// Envoi d'une commande click & collect à FidelityApp (appelé depuis le navigateur).
// Deux modes : paiement au retrait (la commande est enregistrée tout de suite) ou
// paiement en ligne (FidelityApp renvoie l'adresse de la page de paiement Stripe ;
// la commande n'est enregistrée qu'une fois le paiement reçu).

import { FIDELITYAPP_API_URL, MERCHANT_ID } from "@/lib/merchant";
import type { CartItem } from "@/lib/cart";


export type OrderCustomer = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
  website: string; // champ piège
  adultConfirmed: boolean;
};

/** Adresse de livraison (vente à distance). */
export type DeliveryAddress = { address: string; zip: string; city: string };

export type PaymentMode = "store" | "online";

export type OrderResult =
  | { ok: true; reference: string; total: number }
  | { ok: true; paymentUrl: string; total: number }
  | { ok: false; error: string };

export async function submitOrder(
  items: CartItem[],
  customer: OrderCustomer,
  paymentMode: PaymentMode = "store",
  delivery?: DeliveryAddress,
): Promise<OrderResult> {
  if (!MERCHANT_ID) return { ok: false, error: "La boutique n'est pas encore configurée." };
  try {
    const res = await fetch(`${FIDELITYAPP_API_URL}/${MERCHANT_ID}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...customer,
        paymentMode: delivery ? "online" : paymentMode,
        ...(delivery ? { deliveryMode: "delivery", ...delivery } : {}),
        items: items.map((i) => ({ product_id: i.productId, variant_id: i.variantId, quantity: i.quantity })),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      reference?: string;
      paymentUrl?: string;
      total?: number;
      error?: string;
    };
    // Paiement en ligne : seule une page Stripe est acceptée comme destination.
    if (res.ok && data.paymentUrl && /^https:\/\/checkout\.stripe\.com\//.test(data.paymentUrl)) {
      return { ok: true, paymentUrl: data.paymentUrl, total: data.total ?? 0 };
    }
    if (!res.ok || !data.reference) {
      return { ok: false, error: data.error ?? "La commande n'a pas pu être envoyée. Réessayez dans un instant." };
    }
    return { ok: true, reference: data.reference, total: data.total ?? 0 };
  } catch {
    return { ok: false, error: "Connexion impossible. Vérifiez votre connexion et réessayez." };
  }
}
