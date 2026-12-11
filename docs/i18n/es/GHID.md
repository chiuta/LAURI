# Guía de uso

LAURI tiene tres páginas: la presentación (`index.html`), las herramientas (`app/index.html`) y el juego (`univers/index.html`). Todas funcionan sin internet, directamente desde el archivo.

## Las herramientas

1. **Elige una herramienta** de la cuadrícula de cinco niveles, desde conversiones hasta simulaciones. Bajo el nombre ves el nivel y el grado de confianza: «comparada con la fuente» o «a partir de conocimientos generales».
2. **Cambia los campos.** El resultado se recalcula al instante y los valores se conservan en el navegador. «Valores iniciales» los restablece.
3. **Usa los botones bajo la herramienta:**

| Botón | Qué hace |
|---|---|
| Hoja de cálculo | Entradas, resultado, límites del modelo y un código `L1.…` a partir del cual cualquiera puede rehacer el cálculo |
| Buscar a la inversa | Fijas el resultado deseado; la herramienta busca el valor de un campo |
| Incertidumbre | 400 simulaciones con entradas variadas; obtienes el intervalo del 90 % |
| Qué importa | Los campos ordenados según cuánto mueven el resultado con +10 % |
| Validez | Entre qué valores de cada campo la fórmula aún da un resultado |
| Poner en el estante | Guarda el resultado para colocarlo con una pulsación en otra herramienta |
| Vincular un campo | En cada apertura, el campo toma el resultado actualizado de otra herramienta |
| Al diario | Anota el cálculo en el diario, desde donde se puede rehacer |
| Cápsula de pronóstico | Sella un pronóstico hasta una fecha y después mide tu error |
| Escuchar el gráfico, Gráfico braille | La primera curva del gráfico, como sonido o como matriz de puntos braille |
| Motivo musical | Las cifras del resultado, tocadas en una escala pentatónica |

La búsqueda inversa, la incertidumbre, «Qué importa» y «Validez» aparecen solo en las herramientas con resultado numérico y sin simulación aleatoria (33 de 70).

## Secciones bajo las herramientas

- **Misiones:** cinco problemas que requieren varias herramientas, con pasos marcables.
- **Eje del tiempo profundo:** dónde se sitúa en el tiempo aquello que estudian los trabajos. Las referencias son aproximadas.
- **Tu universo:** cuatro valores se convierten en un código `U1-…` para el juego; dos códigos se pueden cruzar.
- **Sello del autor:** el borrador de una carta en la que pides al autor de un trabajo que verifique la herramienta.
- **Edición:** exporta el catálogo como JSON o carga la lista de premios de otro año.
- **Cadena viva:** el dibujo de las herramientas enlazadas entre sí.
- **Diario y cápsulas:** los cálculos guardados y los pronósticos sellados.
- **Taller de herramientas:** escribes una herramienta nueva a partir de campos y una fórmula.

### El lenguaje del taller

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Se admiten `+ - * / ^`, paréntesis, `pi`, `e` y las funciones `sqrt ln log exp sin cos tan abs min max round`. Todo lo demás se rechaza. La herramienta se comparte como un código `A1.…`.

### Decisión en grupo

En la herramienta «Decisión», cada miembro fija sus ponderaciones y copia el código `P1.…`. Quien reúne los códigos los pega uno a uno y ve el criterio en el que el grupo se divide y si el desacuerdo cambia al ganador.

## El juego «Universul laurilor»

- Mantén el dedo o el cursor sobre una luz y la nave se dirige hacia ella; también funcionan las teclas de flecha.
- Cada capa tiene su ley de vuelo. En la capa de la Tierra, un gráfico de correlación indica la dirección de la luz; en la capa de la Herramienta, la nave se balancea como la carga de una grúa.
- «Por sonido» reproduce en los auriculares la luz más cercana: izquierda–derecha según la posición, más agudo o más grave según la altura, cada vez más seguido a medida que se acerca. Este modo es experimental.
- En la pantalla de inicio puedes pegar un código de universo de LAURI u otra edición del catálogo.
- «Mapa del cielo» ofrece tus constelaciones como SVG, para copiar e imprimir.

## Tus datos

Todo permanece en el almacenamiento local del navegador: valores, diario, cápsulas, herramientas del taller, progreso del juego. No se envía nada a ninguna parte. Borrar los datos del sitio en el navegador los elimina todos.
