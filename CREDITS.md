# Crédits

Ressources tierces utilisées par le site et leurs licences. Toutes sont libres et gratuites ; aucune n'est chargée
depuis un autre site : elles sont installées par npm et servies par le site lui-même.

| Ressource | Usage | Licence |
| --- | --- | --- |
| [Astro](https://astro.build/) | construction du site statique | MIT |
| [@astrojs/sitemap](https://docs.astro.build/fr/guides/integrations-guide/sitemap/) | plan du site (sitemap.xml) | MIT |
| [@astrojs/markdown-satteri](https://github.com/withastro/astro) (moteur [Sätteri](https://github.com/bruits/satteri)) | lecture des textes Markdown | MIT |
| [Fraunces](https://github.com/undercasetype/Fraunces), © 2020 The Fraunces Project Authors | police des titres (graisse 600), celle de l'application | SIL Open Font License 1.1 |
| [Inter](https://rsms.me/inter/), © 2016 The Inter Project Authors | police du texte (variable), celle de l'application | SIL Open Font License 1.1 |
| [Fontsource](https://fontsource.org/) (`@fontsource/fraunces`, `@fontsource-variable/inter`) | paquets npm des polices, auto-hébergées | SIL Open Font License 1.1 (polices) |
| [Playwright](https://playwright.dev/) | captures de la version web de l'application (`npm run captures`, outil de construction, jamais servi) | Apache 2.0 |

## Visuels

- **Captures de l'application Mon guide** (`public/captures/`) : écrans de l'application, propriété de son auteur,
  également éditeur de ce site. Captures d'accueil et du formulaire prises sur la version web publique
  (`npm run captures`) ; captures du planning, du profil et de la carte reprises de la fiche Google Play (dépôt
  Monguide, `assets/store/screenshots/fr/`).
- **Fond de carte** de la capture `carte.jpg` : © [contributeurs d'OpenStreetMap](https://www.openstreetmap.org/copyright),
  données sous licence ODbL ; attribution visible dans l'image et dans sa légende. Noms et horaires des lieux des
  captures du planning : OpenStreetMap et données publiques, comme dans l'application.
- **Icône de Mon guide** (`public/favicon.svg`, en-tête du site) : icône de l'application (dépôt Monguide,
  `assets/brand/icon.svg` et `public/favicon.svg`), propriété de son auteur.

Créations originales du site, sans ressource tierce : les icônes SVG (`src/components/Icone.astro`) et l'itinéraire
décoratif de l'accueil (`src/pages/index.astro`).
