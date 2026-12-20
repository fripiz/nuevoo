# Les outils d'Identité Studio / FidélityApp

Toujours les mêmes outils, pour tous les sites. Les prix et limites sont ceux connus fin 2026 :
**vérifier la page tarifs avant de passer à une offre payante**.
⚠️ Aucun mot de passe ni clé dans ce fichier : ils restent dans Vercel (variables d'environnement) ou un gestionnaire de mots de passe.

## Développement

| Outil | Lien | Sert à | Compte / offre |
|---|---|---|---|
| **VS Code** | code.visualstudio.com | Écrire le code (avec Claude Code dans VS Code) | Gratuit |
| **Claude** | claude.ai | Développement, audit, textes, design | Abonnement de Jules |
| **GitHub** | github.com/fripiz | Code de chaque site, **dépôts toujours privés** | Compte `fripiz`, gratuit |
| **Node.js / npm** | nodejs.org | Installer et lancer les sites en local (`npm install`, `npm run dev`) | Gratuit (version LTS) |
| **Terminal** (Mac) | — | `git push`, `npm run verifier` | — |

## Hébergement et données

| Outil | Lien | Sert à | Offre actuelle → quand passer en payant |
|---|---|---|---|
| **Vercel** | vercel.com (équipe *PIGNER-projects*) | Héberger FidélityApp, identitestudio.com et tous les sites clients ; previews automatiques à chaque push | **Hobby** (gratuit, usage non commercial en théorie). Passer en **Pro** (~20 $/mois, projets illimités) dès qu'un site client a du trafic réel ou pour être en règle avec l'usage commercial |
| **Supabase** | supabase.com | Base de données et fichiers (photos) de FidélityApp | Gratuit ; passer en **Pro** (~25 $/mois) au premier vrai client payant (sauvegardes quotidiennes, pas de mise en pause) |
| **OVHcloud** | ovhcloud.com | Noms de domaine (+ zone DNS) | Payé par domaine (~10–15 €/an) ; e-mails pro en option |

## E-mails

| Outil | Lien | Sert à | Offre → quand passer en payant |
|---|---|---|---|
| **Resend** | resend.com | E-mails envoyés par FidélityApp (commandes, messages, codes) et formulaire d'identitestudio.com | Gratuit (≈ 3 000 e-mails/mois, 100/jour, 1 domaine vérifié : `fidelityapp.fr`). **Pro** si dépassement ou pour envoyer depuis le domaine de chaque client |
| **Gmail** | gmail.com | `contactidentitestudio@gmail.com` (contact Identité Studio) | Gratuit |
| **Mail-tester** | mail-tester.com | Vérifier que les e-mails n'arrivent pas en spam (SPF/DKIM/DMARC) | Gratuit |

## Paiement

| Outil | Lien | Sert à | Coût |
|---|---|---|---|
| **Stripe** | dashboard.stripe.com | Acomptes de réservation et paiements en ligne (Stripe Connect : chaque commerçant a son compte) | Commission par transaction, pas d'abonnement |

## Référencement et visibilité

| Outil | Lien | Sert à |
|---|---|---|
| **Google Search Console** | search.google.com/search-console | Validation du domaine (DNS TXT chez OVH), sitemap, indexation, requêtes et positions |
| **Bing Webmaster Tools** | bing.com/webmasters | Import direct depuis la Search Console |
| **Google Business Profile** | business.google.com | Fiche Google Maps du client (et d'Identité Studio) — levier n°1 en local |
| **PageSpeed Insights** | pagespeed.web.dev | Vitesse et qualité mobile (viser LCP < 2,5 s) |
| **Test des résultats enrichis** | search.google.com/test/rich-results | Vérifier les données structurées (LocalBusiness, Product) |
| **Apple Business Connect** | businessconnect.apple.com | Fiche dans Plans (iPhone) |

## Fidélité / Wallet

| Outil | Lien | Sert à | Statut |
|---|---|---|---|
| **Google Wallet (Pay & Wallet Console)** | pay.google.com/business/console | Cartes de fidélité dans Google Wallet (Android) | Actif |
| **Apple Developer** | developer.apple.com | Cartes Apple Wallet (iPhone) | ~99 $/an, compte pas encore actif |

## Surveillance

| Outil | Lien | Sert à |
|---|---|---|
| **UptimeRobot** | uptimerobot.com | Alerte si un site ou l'API FidélityApp tombe (offre gratuite suffisante au début) |
| **Logs Vercel** | vercel.com → projet → Logs | Erreurs, activité anormale |

## Design et contenu

| Outil | Lien | Sert à |
|---|---|---|
| **Canva** | canva.com | Visuels réseaux sociaux, chevalets QR d'avis, présentations |
| **Claude (Design)** | claude.ai | Maquettes et pistes graphiques avant le code |

## Où sont les variables secrètes

| Variable | Où | Projet |
|---|---|---|
| `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `CRON_SECRET`, `SITE_REVALIDATE_SECRET`, `ANTHROPIC_API_KEY`, clés Google Wallet, VAPID | Vercel → FidélityApp → Settings → Environment Variables | FidélityApp |
| `SITE_REVALIDATE_SECRET` (même valeur que FidélityApp) | Vercel → projet du site | Chaque site client |
| `RESEND_API_KEY` (clé dédiée, « Sending access ») | Vercel → identite-studio | identitestudio.com |

Si une clé a fuité (commit, capture, chat) : la **régénérer** dans l'outil concerné puis la remplacer dans Vercel et redéployer.
