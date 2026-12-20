# Connecter un site à FidélityApp

Le site lit et envoie tout via l'**API publique FidélityApp** (`https://fidelityapp.fr/api/public/merchant/<ID>/…`).
Le commerçant gère son contenu dans son dashboard ; le site se met à jour seul.

## Ce qui passe par FidélityApp

| Sur le site | Dans le dashboard du commerçant | Bloc à activer (/admin) | API |
|---|---|---|---|
| Produits, prix, photos (10 max), formats | Mon site → Boutique | `boutique` | `GET …/blocks/boutique` |
| Actualités | Mon site → Nouveautés | `nouveautes` | `GET …/blocks/nouveautes` |
| Agenda | Mon site → Agenda | `agenda` | `GET …/blocks/agenda` |
| Carte / menus (restaurant) | Mon site → Menu | `menu` | `GET …/blocks/menu` |
| Adresse, horaires, fermetures | Infos pratiques | `infos` | `GET …/blocks/infos` |
| Formulaire de contact | Messages (+ email + notification) | `contact` | `POST …/contact` |
| Commandes click & collect | Ventes / Messages (+ email) | `boutique` | `POST …/orders` |

Un bloc non activé renvoie 404 : le site affiche alors simplement une liste vide (pas d'erreur).

## Étapes (dans l'ordre)

### 1. Créer le commerçant
1. Se connecter à **fidelityapp.fr/admin** (compte super admin).
2. *Créer un commerce* : nom, type, **domaine du site** (`www.client.fr`, sans https), et **cocher les blocs**
   utilisés par le site (voir tableau ; ne cocher que ce qui sert). Un **code d'activation** est généré.
3. Noter l'**ID du commerçant** (UUID) affiché sur la ligne du commerce.

### 2. Renseigner le site
- `src/site.config.ts → fidelityapp.merchantId` = l'ID (il est public, ce n'est pas un secret).
- Optionnel : variable Vercel `NEXT_PUBLIC_FIDELITYAPP_MERCHANT_ID` pour pointer une Preview vers un compte de test.

### 3. Mise à jour immédiate (revalidation)
Sans ça, le site se met à jour toutes les 5 minutes ; avec, instantanément.
1. Le secret est **le même pour tous les sites** : c'est la variable `SITE_REVALIDATE_SECRET` du projet Vercel
   **FidélityApp** (Settings → Environment Variables → afficher la valeur). Ne jamais l'envoyer dans un chat.
2. Projet Vercel **du site** → *Settings → Environment Variables* → `SITE_REVALIDATE_SECRET` = cette même valeur.
3. Le domaine renseigné à l'étape 1 doit être celui du site en production (FidélityApp appelle
   `https://<domaine>/api/revalidate`).
4. Redéployer le site.

### 4. Blocs à modifier plus tard
Si le client veut une nouvelle rubrique (ex. agenda), l'activer dans /admin pour ce commerce, puis
`fonctionnalites.agenda = true` dans `site.config.ts` et redéployer.

### 5. Aperçu dans le dashboard
Dans /admin, renseigner l'**URL d'aperçu** (`site_preview_url`) : le commerçant voit son site dans « Mon site ».
Le site autorise déjà l'affichage en iframe par `fidelityapp.fr` (en-tête `frame-ancestors` dans `next.config.ts`).

### 6. Emails du commerçant
**Avant d'ouvrir le contact ou les commandes**, le compte doit avoir un vrai email :
- soit le client active son compte avec le code d'activation (lien `fidelityapp.fr/activer/<code>`),
- soit Jules renseigne l'email de contact dans /admin.
Un compte encore en `en-attente+…@fidelityapp.fr` **ne reçoit aucune notification**.

Les emails partent de `noreply@fidelityapp.fr` au nom du commerce ; « Répondre » écrit directement au client.

### 7. Vente d'alcool
Si le commerçant vend de l'alcool, FidélityApp exige la case « j'ai 18 ans » à la commande (`adultConfirmed`).
Dans Supabase, la colonne `merchants.sells_alcohol` doit être à `true` pour ce commerce
(fichier `supabase/vente-alcool.sql` de FidélityApp). Pour un commerce sans alcool : `false`.

### 8. Tester (sur la Preview)
- [ ] Les produits / actualités / horaires s'affichent.
- [ ] Modifier un produit dans le dashboard → visible sur le site en quelques secondes.
- [ ] Envoyer un message de contact → reçu dans Messages + par email.
- [ ] Passer une commande test → reçue dans le dashboard + email au commerçant et au client.
- [ ] Activer le panier en production seulement après ces tests (`fonctionnalites.boutique = true`).

## Sécurité (déjà en place côté FidélityApp)

- Les prix sont **toujours relus en base** : le site n'envoie que des identifiants et des quantités.
- Quantités entières 1–99, champs bornés, champ piège anti-robots, limites par email/IP.
- Les emails sont échappés (pas d'injection de code par un nom ou un message).
- Aucun secret n'est nécessaire côté site, à part `SITE_REVALIDATE_SECRET` (serveur uniquement).
