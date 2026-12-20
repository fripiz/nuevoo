import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

// Appelé par FidelityApp quand le commerçant modifie un produit, une actualité,
// l'agenda ou ses infos pratiques : le site affiche la nouvelle version tout de
// suite (sinon le cache se renouvelle toutes les 5 minutes).
// Protégé par le secret partagé SITE_REVALIDATE_SECRET.
export async function POST(request: Request) {
  const secret = process.env.SITE_REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  revalidateTag("fidelityapp", { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
