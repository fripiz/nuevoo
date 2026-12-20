"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/Logo";
import { AGE_COOKIE, HEALTH_WARNING, LEGAL_LINKS } from "@/lib/site";

// Vérification de l'âge en fenêtre par-dessus la page (et non plus par
// redirection) : le contenu reste dans le HTML, donc lisible par les moteurs
// de recherche, tout en demandant la majorité à chaque nouveau visiteur.
const MAX_AGE = 60 * 60 * 24 * 30; // 30 jours

function hasConfirmed() {
  return document.cookie.split("; ").some((c) => c === `${AGE_COOKIE}=1`);
}

const noSubscribe = () => () => {};

export function AgeGate() {
  // Côté serveur : fenêtre fermée (le HTML garde tout le contenu).
  // Aperçu dans le dashboard FidelityApp (iframe) : pas de fenêtre d'âge.
  const alreadyOk = useSyncExternalStore(
    noSubscribe,
    () => window.self !== window.top || hasConfirmed(),
    () => true,
  );
  const [dismissed, setDismissed] = useState(false);
  const [refused, setRefused] = useState(false);
  const open = !alreadyOk && !dismissed;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  function confirm() {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${AGE_COOKIE}=1; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
    setDismissed(true);
  }

  return (
    <div className="age-gate age-gate--overlay tone-beige" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="age-gate__box">
        <Logo variant="age" />
        {refused ? (
          <>
            <p id="age-gate-title" className="age-gate__question">
              Accès réservé aux personnes majeures
            </p>
            <p>La vente d&apos;alcool est interdite aux mineurs.</p>
            <button type="button" className="age-gate__back" onClick={() => setRefused(false)}>
              Retour
            </button>
          </>
        ) : (
          <>
            <p id="age-gate-title" className="age-gate__question">
              Êtes-vous majeur&nbsp;?
            </p>
            <div className="age-gate__actions">
              <button type="button" className="btn" onClick={confirm} autoFocus>
                Oui
              </button>
              <button type="button" className="btn btn--outline" onClick={() => setRefused(true)}>
                Non
              </button>
            </div>
          </>
        )}
        {HEALTH_WARNING && <p className="health-warning">{HEALTH_WARNING}</p>}
      </div>
      <ul className="legal-links age-gate__legal">
        {LEGAL_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={() => setDismissed(true)}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
