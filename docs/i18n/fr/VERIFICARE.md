# État de la vérification

Version 1.2.0, 11 décembre 2026.

## Ce qui a été vérifié

| Élément | Comment | Résultat |
|---|---|---|
| Les 70 outils démarrent | `npm test`, dans jsdom | aucune erreur |
| Les boutons communs sous les outils | `npm test` | aucun `NaN` ni erreur |
| Calendrier : 15 mai 1848 (nouveau style) = 3 mai (ancien style) | `npm test` | correct |
| Braille : ă = 16, â = 126, î = 146, ș = 156, ț = 246 | comparé à la page « Romanian Braille » et à la table liblouis `ro.ctb` | correct, après correction |
| Critères de convergence | comparé à la page de la Banque centrale européenne | correct ; les exceptions du traité ne sont pas modélisées |
| Délais : jours non ouvrables et report au premier jour ouvrable | comparé à l'art. 269 al. (2) et (4) du Code de procédure pénale | correct ; ne s'applique pas aux mesures préventives |
| Navigation en 27 langues | `npm test` | toutes les clés ont une traduction ; le yiddish s'affiche de droite à gauche |
| Le jeu peut être terminé | pilote automatique, 77 lumières | terminé en environ 3,5 minutes de jeu |
| La première page de l'application, un outil avec sa barre de boutons, l'écran de départ du jeu | vus rendus à l'écran | aucun défaut visible après une correction |

## Ce qui n'a pas été vérifié

- Les 67 autres outils n'ont pas été comparés à une source. Les facteurs de réduction pour l'acier ont été recherchés et n'ont pas été trouvés dans une source ouverte.
- Aucun outil n'a été vérifié par l'auteur du travail qui l'a inspiré.
- Les travaux primés n'ont pas été lus.
- Le son (gammes, chœur, graphique sonore, jeu au son) n'a pas été écouté.
- La plupart des écrans n'ont pas été vus rendus ; rien n'a été essayé sur un vrai téléphone.
- Les traductions dans les 26 langues autres que le roumain sont assistées par IA et n'ont pas été relues par des locuteurs natifs. La confiance est la plus faible pour le romani (orthographe avec č/š/ž, pas celle enseignée en Roumanie), le tatar de Crimée (orthographe standard, non dobrogéenne), le yiddish et le ruthène (formes proches de Prešov) ; pour l'albanais, l'arménien, le macédonien et le serbe, les termes spécialisés demandent une vérification. « Monte Carlo » est resté en lettres latines même dans les langues à alphabet cyrillique.
- Les repères de l'axe du temps sont approximatifs et fixés d'après des connaissances générales.

## Comment vous pouvez aider

Si vous êtes l'auteur d'un travail primé ou spécialiste d'un domaine, ouvrez un ticket dans le dépôt avec le nom de l'outil, ce qui est erroné et la source correcte. Les outils ainsi corrigés reçoivent la mention « vérifié par l'auteur », avec le nom et la date.
