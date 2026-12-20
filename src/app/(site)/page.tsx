import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice, getProducts, type Product } from "@/lib/fidelityapp";
import { skipOptimization } from "@/lib/image";
import { CONTACT_HREF, SITE_NAME, SITE_URL } from "@/lib/site";
import { site } from "@/site.config";

// Accueil nuevoo, d'après la maquette validée (maquette/accueil.html).
// Produits : ceux de FidélityApp (bloc boutique). Le produit du moment est le
// premier produit « mis en avant » ; les nouveautés, les suivants.

const UNIVERS = [
  { nom: "Maison", texte: "Rangement, déco, astuces", href: "/produits#maison", ton: "lin", icone: "maison" },
  { nom: "Animaux", texte: "Confort et balades", href: "/produits#animaux", ton: "sable", icone: "animaux" },
  { nom: "Bien-être", texte: "Prendre soin de soi", href: "/produits#bien-etre", ton: "expresso", icone: "bien-etre" },
  { nom: "Cuisine", texte: "Gestes simplifiés", href: "/produits#cuisine", ton: "dore", icone: "cuisine" },
] as const;

function UniversIcon({ name }: { name: (typeof UNIVERS)[number]["icone"] }) {
  const paths: Record<typeof name, React.ReactNode> = {
    maison: <><path d="M20 50 50 24l30 26v30H20z" /><path d="M42 80V60h16v20" /></>,
    animaux: <><ellipse cx="50" cy="62" rx="16" ry="13" /><circle cx="30" cy="40" r="7" /><circle cx="44" cy="30" r="7" /><circle cx="58" cy="30" r="7" /><circle cx="72" cy="40" r="7" /></>,
    "bien-etre": <path d="M50 82c-18-10-28-22-28-36a14 14 0 0 1 28-6 14 14 0 0 1 28 6c0 14-10 26-28 36z" />,
    cuisine: <><path d="M24 44h52v12a20 20 0 0 1-20 20H44a20 20 0 0 1-20-20z" /><path d="M76 48h6a6 6 0 0 1 0 12h-7" /><path d="M40 34c0-6 6-6 6-12M54 34c0-6 6-6 6-12" /></>,
  };
  return (
    <svg viewBox="0 0 100 100" className="univers__icon" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

// Visuel de repli quand le produit n'a pas encore de photo.
function ProduitIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="hero__illustration" aria-hidden="true">
      <ellipse cx="100" cy="176" rx="70" ry="10" fill="#3A2A1F" opacity=".12" />
      <path d="M38 112c0-8 6-14 14-14h96c8 0 14 6 14 14v44c0 12-10 20-22 20H60c-12 0-22-8-22-20z" fill="#FAF7F2" />
      <path d="M38 124h124" stroke="#D9C7AE" strokeWidth="2" />
      <ellipse cx="100" cy="100" rx="58" ry="10" fill="#CDB083" opacity=".55" />
      <path d="M100 52c-14 0-22 14-22 30 0 10 8 18 22 18s22-8 22-18c0-16-8-30-22-30z" fill="#FAF7F2" stroke="#D9C7AE" strokeWidth="2" />
      <path d="M100 30v22" stroke="#B08D57" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="146" r="5" fill="#B08D57" />
    </svg>
  );
}

