// ═══════════════════════════════════════════════════════════════════════════
//  CONFIGURATION DU SITE — le SEUL fichier à remplir pour un nouveau client.
//  Toutes les pages (accueil, légales, CGV, SEO, données Google) lisent ici.
//
//  Règle : on n'invente JAMAIS une information. Tant qu'elle manque, on laisse
//  A_COMPLETER : elle s'affiche surlignée en jaune sur les previews, et
//  `npm run verifier` bloque la mise en ligne tant qu'il en reste.
// ═══════════════════════════════════════════════════════════════════════════

export const A_COMPLETER = "[à compléter]";

export type Fonctionnalites = {
  /** Produits venant de FidélityApp (page /produits + pages produit). */
  produits: boolean;
  /** Panier + commande click & collect (payée au retrait). Exige produits = true. */
  boutique: boolean;
  /** Page /actualites (bloc « Nouveautés » de FidélityApp). */
  actualites: boolean;
  /** Page /agenda (bloc « Agenda » de FidélityApp). */
  agenda: boolean;
  /** Formulaire de contact (messages reçus dans FidélityApp + email). */
  contact: boolean;
  /** Vente d'alcool : vérification d'âge, bandeau mineurs, message sanitaire, mentions Loi Évin. */
  alcool: boolean;
};

export const site = {
  // ─── Identité ────────────────────────────────────────────────────────────
  /** Nom affiché partout (enseigne). */
  nom: "nuevoo",
  /** Adresse du site en production, sans slash final. */
  url: "https://www.nuevoo.fr", // à confirmer une fois le domaine acheté
  /** Métier en quelques mots, pour les titres Google : « boulangerie artisanale ». */
  metier: "boutique en ligne d'objets du quotidien",
  /** Ville principale + département, pour le référencement local. */
  ville: A_COMPLETER, // ville du siège (mentions légales), pas de référencement local
  departement: "Haute-Garonne",
  /** Communes autour (zone de chalandise) : citées naturellement dans les textes. */
  communesAutour: [] as string[],
  /** Phrase d'accroche de l'accueil (1 ligne). */
  accroche: "Les bonnes trouvailles du quotidien.",
  /** Description Google de l'accueil, 140 à 160 caractères. */
  description: "Objets pratiques et bien pensés pour la maison, les animaux et le bien-être, sélectionnés un à un. Livraison suivie et paiement sécurisé.",
  /** Type schema.org le plus précis : Bakery, Restaurant, BarOrPub, Brewery, Store, HairSalon, AutoRepair… */
  typeSchema: "OnlineStore",
  /** Photo principale (dans /public/photos), aussi utilisée pour les partages Facebook/WhatsApp. */
  photoPrincipale: { src: "/partage.png", alt: "nuevoo, les bonnes trouvailles du quotidien" },

  // ─── Contact public ──────────────────────────────────────────────────────
  // Les horaires, fermetures et l'adresse peuvent aussi être saisis par le
  // commerçant dans FidélityApp (bloc « Infos pratiques ») : ils remplacent
  // alors ces valeurs sans redéployer.
  contact: {
    email: A_COMPLETER,
    telephone: A_COMPLETER, // « 06 12 34 56 78 »
    adresse: A_COMPLETER, // « 12 rue de la République »
    codePostal: A_COMPLETER,
    villeAdresse: A_COMPLETER,
    /** Coordonnées GPS (Google Maps → clic droit sur le lieu). null si inconnues. */
    gps: null as { lat: number; lng: number } | null,
  },
  reseaux: {
    facebook: "",
    instagram: "",
  },

  // ─── Mentions légales (LCEN art. 6) ───────────────────────────────────────
  legal: {
    raisonSociale: A_COMPLETER,
    formeJuridique: A_COMPLETER, // « SARL au capital de 1 000 € », « EI », « EURL »…
    siegeSocial: A_COMPLETER,
    siren: A_COMPLETER,
    rcs: A_COMPLETER, // « RCS Toulouse 123 456 789 » ou « Dispensé d'immatriculation (EI) »
    tvaIntracom: A_COMPLETER, // ou « TVA non applicable, art. 293 B du CGI »
    directeurPublication: A_COMPLETER, // nom + fonction
    /** Activité réglementée (licence de débit de boissons, carte pro…). null si aucune. */
    activiteReglementee: null as string | null,
    creditsPhotos: A_COMPLETER, // « Photos : Jean Dupont » ou « Photos : La Boulangerie »
    /** Date de mise à jour affichée sur les pages légales. */
    miseAJour: "1er décembre 2026",
  },

  // ─── Vente (CGV) — uniquement si fonctionnalites.boutique ─────────────────
  vente: {
    /** Vente à distance avec livraison (true) ou click & collect (false). */
    livraison: true,
    /** Zone de livraison. */
    zoneLivraison: "France métropolitaine",
    /** Délai de livraison annoncé : celui du fournisseur, à vérifier avant d'ouvrir. */
    delaiLivraison: A_COMPLETER, // « 7 à 12 jours ouvrés »
    lieuRetrait: "aucun retrait sur place : livraison uniquement",
    delaiRetraitJours: 15,
    moyensPaiement: "carte bancaire (paiement sécurisé par Stripe)",
    /** Médiateur de la consommation : OBLIGATOIRE avant d'ouvrir la boutique. */
    mediateur: {
      nom: A_COMPLETER,
      site: A_COMPLETER,
      adresse: A_COMPLETER,
    },
    /** Exception au droit de rétractation (C. conso L221-28), ou null. */
    exceptionRetractation: null as string | null,
  },

  // ─── Fonctionnalités ─────────────────────────────────────────────────────
  fonctionnalites: {
    produits: true,
    boutique: true,
    actualites: false,
    agenda: false,
    contact: true,
    alcool: false,
  } satisfies Fonctionnalites as Fonctionnalites,

  // ─── FidélityApp ─────────────────────────────────────────────────────────
  fidelityapp: {
    /** ID du commerçant (UUID) : FidélityApp → /admin → ligne du commerce. Public, pas un secret. */
    merchantId: "",
  },

  // ─── Navigation ──────────────────────────────────────────────────────────
  /** Liens du menu (les pages désactivées sont retirées automatiquement). */
  // Les catégories pointent vers les rubriques de /produits (catégories saisies dans FidélityApp).
  menu: [
    { label: "Nouveautés", href: "/produits" },
    { label: "Maison", href: "/produits#maison" },
    { label: "Animaux", href: "/produits#animaux" },
    { label: "Bien-être", href: "/produits#bien-etre" },
    { label: "Cuisine", href: "/produits#cuisine" },
    { label: "Contact", href: "/contact" },
  ],

  // ─── Page « À propos » ───────────────────────────────────────────────────
  aPropos: {
    titre: "Moins de produits, mieux choisis",
    paragraphes: [
      "nuevoo sélectionne des objets pratiques pour la maison, les animaux et le bien-être : des produits utiles au quotidien, choisis un à un.",
      A_COMPLETER, // quelques mots sur toi : qui choisit les produits, depuis où
    ] as string[],
  },

  // ─── Anciennes adresses (refonte) → nouvelles pages, redirection 301 ─────
  redirections: [] as { ancienne: string; nouvelle: string }[],
};

export type SiteConfig = typeof site;
