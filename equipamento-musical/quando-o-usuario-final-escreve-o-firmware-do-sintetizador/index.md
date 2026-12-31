# Quando o usuário final escreve o firmware do sintetizador

Published: 2026-12-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: equipamento
Content type: essay
Canonical: https://www.gpupo.com/equipamento-musical/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/
Tags: Firmware, Desenvolvimento de Software, Software livre, Sintetizadores, M-VAVE

---

Com o [fm1-dock][dock] instalado, dá para trocar de sintetizador pelo painel do M-VAVE FM-1. No SMK-37 Pro, o [Stage 37, de William Teclado][stage], usa os pads para combinar sons como piano e cordas. Em outro projeto, um programa que tocava uma única onda senoidal serviu de ponto de partida para um piano elétrico.

Esses projetos foram feitos por usuários que trocaram o *firmware*, o programa gravado na memória do aparelho que roda quando ele é ligado. No FM-1, esse programa lê as teclas e os botões, gera o som e controla o visor. Selecionar um timbre é escolher um som que o programa oferece. Instalar outro firmware pode mudar até a função de um botão.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/fm-1.webp" alt="Meu sintetizador M-VAVE FM-1 rosa e roxo sobre a mesa, com visor apagado, oito controles giratórios e duas fileiras de teclas na parte inferior." width="1360" height="1020" loading="eager" decoding="async">
  <figcaption>Meu primeiro FM-1, fotografado em 11 de novembro de 2026. Foto do meu acervo, girada para facilitar a leitura do painel, reduzida e convertida para WebP sem recorte.</figcaption>
</figure>

## Trocar de sintetizador pelo painel

Com o [fm1-dock][dock], distribuí [dezoito módulos entre dois FM-1][dezoito]. Cada módulo funciona como um instrumento que posso selecionar pelo painel. Nos meus testes com a versão 1.1.2, cada aparelho tocava um módulo por vez, e a troca cortava as notas que estavam soando. A [versão 1.1.3][dock-release] também permite que os módulos usem os indicadores de batida dos pads do SMK-37.

No [Stage 37][stage], William Teclado deu outra função aos pads do SMK-37 Pro. Os oito de cima selecionam o timbre principal. Os de baixo acrescentam uma segunda camada. Dá para imaginar um refrão em que o piano continua e entram as cordas. Segundo a documentação da versão 1.0, combinar órgão com efeito Leslie e piano pode produzir estalos quando se acumulam notas com o pedal pressionado. Meu teste foi com o fm1-dock. Essa limitação do Stage 37 vem do relato do autor.


## De uma onda senoidal a um piano elétrico

Um dos projetos que mais ajudam a entender esses números é o [Dinghy][dinghy]. Ao tocar uma tecla, ele produz uma onda senoidal, um som simples que serve de ponto de partida para outros instrumentos.

O Dinghy já sabe ler as teclas e os controles, desenhar na tela, trocar mensagens MIDI, enviar áudio por USB e gravar dados na memória. Quem quiser criar um piano elétrico pode começar por uma questão bem mais próxima da música. Como o som de uma nota deve mudar quando o músico toca a tecla com mais força?

Na consulta do SMK-37, **41 das 176 entradas** indicavam o Dinghy como base. A história do piano que tenho no meu teclado passa por ele.

O Dinghy aproveita a parte do Felucca que cuida do hardware, com adaptações do [SLOOP][sloop]. Leonardo Mirabal usou o Dinghy no [Frodhes][frodhes]. Aaron Reichow partiu do Frodhes para fazer o [Bark EP][bark], antes chamado Frodhes-Bark.

Foi com esse último nome que instalei o programa no meu SMK-37 Pro em novembro. No dia seguinte, experimentei editar o piano elétrico *Warm 77*. Os quatro controles deslizantes mexiam nos parâmetros *Tone*, *Bark*, *Bell* e *Hammer*. Escolher o *Warm 77* é escolher um timbre. Decidir que um dos controles vai alterar a resposta do martelo é projetar uma parte do instrumento.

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

## O que o Felucca deixou pronto para quem veio depois

Leo Kuroshita publicou o [código do Felucca][referencia] com testes de interface. Joakim Eriksson escreveu o [fm1-emu][emulador], um *emulador* que reproduz no computador o funcionamento do FM-1. Juntos, esses materiais permitem testar uma variação do Felucca sem ter o aparelho na mesa.

No meu teste, mudar de 120 para 100 BPM o andamento padrão fez cinco grupos de testes falharem. O Felucca usava o mesmo valor para restaurar os ajustes iniciais e em [um teste que passava de 120 para 121 BPM][teste]. A versão corrigida passou a usar 100 BPM só quando o instrumento é iniciado e manteve o padrão de 120 nas outras operações. Os 119 grupos de testes passaram no computador, e o visor simulado exibiu 100 BPM.

<figure class="editorial-photo">
  <div class="fm1-module-gallery">
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp" width="240" height="240" loading="lazy" decoding="async" alt="Tela ANALOG ACID do Felucca com 120 ao lado do metrônomo."><span>Felucca 1.8.1 · 120 BPM</span></a>
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp" width="240" height="240" loading="lazy" decoding="async" alt="A mesma tela na versão local, com 100 ao lado do metrônomo."><span>tempo100 · 100 BPM</span></a>
  </div>
  <figcaption>Capturas do meu teste no <a href="https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed">fm1-emu de Joakim Eriksson</a>, 2,5 segundos após o início de cada execução. Interface do <a href="https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a">Felucca de Leo Kuroshita</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL 3.0</a>. Conversão para WebP sem perdas.</figcaption>
</figure>


## Onde entram os agentes de IA

[Guilherme Ruppert credita o Claude no FMini-1][ruppert], um sintetizador inspirado no Minimoog que [instalei quando o FM-1 chegou][meu-fmini]. O [Felucca][felucca] registra o uso de agentes em programação, testes, documentação, tradução e manutenção. O catálogo não informa quantos outros autores fizeram o mesmo.


## O que acontece com as músicas salvas

Em dezembro de 2026, o Felucca 1.x está em manutenção. A equipe apresenta o [Fune][fune] como sucessor e [avisa que as músicas, os timbres salvos e os plugins do Felucca ainda não passam para ele][felucca].

Para quem está trabalhando num arranjo, vale guardar a versão do firmware junto com o projeto e testar se consegue reabri-lo antes de trocar de programa. A comunidade já encontrou muitas maneiras de fazer o mesmo teclado tocar outra coisa. Para terminar uma música, também importa conseguir voltar ao som que estava ali ontem.

[emulador]: https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed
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
