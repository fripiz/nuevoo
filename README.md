# Kit site client — Identité Studio

Base de départ de **tous** les sites sur-mesure d'Identité Studio (Next.js, hébergé sur Vercel, branché sur FidélityApp).
Tirée du site de La Bièrataise et rendue générique : légal, RGPD, CGV, SEO, sécurité et connexion FidélityApp sont déjà faits.

> Avec Claude : il suffit de dire « nouveau site pour <commerce> » (compétence **nouveau-site-client**) et de fournir les 3 éléments ci-dessous.

## Ce que Jules fournit pour chaque client

1. **La maquette papier** (photo) : ordre des sections de l'accueil, ce qui doit se voir en premier, pages voulues.
2. **Les photos et le logo** (haute définition, droits d'utilisation OK).
3. **Le questionnaire client** rempli : voir [`QUESTIONNAIRE-CLIENT.md`](./QUESTIONNAIRE-CLIENT.md).

Tout le reste (code, design, textes légaux, SEO, contrôles) est fait à partir de ce kit.

## Démarrer un nouveau site (étapes)

1. **Copier le kit** dans un nouveau dossier : `cp -R ~/Desktop/kit-site ~/Desktop/<nom-du-client>` puis `cd` dedans, `rm -rf .git node_modules`, `git init`, `npm install`.
2. **Remplir `src/site.config.ts`** avec le questionnaire. Ne jamais inventer : laisser `A_COMPLETER` tant qu'une info manque.
3. **Choisir les fonctionnalités** dans `site.config.ts → fonctionnalites` :
   | Option | Quand l'activer | Ce que ça ajoute |
   |---|---|---|
   | `produits` | Le client a des produits à montrer | /produits, une page par produit, données Google « Product » |
   | `boutique` | Commande en ligne, paiement au retrait | Panier, /panier, CGV, case CGV, bouton « Commander avec obligation de paiement » |
   | `actualites` | Il publiera des nouveautés | /actualites |
   | `agenda` | Il a des événements | /agenda |
   | `contact` | Toujours (sauf refus du client) | Formulaire → FidélityApp + email |
   | `alcool` | Vente d'alcool | Fenêtre de majorité, bandeau mineurs, message sanitaire, mentions Loi Évin, case « j'ai 18 ans » |
4. **Direction artistique** : avec la compétence `frontend-design` et la maquette papier, refaire la palette (`:root` de `src/app/globals.css`), les polices (`src/app/layout.tsx`) et la structure de l'accueil (`src/app/(site)/page.tsx`).
5. **Logo et icônes** : `public/logo.png` (+ dimensions dans `src/components/Logo.tsx`), `src/app/icon.png` (512×512), `src/app/apple-icon.png` (180×180), `src/app/favicon.ico`.
6. **Photos** dans `public/photos/` (≤ 1600 px de large, JPG/WebP, noms lisibles : `boulangerie-carbonne-facade.jpg`).
7. **Connexion FidélityApp** : suivre [`CONNEXION-FIDELITYAPP.md`](./CONNEXION-FIDELITYAPP.md).
8. **Contrôle** : `npm run verifier` → doit afficher « Rien de bloquant ».
9. **Mise en ligne** : suivre la section « Mise en ligne » ci-dessous.

## Mise en ligne

1. Créer le dépôt **privé** sur GitHub (compte `fripiz`) et pousser.
2. Vercel → *Add New Project* → importer le dépôt. Variables d'environnement : voir `.env.example`.
3. Tester la **Preview** (lien Vercel) : tout le parcours client, sur téléphone.
4. Domaine : Vercel → *Settings → Domains* → ajouter le domaine ; chez OVH, modifier **uniquement** les enregistrements A/CNAME indiqués par Vercel (**ne jamais toucher MX / TXT / NS** : ce sont les emails).
5. Après mise en ligne : Search Console (DNS TXT), envoi du sitemap, demande d'indexation, fiche Google Business, Bing (import Search Console). Détails : [`OUTILS.md`](./OUTILS.md).

## Avant la mise en ligne (manuel, en plus de `npm run verifier`)

- [ ] Commande test de bout en bout sur la Preview (si boutique) : le commerçant reçoit l'email et la commande dans FidélityApp.
- [ ] Message de contact test : reçu dans FidélityApp → Messages + par email (pas en spam).
- [ ] Mobile vérifié (iPhone + Android), PageSpeed mobile correct.
- [ ] Tests d'attaque (checklist-site-client §10) : prix/quantité modifiés, script dans un champ, /panier avec −1…
- [ ] Anciennes URLs redirigées (`site.config.ts → redirections`).
- [ ] Mention « Site réalisé par Identité Studio » acceptée par le client (clause du contrat).
- [ ] Lien d'avis Google + chevalet QR remis au client.

## Où est quoi

| Fichier | Rôle |
|---|---|
| `src/site.config.ts` | **Toutes** les infos du client et les options |
| `src/app/(site)/page.tsx` | Accueil (à refaire selon la maquette) |
| `src/app/(site)/mentions-legales`, `politique-de-confidentialite`, `politique-de-cookies`, `conditions-generales-de-vente` | Pages légales, remplies depuis la config |
| `src/lib/fidelityapp.ts` | Lecture des produits / actualités / agenda / infos pratiques |
| `src/lib/contact.ts`, `src/lib/order.ts` | Envoi des messages et commandes à FidélityApp |
| `src/app/api/revalidate` | Mise à jour immédiate quand le commerçant modifie son contenu |
| `scripts/verifier.mjs` | Contrôle avant mise en ligne |
| `CONNEXION-FIDELITYAPP.md` | Brancher le site au dashboard |
| `OUTILS.md` | Tous les comptes et outils utilisés |

## Mode brouillon

Les infos manquantes s'affichent **surlignées en jaune** en local et sur les previews, et disparaissent en production (`NEXT_PUBLIC_SITE_ENV`). En production, `robots` passe en `index` ; sur les previews tout est en `noindex`.

## Règles de référence

La checklist complète (légal, RGPD, cookies, CGV, alcool, accessibilité, SEO, 14 tests de sécurité) est la compétence **checklist-site-client** : elle prime sur ce README en cas de doute.
