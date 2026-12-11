# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Español** · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versión:** 1.2.0 · **Última actualización:** 2026-12-11

**Estado:** primera versión pública; las herramientas no han sido revisadas por especialistas · **Sin conexión:** completo (cada aplicación es un solo archivo HTML y funciona desde `file://`)

**En línea:** [presentación](https://chiuta.github.io/LAURI/) · [herramientas](https://chiuta.github.io/LAURI/app/) · [juego](https://chiuta.github.io/LAURI/univers/)

**Los premios 2024 de la Academia Rumana, convertidos en herramientas. Y en un universo.**

77 obras premiadas, 70 herramientas interactivas en cinco niveles y un juego en el que cada obra añade una capa al universo. Dos aplicaciones de un solo archivo cada una, sin conexión, sin cuenta.

Navegación y nombres de las herramientas: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Contenido de las herramientas (campos, resultados, explicaciones) y el juego: **en los 27 idiomas**; solo los textos calculados mientras usas una herramienta (números dentro de las frases) permanecen **en rumano**.

## Qué contiene

- **LAURI (`app/`)**: el catálogo de las 77 obras, con búsqueda y filtros por sección, y 70 herramientas ordenadas de las conversiones a las simulaciones y el aprendizaje por refuerzo.
- **Bajo cada herramienta**: hoja de cálculo con un código reproducible, búsqueda inversa, incertidumbre de Monte Carlo, sensibilidad, validez, diario, cápsulas de pronóstico, gráficos como sonido o braille.
- **Entre herramientas**: cinco misiones, un estante de valores, enlaces vivos que se recalculan a lo largo de una cadena y un taller para definir tu propia herramienta a partir de una fórmula.
- **Decisión en grupo**: SAW, TOPSIS, VIKOR y COPRAS lado a lado, el mapa del desacuerdo y una prueba a ciegas de los métodos.
- **Universul laurilor (`univers/`)**: un vuelo contemplativo por 14 estratos; cada obra recogida añade estrellas, un planeta, vida, ciudades, auroras. Un «código de universo» de las herramientas cambia las constantes del juego. Modo experimental de juego por sonido.

## Límites declarados

- Las herramientas son modelos didácticos simplificados, inspirados en el tema o el género de cada obra. No reproducen las obras, que no se han leído.
- Solo 3 de las 70 herramientas se compararon con una fuente (criterios de convergencia, plazos procesales, braille rumano); ninguna fue verificada por el autor de la obra. Cada herramienta muestra su nivel de confianza.
- La herramienta braille escribía mal ă, â y ț en las versiones de trabajo; se corrigió con dos fuentes antes de la 1.0.0.
- Probado abriendo automáticamente cada herramienta y con un piloto automático del juego; solo se vieron renderizadas unas pocas pantallas y el sonido no se escuchó.
- No es asesoramiento médico, jurídico, financiero ni de ingeniería.

## Uso

Abre `index.html` (presentación), `app/index.html` (herramientas) o `univers/index.html` (juego) en cualquier navegador moderno. No se instala ni se envía nada; los valores quedan en el almacenamiento local del navegador.

## Pruebas

`npm install && npm test` abre cada herramienta en jsdom y comprueba algunos resultados conocidos (Node 24 o posterior).

## Documentación

[Guía](docs/i18n/es/GHID.md) · [Lista de herramientas y obras](docs/UNELTE.md) · [Estado de la verificación](docs/i18n/es/VERIFICARE.md) · [Historial](CHANGELOG.md) (en rumano).

## Fuente de la lista

El comunicado de la Academia Rumana sobre sus premios de 2024, entregados el 9 y 10 de diciembre de 2026. Los premios «no concedidos» se omiten.

## Licencia

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
