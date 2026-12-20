import { site } from "@/site.config";

// Connexion à l'API publique FidélityApp. L'ID marchand est public (ce n'est pas
// un secret) : il est dans site.config.ts, et la variable Vercel permet de le
// remplacer (ex. compte de test sur une preview).
export const FIDELITYAPP_API_URL = (
  process.env.NEXT_PUBLIC_FIDELITYAPP_API_URL || "https://fidelityapp.fr/api/public/merchant"
).replace(/\/$/, "");

export const MERCHANT_ID = (process.env.NEXT_PUBLIC_FIDELITYAPP_MERCHANT_ID || site.fidelityapp.merchantId).trim();
