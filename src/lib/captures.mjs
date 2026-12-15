// Captures de l'application Mon guide montrées par le site (fichiers dans public/captures/, 540 × 960, JPEG).
// Sans dépendance à Astro : lu par les pages, par scripts/captures.mjs et par les tests.
//
// Deux origines, toutes deux de vraies captures de l'application :
// - « direct » : prises par `npm run captures` (Playwright) sur la version web publique, sans compte ni secret,
//   à chaque CI et chaque déploiement : écrans d'accueil et formulaire de création ;
// - « fiche » : captures de la fiche Google Play, versionnées dans le dépôt Monguide
//   (assets/store/screenshots/fr/), réduites en JPEG : planning, carte et formulaire d'un séjour réel, qu'un
//   robot ne peut pas obtenir sans générer un séjour sur le serveur de l'application.
// Le texte alternatif décrit l'image ; la légende reprend les libellés de l'application.

export const LARGEUR_CAPTURE = 540;
export const HAUTEUR_CAPTURE = 960;
// Poids maximal d'une capture (Lighthouse Performance) : vérifié par les tests et par scripts/captures.mjs.
export const POIDS_MAXIMAL = 150_000;

export const CAPTURES = {
  "ecran-preparer": {
    origine: "direct",
    alt: "Premier écran d'accueil de l'application Mon guide : une carte dépliée traversée d'un itinéraire en pointillés, sous le titre « Préparez votre séjour en quelques minutes ».",
    legende: "Préparez votre séjour en quelques minutes",
  },
  "ecran-suivre": {
    origine: "direct",
    alt: "Deuxième écran d'accueil de Mon guide : un chemin ponctué d'étapes sous le soleil, sous le titre « Suivez votre journée pas à pas ».",
    legende: "Suivez votre journée pas à pas",
  },
  "ecran-esprit-libre": {
    origine: "direct",
    alt: "Troisième écran d'accueil de Mon guide : une route vers le soleil couchant, sous le titre « Partez l'esprit libre ».",
    legende: "Partez l'esprit libre",
  },
  creer: {
    origine: "direct",
    alt: "Écran « Créer » de Mon guide, étape 1 sur 6 : le champ « Ville ou village de destination » et le bouton « Utiliser ma position ».",
    legende: "Créer : étape 1 sur 6, la destination",
  },
  profil: {
    origine: "fiche",
    alt: "Étape « Profil » de la création d'un séjour : trois profils d'exploration, « Patrimoine certifié », « Équilibré » (choisi) et « Explorateur ».",
    legende: "Le profil d'exploration",
  },
  etape: {
    origine: "fiche",
    alt: "Une étape du planning à Annecy : le site archéologique du Pâquier, de 10 h à 11 h, avec les badges « Monument historique » et « Pluie 8 % » et les boutons « Itinéraire », « Accéder au site » et « Remplacer cette étape ».",
    legende: "Une étape du planning",
  },
  restaurant: {
    origine: "fiche",
    alt: "Une pause gourmande du planning : un restaurant de 12 h 30 à 13 h 45, avec ses horaires du jour et les boutons « Appeler », « Site web » et « Itinéraire ».",
    legende: "Une pause gourmande",
  },
  carte: {
    origine: "fiche",
    alt: "Carte interactive d'un séjour à Annecy : cinq étapes numérotées, en pastilles colorées selon leur groupe, reliées dans l'ordre de visite.",
    legende: "La carte des étapes",
    credit: "Fond de carte © contributeurs d'OpenStreetMap",
  },
};

// Capture de l'en-tête de l'accueil, puis galeries : accueil, et pages à part entière par nom de fichier.
export const CAPTURE_BANDEAU = "ecran-preparer";
export const GALERIES = {
  accueil: ["creer", "profil", "etape", "carte"],
  fonctionnalites: ["ecran-suivre", "restaurant", "ecran-esprit-libre"],
};

/** Captures d'une galerie (nom de page), dans l'ordre ; liste vide si la page n'en a pas. */
export function galerie(nom) {
  return (GALERIES[nom] ?? []).map((id) => ({ id, ...CAPTURES[id] }));
}
