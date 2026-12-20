// Les photos venant de FidelityApp (stockage Supabase) passent par l'optimisation
// d'images de Vercel : bonne taille, WebP/AVIF, mise en cache longue.
// Toute autre adresse reste affichée telle quelle (next/image refuserait un
// domaine non déclaré dans next.config.ts).
const OPTIMIZABLE = /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\//;

export function skipOptimization(src: string): boolean {
  return !OPTIMIZABLE.test(src);
}
