import type { Metadata } from "next";
import Link from "next/link";
import { ToConfirm } from "@/components/ToConfirm";
import { V } from "@/components/Value";
import { EMAIL, PHONE } from "@/lib/draft";
import { FEATURES, SITE_NAME, SITE_URL } from "@/lib/site";
import { site } from "@/site.config";

const domain = SITE_URL.replace(/^https?:\/\//, "");

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales du site ${domain} : éditeur, directeur de la publication, hébergeur et propriété des contenus.`,
  alternates: { canonical: "/mentions-legales" },
};

// LCEN art. 6 : éditeur, directeur de la publication, hébergeur.
export default function LegalNoticePage() {
  const l = site.legal;
  return (
    <section className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">Mentions légales</h1>
        <p className="prose__updated">Dernière mise à jour : {l.miseAJour}</p>

        <section className="prose__section">
          <h2>Éditeur du site</h2>
          <ul>
            <li>Raison sociale : <V value={l.raisonSociale} label="raison sociale" /></li>
            <li>Nom commercial : {SITE_NAME}</li>
            <li>Forme juridique : <V value={l.formeJuridique} label="forme juridique et capital" /></li>
            <li>Siège social : <V value={l.siegeSocial} label="adresse du siège" /></li>
            <li>SIREN : <V value={l.siren} label="SIREN" /> (<V value={l.rcs} label="RCS + ville" />)</li>
            <li>TVA : <V value={l.tvaIntracom} label="n° TVA ou mention 293 B" /></li>
            <li>Téléphone : <V value={PHONE} label="téléphone" /></li>
            <li>E-mail : <V value={EMAIL} label="email" /></li>
          </ul>
        </section>

        <section className="prose__section">
          <h2>Directeur de la publication</h2>
          <p>
            <V value={l.directeurPublication} label="nom et fonction" />
          </p>
        </section>

        <section className="prose__section">
          <h2>Hébergement</h2>
          <p>
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com{" "}
            <ToConfirm>[adresse de Vercel à revérifier sur vercel.com/legal]</ToConfirm>
          </p>
        </section>

        <section className="prose__section">
          <h2>Conception et réalisation</h2>
          <p>
            Site conçu et développé par{" "}
            <a href="https://www.identitestudio.com" target="_blank" rel="noopener">
              Identité Studio
            </a>
            .
          </p>
        </section>

        {(l.activiteReglementee || FEATURES.alcool) && (
          <section className="prose__section">
            <h2>Activité réglementée</h2>
            {l.activiteReglementee && <p>{l.activiteReglementee}</p>}
            {FEATURES.alcool && (
              <p>
                La vente de boissons alcooliques à des mineurs est interdite (article L. 3342-1 du Code de la santé
                publique). L&apos;accès au site est réservé aux personnes majeures.
              </p>
            )}
          </section>
        )}

        <section className="prose__section">
          <h2>Contenus et propriété intellectuelle</h2>
          <p>
            Les textes, photographies, logos et éléments graphiques du site sont la propriété de
            l&apos;éditeur ou de leurs auteurs respectifs. Toute reproduction sans autorisation écrite préalable est
            interdite. <V value={l.creditsPhotos} label="crédits photos" />
          </p>
          <p>
            Les informations publiées via le service FidélityApp (produits, actualités, horaires) sont données à
            titre indicatif et peuvent évoluer.
          </p>
        </section>

        <section className="prose__section">
          <h2>Données personnelles et cookies</h2>
          <p>
            Voir la <Link href="/politique-de-confidentialite">politique de confidentialité</Link> et la{" "}
            <Link href="/politique-de-cookies">politique de cookies</Link>.
          </p>
        </section>

        <section className="prose__section">
          <h2>Droit applicable</h2>
          <p>Le présent site et ses mentions légales sont soumis au droit français.</p>
        </section>
      </div>
    </section>
  );
}
