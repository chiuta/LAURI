# Guide d'utilisation

LAURI comporte trois pages : la présentation (`index.html`), les outils (`app/index.html`) et le jeu (`univers/index.html`). Toutes fonctionnent sans connexion, directement depuis le fichier.

## Les outils

1. **Choisissez un outil** dans la grille à cinq niveaux, des conversions aux simulations. Sous le nom, vous voyez le niveau et le degré de confiance : « comparé à la source » ou « issu de connaissances générales ».
2. **Modifiez les champs.** Le résultat se recalcule aussitôt et les valeurs sont conservées dans le navigateur. « Valeurs initiales » les réinitialise.
3. **Utilisez les boutons sous l'outil :**

| Bouton | Ce qu'il fait |
|---|---|
| Feuille de calcul | Entrées, résultat, limites du modèle et un code `L1.…` à partir duquel chacun peut refaire le calcul |
| Chercher à rebours | Vous fixez le résultat souhaité ; l'outil cherche la valeur d'un champ |
| Incertitude | 400 simulations avec des entrées variées ; vous obtenez l'intervalle à 90 % |
| Ce qui compte | Les champs classés selon leur influence sur le résultat à +10 % |
| Validité | Entre quelles valeurs de chaque champ la formule donne encore un résultat |
| Mettre sur l'étagère | Conserve le résultat pour le déposer d'une touche dans un autre outil |
| Lier un champ | À chaque ouverture, le champ prend le résultat frais d'un autre outil |
| Dans le journal | Inscrit le calcul dans le journal, d'où il peut être refait |
| Capsule de prévision | Scelle une prévision jusqu'à une date, puis mesure votre erreur |
| Écouter le graphique, Graphique braille | La première courbe du graphique, en son ou en matrice de points braille |
| Motif musical | Les chiffres du résultat, joués sur une gamme pentatonique |

La recherche à rebours, l'incertitude, « Ce qui compte » et « Validité » n'apparaissent que pour les outils à résultat numérique et sans simulation aléatoire (33 sur 70).

## Sections sous les outils

- **Missions :** cinq problèmes qui demandent plusieurs outils, avec des étapes à cocher.
- **Axe du temps profond :** où se situe dans le temps ce qu'étudient les travaux. Les repères sont approximatifs.
- **Ton univers :** quatre valeurs deviennent un code `U1-…` pour le jeu ; deux codes peuvent être croisés.
- **Sceau de l'auteur :** le brouillon d'une lettre demandant à l'auteur d'un travail de vérifier l'outil.
- **Édition :** exporte le catalogue en JSON ou charge la liste des prix d'une autre année.
- **Chaîne vivante :** le dessin des outils reliés entre eux.
- **Journal et capsules :** les calculs conservés et les prévisions scellées.
- **Atelier d'outils :** vous écrivez un nouvel outil à partir de champs et d'une formule.

### Le langage de l'atelier

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Sont admis `+ - * / ^`, les parenthèses, `pi`, `e` et les fonctions `sqrt ln log exp sin cos tan abs min max round`. Tout le reste est refusé. L'outil se partage sous forme de code `A1.…`.

### Décision en groupe

Dans l'outil « Décision », chaque membre fixe ses pondérations et copie le code `P1.…`. Celui qui rassemble les codes les colle un par un et voit le critère sur lequel le groupe se divise, et si le désaccord change le gagnant.

## Le jeu « Universul laurilor »

- Maintenez le doigt ou le curseur sur une lumière et le vaisseau se dirige vers elle ; les touches fléchées fonctionnent aussi.
- Chaque couche a sa loi de vol. Dans la couche de la Terre, un graphique de corrélation indique la direction de la lumière ; dans la couche de l'Outil, le vaisseau se balance comme la charge d'une grue.
- « Au son » restitue dans le casque la lumière la plus proche : gauche–droite selon la position, plus haut ou plus bas selon la hauteur, de plus en plus souvent à mesure qu'on s'approche. Ce mode est expérimental.
- Sur l'écran de départ, vous pouvez coller un code d'univers de LAURI ou une autre édition du catalogue.
- « Carte du ciel » fournit vos constellations en SVG, à copier et à imprimer.

## Vos données

Tout reste dans le stockage local du navigateur : valeurs, journal, capsules, outils de l'atelier, progression du jeu. Rien n'est envoyé nulle part. Effacer les données du site dans le navigateur les supprime toutes.
