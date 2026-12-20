import type { Metadata } from "next";
import Link from "next/link";
import { V } from "@/components/Value";
import { EMAIL, PHONE } from "@/lib/draft";
import { FEATURES, SHOW_CART, SITE_NAME } from "@/lib/site";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Comment ${SITE_NAME} traite vos données personnelles : contact, commandes, durées de conservation et exercice de vos droits.`,
  alternates: { canonical: "/politique-de-confidentialite" },
};

// RGPD : responsable, données, finalités + bases légales, destinataires,
// transferts hors UE, durées, droits, CNIL. Les sections suivent les
// fonctionnalités activées dans site.config.ts.
export default function PrivacyPolicyPage() {
  const l = site.legal;
  return (
    <section className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">Politique de confidentialité</h1>
        <p className="prose__updated">Dernière mise à jour : {l.miseAJour}</p>

        <section className="prose__section">
          <h2>Responsable du traitement</h2>
          <p>
            Les données personnelles collectées sur ce site sont traitées par <V value={l.raisonSociale} /> (
            {SITE_NAME}), <V value={l.formeJuridique} />, dont le siège est situé <V value={l.siegeSocial} />,
            joignable à l&apos;adresse <V value={EMAIL} /> ou au <V value={PHONE} />.
          </p>
        </section>

        <section className="prose__section">
          <h2>Données collectées</h2>
          <ul>
            {FEATURES.contact && (
              <li>
                <strong>Formulaire de contact</strong> : nom, adresse e-mail, téléphone (facultatif), objet et
                message.
              </li>
            )}
            {SHOW_CART && (
              <li>
                <strong>Commande en ligne</strong> : prénom, nom, e-mail, téléphone, produits commandés et
                éventuelle remarque.
              </li>
            )}
            <li>
              <strong>Navigation</strong> :{" "}
              {FEATURES.alcool
                ? "un cookie technique mémorise la confirmation de majorité. "
                : SHOW_CART
                  ? "le panier est conservé dans votre navigateur (stockage local). "
                  : ""}
              Le site n&apos;utilise aucun outil de mesure d&apos;audience ni de publicité (voir la{" "}
              <Link href="/politique-de-cookies">politique de cookies</Link>).
            </li>
            <li>
              <strong>Journaux techniques</strong> : l&apos;hébergeur peut enregistrer l&apos;adresse IP et la date
              des connexions pour la sécurité du site, pendant la durée minimale nécessaire (vercel.com/privacy).
            </li>
          </ul>
        </section>

        <section className="prose__section">
          <h2>Finalités et bases légales</h2>
          <ul>
            {FEATURES.contact && (
              <li>Répondre à vos demandes : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).</li>
            )}
            {SHOW_CART && (
              <li>
                Traiter les commandes et la facturation : exécution du contrat et obligations légales (art. 6.1.b
                et 6.1.c du RGPD).
              </li>
            )}
            <li>Assurer la sécurité du site : intérêt légitime de l&apos;éditeur (art. 6.1.f du RGPD).</li>
          </ul>
        </section>

        <section className="prose__section">
          <h2>Destinataires</h2>
          <p>
            Les données sont destinées aux seules personnes habilitées de {SITE_NAME} et, pour leur stricte
            mission, à ses prestataires techniques : l&apos;hébergeur Vercel Inc. (voir les{" "}
            <Link href="/mentions-legales">mentions légales</Link>), et FidélityApp, l&apos;outil de gestion qui
            reçoit et conserve les messages et les commandes, avec ses prestataires Supabase (base de données) et
            Resend (envoi des e-mails). Elles ne sont ni vendues ni louées.
          </p>
          <p>
            Transfert hors de l&apos;Union européenne : certains prestataires étant des sociétés américaines, des
            données peuvent être transférées vers les États-Unis. Ce transfert est encadré par le cadre de
            protection des données UE–États-Unis ou par des clauses contractuelles types de la Commission
            européenne.
          </p>
        </section>

        <section className="prose__section">
          <h2>Durées de conservation</h2>
          <ul>
            <li>Demandes de contact sans suite : 3 ans à compter du dernier échange.</li>
            <li>Données clients : durée de la relation commerciale, puis 3 ans.</li>
            <li>Pièces comptables : 10 ans (Code de commerce).</li>
          </ul>
        </section>

        <section className="prose__section">
          <h2>Vos droits</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation,
            d&apos;opposition et de portabilité de vos données, ainsi que du droit de définir des directives
            relatives à leur sort après votre décès. Pour les exercer, écrivez à <V value={EMAIL} />. Une réponse
            vous sera apportée dans un délai d&apos;un mois.
          </p>
          <p>
            Vous pouvez également adresser une réclamation à la CNIL (www.cnil.fr, 3 place de Fontenoy, TSA 80715,
            75334 Paris Cedex 07).
          </p>
        </section>

        <section className="prose__section">
          <h2>Modifications</h2>
          <p>
            Cette politique peut être mise à jour, notamment à la mise en ligne de nouveaux services. La date de
            dernière mise à jour figure en haut de la page.
          </p>
        </section>
      </div>
    </section>
  );
}
