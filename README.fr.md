# LAURI

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version:** 1.2.0 · **Dernière mise à jour:** 2026-12-11

**État:** première version publique ; les outils n'ont pas été relus par des spécialistes · **Hors ligne:** complet (chaque application est un seul fichier HTML et fonctionne depuis `file://`)

**En ligne:** [présentation](https://chiuta.github.io/LAURI/) · [outils](https://chiuta.github.io/LAURI/app/) · [jeu](https://chiuta.github.io/LAURI/univers/)

**Les prix 2024 de l'Académie roumaine, devenus des outils. Et un univers.**

77 travaux primés, 70 outils interactifs sur cinq niveaux et un jeu où chaque travail ajoute une couche à l'univers. Deux applications d'un seul fichier chacune, hors ligne, sans compte.

Navigation et noms des outils : **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Contenu des outils (champs, résultats, explications) et le jeu : **dans les 27 langues** ; seuls les textes calculés pendant que vous utilisez un outil (nombres à l'intérieur des phrases) restent **en roumain**.

## Contenu

- **LAURI (`app/`)** : le catalogue des 77 travaux, avec recherche et filtres par section, et 70 outils rangés des conversions aux simulations et à l'apprentissage par renforcement.
- **Sous chaque outil** : feuille de calcul avec un code reproductible, recherche inverse, incertitude de Monte-Carlo, sensibilité, validité, journal, capsules de prévision, graphiques en son ou en braille.
- **Entre les outils** : cinq missions, une étagère de valeurs, des liens vivants recalculés le long d'une chaîne et un atelier pour définir son propre outil à partir d'une formule.
- **Décision de groupe** : SAW, TOPSIS, VIKOR et COPRAS côte à côte, la carte des désaccords et un test à l'aveugle des méthodes.
- **Universul laurilor (`univers/`)** : un vol contemplatif à travers 14 strates ; chaque travail recueilli ajoute des étoiles, une planète, la vie, des villes, des aurores. Un « code d'univers » issu des outils change les constantes du jeu. Mode expérimental de jeu au son.

## Limites assumées

- Les outils sont des modèles didactiques simplifiés, inspirés du thème ou du genre de chaque travail. Ils ne reproduisent pas les travaux, qui n'ont pas été lus.
- Seuls 3 outils sur 70 ont été comparés à une source (critères de convergence, délais de procédure, braille roumain) ; aucun n'a été vérifié par l'auteur du travail. Chaque outil affiche son niveau de confiance.
- L'outil braille écrivait mal ă, â et ț dans les versions de travail ; il a été corrigé d'après deux sources avant la 1.0.0.
- Testé par l'ouverture automatique de chaque outil et par un pilote automatique du jeu ; seuls quelques écrans ont été vus rendus, et le son n'a pas été écouté.
- Ce n'est pas un conseil médical, juridique, financier ou d'ingénierie.

## Utilisation

Ouvrez `index.html` (présentation), `app/index.html` (outils) ou `univers/index.html` (jeu) dans un navigateur moderne. Rien n'est installé ni envoyé ; les valeurs restent dans le stockage local du navigateur.

## Tests

`npm install && npm test` ouvre chaque outil dans jsdom et vérifie quelques résultats connus (Node 24 ou plus récent).

## Documentation

[Guide](docs/i18n/fr/GHID.md) · [Liste des outils et des travaux](docs/UNELTE.md) · [État de la vérification](docs/i18n/fr/VERIFICARE.md) · [Historique](CHANGELOG.md) (en roumain).

## Source de la liste

Le communiqué de l'Académie roumaine sur ses prix pour 2024, décernés les 9 et 10 décembre 2026. Les prix « non attribués » sont omis.

## Licence

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
