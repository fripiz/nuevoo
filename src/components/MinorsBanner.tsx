import Image from "next/image";

// Bandeau obligatoire des sites de vente d'alcool en ligne : article 4 et
// annexes 4 et 6 de l'arrêté du 17 octobre 2016 (Code de la santé publique,
// art. L. 3342-4). Pages d'accueil et de paiement, toute la largeur, fixe (non animé), position
// libre sur la page (ici en bas, avant le footer),
// non modifiable. Texte et logo repris du modèle de l'annexe 4 (JO n° 0247 du
// 22 octobre 2016, texte 13) ; mise en page de l'annexe 6 :
//   1er niveau Helvetica Neue gras ; 2e niveau regular ;
//   3e niveau medium (références juridiques), ferré à droite.
//   Noir 100 % sur blanc, cadre ≥ 3 pt de bord à bord, 60 px de haut minimum.
export function MinorsBanner() {
  return (
    <aside className="minors-banner" aria-label="Interdiction de vente d'alcool aux mineurs">
      <div className="minors-banner__frame">
        <Image
          src="/legal/bandeau-mineurs-marianne.png"
          alt="République française"
          width={304}
          height={192}
          className="minors-banner__logo"
        />
        <div className="minors-banner__texts">
          <p className="minors-banner__l1">
            Interdiction de vente de boissons alcooliques aux mineurs de moins de 18 ans
          </p>
          <p className="minors-banner__l2">
            La preuve de majorité de l&apos;acheteur est exigée au moment de la vente en ligne.
          </p>
          <p className="minors-banner__l3">CODE DE LA SANTÉ PUBLIQUE, ART. L. 3342-1 et L. 3353-3</p>
        </div>
      </div>
    </aside>
  );
}
