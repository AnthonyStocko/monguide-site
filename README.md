# monguide-site
Site vitrine de l'application Mon guide

Site vitrine de [Mon guide](https://monguide.mgapp.workers.dev/), l'application qui prépare un séjour touristique
jour par jour en France et en Europe. Copie du gabarit [site-template](https://github.com/AnthonyStocko/site-template) :
site statique construit avec [Astro](https://astro.build/) et publié sur GitHub Pages, responsive (mobile d'abord),
accessible (WCAG 2.1 AA), sans cookie, sans traceur, sans ressource tierce ni serveur.

## Ce que montre le site

- **Accueil** (`textes/accueil.md`) : promesse, liens de téléchargement (Google Play pour Android, version web pour
  iPhone et ordinateur), capture de l'application, galerie « Mon guide en images », appel final.
- **Fonctionnalités** (`textes/fonctionnalites.md`, `page: true`) : liste des fonctionnalités, galerie, appel final.
- **Nouveautés** (`textes/nouveautes.md`, `page: true`) : derniers changements de l'application, un intertitre
  `## Version x.y.z (mois année)` par version, la plus récente en premier (format et ordre vérifiés par les tests :
  un écart arrête la construction). À compléter à la main à chaque version publiée, d'après les notes de version de
  `store/listing.md` (dépôt Monguide).
- **Mentions légales**, **confidentialité**, **404**, `sitemap.xml`, `robots.txt` (pages fixes du gabarit).
- Contact : lien `mailto:` vers l'adresse publique de l'application (`contact` d'`accueil.md`), jamais de formulaire.

Identité visuelle reprise de l'application (dépôt Monguide, `docs/design-system.md` et `src/index.css`) : fond sable
`#F7F3EC`, texte `#0F172A`, vert `#047857` pour les boutons, bleu `#0369A1` pour les liens et le focus ; titres en
Fraunces 600, texte en Inter ; icône de l'application (`public/favicon.svg`, en-tête). Adresses de l'application :
`src/lib/application.mjs`, reprises de la rubrique `public` de `rules.js` du dépôt Monguide.

Les textes sont ceux de l'agent communication, affichés tels quels : le front matter seul est ajouté. Un texte qui
commence par `# Son titre` (identique au `titre` du front matter) voit ce titre retiré au rendu, puisque la mise en
page l'écrit déjà (`src/lib/titre-markdown.mjs`) : un seul h1 par page.

## Contenu, lu à la construction

### Textes : `textes/*.md`

Un fichier par page ou par section, en Markdown, avec un front matter :

```markdown
---
titre: Comment ça marche        # obligatoire : h1 d'une page, h2 d'une section, <title>
description: En trois étapes.   # obligatoire : balise meta description (SEO)
ordre: 20                       # facultatif (100 par défaut) : rang dans l'accueil ou dans la navigation
page: true                      # facultatif : page à part entière /comment-ca-marche/ ; sinon section de l'accueil
---

Le texte, en Markdown.
```

- `accueil.md` est **obligatoire** : son titre est le h1 de l'accueil, son texte l'introduction. Il peut aussi
  porter `nom` (nom du site dans l'en-tête et les titres ; sinon son titre), `contact` (une adresse `mailto:` ou
  `https://`, lien du pied de page : jamais de formulaire) et `contact_libelle` (texte de ce lien).
- Une page peut porter `menu` : libellé court dans la navigation (sinon son titre).
- Les autres fichiers sont des **sections** de l'accueil (titre en h2 : leurs intertitres commencent à `###`), ou des
  **pages** avec `page: true` (titre en h1 : intertitres à partir de `##`), listées dans la navigation. L'adresse
  d'une page est le nom du fichier ; `mentions-legales`, `confidentialite`, `404`, `index` et `accueil` sont
  réservés.
- Un champ manquant ou invalide arrête la construction avec un message clair.
- Liens et images internes s'écrivent depuis la racine du site : `[Confidentialité](/confidentialite/)`,
  `![Écran « Créer » de l'application](/captures/creer.jpg)`. La base de publication (`/mon-site/`) est ajoutée
  à la construction. Le HTML brut écrit dans un texte n'est pas réécrit : les tests de construction le signalent.
- Chaque image a un texte alternatif qui la décrit (`![description](…)`).

### Charte : `CHARTE.md`

Document libre de l'agent communication. Les déclarations de variables CSS qu'il contient (`--nom: valeur;`, de
préférence dans un bloc de code `css`) remplacent, à la construction, les valeurs par défaut de
`src/styles/global.css`, le seul fichier de styles :

| Variable | Rôle |
| --- | --- |
| `--couleur-fond`, `--couleur-surface`, `--couleur-sable` | fond des pages, sections alternées et en-tête, pied de page |
| `--couleur-texte`, `--couleur-texte-doux` | texte principal, texte secondaire |
| `--couleur-accent`, `--couleur-accent-survol`, `--couleur-sur-accent` | boutons, appel final, texte sur l'accent |
| `--couleur-lien` | liens et boutons secondaires |
| `--couleur-focus`, `--couleur-bordure` | contour du focus clavier, filets |
| `--police-texte`, `--police-titres` | familles de polices |

Contrastes à tenir (WCAG AA) : 4,5:1 pour le texte sur le fond et la surface, 3:1 pour le focus. Par sécurité,
une valeur qui contient autre chose que des couleurs, des nombres, des noms de police ou des fonctions de couleur et
de calcul (par exemple `url(…)`) est refusée et signalée à la construction. La charte actuelle de Mon guide ne
déclare aucune variable : les valeurs par défaut de `global.css` sont celles de l'application.

Une **police** de la charte doit être auto-hébergée : installer son paquet [Fontsource](https://fontsource.org/)
(licence libre), l'importer en tête de `src/styles/global.css` (sous-ensemble `latin`), mettre à jour les deux
préchargements de `src/layouts/Base.astro`, et la citer dans `CREDITS.md`. Une police absente retombe sur la
police système.

### Pages fixes

`mentions-legales` (éditeur personne physique à titre non professionnel, art. 6-III-2 de la LCEN, sans nom ni
adresse ; hébergeur GitHub Pages, GitHub Inc.), `confidentialite` (aucun cookie, aucun traceur, aucune donnée
collectée), `404` (indexable, pour Lighthouse SEO). Le pied de page de chaque page y renvoie.
`sitemap.xml` (@astrojs/sitemap) et `robots.txt`, qui le cite, sont construits avec `SITE_URL` et `BASE_PATH`.

## Commandes

Node 22 (≥ 22.23.4, exigé par Astro 7) :

```sh
npm ci            # installe exactement package-lock.json
npm run dev       # aperçu local avec rechargement : http://localhost:4321
npm run build     # construit dist/, puis lance les tests (échec = construction en échec)
npm test          # tests seuls (ceux du site construit sont sautés sans dist/)
npm run preview   # sert dist/ en local
npm run captures  # met à jour les captures directes de public/captures/ (Playwright)
```

Variables lues à la construction (passées par `deploiement.yml`) :

| Variable | Exemple | Sans elle |
| --- | --- | --- |
| `SITE_URL` | `https://anthonystocko.github.io` | `http://localhost:4321`, pour sitemap.xml et robots.txt seulement ; pas d'adresse canonique |
| `BASE_PATH` | `/mon-site` | base `/` |

Tous les liens et ressources internes passent par `import.meta.env.BASE_URL` (fonction `lien()` de
`src/lib/lien.mjs`).

## Ce que le socle vérifie

Le socle est posé par l'agent chef et protégé : `.github/workflows/` et `lighthouserc.json` ne se modifient pas ici
(ils viennent de `gabarit_site/` de l'agent chef).

- **CI** (`ci.yml`, chaque pull request et `main`) : `npm ci`, `npm run captures` s'il existe, `npm run build`
  (dont les tests de ce dépôt), liens internes de `dist/` (linkinator, sans les liens externes), puis Lighthouse CI
  sur `dist/` : Performance 90, Accessibilité 95, Bonnes pratiques 90, SEO 95.
- **Déploiement** (`deploiement.yml`, chaque fusion sur `main`, pas pour le gabarit) : construction avec `SITE_URL`
  et `BASE_PATH` de GitHub Pages, puis publication.
- **Contrôle de l'adresse publique** (`controle-public.yml`, après chaque déploiement et chaque lundi) : réponse
  HTTP 200, Lighthouse aux mêmes seuils, captures mobile et ordinateur.

Les tests de `tests/` (lancés par `npm run build`) ajoutent : chaque page en `lang="fr"`, avec titre, description,
un seul h1, titres sans niveau sauté, repères (`header`, `main`, `footer`) et lien d'évitement ; liens et ressources
internes sous la base ; aucune ressource tierce, aucun formulaire ni iframe ; images avec `alt` ; 404 sans
`noindex` ; robots.txt et sitemap.xml à la bonne adresse ; contenu des pages légales ; lecture de la charte et des
textes.

## Captures de l'application

Toutes les images du site sont de vraies captures de Mon guide, en JPEG 540 × 960 dans `public/captures/`, décrites
(texte alternatif, légende, origine) dans `src/lib/captures.mjs`, qui fixe aussi la capture de l'accueil et la galerie
de chaque page.

- **Prises en direct** (`origine: "direct"`) : `npm run captures` (`scripts/captures.mjs`, Playwright) ouvre la
  version web publique (https://monguide.mgapp.workers.dev/, ni compte ni secret) et capture les trois écrans
  d'accueil de l'application et l'étape 1 du formulaire « Créer ». La CI et le déploiement le lancent avant la
  construction : le site publié montre l'application telle qu'elle est en ligne. Application injoignable, écran
  changé (texte attendu absent) ou navigateur impossible à installer : la capture est sautée, la version versionnée
  est gardée et la CI continue.
- **Fiche Google Play** (`origine: "fiche"`) : profil d'exploration, étape du planning, pause gourmande et carte d'un
  séjour réel, reprises de `assets/store/screenshots/fr/` du dépôt Monguide et réduites en JPEG (qualité 80). Un robot
  ne peut pas les refaire sans générer un séjour sur le serveur de l'application. Les mettre à jour à la main quand
  la fiche change.

Ajouter une capture : la décrire dans `src/lib/captures.mjs`, déposer le fichier (ou ajouter une vue à
`scripts/captures.mjs` pour une capture directe), puis la citer dans `GALERIES`. Les tests vérifient poids
(`POIDS_MAXIMAL`, 150 Ko : le script garde l'ancienne capture au-delà), dimensions, texte alternatif et concordance
avec le script.

## Organisation

```
CHARTE.md, textes/        livrables du site (absents du gabarit)
exemple/                  exemple neutre, utilisé à défaut des livrables
public/                   fichiers servis tels quels (icône de Mon guide, captures)
scripts/captures.mjs      captures Playwright de la version web publique (npm run captures)
src/content.config.ts     schéma du front matter des textes
src/layouts/Base.astro    mise en page commune (en-tête, navigation, pied de page)
src/components/           icônes, captures, galerie, liens de téléchargement, appel final
src/pages/                accueil, pages des textes, mentions légales, confidentialité, 404, robots.txt
src/styles/global.css     seul fichier de styles
src/lib/                  fonctions partagées ; base, charte, textes et sources, sans Astro, testées par tests/
astro.config.mjs          SITE_URL, BASE_PATH, sitemap, lecture de la charte
DECISIONS.md, CREDITS.md  journal des choix, ressources tierces et licences
```