function ProduitVisuel({ product, sizes, priority }: { product: Product | undefined; sizes: string; priority?: boolean }) {
  if (!product?.imageUrl) return <ProduitIllustration />;
  return (
    <Image
      src={product.imageUrl}
      alt={product.name}
      fill
      priority={priority}
      sizes={sizes}
      unoptimized={skipOptimization(product.imageUrl)}
      className="visuel__photo"
    />
  );
}

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);
  const vedette = featured[0] ?? products[0];
  const nouveautes = products.filter((p) => p.id !== vedette?.id).slice(0, 4);

  const onlineStore = {
    "@context": "https://schema.org",
    "@type": site.typeSchema,
    name: SITE_NAME,
    url: SITE_URL,
    description: site.description,
    logo: `${SITE_URL}/logo-nuevoo.svg`,
  };

  return (
    <>
      <section className="hero container">
        <div className="hero__text">
          <p className="eyebrow">Nouvelle sélection</p>
          <h1 className="hero__title">
            Les bonnes trouvailles <em>du quotidien</em>.
          </h1>
          <p className="hero__subtitle">
            Des objets pratiques et bien pensés pour la maison, vos animaux et votre bien-être, choisis un à un.
          </p>
          <div className="hero__ctas">
            <Link href="/produits" className="btn">Découvrir la sélection →</Link>
            <Link href="#nouveautes" className="btn btn--outline">Nos nouveautés</Link>
          </div>
        </div>

        <div className="visuel">
          <span className="visuel__badge">Nouveauté</span>
          <ProduitVisuel product={vedette} sizes="(min-width: 900px) 45vw, 100vw" priority />
          {vedette && (
            <Link href={`/produits/${vedette.slug}`} className="visuel__pastille">
              <Image src="/icone-nuevoo.svg" alt="" width={44} height={44} unoptimized className="visuel__pastille-icon" />
              <span>
                <small>Produit du moment</small>
                <strong>{vedette.name}</strong>
              </span>
            </Link>
          )}
        </div>
      </section>

      <ul className="reassu container" aria-label="Nos engagements">
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>
          <p><strong>Livraison suivie</strong><span>Numéro de suivi inclus</span></p>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
          <p><strong>Paiement sécurisé</strong><span>Carte bancaire, Apple Pay</span></p>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></svg>
          <p><strong>14 jours</strong><span>Pour changer d&apos;avis</span></p>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z" /></svg>
          <p><strong>Une vraie personne</strong><span>Pour répondre à vos questions</span></p>
        </li>
      </ul>

      <section className="section container" aria-labelledby="univers-titre">
        <div className="section__head">
          <div>
            <p className="eyebrow">Univers</p>
            <h2 id="univers-titre" className="section__title">Explorer par envie</h2>
          </div>
          <Link href="/produits" className="section__link">Tout voir</Link>
        </div>
        <ul className="univers">
          {UNIVERS.map((u) => (
            <li key={u.nom}>
              <Link href={u.href} className={`univers__card univers__card--${u.ton}`}>
                <UniversIcon name={u.icone} />
                <span className="univers__nom">{u.nom}</span>
                <span className="univers__texte">{u.texte}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="nouveautes" className="section container" aria-labelledby="nouveautes-titre">
        <div className="section__head">
          <div>
            <p className="eyebrow">Arrivages</p>
            <h2 id="nouveautes-titre" className="section__title">Les nouveautés</h2>
          </div>
          <Link href="/produits" className="section__link">Toute la sélection</Link>
        </div>
        {nouveautes.length > 0 ? (
          <ul className="product-grid">
            {nouveautes.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <p className="empty">Les premières trouvailles arrivent très bientôt.</p>
        )}
      </section>

      {vedette && (
        <section className="section container" aria-labelledby="vedette-titre">
          <div className="vedette">
            <div className="vedette__texte">
              <p className="eyebrow">Le produit du moment</p>
              <h2 id="vedette-titre">{vedette.name}</h2>
              {vedette.description && <p>{vedette.description}</p>}
              {vedette.price !== null && <p className="vedette__prix">{formatPrice(vedette.price)}</p>}
              <Link href={`/produits/${vedette.slug}`} className="btn btn--gold">Voir le produit →</Link>
            </div>
            <div className="vedette__visuel">
              <ProduitVisuel product={vedette} sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
          </div>
        </section>
      )}

      <section className="section container" aria-labelledby="promesse-titre">
        <div className="section__head section__head--center">
          <div>
            <p className="eyebrow">Notre promesse</p>
            <h2 id="promesse-titre" className="section__title">Moins de produits, mieux choisis.</h2>
          </div>
        </div>
        <ol className="promesse">
          <li>
            <span className="promesse__num">01</span>
            <h3>Sélectionnés un à un</h3>
            <p>Chaque produit est choisi pour son utilité au quotidien avant d&apos;arriver dans la boutique.</p>
          </li>
          <li>
            <span className="promesse__num">02</span>
            <h3>Une vraie personne</h3>
            <p>Une question sur une commande ? Écrivez-nous, une personne vous répond.</p>
          </li>
          <li>
            <span className="promesse__num">03</span>
            <h3>14 jours pour changer d&apos;avis</h3>
            <p>Le produit ne vous convient pas ? Vous pouvez nous le retourner et être remboursé.</p>
          </li>
        </ol>
      </section>

      <section className="container">
        <div className="appel">
          <p className="eyebrow">Une question ?</p>
          <h2>On vous répond avec plaisir</h2>
          <p>Un doute sur un produit, une livraison ou un retour : écrivez-nous.</p>
          <Link href={CONTACT_HREF} className="btn">Nous écrire</Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(onlineStore).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
