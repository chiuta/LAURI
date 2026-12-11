# Estado de la verificación

Versión 1.2.0, 11 de diciembre de 2026.

## Qué se ha verificado

| Elemento | Cómo | Resultado |
|---|---|---|
| Las 70 herramientas arrancan | `npm test`, en jsdom | sin errores |
| Los botones comunes bajo las herramientas | `npm test` | sin `NaN` ni errores |
| Calendario: 15 de mayo de 1848 (estilo nuevo) = 3 de mayo (estilo antiguo) | `npm test` | correcto |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | comparado con la página «Romanian Braille» y con la tabla liblouis `ro.ctb` | correcto, tras corregir |
| Criterios de convergencia | comparados con la página del Banco Central Europeo | correcto; las excepciones del tratado no están modeladas |
| Plazos: días inhábiles y prórroga al primer día hábil | comparados con el art. 269 apdos. (2) y (4) del Código de Procedimiento Penal | correcto; no se aplica a las medidas preventivas |
| Navegación en 27 idiomas | `npm test` | todas las claves tienen traducción; el yidis se muestra de derecha a izquierda |
| El juego se puede terminar | piloto automático, 77 luces | terminado en unos 3,5 minutos de juego |
| La primera página de la aplicación, una herramienta con su barra de botones, la pantalla de inicio del juego | vistas renderizadas | sin defectos visibles tras una corrección |

## Qué no se ha verificado

- Las otras 67 herramientas no se compararon con ninguna fuente. Los factores de reducción para el acero se buscaron y no se encontraron en una fuente abierta.
- Ninguna herramienta ha sido verificada por el autor del trabajo que la inspiró.
- Los trabajos premiados no se han leído.
- El sonido (escalas, coro, gráfico sonoro, juego por sonido) no se ha escuchado.
- La mayoría de las pantallas no se han visto renderizadas; no se ha probado nada en un teléfono real.
- Las traducciones a los 26 idiomas distintos del rumano están asistidas por IA y no han sido revisadas por hablantes nativos. La confianza es menor para el romaní (ortografía con č/š/ž, no la escolar de Rumanía), el tártaro de Crimea (ortografía estándar, no una dobrogeana), el yidis y el rusino (formas cercanas a Prešov); para el albanés, el armenio, el macedonio y el serbio, los términos especializados requieren una revisión. «Monte Carlo» se ha dejado con letras latinas incluso en los idiomas de alfabeto cirílico.
- Las referencias del eje del tiempo son aproximadas y se han fijado a partir de conocimientos generales.

## Cómo puedes ayudar

Si eres el autor de un trabajo premiado o especialista en un campo, abre una incidencia en el repositorio con el nombre de la herramienta, qué está mal y la fuente correcta. Las herramientas corregidas así reciben la mención «verificada por el autor», con el nombre y la fecha.
