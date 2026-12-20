@AGENTS.md

# Kit site client — Identité Studio

Avant tout travail sur un site issu de ce kit :
1. Lire `README.md` (étapes), `CONNEXION-FIDELITYAPP.md`, et la compétence **checklist-site-client**.
2. Toutes les données du client sont dans `src/site.config.ts`. Ne jamais inventer un fait (prix, SIREN,
   horaires, médiateur…) : laisser `A_COMPLETER` et lister ce qui manque à Jules.
3. Design : compétence **frontend-design** + maquette papier de Jules. Changer palette (`:root` de
   `globals.css`), polices (`app/layout.tsx`) et structure de l'accueil ; ne pas livrer le style par défaut.
4. Sécurité : aucun secret côté navigateur, aucun prix envoyé par le navigateur, pas de
   `dangerouslySetInnerHTML` hors JSON-LD, en-têtes de `next.config.ts` conservés.
5. Avant de dire « prêt » : `npx tsc --noEmit`, `npm run lint`, `npm run verifier`.
6. Commits avec l'auteur `Pigner <pignerjules@gmail.com>` (sinon Vercel Hobby bloque le déploiement) ;
   Jules pousse lui-même : lui donner la commande `git push` exacte.
