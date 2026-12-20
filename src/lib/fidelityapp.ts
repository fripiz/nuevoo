// Client de l'API publique FidelityApp (boutique, nouveautés, agenda).
// Appelé uniquement côté serveur, avec revalidation toutes les 5 minutes.
// Un bloc non activé (404) ou une erreur réseau renvoie une liste vide, pour
// que la page d'accueil s'affiche quand même.

import { FIDELITYAPP_API_URL, MERCHANT_ID } from "@/lib/merchant";
import { slugify } from "@/lib/slug";

const REVALIDATE_SECONDS = 300;

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  // Prix à l'unité (carton, box…), facultatif : affiché à côté du prix s'il est différent.
  unitPrice?: number | null;
  imageUrl: string | null;
  // Toutes les photos, la principale en premier (10 max). Absent sur une
  // ancienne version de l'API : on se rabat alors sur imageUrl.
  images?: string[];
  originalPrice: number | null;
  promoLabel: string | null;
  promoEndDate: string | null;
  featured: boolean;
  category: string | null;
  // Formats / tailles (libellé libre). Vide = prix unique.
  variants?: ProductVariant[];
  // Calculé par le site (pas renvoyé par l'API) : /produits/<slug>.
  slug: string;
};

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  available: boolean;
  unitPrice?: number | null;
};

export type NewsItem = {
  id: string;
  title: string;
  content: string | null;
  imageUrl: string | null;
  // Toutes les photos, la principale en premier (10 max). Absent sur une
  // ancienne version de l'API : on se rabat alors sur imageUrl.
  images?: string[];
  publishedAt: string;
};

export type AgendaEvent = {
  id: string;
  title: string;
  description: string | null;
  eventDate: string;
  // Lieu de l'événement, facultatif.
  address?: string | null;
};

// Modes de paiement proposés par la boutique (bloc « boutique » de FidelityApp).
// Le paiement en ligne n'apparaît que si le commerçant a un compte Stripe validé.
// Livraison : proposée seulement avec le paiement en ligne (prix et délai réglés dans FidélityApp).
export type ShopDelivery = { price: number; delay: string | null };
export type ShopPayment = { online: boolean; store: boolean; delivery: ShopDelivery | null };

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type TimeRange = { open: string; close: string };

// Infos pratiques saisies par le commerçant dans son dashboard (bloc « infos »).
export type PracticalInfo = {
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  hours: Record<DayKey, TimeRange[]>; // liste vide = fermé
  hoursNote: string;
  closures: { id: string; start: string; end: string; label: string }[]; // en cours ou à venir
};

type BlockResponse<T> = {
  merchantId: string;
  blockType: string;
  items: T[];
  payment?: Partial<ShopPayment>;
};

