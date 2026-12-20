import type { Metadata } from "next";
import Link from "next/link";
import { V } from "@/components/Value";
import { EMAIL, PHONE } from "@/lib/draft";
import { FEATURES, HEALTH_WARNING, SITE_NAME, SITE_URL } from "@/lib/site";
import { site } from "@/site.config";

const domain = SITE_URL.replace(/^https?:\/\//, "");

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: `Conditions générales de vente de ${SITE_NAME} : commande et paiement en ligne, livraison, droit de rétractation et garanties.`,
  alternates: { canonical: "/conditions-generales-de-vente" },
};

// CGV de vente à distance avec livraison (paiement en ligne), à jour du droit
// français connu fin 2026. Encadré des garanties (annexe à l'art. D. 211-2) et
// formulaire de rétractation (annexe à l'art. R. 221-1) : textes réglementaires
// à revérifier mot pour mot sur Légifrance avant chaque nouvelle ouverture.
// La plateforme européenne RLL (ODR) a fermé le 20/07/2025 : ne plus la citer.
export default function CgvPage() {
  const l = site.legal;
  const v = site.vente;
  return (
    <section className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">Conditions générales de vente</h1>
        <p className="prose__updated">Version du {l.miseAJour}</p>

        <section className="prose__section">
          <h2>1. Vendeur</h2>
          <p>
            Les produits sont vendus par <V value={l.raisonSociale} />, <V value={l.formeJuridique} />, exploitant
            l&apos;enseigne {SITE_NAME}, dont le siège est situé <V value={l.siegeSocial} /> (<V value={l.rcs} />,{" "}
            <V value={l.tvaIntracom} />
            ).
          </p>
          <p>
            Téléphone : <V value={PHONE} />. E-mail : <V value={EMAIL} />.
          </p>
        </section>

        <section className="prose__section">
          <h2>2. Champ d&apos;application</h2>
          <p>
            Les présentes conditions s&apos;appliquent aux commandes passées par des particuliers sur le site {domain},
            payées en ligne et livrées en <V value={v.zoneLivraison} label="zone de livraison" />. Elles sont acceptées par le client au moment de sa commande. La
            version applicable est celle en ligne à la date de la commande.
          </p>
        </section>

        {FEATURES.alcool && (
          <section className="prose__section">
            <h2>Vente réservée aux personnes majeures</h2>
            <p>
              La vente de boissons alcooliques à des mineurs est interdite (article L. 3342-1 du Code de la santé
              publique). En passant commande, le client certifie avoir au moins 18 ans. Une pièce d&apos;identité
              peut être demandée lors du retrait : si la majorité n&apos;est pas justifiée, les produits ne sont
              pas remis et la commande est annulée sans frais.
            </p>
          </section>
        )}

        <section className="prose__section">
          <h2>3. Produits et prix</h2>
          <p>
            Les produits sont décrits et photographiés le plus fidèlement possible ; les photos ne sont pas
            contractuelles. Les prix sont indiqués en euros, toutes taxes comprises. Le prix applicable est celui
            affiché au moment de la commande. Les frais de livraison éventuels sont indiqués dans le panier avant la
            validation de la commande.
          </p>
        </section>

        <section className="prose__section">
          <h2>4. Commande</h2>
          <p>
            Le client ajoute les produits à son panier, renseigne ses coordonnées et son adresse de livraison
            {FEATURES.alcool ? ", certifie être majeur" : ""}, accepte les présentes conditions puis valide en
            cliquant sur « Commander et payer ». La commande est définitive une fois le paiement accepté ; un e-mail
            de confirmation récapitulant la commande est alors envoyé au client.
          </p>
          <p>
            Si un produit commandé n&apos;est plus disponible, {SITE_NAME} en informe le client et le rembourse
            intégralement de ce produit dans les meilleurs délais, et au plus tard sous 14 jours.
          </p>
        </section>

        <section className="prose__section">
          <h2>5. Paiement et livraison</h2>
          <p>
            Le paiement s&apos;effectue en totalité à la commande, par <V value={v.moyensPaiement} label="moyens de paiement" />.
            Les données bancaires sont traitées directement par Stripe et ne sont jamais transmises à {SITE_NAME}.
          </p>
          <p>
            Les produits sont livrés à l&apos;adresse indiquée par le client, en <V value={v.zoneLivraison} label="zone de livraison" />,
            avec un numéro de suivi. Délai de livraison indicatif : <V value={v.delaiLivraison} label="délai de livraison" />.
            À défaut de date convenue, la livraison intervient au plus tard 30 jours après la commande ; en cas de
            dépassement, le client peut demander l&apos;annulation et le remboursement dans les conditions des
            articles L. 216-1 et suivants du Code de la consommation.
          </p>
          <p>
            Le transfert des risques intervient lorsque le client, ou un tiers qu&apos;il désigne, prend
            physiquement possession des produits. En cas de colis endommagé ou incomplet, le client le signale à
            {" "}{SITE_NAME} au plus vite, photos à l&apos;appui, pour un remplacement ou un remboursement.
          </p>
        </section>

        <section className="prose__section">
          <h2>6. Droit de rétractation</h2>
          <p>
            Le client dispose d&apos;un délai de 14 jours à compter de la réception des produits pour se rétracter, sans
            avoir à se justifier. Il informe {SITE_NAME} de sa décision par une déclaration dénuée
            d&apos;ambiguïté, par e-mail à <V value={EMAIL} />, par courrier, ou en utilisant le modèle de formulaire
            ci-dessous.
          </p>
          <p>
            Les produits sont renvoyés aux frais du client, au plus tard 14 jours après sa décision, complets et
            dans leur état d&apos;origine, à l&apos;adresse de retour communiquée par {SITE_NAME}. {SITE_NAME}
            rembourse toutes les sommes versées, frais de livraison standard compris, dans un délai de 14 jours à
            compter de la décision du client ; ce remboursement peut être différé jusqu&apos;à la récupération des
            produits ou la preuve de leur expédition.
          </p>
          {v.exceptionRetractation && <p>{v.exceptionRetractation}</p>}
        </section>

        <section className="prose__section">
          <h2>7. Garanties légales</h2>
          <p>
            Le client vérifie ses produits à la réception. Les produits bénéficient des garanties légales rappelées
            ci-dessous.
          </p>
          <div className="legal-box">
            <p>
              Le consommateur dispose d&apos;un délai de deux ans à compter de la délivrance du bien pour obtenir la
              mise en œuvre de la garantie légale de conformité en cas d&apos;apparition d&apos;un défaut de
              conformité. Durant ce délai, le consommateur n&apos;est tenu d&apos;établir que l&apos;existence du
              défaut de conformité et non la date d&apos;apparition de celui-ci.
            </p>
            <p>
              Lorsque le contrat de vente du bien prévoit la fourniture d&apos;un contenu numérique ou d&apos;un
              service numérique de manière continue pendant une durée supérieure à deux ans, la garantie légale est
              applicable à ce contenu numérique ou ce service numérique tout au long de la période de fourniture
              prévue. Durant ce délai, le consommateur n&apos;est tenu d&apos;établir que l&apos;existence du défaut
              de conformité affectant le contenu numérique ou le service numérique et non la date d&apos;apparition
              de celui-ci.
            </p>
            <p>
              La garantie légale de conformité emporte obligation pour le professionnel, le cas échéant, de fournir
              toutes les mises à jour nécessaires au maintien de la conformité du bien.
            </p>
            <p>
              La garantie légale de conformité donne au consommateur droit à la réparation ou au remplacement du
              bien dans un délai de trente jours suivant sa demande, sans frais et sans inconvénient majeur pour
              lui.
            </p>
            <p>
              Si le bien est réparé dans le cadre de la garantie légale de conformité, le consommateur bénéficie
              d&apos;une extension de six mois de la garantie initiale.
            </p>
            <p>
              Si le consommateur demande la réparation du bien, mais que le vendeur impose le remplacement, la
              garantie légale de conformité est renouvelée pour une période de deux ans à compter de la date de
              remplacement du bien.
            </p>
            <p>
              Le consommateur peut obtenir une réduction du prix d&apos;achat en conservant le bien ou mettre fin au
              contrat en se faisant rembourser intégralement contre restitution du bien, si :
            </p>
            <ol>
              <li>Le professionnel refuse de réparer ou de remplacer le bien ;</li>
              <li>La réparation ou le remplacement du bien intervient après un délai de trente jours ;</li>
              <li>
                La réparation ou le remplacement du bien occasionne un inconvénient majeur pour le consommateur,
                notamment lorsque le consommateur supporte définitivement les frais de reprise ou d&apos;enlèvement
                du bien non conforme, ou s&apos;il supporte les frais d&apos;installation du bien réparé ou de
                remplacement ;
              </li>
              <li>
                La non-conformité du bien persiste en dépit de la tentative de mise en conformité du vendeur restée
                infructueuse.
              </li>
            </ol>
            <p>
              Le consommateur a également droit à une réduction du prix du bien ou à la résolution du contrat
              lorsque le défaut de conformité est si grave qu&apos;il justifie que la réduction du prix ou la
              résolution du contrat soit immédiate. Le consommateur n&apos;est alors pas tenu de demander la
              réparation ou le remplacement du bien au préalable.
            </p>
            <p>Le consommateur n&apos;a pas droit à la résolution de la vente si le défaut de conformité est mineur.</p>
            <p>
              Toute période d&apos;immobilisation du bien en vue de sa réparation ou de son remplacement suspend la
              garantie qui restait à courir jusqu&apos;à la délivrance du bien remis en état.
            </p>
            <p>
              Les droits mentionnés ci-dessus résultent de l&apos;application des articles L. 217-1 à L. 217-32 du
              code de la consommation.
            </p>
            <p>
              Le vendeur qui fait obstacle de mauvaise foi à la mise en œuvre de la garantie légale de conformité
              encourt une amende civile d&apos;un montant maximal de 300 000 euros, qui peut être porté jusqu&apos;à
              10 % du chiffre d&apos;affaires moyen annuel (article L. 241-5 du code de la consommation).
            </p>
            <p>
              Le consommateur bénéficie également de la garantie légale des vices cachés en application des articles
              1641 à 1649 du code civil, pour une durée de deux ans à compter de la découverte du défaut. Cette
              garantie donne droit à une réduction de prix si le bien est conservé ou à un remboursement intégral
              contre restitution du bien.
            </p>
          </div>
        </section>

        <section className="prose__section">
          <h2>8. Données personnelles</h2>
          <p>
            Les données transmises lors de la commande servent uniquement à la traiter et à contacter le client.
            Leur traitement est décrit dans la <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.
          </p>
        </section>

        <section className="prose__section">
          <h2>9. Réclamations, médiation et droit applicable</h2>
          <p>
            Toute réclamation est adressée à {SITE_NAME}, par e-mail à <V value={EMAIL} /> ou par téléphone au{" "}
            <V value={PHONE} />.
          </p>
          <p>
            En cas de litige non résolu, le client peut recourir gratuitement au médiateur de la consommation
            (articles L. 611-1 et suivants du Code de la consommation) : <V value={v.mediateur.nom} label="nom du médiateur" />,{" "}
            <V value={v.mediateur.adresse} label="adresse du médiateur" />, <V value={v.mediateur.site} label="site du médiateur" />.
          </p>
          <p>
            Les présentes conditions sont soumises au droit français. À défaut d&apos;accord amiable, le litige est
            porté devant la juridiction compétente selon les règles de droit commun.
          </p>
        </section>

        <section className="prose__section">
          <h2>Annexe : modèle de formulaire de rétractation</h2>
          <div className="legal-box">
            <p>
              (Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez vous rétracter du
              contrat.)
            </p>
            <p>
              À l&apos;attention de <V value={l.raisonSociale} /> ({SITE_NAME}), <V value={l.siegeSocial} />, <V value={EMAIL} /> :
            </p>
            <p>
              Je/nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation du contrat portant sur
              la vente du bien (*)/pour la prestation de services (*) ci-dessous :
            </p>
            <p>Commandé le (*)/reçu le (*) :</p>
            <p>Nom du (des) consommateur(s) :</p>
            <p>Adresse du (des) consommateur(s) :</p>
            <p>Signature du (des) consommateur(s) (uniquement en cas de notification du présent formulaire sur papier) :</p>
            <p>Date :</p>
            <p>(*) Rayez la mention inutile.</p>
          </div>
        </section>

        {HEALTH_WARNING && <p className="health-warning">{HEALTH_WARNING}</p>}
      </div>
    </section>
  );
}
