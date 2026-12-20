#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════════
//  npm run verifier — contrôle AVANT toute mise en ligne en production.
//  Bloque (code de sortie 1) s'il reste un problème ; à lancer après chaque
//  modification importante et avant de brancher le nom de domaine.
// ═══════════════════════════════════════════════════════════════════════════
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");
const errors = [];
const warnings = [];
const ok = [];

function walk(dir, out = []) {
  for (const name of readdirSync(join(root, dir))) {
    const path = join(dir, name);
    if (statSync(join(root, path)).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

// ── 1. Configuration : plus aucun « à compléter » ────────────────────────────
const config = read("src/site.config.ts");
// Retire les commentaires (sans toucher aux « https:// »)
const activeConfig = config.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'])\/\/.*$/gm, "$1");
const features = Object.fromEntries(
  [...activeConfig.matchAll(/^\s*(produits|boutique|actualites|agenda|contact|alcool):\s*(true|false)/gm)].map((m) => [m[1], m[2] === "true"]),
);
// Le bloc « vente » (CGV) ne compte que si la boutique est ouverte
const venteBlock = activeConfig.match(/\n\s*vente:\s*{[\s\S]*?\n\s*},\n/)?.[0] ?? "";
const checked = features.boutique ? activeConfig : activeConfig.replace(venteBlock, "\n");
const blocking = [...checked.matchAll(/(\w+):\s*A_COMPLETER/g)].map((m) => m[1]);
if (blocking.length) errors.push(`site.config.ts : ${blocking.length} champ(s) encore « à compléter » : ${[...new Set(blocking)].join(", ")}`);
else ok.push("site.config.ts complet");
if (/\[A_COMPLETER\]|paragraphes: \[A_COMPLETER\]/.test(activeConfig)) errors.push("site.config.ts : texte « À propos » encore à compléter");
if (/url: "https:\/\/www\.exemple\.fr"/.test(activeConfig)) errors.push("site.config.ts : url encore sur www.exemple.fr");
if (/merchantId: ""/.test(activeConfig) && !process.env.NEXT_PUBLIC_FIDELITYAPP_MERCHANT_ID) {
  errors.push("site.config.ts : fidelityapp.merchantId vide (produits, contact et commandes ne marcheront pas)");
}
if (features.boutique && !features.produits) errors.push("boutique = true exige produits = true");
if (features.boutique) {
  const med = activeConfig.match(/mediateur:\s*{([\s\S]*?)}/)?.[1] ?? "";
  if (/A_COMPLETER/.test(med)) errors.push("Boutique ouverte sans médiateur de la consommation (OBLIGATOIRE, C. conso L612-1)");
}

// ── 2. Contenu : marqueurs oubliés dans les pages ───────────────────────────
const sources = walk("src").filter((f) => /\.(tsx?|css)$/.test(f));
const leftovers = [];
for (const file of sources) {
  const text = read(file);
  if (/lorem ipsum|TODO|FIXME|exemple\.fr/i.test(text) && !file.endsWith("site.config.ts")) leftovers.push(file);
}
if (leftovers.length) warnings.push(`Marqueurs à relire (TODO, lorem, exemple.fr) : ${leftovers.join(", ")}`);

// ── 3. SEO ──────────────────────────────────────────────────────────────────
const pages = sources.filter((f) => /app\/.*page\.tsx$/.test(f));
const noMeta = pages.filter((f) => {
  const t = read(f);
  return !/export (const metadata|async function generateMetadata)/.test(t) && !/app\/\(site\)\/page\.tsx$/.test(f) && !/panier/.test(f);
});
if (noMeta.length) errors.push(`Pages sans titre/description Google : ${noMeta.join(", ")}`);
else ok.push("Chaque page a ses métadonnées");
const multiH1 = pages.filter((f) => (read(f).match(/<h1[\s>]/g) ?? []).length > 1);
if (multiH1.length) warnings.push(`Plusieurs <h1> sur : ${multiH1.join(", ")}`);
const photo = activeConfig.match(/photoPrincipale:\s*{\s*src:\s*"([^"]+)"/)?.[1];
if (photo && !existsSync(join(root, "public", photo))) errors.push(`Photo principale introuvable : public${photo}`);
for (const icon of ["src/app/icon.png", "src/app/apple-icon.png", "src/app/favicon.ico"]) {
  if (!existsSync(join(root, icon))) errors.push(`Icône manquante : ${icon} (onglet du navigateur, résultats Google, écran d'accueil)`);
}
if (!existsSync(join(root, "public/logo.png"))) errors.push("Logo manquant : public/logo.png (et ajuster LOGO_WIDTH/HEIGHT dans components/Logo.tsx)");

// ── 4. Sécurité ─────────────────────────────────────────────────────────────
const clientFiles = sources.filter((f) => /^\s*["']use client["']/.test(read(f)));
const secretPattern = /(SERVICE_ROLE|SECRET|sk_live_|sk_test_|re_[A-Za-z0-9]{8}|sb_secret_|PRIVATE_KEY)/;
const leaking = clientFiles.filter((f) => secretPattern.test(read(f)));
if (leaking.length) errors.push(`Secret possible dans un fichier envoyé au navigateur : ${leaking.join(", ")}`);
const publicSecrets = sources.filter((f) => /NEXT_PUBLIC_[A-Z_]*(SECRET|KEY|TOKEN)/.test(read(f)));
if (publicSecrets.length) errors.push(`Variable NEXT_PUBLIC_ qui ressemble à un secret : ${publicSecrets.join(", ")}`);
const gitignore = existsSync(join(root, ".gitignore")) ? read(".gitignore") : "";
if (!/^\.env\*/m.test(gitignore)) errors.push(".gitignore ne protège pas les fichiers .env*");
try {
  const tracked = execSync("git ls-files", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString();
  const envTracked = tracked.split("\n").filter((f) => /(^|\/)\.env(?!\.example)/.test(f));
  if (envTracked.length) errors.push(`Fichier .env suivi par git : ${envTracked.join(", ")} — le retirer ET changer les clés`);
  const history = execSync("git log --all --name-only --pretty=format:", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString();
  if (/(^|\/)\.env(?!\.example)/m.test(history)) errors.push("Un fichier .env a été commité dans l'historique : changer les clés concernées");
  ok.push("Aucun .env dans git");
} catch {
  warnings.push("Pas encore de dépôt git : vérification .env sautée");
}
const nextConfig = read("next.config.ts");
for (const header of ["frame-ancestors", "X-Content-Type-Options", "Referrer-Policy"]) {
  if (!nextConfig.includes(header)) errors.push(`En-tête de sécurité manquant dans next.config.ts : ${header}`);
}
const dangerous = sources.filter((f) => /dangerouslySetInnerHTML/.test(read(f)) && !/application\/ld\+json/.test(read(f)));
if (dangerous.length) errors.push(`dangerouslySetInnerHTML hors données structurées : ${dangerous.join(", ")}`);

// ── 5. Légal selon les options ──────────────────────────────────────────────
if (features.alcool && !existsSync(join(root, "public/legal/bandeau-mineurs-marianne.png"))) {
  errors.push("Vente d'alcool : image du bandeau mineurs manquante (public/legal/bandeau-mineurs-marianne.png)");
}

// ── Résultat ────────────────────────────────────────────────────────────────
const line = (icon, list) => list.forEach((m) => console.log(`${icon} ${m}`));
console.log("\nContrôle avant mise en ligne\n");
line("✅", ok);
line("⚠️ ", warnings);
line("❌", errors);
console.log(
  errors.length
    ? `\n${errors.length} problème(s) bloquant(s) : ne pas mettre en production.\n`
    : "\nRien de bloquant. Reste la checklist manuelle (README → « Avant la mise en ligne »).\n",
);
process.exit(errors.length ? 1 : 0);