async function fetchBlockResponse<T>(block: "boutique" | "nouveautes" | "agenda"): Promise<BlockResponse<T> | null> {
  if (!MERCHANT_ID) return null;
  try {
    const res = await fetch(`${FIDELITYAPP_API_URL}/${MERCHANT_ID}/blocks/${block}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["fidelityapp"] },
    });
    // 404 : bloc non activé pour ce commerçant, ce n'est pas une erreur.
    if (res.status === 404) return null;
    if (!res.ok) {
      console.error(`FidelityApp : bloc ${block} en erreur (HTTP ${res.status})`);
      return null;
    }
    return (await res.json()) as BlockResponse<T>;
  } catch (error) {
    console.error(`FidelityApp : bloc ${block} inaccessible`, error);
    return null;
  }
}

async function fetchBlock<T>(block: "boutique" | "nouveautes" | "agenda"): Promise<T[]> {
  const json = await fetchBlockResponse<T>(block);
  return json && Array.isArray(json.items) ? json.items : [];
}

// Paiement au retrait toujours proposé ; en ligne seulement si FidelityApp l'indique
// (compte Stripe du commerçant validé).
export async function getShopPayment(): Promise<ShopPayment> {
  const json = await fetchBlockResponse<Product>("boutique");
  const p = json?.payment;
  const d = p?.delivery;
  return {
    online: p?.online === true,
    store: p?.store !== false,
    delivery: p?.online === true && d && Number.isFinite(Number(d.price))
      ? { price: Math.max(0, Number(d.price)), delay: typeof d.delay === "string" ? d.delay : null }
      : null,
  };
}

// null : bloc non activé, vide ou inaccessible → le site garde ses textes par défaut.
export async function getPracticalInfo(): Promise<PracticalInfo | null> {
  if (!MERCHANT_ID) return null;
  try {
    const res = await fetch(`${FIDELITYAPP_API_URL}/${MERCHANT_ID}/blocks/infos`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["fidelityapp"] },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { info?: PracticalInfo };
    return json.info ?? null;
  } catch (error) {
    console.error("FidelityApp : infos pratiques inaccessibles", error);
    return null;
  }
}

export async function getProducts(): Promise<Product[]> {
  const products = await fetchBlock<Product>("boutique");
  // Adresse de la page produit, tirée du nom (unique sur le site).
  const used = new Set<string>();
  return products.map((product, index) => {
    const base = slugify(product.name) || `produit-${index + 1}`;
    let slug = base;
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
    used.add(slug);
    const images = product.images?.length ? product.images : product.imageUrl ? [product.imageUrl] : [];
    return { ...product, images, slug };
  });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((product) => product.featured).slice(0, limit);
}

// Du plus récent au plus ancien.
export async function getLatestNews(limit?: number): Promise<NewsItem[]> {
  const news = await fetchBlock<NewsItem>("nouveautes");
  return news
    .map((item) => ({
      ...item,
      images: item.images?.length ? item.images : item.imageUrl ? [item.imageUrl] : [],
    }))
    .toSorted((a, b) => parseDate(b.publishedAt).getTime() - parseDate(a.publishedAt).getTime())
    .slice(0, limit);
}

// L'API ne renvoie que les événements à venir.
export async function getUpcomingEvents(limit?: number): Promise<AgendaEvent[]> {
  const events = await fetchBlock<AgendaEvent>("agenda");
  return events.toSorted((a, b) => a.eventDate.localeCompare(b.eventDate)).slice(0, limit);
}

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

// Une date seule ("2026-10-07") est lue en heure locale : new Date("2026-10-07")
// la lirait comme minuit UTC, ce qui peut l'afficher la veille.
function parseDate(value: string): Date {
  const dateOnly = DATE_ONLY.exec(value);
  if (dateOnly) {
    const [, year, month, day] = dateOnly;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  return new Date(value);
}

export function formatDate(value: string, options: Intl.DateTimeFormatOptions): string {
  const date = parseDate(value);
  if (Number.isNaN(date.getTime())) return value;
  // Une date avec heure (publishedAt) est affichée à l'heure de Paris, quel que
  // soit le fuseau du serveur.
  const timeZone = DATE_ONLY.test(value) ? undefined : "Europe/Paris";
  const formatted = new Intl.DateTimeFormat("fr-FR", { timeZone, ...options }).format(date);
  // « 1 octobre » → « 1er octobre »
  return formatted.replace(/(^|\s)1 (?=\p{L})/u, (_, before) => `${before}1er `);
}

const priceFormat = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return priceFormat.format(price);
}

// « (2,50 € prix unitaire) », seulement si le prix unitaire diffère du prix affiché.
export function unitPriceLabel(price: number | null | undefined, unitPrice: number | null | undefined): string | null {
  if (unitPrice == null || price == null) return null;
  if (Math.round(unitPrice * 100) === Math.round(price * 100)) return null;
  return `(${priceFormat.format(unitPrice)} prix unitaire)`;
}

// Lien vers la carte (Google Maps) pour une adresse saisie librement.
export function mapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
