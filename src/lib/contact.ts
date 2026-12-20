// Envoi du formulaire de contact à FidelityApp (appelé depuis le navigateur).
// Le message arrive dans « Messages » du dashboard et par email au commerçant.


import { FIDELITYAPP_API_URL, MERCHANT_ID } from "@/lib/merchant";
export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string; // champ piège
  elapsedMs?: number; // temps passé sur le formulaire (anti-robots)
};

export type ContactResult = { ok: true } | { ok: false; error: string };

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  if (!MERCHANT_ID) return { ok: false, error: "Le formulaire n'est pas encore configuré." };
  try {
    const res = await fetch(`${FIDELITYAPP_API_URL}/${MERCHANT_ID}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error ?? "Votre demande n'a pas pu être envoyée." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Connexion impossible. Vérifiez votre connexion et réessayez." };
  }
}
