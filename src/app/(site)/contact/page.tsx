import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PracticalInfoBlock } from "@/components/PracticalInfoBlock";
import { getPracticalInfo } from "@/lib/fidelityapp";
import { FEATURES, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact et accès",
  description: `Une question sur une commande ou un produit ? Écrivez à ${SITE_NAME} : réponse rapide par e-mail.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const info = await getPracticalInfo();
  return (
    <section className="section tone-beige page">
      <div className="container">
        <h1 className="page__title">Contact</h1>
        <PracticalInfoBlock info={info} />
        {FEATURES.contact && (
          <div className="contact-form-wrap">
            <h2 className="section__title">Nous écrire</h2>
            <ContactForm />
          </div>
        )}
      </div>
    </section>
  );
}
