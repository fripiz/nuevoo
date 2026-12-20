import type { Metadata } from "next";
import Link from "next/link";
import { NAV_ITEMS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

// 404 utile : liens vers les pages principales plutôt qu'une impasse.
export default function NotFound() {
  return (
    <main className="section tone-beige page">
      <div className="container prose">
        <h1 className="page__title">Page introuvable</h1>
        <p>Cette page n&apos;existe pas ou a changé d&apos;adresse. Voici les pages principales de {SITE_NAME} :</p>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
