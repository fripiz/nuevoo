import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

// Logo nuevoo (SVG vectoriel) : version café sur fond clair, ivoire sur fond sombre.
// Dimensions = viewBox du fichier, la hauteur est fixée en CSS.
const LOGO_WIDTH = 2713;
const LOGO_HEIGHT = 456;

type Variant = "header" | "footer" | "age";

const SRC: Record<Variant, string> = {
  header: "/logo-nuevoo.svg",
  footer: "/logo-nuevoo-ivoire.svg",
  age: "/logo-nuevoo.svg",
};

export function Logo({ variant }: { variant: Variant }) {
  // Image décorative (alt vide) : quand elle est un lien, c'est le lien qui porte le nom.
  const image = (
    <Image
      src={SRC[variant]}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      alt=""
      unoptimized
      preload={variant === "header"}
      className={`logo logo--${variant}`}
    />
  );
  if (variant === "age") return image;
  return (
    <Link href="/" className="logo-link" aria-label={`${SITE_NAME}, accueil`}>
      {image}
    </Link>
  );
}
