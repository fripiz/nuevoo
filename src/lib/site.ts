import { A_COMPLETER, site } from "@/site.config";

// Valeurs dérivées de site.config.ts, utilisées par les composants.

export const SITE_NAME = site.nom;
export const SITE_URL = site.url.replace(/\/$/, "");
export const FEATURES = site.fonctionnalites;
export const CONTACT_HREF = "/contact";

/** Vrai si la valeur est encore à compléter (vide ou A_COMPLETER). */
export function manque(value: string | null | undefined): boolean {
  return !value || value.trim() === "" || value.includes(A_COMPLETER);
}

export const SOCIAL_LINKS = site.reseaux;

/** Le panier n'existe que si la boutique est activée (et les produits aussi). */
export const SHOW_CART = FEATURES.produits && FEATURES.boutique;

export type NavItem = {
  label: string;
  href: string;
  highlight?: boolean;
  children?: { label: string; href: string }[];
};

// Pages retirées du menu quand la fonctionnalité correspondante est désactivée.
const PAGE_FEATURE: Record<string, boolean> = {
  "/produits": FEATURES.produits,
  "/actualites": FEATURES.actualites,
  "/agenda": FEATURES.agenda,
  // « /contact » reste toujours : sans formulaire, la page affiche les coordonnées.
};

export const NAV_ITEMS: NavItem[] = site.menu.filter((item) => PAGE_FEATURE[item.href] !== false);

export const LEGAL_LINKS = [
  { label: "Mentions légales", href: "/mentions-legales" },
  ...(SHOW_CART ? [{ label: "CGV", href: "/conditions-generales-de-vente" }] : []),
  { label: "Confidentialité", href: "/politique-de-confidentialite" },
  { label: "Cookies", href: "/politique-de-cookies" },
];

export const HEALTH_WARNING = FEATURES.alcool
  ? "L'abus d'alcool est dangereux pour la santé, à consommer avec modération."
  : "";

/** Nom du cookie de majorité (vente d'alcool), propre à chaque site. */
export const AGE_COOKIE = `${SITE_URL.replace(/^https?:\/\/(www\.)?/, "").replace(/[^a-z0-9]/gi, "_")}_majeur`;

/** « Carbonne (Haute-Garonne) » */
export const LIEU = `${site.ville} (${site.departement})`;
