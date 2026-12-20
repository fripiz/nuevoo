import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { CONTACT_HREF, LEGAL_LINKS } from "@/lib/site";
import { EMAIL } from "@/lib/draft";
import { site } from "@/site.config";

const BOUTIQUE_LINKS = site.menu.filter((item) => item.href.startsWith("/produits"));

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__identity">
          <Logo variant="footer" />
          <p>
            Les bonnes trouvailles du quotidien, sélectionnées pour la maison, les animaux et le bien-être.
          </p>
          <SocialLinks className="footer__social" />
        </div>

        <nav aria-label="Boutique">
          <h2 className="footer__title">Boutique</h2>
          <ul className="footer__links">
            {BOUTIQUE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Aide">
          <h2 className="footer__title">Aide</h2>
          <ul className="footer__links">
            <li><Link href="/conditions-generales-de-vente">Livraison et retours</Link></li>
            <li><Link href={CONTACT_HREF}>Contact</Link></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </nav>

        <nav aria-label="Informations légales">
          <h2 className="footer__title">Informations</h2>
          <ul className="footer__links">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>© {site.nom}</p>
        <p>Paiement sécurisé · Livraison suivie</p>
      </div>
    </footer>
  );
}
