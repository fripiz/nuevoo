import { SHOW_DRAFT } from "@/lib/draft";

// Information provisoire ou manquante, surlignée en jaune jusqu'à validation.
// En production : rien n'est affiché, ou `fallback` s'il est fourni.
export function ToConfirm({
  children = "[à confirmer]",
  fallback = null,
}: {
  children?: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  if (!SHOW_DRAFT) return <>{fallback}</>;
  return <mark className="to-confirm">{children}</mark>;
}

// Passage entier (ligne, paragraphe, section) qui n'a de sens qu'une fois complété :
// visible en brouillon, masqué en production.
export function DraftOnly({ children }: { children: React.ReactNode }) {
  return SHOW_DRAFT ? <>{children}</> : null;
}

// Passage affiché uniquement en production, à la place d'un contenu brouillon.
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return SHOW_DRAFT ? null : <>{children}</>;
}

// Fait affiché mais non confirmé : surligné en brouillon, remplacé par `fallback` en production.
export function Unconfirmed({ children, fallback }: { children: React.ReactNode; fallback: React.ReactNode }) {
  if (!SHOW_DRAFT) return <>{fallback}</>;
  return (
    <>
      <mark className="to-confirm">{children}</mark> <mark className="to-confirm">[à confirmer]</mark>
    </>
  );
}
