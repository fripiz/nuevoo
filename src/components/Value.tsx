import { ToConfirm } from "@/components/ToConfirm";
import { manque } from "@/lib/site";

// Affiche une valeur de site.config.ts, ou un marqueur jaune « à compléter »
// si elle manque (masqué en production ; `npm run verifier` bloque avant).
export function V({ value, label }: { value: string | null | undefined; label?: string }) {
  if (manque(value)) return <ToConfirm>{`[${label ?? "à compléter"}]`}</ToConfirm>;
  return <>{value}</>;
}
