import { site } from "@/site.config";

// Mode brouillon : les informations à confirmer sont surlignées en jaune et les
// passages incomplets sont visibles. Actif partout SAUF sur le site de production
// Vercel (VERCEL_ENV=production, exposé par next.config.ts), où ils sont masqués.
// NEXT_PUBLIC_SHOW_DRAFT=true force l'affichage, même en production.
export const SHOW_DRAFT =
  process.env.NEXT_PUBLIC_SITE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_DRAFT === "true";

export const EMAIL = site.contact.email;
export const PHONE = site.contact.telephone;
/** « 06 12 34 56 78 » → « tel:+33612345678 » */
export const PHONE_HREF = `tel:${PHONE.replace(/\D/g, "").replace(/^0/, "+33")}`;
