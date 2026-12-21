# Quando o usuário final escreve o firmware do sintetizador

Published: 2026-12-19
Author: Gilmar Pupo
Editorial: equipamento
Content type: essay
Canonical: https://www.gpupo.com/equipamento-musical/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/
Tags: Firmware, Desenvolvimento de Software, Software livre, Sintetizadores, M-VAVE

---

Dois dias antes de receber meu primeiro M-VAVE FM-1, eu já tinha uma versão do firmware para ele. A diferença que eu queria ver no visor era pequena. Ao ligar o sintetizador, o andamento deveria começar em 100 batidas por minuto em vez de 120.

Na primeira tentativa, cinco testes falharam.

*Firmware* é o programa que fica gravado na memória do aparelho e começa a rodar quando você o liga. No FM-1, ele lê as teclas e os botões, gera o som e decide o que aparece no visor. Quando escolho um timbre no painel, estou usando uma opção que o programa já oferece. Quando instalo outra versão do firmware, troco o programa que oferece essas opções. No meu teste, eu queria mudar uma decisão desse programa: qual andamento aparece ao ligar o sintetizador.

Em [A era dos aplicativos feitos pelo usuário final][apps], contei como meu professor de inglês e eu fizemos um jogo para praticar verbos auxiliares durante uma aula. Desta vez eu queria experimentar uma mudança num aparelho que ainda nem tinha chegado.

Isso foi possível porque Leo Kuroshita publicou o código de um instrumento inteiro e Joakim Eriksson escreveu um *emulador*, um programa que reproduz no computador o funcionamento do aparelho. Assim pude iniciar o firmware e ver que número aparecia no visor simulado.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/fm-1.webp" alt="Meu sintetizador M-VAVE FM-1 rosa e roxo sobre a mesa, com visor apagado, oito controles giratórios e duas fileiras de teclas na parte inferior." width="1360" height="1020" loading="eager" decoding="async">
  <figcaption>Meu primeiro FM-1, fotografado em 11 de novembro de 2026. Foto do meu acervo, girada para facilitar a leitura do painel, reduzida e convertida para WebP sem recorte.</figcaption>
</figure>

## O que eu estava pedindo quando pedi 100 BPM

Em 9 de novembro, usei o [Felucca 1.8.1][referencia] como referência para uma versão minha. A primeira tentativa foi alterar o valor padrão do andamento. O programa usava esse mesmo valor em outras operações, inclusive para restaurar os ajustes iniciais.

Um dos [testes de interface][teste] verificava o que a tela precisava redesenhar quando o andamento passava de 120 para 121. O cenário já começava com o número errado.

**Começar em 100 BPM e mudar o andamento padrão do programa eram duas decisões diferentes.** Na versão que chamei de `tempo100`, mantive o padrão de 120 e atribuí 100 apenas na inicialização, antes de o Felucca recuperar um projeto salvo. Se o projeto trouxesse outro andamento, ele prevaleceria.

<figure class="editorial-photo">
  <div class="fm1-module-gallery">
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp" width="240" height="240" loading="lazy" decoding="async" alt="Tela ANALOG ACID do Felucca com 120 ao lado do metrônomo."><span>Felucca 1.8.1 · 120 BPM</span></a>
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp" width="240" height="240" loading="lazy" decoding="async" alt="A mesma tela na versão local, com 100 ao lado do metrônomo."><span>tempo100 · 100 BPM</span></a>
  </div>
  <figcaption>Capturas do meu teste no <a href="https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed">fm1-emu de Joakim Eriksson</a>, 2,5 segundos após o início de cada execução. Interface do <a href="https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a">Felucca de Leo Kuroshita</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL 3.0</a>. Conversão para WebP sem perdas.</figcaption>
</figure>

Os 119 grupos de testes executados no computador passaram tanto na referência quanto na versão corrigida. No emulador, conferi a mudança no visor e a geração de áudio numa sequência de duas notas. Minha experiência com o `tempo100` terminou ali. Quando o FM-1 chegou, [instalei o FMini-1 de Guilherme Ruppert][meu-fmini], inspirado no Minimoog.

## Quantas alternativas existem hoje?

Em [10 de dezembro][inventario], encontrei 156 entradas com arquivo para o teclado SMK-37 no mutant.cloud. Em 19 de dezembro de 2026, repeti a consulta e incluí o FM-1. Usei os [filtros do catálogo][filtros] para selecionar apenas entradas classificadas como firmware e com arquivo para o aparelho escolhido.

| Consulta | Entradas |
| --- | ---: |
| [FM-1][fm1] | 951 |
| [SMK-37][smk] | 176 |
| Presentes nas duas consultas | 86 |
| Identificadores distintos | **1.041** |

O saldo de 20 entradas a mais para o SMK-37 em nove dias dá uma ideia do trabalho de acompanhar o catálogo. Seria um exagero dizer que surgiram 20 instrumentos novos nesse intervalo. Um projeto antigo pode ganhar uma versão para outro teclado. E até o [firmware de fábrica][stock] aparece nos dois resultados.

Guardei [os dados das duas consultas em CSV][csv]. Cada linha representa um identificador do catálogo. Nas colunas `fm1` e `smk37`, 1 indica presença e 0, ausência. A coluna `base` reproduz a informação do catálogo quando disponível. O recorte permite conferir as contagens, mas não informa quantos músicos usam cada programa ou em quais revisões do aparelho ele foi testado.

## O que um usuário deixa pronto para o próximo

