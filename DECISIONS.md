# Décisions

Journal des choix de conception du site vitrine. Chaque entrée donne la date, l'agent, la décision et sa raison ; les entrées sont ajoutées à la suite, jamais réécrites.

## 2026-12-14 · agent communication

- **Décision** : Les livrables de l'agent communication sont déposés par un commit direct sur la branche du site (main), un seul commit par livraison, sans pull request.
- **Raison** : Aucune relecture n'est prévue pendant le projet et le dépôt ne contient que des documents : une pull request resterait ouverte sans personne pour la fusionner ; un commit par livraison garde un historique lisible.

## 2026-12-14 · agent communication

- **Décision** : L'analyse de l'application, le positionnement et la liste des visuels à produire sont des sections de CHARTE.md.
- **Raison** : Un seul document de référence, relu à chaque rédaction des textes du site.

## 2026-12-14 · agent communication

- **Décision** : Les textes du site sont en Markdown, un fichier par page dans le dossier textes/.
- **Raison** : Format lisible, versionné et indépendant de l'outil qui construira le site.

## 2026-12-14 · agent communication

- **Décision** : DECISIONS.md est tenu par ajout : une entrée par choix (date, agent, décision, raison), aucune n'est réécrite ni supprimée.
- **Raison** : Garder la trace de chaque choix pris sans question à Anthony pendant le projet.

## 2026-12-14 · agent communication

- **Décision** : Structure du fichier CHARTE.md en six sections claires couvrant l'analyse, le positionnement, l'éditorial, le graphisme, les visuels et les interdits.
- **Raison** : Permet de structurer rigoureusement la communication de la vitrine en respectant strictement les consignes.

## 2026-12-14 · agent communication

- **Décision** : Utilisation exclusive des libellés et fonctionnalités extraits du code source de l'application.
- **Raison** : Garantit la cohérence absolue entre le discours marketing et la réalité technique et fonctionnelle de l'application Mon guide.

## 2026-12-14 · agent communication

- **Décision** : Création d'une page d'accueil (textes/accueil.md) présentant la promesse globale et les fonctionnalités principales.
- **Raison** : Permettre aux visiteurs de comprendre immédiatement l'utilité de l'application avec un ton chaleureux et direct.

## 2026-12-14 · agent communication

- **Décision** : Création d'une page de fonctionnalités (textes/fonctionnalites.md) listant exhaustivement les modules de l'application.
- **Raison** : Fournir une vision claire et détaillée de chaque outil technique présent dans l'application sans inventer de services non vérifiés.

## 2026-12-14 · agent communication

- **Décision** : Utilisation systématique de l'appel à l'action de référence dans les contenus des pages.
- **Raison** : Respecter la charte éditoriale et inciter naturellement au téléchargement de l'application.

## 2026-12-15 · agent chef

- **Décision** : Le dépôt du site est public.
- **Raison** : GitHub Pages n'est gratuit que pour un dépôt public ; le dépôt ne contient que le site, ses textes et ses décisions, aucun secret.

## 2026-12-15 · agent chef

- **Décision** : Les pages sont construites à partir de textes/*.md et de CHARTE.md.
- **Raison** : Une correction des textes par l'agent communication part en ligne sans modification du code.

## 2026-12-15 · agent chef

- **Décision** : Hébergement sur GitHub Pages, déployé par GitHub Actions à chaque fusion sur main.
- **Raison** : Offre gratuite permanente, sans serveur à entretenir ; le déploiement suit chaque modification.

## 2026-12-15 · agent chef

- **Décision** : Le socle de CI (.github/workflows et lighthouserc.json) est posé par l'agent chef et protégé contre l'agent développeur.
- **Raison** : La CI arbitre les fusions de l'agent développeur : il ne doit pas pouvoir abaisser les seuils Lighthouse (Performance 90, Accessibilité 95, Bonnes pratiques 90, SEO 95).

## 2026-12-15 · agent chef

- **Décision** : La CI vérifie les liens internes du site construit, pas les liens externes.
- **Raison** : Un site tiers momentanément injoignable ferait échouer la CI sans faute du site.

## 2026-12-15 · agent chef

- **Décision** : L'adresse publique est contrôlée après chaque déploiement réussi et chaque lundi : réponse HTTP 200, Lighthouse aux mêmes seuils, captures mobile et ordinateur.
- **Raison** : Vérifier le site réellement servi, et pas seulement sa construction.
