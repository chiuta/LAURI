# Estado da verificação

Versão 1.2.0, 11 de dezembro de 2026.

## O que foi verificado

| Item | Como | Resultado |
|---|---|---|
| Todas as 70 ferramentas arrancam | `npm test`, em jsdom | sem erros |
| Os botões comuns sob as ferramentas | `npm test` | sem `NaN` nem erros |
| Calendário: 15 de maio de 1848 (estilo novo) = 3 de maio (estilo antigo) | `npm test` | correto |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | comparado com a página «Romanian Braille» e com a tabela liblouis `ro.ctb` | correto, após correção |
| Os critérios de convergência | comparado com a página do Banco Central Europeu | correto; as exceções do tratado não são modeladas |
| Prazos: dias não úteis e prorrogação para o primeiro dia útil | comparado com o art. 269, n.º 2 e 4, do Código de Processo Penal | correto; não se aplica às medidas preventivas |
| A navegação em 27 línguas | `npm test` | todas as chaves têm tradução; o iídiche é apresentado da direita para a esquerda |
| O jogo pode ser concluído | piloto automático, 77 luzes | concluído em cerca de 3,5 minutos de jogo |
| A primeira página da aplicação, uma ferramenta com a barra de botões, o ecrã inicial do jogo | vistos renderizados | sem defeitos visíveis após uma revisão |

## O que não foi verificado

- As outras 67 ferramentas não foram comparadas com uma fonte. Os fatores de redução para o aço foram procurados e não foram encontrados numa fonte aberta.
- Nenhuma ferramenta foi verificada pelo autor do trabalho que a inspirou.
- Os trabalhos premiados não foram lidos.
- O som (as escalas, o coro, o gráfico sonoro, o jogo pelo som) não foi ouvido.
- A maioria dos ecrãs não foi vista renderizada; nada foi testado num telemóvel real.
- As traduções nas 26 línguas além do romeno são assistidas por IA e não foram revistas por falantes nativos. A confiança é mais baixa para o romani (ortografia com č/š/ž, não a escolar da Roménia), o tártaro da Crimeia (ortografia padrão, não a dobrogeana), o iídiche e o rutenho (formas próximas das de Prešov); para o albanês, o arménio, o macedónio e o sérvio, os termos especializados exigem verificação. «Monte Carlo» ficou em letras latinas também nas línguas de alfabeto cirílico.
- As referências do eixo do tempo são aproximadas e foram postas a partir de conhecimentos gerais.

## Como pode ajudar

Se é autor de um trabalho premiado ou especialista numa área, abra um problema (issue) no repositório com o nome da ferramenta, o que está errado e a fonte correta. As ferramentas corrigidas desta forma recebem a menção «verificada pelo autor», com o nome e a data.