Um dos projetos que mais ajudam a entender esses números é o [Dinghy][dinghy]. Ao tocar uma tecla, ele produz uma onda senoidal. É só isso que ele oferece como instrumento.

O Dinghy já sabe ler as teclas e os controles, desenhar na tela, trocar mensagens MIDI, enviar áudio por USB e gravar dados na memória. Quem quiser criar um piano elétrico pode começar por uma questão bem mais próxima da música. Como o som de uma nota deve mudar quando o músico toca a tecla com mais força?

Na consulta do SMK-37, **41 das 176 entradas** indicavam o Dinghy como base. A história do piano que tenho no meu teclado passa por ele.

O Dinghy aproveita a parte do Felucca que cuida do hardware, com adaptações do [SLOOP][sloop]. Leonardo Mirabal usou o Dinghy no [Frodhes][frodhes]. Aaron Reichow partiu do Frodhes para fazer o [Bark EP][bark], antes chamado Frodhes-Bark.

Foi com esse último nome que instalei o programa no meu SMK-37 Pro em novembro. No dia seguinte, experimentei editar o piano elétrico *Warm 77*. Os quatro controles deslizantes mexiam nos parâmetros *Tone*, *Bark*, *Bell* e *Hammer*. Escolher o *Warm 77* é escolher um timbre. Decidir que um dos controles vai alterar a resposta do martelo é projetar uma parte do instrumento.

## Dois jeitos de trocar de instrumento

Em 11 de dezembro, instalei a versão 1.1.2 do [fm1-dock][dock] nos meus dois FM-1. Distribuí [dezoito módulos entre eles][dezoito]. Agora consigo trocar o instrumento pelo painel, sem gravar outro firmware a cada troca. Cada aparelho toca um módulo por vez e a troca corta as notas que estavam soando.

A [versão 1.1.3][dock-release], de 13 de dezembro, já permite que os módulos usem os indicadores de batida dos pads do SMK-37. Essa novidade está nas notas da versão. Meus testes foram com a anterior, nos FM-1.

Para quem precisa mudar de som durante uma música, encontrei outra proposta no [Stage 37, de William Teclado][stage]. No SMK-37 Pro, os oito pads de cima selecionam os timbres principais. Os de baixo acrescentam uma segunda camada. Posso imaginar o uso disso para manter o piano e acrescentar as cordas no refrão.

O autor documenta uma limitação da versão 1.0. Combinar órgão com Leslie e piano, por exemplo, pode produzir estalos quando se acumulam notas com o pedal. Ainda não testei o Stage 37. Se fosse usá-lo para tocar ao vivo, essa seria a primeira passagem que eu ensaiaria com o pedal pressionado.

## Onde entram os agentes de IA

O uso de IA aparece nos créditos de dois projetos que experimentei. [Guilherme Ruppert relata ter usado o Claude no FMini-1][ruppert]. O [projeto Felucca][felucca] registra o uso de agentes em programação, testes, documentação, tradução e manutenção. O catálogo não permite calcular a frequência desse uso entre os demais autores.

O que consigo identificar no meu experimento é o valor de receber, junto com o código, os testes que outro desenvolvedor escreveu. Sem eles eu poderia ter olhado o número 100 no visor e dado o trabalho por encerrado na primeira tentativa.

## E a música que ficou salva?

Em dezembro de 2026, o próprio Felucca 1.x já está em manutenção. A equipe apresenta o [Fune][fune] como sucessor e [avisa que as músicas, os presets e os plugins do Felucca ainda não passam para ele][felucca].

Essa informação pesa mais na minha escolha do que a quantidade de instrumentos disponíveis. Para experimentar um som numa tarde, o emulador já me permite começar. Para trabalhar num arranjo durante meses, eu guardaria também a versão do firmware e testaria se consigo reabrir o projeto com ela.

No meu primeiro teste, o andamento que eu queria ver era 100. Se eu salvar uma música a 87 BPM, é 87 que quero encontrar quando voltar a ela.

[apps]: /posts/a-era-dos-aplicativos-feitos-pelo-usuario-final/
[referencia]: https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a
[teste]: https://github.com/hugelton/Felucca/blob/a4f007c9211ea5b37298c01ff6d73430fe2cb96a/tests/ui_test.c#L2212-L2229
[meu-fmini]: /equipamento-musical/transformando-meu-fm1-num-synth-inspirado-no-minimoog/
[inventario]: /equipamento-musical/inventario-firmwares-smk37-seis-familias/
[filtros]: https://github.com/konsumer/mutantcloud#links
[fm1]: https://mutant.cloud/firmware.json?device=fm1&kind=firmware&file=yes
[smk]: https://mutant.cloud/firmware.json?device=smk37&kind=firmware&file=yes
[stock]: https://mutant.cloud/stock
[csv]: /assets/dados/firmwares-m-vave-2026-12-19.csv
[dinghy]: https://github.com/zvenson/dinghy
[sloop]: https://github.com/isod89/sloop-fm1
[frodhes]: https://github.com/leonardoMirabal/frodhes
[bark]: https://github.com/areichow/bark-ep
[dock]: https://github.com/joakimeriksson/fm1-dock
[dezoito]: /equipamento-musical/dois-fm1-dezoito-instrumentos-fm1-dock/
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.3
[stage]: https://github.com/williamteclado/stage37/tree/v1.0
[ruppert]: https://github.com/ruppert/fmini-1#3-credits
[felucca]: https://github.com/hugelton/Felucca
[fune]: https://github.com/hugelton/Fune
