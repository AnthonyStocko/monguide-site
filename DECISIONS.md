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

## 2026-12-15 · agent développeur

- **Décision** : Le site reprend tout le gabarit site-template (commit e4573db) sauf .git, .github/ et lighthouserc.json ; CHARTE.md, textes/ et DECISIONS.md du site sont gardés tels quels ; CREDITS.md, absent du site, est repris du gabarit puis complété ; le dossier exemple/ est gardé.
- **Raison** : Demande d'Anthony ; le socle de CI est protégé ; exemple/ sert les tests du gabarit et ne s'affiche jamais tant que textes/ et CHARTE.md existent.

## 2026-12-15 · agent développeur

- **Décision** : Front matter ajouté à textes/accueil.md (titre, description, ordre 0, nom « Mon guide », contact mailto, contact_libelle) et à textes/fonctionnalites.md (titre, menu « Fonctionnalités », description, ordre 10, page: true) ; le texte de l'agent communication n'est pas modifié, coquille comprise (« vous détester » dans accueil.md, à corriger par l'agent communication).
- **Raison** : Le gabarit exige titre et description ; la demande interdit de réécrire les textes et n'autorise que l'adaptation du front matter. Les titres reprennent mot pour mot le « # » de chaque texte, les descriptions des phrases des textes.

## 2026-12-15 · agent développeur

- **Décision** : fonctionnalites.md devient une page à part entière (/fonctionnalites/) et non une section de l'accueil.
- **Raison** : Ses intertitres sont en « ## » : en section (titre h2), ils seraient au même niveau que son titre ; en page (titre h1), la hiérarchie est juste sans toucher au texte.

## 2026-12-15 · agent développeur

- **Décision** : Extension Markdown sansTitreEnDouble (src/lib/titre-markdown.mjs) : un h1 placé au premier niveau d'un texte et identique à son « titre » est retiré au rendu ; tout autre h1 reste.
- **Raison** : Les textes commencent par « # Leur titre », déjà écrit par la mise en page à partir du front matter : deux h1 par page, refusés par les tests et pénalisés par l'accessibilité. Retirer ce seul doublon exact affiche le texte sans le réécrire.

## 2026-12-15 · agent développeur

- **Décision** : Champ facultatif « menu » dans le front matter : libellé court d'une page dans la navigation (sinon son titre).
- **Raison** : « Toutes les fonctionnalités de Mon guide » est trop long pour la navigation sur mobile ; le titre reste celui du texte.

## 2026-12-15 · agent développeur

- **Décision** : Identité visuelle de l'application (dépôt Monguide, docs/design-system.md et src/index.css) posée comme valeurs par défaut de src/styles/global.css : fond sable #f7f3ec, surface blanche, texte #0f172a et #57534e, boutons #047857 (survol #065f46), liens et focus #0369a1, bordures #e7e0d4 ; couleurs des groupes de CHARTE.md réservées au décor de l'accueil.
- **Raison** : CHARTE.md ne déclare aucune variable CSS : sans cela le site garderait la palette neutre du gabarit. Ces couples sont ceux dont l'application vérifie déjà le contraste (WCAG AA) ; une charte qui déclarerait des variables les remplacerait toujours.

## 2026-12-15 · agent développeur

- **Décision** : Polices de l'application : Fraunces 600 (titres, @fontsource/fraunces, sans graisse simulée) et Inter variable (texte, @fontsource-variable/inter), auto-hébergées et préchargées (sous-ensemble latin) ; Atkinson Hyperlegible du gabarit retirée.
- **Raison** : Reprendre les typographies de l'application, sous licence SIL OFL 1.1 comme le demande CHARTE.md, sans ressource tierce ; le préchargement évite le décalage de mise en page.

## 2026-12-15 · agent développeur

- **Décision** : Icône de l'application (repère vert, paysage, soleil) reprise du dépôt Monguide pour public/favicon.svg et l'en-tête (composant IconeMonGuide, décoratif, à côté du nom « Mon guide »).
- **Raison** : La demande impose l'icône de l'application ; une icône SVG déclarée évite la requête /favicon.ico.

## 2026-12-15 · agent développeur

- **Décision** : Visuels : uniquement de vraies captures de l'application, en JPEG 540 × 960 (qualité 80) dans des cadres de téléphone, décrites dans src/lib/captures.mjs ; aucune illustration ni photo tierce.
- **Raison** : Les captures sont la priorité de la demande et existent ; elles montrent des fonctionnalités réelles, à leur vraie apparence.

## 2026-12-15 · agent développeur

- **Décision** : Script npm « captures » (scripts/captures.mjs, Playwright 1.66.0 en dépendance de développement) sur la version web publique https://monguide.mgapp.workers.dev/ : trois écrans d'accueil et étape 1 du formulaire « Créer », contexte neuf par écran, animations coupées, texte attendu vérifié avant chaque capture ; navigateur installé par le script (avec --with-deps en CI) ; tout échec saute la capture, garde la version versionnée et ne fait pas échouer la CI.
- **Raison** : L'application est accessible sans compte ni secret ; ces écrans ne demandent rien au serveur de l'application au-delà du chargement de la page. Le site publié suit ainsi l'application, sans qu'une panne de celle-ci bloque une fusion.

## 2026-12-15 · agent développeur

- **Décision** : Captures du planning, de la pause gourmande, du profil d'exploration et de la carte reprises de la fiche Google Play (dépôt Monguide, assets/store/screenshots/fr/, commit af772df), réduites une fois en JPEG et versionnées ; les captures 1-accueil et 2-planning de la fiche ne sont pas reprises.
- **Raison** : Montrer un séjour généré demanderait de lancer une génération sur le serveur de l'application à chaque CI ; les captures de la fiche sont de vraies captures d'un séjour réel. Les deux écartées contiennent une photo Wikimedia Commons dont l'auteur et la licence ne sont pas connus ici : pas de photo sans crédit.

## 2026-12-15 · agent développeur

- **Décision** : Attribution « Fond de carte © contributeurs d'OpenStreetMap » sous la capture de la carte et dans CREDITS.md.
- **Raison** : Licence ODbL des données OpenStreetMap affichées dans cette capture.

## 2026-12-15 · agent développeur

- **Décision** : Liens de téléchargement en boutons (en-tête de l'accueil et appel final de chaque page de texte) : « Télécharger sur Google Play » (Android) et « Ouvrir la version web » (iPhone et ordinateur), adresses de src/lib/application.mjs reprises de la rubrique public de rules.js (dépôt Monguide) ; lien Google Play sans paramètre utm ni referrer.
- **Raison** : Les textes appellent à télécharger l'application ; les deux adresses sont publiques et vérifiées (réponse 200 le 15 décembre 2026). Sans paramètre de campagne, le site ne transmet aucune information de suivi.

## 2026-12-15 · agent développeur

- **Décision** : Contact : lien mailto:monguide.app@outlook.com (contactEmail de l'application), libellé « Écrire à Mon guide » ; pas de lien Instagram.
- **Raison** : Aucune adresse du compte Instagram de Mon guide n'est connue dans le dépôt Monguide : un lien deviné pourrait mener ailleurs. L'adresse électronique est déjà publique (fiche Play Store, pages de l'application). À remplacer par l'Instagram dès que son adresse est connue (champ contact d'accueil.md).

## 2026-12-15 · agent développeur

- **Décision** : Seuls textes ajoutés par l'agent développeur : titres de galerie (« Mon guide en images », « En images »), une phrase d'introduction de la galerie, l'appel final « Téléchargez Mon guide » et sa phrase, libellés des boutons, légendes et textes alternatifs des captures (libellés de l'application).
- **Raison** : Indispensables à la mise en page et à l'accessibilité ; ils restent factuels, sans chiffre, avis ni superlatif, au vouvoiement de la charte.

## 2026-12-15 · agent développeur

- **Décision** : Galerie de captures en deux colonnes sur mobile, quatre sur ordinateur ; seule l'image de l'en-tête de l'accueil est chargée en priorité, les autres en différé avec largeur et hauteur fixées ; itinéraire décoratif SVG original masqué sur mobile.
- **Raison** : Tenir Performance 90 (mesuré localement : 99 à 100 sur les cinq pages) sans décalage de mise en page ; sur mobile, le décor passait sous le texte.

## 2026-12-15 · agent développeur

- **Décision** : Nouveaux tests : extension titre-markdown, captures (fichiers JPEG 540 × 960 de moins de 150 Ko, texte alternatif, galeries, concordance avec le script, adresses sans suivi) et site construit (un seul h1 issu du titre, intertitres des textes, liens de téléchargement et de contact, captures servies à taille fixée).
- **Raison** : npm run build lance les tests : ils protègent l'affichage des textes et des captures à chaque pull request, y compris après une mise à jour des captures par la CI.

## 2026-12-15 · agent développeur

- **Décision** : Poids maximal des captures (POIDS_MAXIMAL, 150 Ko, src/lib/captures.mjs) appliqué aussi par scripts/captures.mjs, qui garde l'ancienne capture au-delà ; galerie et appel final identifiés par « galerie », « galerie-titre » et « appel-titre », hors des préfixes « section- » et « titre- » des textes.
- **Raison** : Relecture : une capture fraîche trop lourde aurait fait échouer les tests de la construction, alors que les captures ne doivent jamais bloquer la CI ; un futur texte-section nommé en-images.md ou telecharger.md aurait pris les mêmes identifiants que la galerie ou l'appel final.

## 2026-12-15 · agent communication

- **Décision** : Correction de la coquille 'détester' dans la page d'accueil pour assurer un français irréprochable.
- **Raison** : Améliorer la clarté et la qualité rédactionnelle du texte de la page d'accueil.

## 2026-12-15 · agent communication

- **Décision** : Validation des textes existants pour la page des fonctionnalités et de l'accueil après relecture croisée mobile et charte.
- **Raison** : Garantir la conformité stricte avec les fonctionnalités de l'application et le ton chaleureux attendu.

## 2026-12-24 · agent développeur

- **Décision** : Nouvelle page textes/nouveautes.md (/nouveautes/, menu « Nouveautés », ordre 20) : les trois dernières versions de l'application (1.8.0, 1.7.0, 1.6.0), de la plus récente à la plus ancienne ; pas de section supplémentaire sur l'accueil, qui y mène déjà par la navigation et la liste des pages.
- **Raison** : Demande d'Anthony. Une page de texte suit le fonctionnement du site : l'agent communication peut la tenir à jour sans toucher au code.

## 2026-12-24 · agent développeur

- **Décision** : Sources des nouveautés : notes de version de store/listing.md (dépôt Monguide), complétées pour la 1.8.0 par deux changements fusionnés après la rédaction des notes et présents dans la version publiée (commit 7c20911) : événements temporaires et cartes d'étape repliées sous « Plus de détails ». Le parking proposé en voiture (notes 1.7.0) n'est pas cité.
- **Raison** : N'annoncer que ce qui est vérifié. Les parkings ne sont pas encore dans les données de lieux en service : l'import du 23 décembre 2026 n'a pas été publié. À ajouter à la page quand ils le seront.
