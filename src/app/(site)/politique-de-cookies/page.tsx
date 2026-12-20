import type { Metadata } from "next";
import { AGE_COOKIE, FEATURES, SHOW_CART, SITE_NAME } from "@/lib/site";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Politique de cookies",
  description: `Cookies et stockage utilisés sur le site de ${SITE_NAME} : uniquement des éléments techniques, aucun traceur publicitaire ni mesure d'audience.`,
  alternates: { canonical: "/politique-de-cookies" },
};

// Lignes directrices CNIL : seuls des éléments strictement nécessaires sont
// utilisés, donc aucun bandeau de consentement n'est requis. Si un jour on
// ajoute Google Analytics, un pixel, une vidéo YouTube ou une carte Google en
// iframe : bandeau de consentement OBLIGATOIRE (Refuser aussi visible qu'Accepter).
export default function CookiesPage() {
  const rows = [
    ...(FEATURES.alcool
      ? [{ name: AGE_COOKIE, type: "Cookie", purpose: "Mémoriser la confirmation de majorité", duration: "30 jours" }]
      : []),
    ...(SHOW_CART
      ? [{ name: "panier", type: "Stockage local", purpose: "Conserver le contenu du panier", duration: "Jusqu'à la commande ou l'effacement" }]
      : []),
  ];
  return (
    <section className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">Politique de cookies</h1>
        <p className="prose__updated">Dernière mise à jour : {site.legal.miseAJour}</p>

        <section className="prose__section">
          <h2>Ce que nous utilisons</h2>
          {rows.length > 0 ? (
            <>
              <p>
                Le site n&apos;utilise que des éléments strictement nécessaires à son fonctionnement. Ils sont
                exemptés de consentement (article 82 de la loi Informatique et Libertés).
              </p>
              <table className="legal-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Type</th>
                    <th>Finalité</th>
                    <th>Durée</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      <td>{row.type}</td>
                      <td>{row.purpose}</td>
                      <td>{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <p>Le site ne dépose aucun cookie et n&apos;utilise aucun stockage dans votre navigateur.</p>
          )}
        </section>

        <section className="prose__section">
          <h2>Ce que nous n&apos;utilisons pas</h2>
          <p>
            Aucun outil de mesure d&apos;audience, aucun cookie publicitaire, aucun pixel de réseau social. Les
            polices de caractères sont hébergées sur le site lui-même : aucune donnée n&apos;est transmise à Google
            Fonts.
          </p>
        </section>

        <section className="prose__section">
          <h2>Gérer les cookies</h2>
          <p>
            Vous pouvez supprimer les cookies et le stockage local à tout moment dans les réglages de votre
            navigateur. Le site peut alors vous redemander certaines informations (majorité, panier).
          </p>
        </section>
      </div>
    </section>
  );
}
