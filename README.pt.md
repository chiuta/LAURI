# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versão:** 1.2.0 · **Última atualização:** 2026-12-11

**Estado:** primeira versão pública; as ferramentas não foram revistas por especialistas · **Offline:** completo (cada aplicação é um único ficheiro HTML e funciona a partir de `file://`)

**Online:** [apresentação](https://chiuta.github.io/LAURI/) · [ferramentas](https://chiuta.github.io/LAURI/app/) · [jogo](https://chiuta.github.io/LAURI/univers/)

**Os prémios 2024 da Academia Romena, transformados em ferramentas. E num universo.**

77 obras premiadas, 70 ferramentas interativas em cinco níveis e um jogo em que cada obra acrescenta uma camada ao universo. Duas aplicações de um só ficheiro cada, offline, sem conta.

Navegação e nomes das ferramentas: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Conteúdo das ferramentas (campos, resultados, explicações) e o jogo: **nos 27 idiomas**; apenas os textos calculados enquanto você usa uma ferramenta (números dentro das frases) permanecem **em romeno**.

## O que contém

- **LAURI (`app/`)**: o catálogo das 77 obras, com pesquisa e filtros por secção, e 70 ferramentas ordenadas das conversões às simulações e à aprendizagem por reforço.
- **Sob cada ferramenta**: folha de cálculo com um código reproduzível, procura inversa, incerteza de Monte Carlo, sensibilidade, validade, diário, cápsulas de previsão, gráficos em som ou braille.
- **Entre ferramentas**: cinco missões, uma prateleira de valores, ligações vivas recalculadas ao longo de uma cadeia e uma oficina para definir a sua própria ferramenta a partir de uma fórmula.
- **Decisão em grupo**: SAW, TOPSIS, VIKOR e COPRAS lado a lado, o mapa do desacordo e um teste cego dos métodos.
- **Universul laurilor (`univers/`)**: um voo contemplativo por 14 estratos; cada obra recolhida acrescenta estrelas, um planeta, vida, cidades, auroras. Um «código de universo» das ferramentas muda as constantes do jogo. Modo experimental de jogo pelo som.

## Limites assumidos

- As ferramentas são modelos didáticos simplificados, inspirados no tema ou no género de cada obra. Não reproduzem as obras, que não foram lidas.
- Apenas 3 das 70 ferramentas foram comparadas com uma fonte (critérios de convergência, prazos processuais, braille romeno); nenhuma foi verificada pelo autor da obra. Cada ferramenta mostra o seu nível de confiança.
- A ferramenta braille escrevia mal ă, â e ț nas versões de trabalho; foi corrigida com duas fontes antes da 1.0.0.
- Testado abrindo automaticamente cada ferramenta e com um piloto automático do jogo; só alguns ecrãs foram vistos renderizados e o som não foi ouvido.
- Não é aconselhamento médico, jurídico, financeiro ou de engenharia.

## Utilização

Abra `index.html` (apresentação), `app/index.html` (ferramentas) ou `univers/index.html` (jogo) num navegador moderno. Nada é instalado nem enviado; os valores ficam no armazenamento local do navegador.

## Testes

`npm install && npm test` abre cada ferramenta em jsdom e verifica alguns resultados conhecidos (Node 24 ou mais recente).

## Documentação

[Guia](docs/i18n/pt/GHID.md) · [Lista de ferramentas e obras](docs/UNELTE.md) · [Estado da verificação](docs/i18n/pt/VERIFICARE.md) · [Histórico](CHANGELOG.md) (em romeno).

## Fonte da lista

O comunicado da Academia Romena sobre os prémios de 2024, entregues a 9 e 10 de dezembro de 2026. Os prémios «não atribuídos» são omitidos.

## Licença

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
