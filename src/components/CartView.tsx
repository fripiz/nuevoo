"use client";

import Image from "next/image";
import { skipOptimization } from "@/lib/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { unitPriceLabel, type ShopPayment } from "@/lib/fidelityapp";
import { submitOrder, type DeliveryAddress, type OrderCustomer } from "@/lib/order";

// Panier nuevoo : vente à distance, livraison à domicile, paiement en ligne (Stripe).
// Les prix et les frais de livraison affichés sont indicatifs : FidélityApp relit
// tout en base au moment de créer le paiement.

const priceFormat = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

const EMPTY_CUSTOMER: OrderCustomer = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  notes: "",
  website: "",
  adultConfirmed: false,
};
const EMPTY_ADDRESS: DeliveryAddress = { address: "", zip: "", city: "" };

export function CartView({ payment }: { payment: ShopPayment }) {
  const { items, total, ready, setQuantity, remove, clear } = useCart();
  const [customer, setCustomer] = useState<OrderCustomer>(EMPTY_CUSTOMER);
  const [address, setAddress] = useState<DeliveryAddress>(EMPTY_ADDRESS);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [paid, setPaid] = useState(false);
  const [cgvAccepted, setCgvAccepted] = useState(false);

  const delivery = payment.delivery;
  const fee = delivery?.price ?? 0;
  const update = (patch: Partial<OrderCustomer>) => setCustomer((c) => ({ ...c, ...patch }));
  const updateAddress = (patch: Partial<DeliveryAddress>) => setAddress((a) => ({ ...a, ...patch }));

  // Retour de la page de paiement Stripe : ?paiement=ok ou ?paiement=annule
  useEffect(() => {
    if (!ready) return;
    const status = new URLSearchParams(window.location.search).get("paiement");
    if (!status) return;
    window.history.replaceState(null, "", window.location.pathname);
    /* eslint-disable react-hooks/set-state-in-effect -- lecture unique de l'adresse au retour de Stripe */
    if (status === "ok") {
      setPaid(true);
      clear();
    } else if (status === "annule") {
      setNotice("Le paiement a été annulé : rien n'a été débité et votre panier est conservé.");
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [ready, clear]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!delivery) return;
    setSending(true);
    setError("");
    setNotice("");
    const result = await submitOrder(items, customer, "online", address);
    if (result.ok && "paymentUrl" in result) {
      // Le panier est vidé au retour, une fois le paiement confirmé.
      window.location.assign(result.paymentUrl);
      return;
    }
    setSending(false);
    setError(result.ok ? "Le paiement n'a pas pu être préparé. Réessayez dans un instant." : result.error);
  }

  if (paid) {
    return (
      <div className="cart-done" role="status">
        <h2>Merci, votre commande est confirmée !</h2>
        <p>Votre paiement est bien reçu. Un e-mail de confirmation vient de partir avec votre référence.</p>
        <p>Vous recevrez un nouvel e-mail avec le numéro de suivi dès l&apos;expédition.</p>
        <Link href="/produits" className="btn">Continuer mes achats</Link>
      </div>
    );
  }

  if (!ready) return <p className="empty">Chargement du panier…</p>;

  if (items.length === 0) {
    return (
      <div className="coming-soon">
        {notice && <p className="form-notice" role="status">{notice}</p>}
        <p>Votre panier est vide.</p>
        <Link href="/produits" className="btn">Découvrir la sélection</Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <ul className="cart__list">
        {items.map((item) => (
          <li key={item.id} className="cart-line">
            <div className="cart-line__media">
              {item.imageUrl ? (
                <Image src={item.imageUrl} alt="" fill sizes="72px" unoptimized={skipOptimization(item.imageUrl)} />
              ) : (
                <span className="photo-placeholder">Photo</span>
              )}
            </div>
            <div className="cart-line__info">
              <p className="cart-line__name">{item.name}</p>
              <p className="cart-line__price">
                {priceFormat.format(item.price)}
                {unitPriceLabel(item.price, item.unitPrice) && (
                  <span className="unit-price"> {unitPriceLabel(item.price, item.unitPrice)}</span>
                )}
              </p>
            </div>
            <div className="cart-line__qty" role="group" aria-label={`Quantité de ${item.name}`}>
              <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label="Retirer un">
                −
              </button>
              <span aria-live="polite">{item.quantity}</span>
              <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label="Ajouter un">
                +
              </button>
            </div>
            <button type="button" className="cart-line__remove" onClick={() => remove(item.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>

      <dl className="cart__summary">
        <div><dt>Sous-total</dt><dd>{priceFormat.format(total)}</dd></div>
        {delivery && (
          <div>
            <dt>Livraison{delivery.delay ? <span className="cart__delay"> · {delivery.delay}</span> : null}</dt>
            <dd>{fee > 0 ? priceFormat.format(fee) : "Offerte"}</dd>
          </div>
        )}
        <div className="cart__total"><dt>Total</dt><dd>{priceFormat.format(total + fee)}</dd></div>
      </dl>

      {notice && <p className="form-notice" role="status">{notice}</p>}

      {!delivery ? (
        <p className="form-notice" role="status">
          La commande en ligne ouvre très bientôt. Revenez dans quelques jours, votre panier est conservé.
        </p>
      ) : (
        <form className="cart__form" onSubmit={handleSubmit}>
          <h2>Livraison</h2>
          <div className="cart__fields">
            <div className="field">
              <label htmlFor="firstName">Prénom</label>
              <input id="firstName" required autoComplete="given-name" value={customer.firstName}
                onChange={(e) => update({ firstName: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="lastName">Nom</label>
              <input id="lastName" required autoComplete="family-name" value={customer.lastName}
                onChange={(e) => update({ lastName: e.target.value })} />
            </div>
            <div className="field field--wide">
              <label htmlFor="address">Adresse</label>
              <input id="address" required autoComplete="street-address" value={address.address}
                onChange={(e) => updateAddress({ address: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="zip">Code postal</label>
              <input id="zip" required inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code"
                value={address.zip} onChange={(e) => updateAddress({ zip: e.target.value.replace(/\D/g, "") })} />
            </div>
            <div className="field">
              <label htmlFor="city">Ville</label>
              <input id="city" required autoComplete="address-level2" value={address.city}
                onChange={(e) => updateAddress({ city: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="email">E-mail</label>
              <input id="email" type="email" required autoComplete="email" value={customer.email}
                onChange={(e) => update({ email: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="phone">Téléphone</label>
              <input id="phone" type="tel" required autoComplete="tel" value={customer.phone}
                onChange={(e) => update({ phone: e.target.value })} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="notes">
              Complément <span className="field__optional">(facultatif)</span>
            </label>
            <textarea id="notes" rows={2} value={customer.notes} placeholder="Bâtiment, digicode, étage…"
              onChange={(e) => update({ notes: e.target.value })} />
          </div>

          <div className="honeypot" aria-hidden="true">
            <label htmlFor="website">Ne pas remplir ce champ</label>
            <input id="website" tabIndex={-1} autoComplete="off" value={customer.website}
              onChange={(e) => update({ website: e.target.value })} />
          </div>

          <label className="consent">
            <input type="checkbox" required checked={cgvAccepted} onChange={(e) => setCgvAccepted(e.target.checked)} />
            <span>
              J&apos;ai lu et j&apos;accepte les{" "}
              <Link href="/conditions-generales-de-vente" target="_blank">
                conditions générales de vente
              </Link>
              .
            </span>
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn--block" disabled={sending}>
            {sending ? "Redirection vers le paiement…" : `Commander et payer ${priceFormat.format(total + fee)}`}
          </button>
          <p className="cart__secure">Paiement sécurisé par Stripe · Carte bancaire, Apple Pay</p>
        </form>
      )}
    </div>
  );
}
