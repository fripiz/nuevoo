import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `${site.aPropos.titre} · ${SITE_NAME}`,
  description: `${SITE_NAME} sélectionne des objets pratiques pour la maison, les animaux et le bien-être. Découvrez notre démarche.`,
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  return (
    <section className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">{site.aPropos.titre}</h1>
        {site.aPropos.paragraphes.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
    </section>
  );
}
