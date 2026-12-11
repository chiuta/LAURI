# Guia de utilização

O LAURI tem três páginas: a apresentação (`index.html`), as ferramentas (`app/index.html`) e o jogo (`univers/index.html`). Todas funcionam sem internet, diretamente a partir do ficheiro.

## As ferramentas

1. **Escolha uma ferramenta** na grelha de cinco níveis, das conversões às simulações. Sob o nome vê o nível e o grau de confiança: «comparada com a fonte» ou «de conhecimentos gerais».
2. **Altere os campos.** O resultado é recalculado de imediato e os valores ficam guardados no navegador. «Valori inițiale» repõe-nos.
3. **Use os botões sob a ferramenta:**

| Botão | O que faz |
|---|---|
| Folha de cálculo | Entradas, resultado, limites do modelo e um código `L1.…` a partir do qual qualquer pessoa pode refazer o cálculo |
| Procurar inversamente | Fixa o resultado pretendido; a ferramenta procura o valor de um campo |
| Incerteza | 400 simulações com as entradas variadas; obtém o intervalo de 90 % |
| O que conta | Os campos ordenados pelo quanto movem o resultado com +10 % |
| Validade | Entre que valores de cada campo a fórmula ainda dá um resultado |
| Pôr na prateleira | Guarda o resultado para o colocar com um toque noutra ferramenta |
| Ligar um campo | O campo recebe, a cada abertura, o resultado atualizado de outra ferramenta |
| No diário | Regista o cálculo no diário, de onde pode ser refeito |
| Cápsula de previsão | Sela uma previsão até uma data e depois mede o seu erro |
| Ouvir o gráfico, Gráfico braille | A primeira curva do gráfico, como som ou como matriz de pontos braille |
| Motivo musical | Os algarismos do resultado, cantados numa escala pentatónica |

A procura inversa, a incerteza, «O que conta» e «Validade» só aparecem nas ferramentas com resultado numérico e sem simulação aleatória (33 de 70).

## As secções abaixo das ferramentas

- **Missões:** cinco problemas que exigem várias ferramentas, com passos que se podem assinalar.
- **Eixo do tempo profundo:** onde se situa no tempo aquilo que os trabalhos estudam. As referências são aproximadas.
- **O teu universo:** quatro valores tornam-se um código `U1-…` para o jogo; dois códigos podem ser cruzados.
- **O selo do autor:** o rascunho de uma carta em que pede ao autor de um trabalho que verifique a ferramenta.
- **A edição:** exporta o catálogo como JSON ou carrega a lista de prémios de outro ano.
- **A cadeia viva:** o desenho das ferramentas ligadas entre si.
- **Diário e cápsulas:** os cálculos guardados e as previsões seladas.
- **A oficina de ferramentas:** escreve uma ferramenta nova a partir de campos e de uma fórmula.

### A linguagem da oficina

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

São permitidos `+ - * / ^`, parênteses, `pi`, `e` e as funções `sqrt ln log exp sin cos tan abs min max round`. Tudo o resto é recusado. A ferramenta é enviada como um código `A1.…`.

### A decisão em grupo

Na ferramenta «Decizie», cada membro define os seus pesos e copia o código `P1.…`. Quem reúne os códigos cola-os, um de cada vez, e vê o critério em que o grupo se divide e se o desacordo muda o vencedor.

## O jogo «Universul laurilor»

- Mantenha o dedo ou o cursor sobre uma luz e a nave dirige-se para ela; as teclas de seta também funcionam.
- Cada camada tem uma lei de voo. Na camada da Terra, um gráfico de correlação mostra a direção da luz; na camada da Ferramenta, a nave balança como a carga de um guindaste.
- «Pelo som» reproduz a luz mais próxima nos auscultadores: esquerda–direita conforme a posição, mais agudo ou mais grave conforme a altura, cada vez mais frequente à medida que se aproxima. O modo é experimental.
- No ecrã inicial pode colar um código de universo do LAURI ou outra edição do catálogo.
- «Mapa do céu» devolve as suas constelações em SVG, para copiar e imprimir.

## Os seus dados

Tudo fica no armazenamento local do navegador: valores, diário, cápsulas, ferramentas da oficina, progresso do jogo. Nada é enviado para lado nenhum. Apagar os dados do site no navegador apaga-os todos.
