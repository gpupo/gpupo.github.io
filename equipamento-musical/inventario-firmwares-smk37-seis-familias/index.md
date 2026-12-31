# 156 firmwares para o SMK-37 e um roteiro de escuta

Published: 2026-12-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: equipamento
Content type: essay
Canonical: https://www.gpupo.com/equipamento-musical/inventario-firmwares-smk37-seis-familias/
Tags: Equipamento musical, Sintetizadores, M-VAVE SMK-37, M-Vave FM-1, fm1-dock, Escuta

---

O M-VAVE SMK-37 pode virar órgão, piano elétrico, sintetizador ou caixa de ritmos com uma troca de firmware. Quando fui procurar o que havia para o teclado, encontrei 156 opções no mutant.cloud. Queria escolher por onde começar a ouvir.

<figure class="editorial-photo">
  <img src="/assets/images/inventario-firmwares-smk37-seis-familias.webp" alt="Teclado inspirado no SMK-37 em primeiro plano, sob um arco de seis instrumentos, do órgão à caixa de ritmos." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA.</figcaption>
</figure>

Usei as mesmas [seis famílias do artigo anterior][familias] para organizar a seleção. Elas ajudam a comparar coisas que o catálogo coloca lado a lado, como um órgão inspirado no Hammond B3 e um piano elétrico inspirado no Rhodes. Ainda não instalei os firmwares deste levantamento no SMK-37. As descrições vêm dos projetos e as comparações de som ficam para a escuta.

## O que entrou na contagem

Em 10 de dezembro de 2026, o mutant.cloud listava 1.198 firmwares e ferramentas para vários aparelhos. O filtro de SMK-37 com arquivo retornava **156 entradas**, contando versões estáveis e de teste. Dessas, 77 também tinham a etiqueta FM-1 e 75 ofereciam um arquivo para o FM-1 nesse recorte. Uma entrada pode ter arquivos diferentes para o SMK-37 Pro e o Elite. Nos projetos com botão *Try*, dá para ouvir no emulador do navegador. [Catálogo filtrado][catalogo] · [Dados em JSON][catalogo-json]

## 1. Instrumentos eletromecânicos

O setBfree, um emulador de órgão de código aberto, aparece na origem de quatro projetos de rodas tonais.

- Órgãos de Ruppert inspirados no Hammond, com drawbars e alto-falante rotativo. [OrganVave](https://mutant.cloud/?device=smk37#/p/organvave) · [OrganVave-1](https://mutant.cloud/?device=smk37#/p/organvave-1)
- Duas outras versões derivadas do setBfree, de R-Jeb e ograndebe. [setBfree-fm1](https://mutant.cloud/?device=smk37#/p/setbfree-fm1) · [fm1wheel](https://mutant.cloud/?device=smk37#/p/fm1wheel)
- O projeto de orgelbobo também se apresenta como órgão. [orgigs](https://mutant.cloud/?device=smk37#/p/orgigs)

Os pianos elétricos vêm por modelagem física. O Frodhes, de Leonardo Mirabal, também modela vibrafone e marimba. O Bark EP, de Aaron Reichow, é uma derivação antes chamada Frodhes-Bark, com modelos de Rhodes e Wurlitzer. [Frodhes](https://mutant.cloud/?device=smk37#/p/frodhes) · [Bark EP](https://mutant.cloud/?device=smk37#/p/bark-ep)

O fm1-dock também oferece B3 ORGAN e KEYS. O primeiro vem do setBfree-fm1 de R-Jeb. O segundo reúne piano, piano elétrico e clavinet modelados. [Catálogo oficial de módulos][dock-modulos]

## 2. Sintetizadores analógicos monofônicos

Aqui entram recriações digitais de instrumentos analógicos que servem de referência para tocar baixos e melodias de uma nota por vez.

- Três osciladores e filtro ladder de 24 dB por oitava no firmware de Ruppert, inspirado no Minimoog. É o que [já instalei no meu FM-1][meu-fm1]. [FMini-1](https://mutant.cloud/?device=smk37#/p/fmini)
- Um mono virtual analógico inspirado no Arturia MiniBrute, com ultrasaw e onda quadrada com PWM. [MB-1](https://mutant.cloud/?device=smk37#/p/mb1)
- Suboscilador e filtro ressonante no projeto de Andrew GG inspirado no Roland S-1 e no SH-101. Ele tem modo mono e também toca acordes. [S1Vave](https://mutant.cloud/?device=smk37#/p/s1vave)
- Uma TB-303 modelada por circuito e um sintetizador inspirado no Polivoks, ambos de HanzVolt e listados com arquivo para o Elite. [HV-303](https://mutant.cloud/?device=smk37#/p/hv-303) · [P-Vox](https://mutant.cloud/?device=smk37#/p/p-vox)
- Um mono com delay espacial e um sintetizador com matriz de pinos inspirado no EMS Synthi AKS, ambos com arquivo para o Pro. [YANKI](https://mutant.cloud/?device=smk37#/p/yanki-smk37-pro) · [ziviSynthi-AKS](https://mutant.cloud/?device=smk37#/p/zivisynthi-aks)

O Nano Freak também parte do FMini-1, com o MicroFreak como referência. Deixo-o na vizinhança dessa família pela origem do código. O catálogo do fm1-dock lista ainda um módulo dedicado ao ARP 2600. [Nano Freak](https://mutant.cloud/?device=smk37#/p/nano-freak-fm1) · [Catálogo oficial de módulos][dock-modulos]

## 3. Sintetizadores analógicos polifônicos

Foi onde encontrei mais referências do artigo anterior em firmwares separados. A ideia aqui é poder tocar acordes e ouvir como cada motor articula as vozes.

- Oito vozes no projeto de zvenson inspirado nos polifônicos americanos do fim dos anos 1970 e começo dos anos 1980. Há uma variante MPE de RainViert. [OberVave](https://mutant.cloud/?device=smk37#/p/obervave) · [ObervaveMPE_RAIN](https://mutant.cloud/?device=smk37#/p/obervavempe-rain)
- Duas adaptações de andrewrasta, uma inspirada na série Yamaha CS e outra no Juno-106. O Jr-106 também está no catálogo, com uma descrição genérica que deixa a referência ao Juno em aberto. [CS-1](https://mutant.cloud/?device=smk37#/p/cs-1-andrewrasta) · [FM-106](https://mutant.cloud/?device=smk37#/p/fm-106-andrewrasta) · [Jr-106](https://mutant.cloud/?device=smk37#/p/jr-106)
- Uma recriação inspirada no OB-6 e um firmware que combina o OberVave com a bateria JIANT DRUM-X. [knobi-six](https://mutant.cloud/?device=smk37#/p/knobi-six) · [SMKSYNTH](https://mutant.cloud/?device=smk37#/p/smksynth)
- Um polifônico com arpejador baseado no Felucca, uma adaptação de oito vozes da recriação do Synth1 e uma variante do S1Vave com bancos de padrões. [Golana](https://mutant.cloud/?device=smk37#/p/golana-andrewrasta) · [M-Vsynth2](https://mutant.cloud/?device=smk37#/p/mvsynth2) · [S1Vave-Banks](https://mutant.cloud/?device=smk37#/p/s1vave-banks)

O DUELL põe dois timbres no mesmo firmware, permite transitar entre duas versões de cada som e inclui motores digitais como wavetable. Para as referências ao Elka Synthex e ao Prophet-5, o fm1-dock lista Scintilla e PROPHET. O Saadet também oferece um motor Prophet e um motor inspirado no Juno-106. [DUELL](https://mutant.cloud/?device=smk37#/p/duell) · [Catálogo oficial de módulos][dock-modulos] · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet)

## 4. Sintetizadores digitais FM

Encontrei o caminho para os sons do DX7 em ambientes diferentes. O dxsloop reúne bancos DX7 no fluxo de trabalho do SLOOP. O Melodee traz o motor Dexed, e o Saadet permite tocar o FM6 como um dos seus motores. O fm1-dock oferece FM6 como módulo. [dxsloop](https://mutant.cloud/?device=smk37#/p/dxsloop-andrewrasta) · [Melodee](https://mutant.cloud/?device=smk37#/p/melodee) · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet) · [Catálogo oficial de módulos][dock-modulos]

- FM de quatro operadores inspirada no YM2612 do Sega Genesis e FM polifônica com oito vozes voltada também a drones. [OPN-1](https://mutant.cloud/?device=smk37#/p/opn-1-andrewrasta) · [ARTIHIVE KHAV](https://mutant.cloud/?device=smk37#/p/artihive)
- Uma modificação do firmware de fábrica para carregar uma voz de bateria DX7 por pad. [SMK-37 Pro Acidsound Mod](https://mutant.cloud/?device=smk37#/p/smk-37-pro-acidsound-mod)
- Um controlador para o plugin VIBE FM, que produz o som no computador. O learning-fm-smk apareceu na busca pelo nome, com arquivo para o Elite e sem descrição que esclareça o que ele faz. [VIBE FM Link](https://mutant.cloud/?device=smk37#/p/vibe-link) · [learning-fm-smk](https://mutant.cloud/?device=smk37#/p/learning-fm-smk)

## 5. Máquinas de cordas

O Shine On, de zvenson, parte do OberVave e simula a divisão de frequência (*divide-down*) das máquinas de cordas dos anos 1970. Já o FMEL-1 e o SMKTRON chegam a cordas, flautas e coros pela referência ao Mellotron e às suas fitas. O FMEL-1 de Antonio Altea tem arquivos para SMK-37 e ganhou também uma adaptação de genkigenki. [Shine On](https://mutant.cloud/?device=smk37#/p/shineon) · [FMEL-1](https://mutant.cloud/?device=smk37#/p/fmel) · [Adaptação do FMEL-1](https://mutant.cloud/?device=smk37#/p/fmel-1-smk-37) · [SMKTRON](https://mutant.cloud/?device=smk37#/p/smktron)

Dentro do fm1-dock, EMINENT segue a referência do Eminent 310 com phaser. ENSEMBLE reúne timbres de cordas, coros e pads. [Catálogo oficial de módulos][dock-modulos]

## 6. Máquinas de ritmo

O Rooster BB-1, de Başar Ünder, é o mais próximo da caixa de ritmos que eu queria estudar. Ele parte da Booster BRX-12 e oferece 27 ritmos que podem ser combinados. O fm1-dock também lista MINIPOPS, inspirado na Korg Mini Pops 7. [Rooster BB-1](https://mutant.cloud/?device=smk37#/p/roosterbb1) · [Catálogo oficial de módulos][dock-modulos]

Entre os programáveis, o Hortator tem oito pistas. As adaptações do X0X juntam baterias 808 e 909 com baixo 303. O Clepsydra parte da ideia de um relógio de água, e o noiz_demons explora percussão por aleatorização. [Hortator](https://mutant.cloud/?device=smk37#/p/hortator-andrewrasta) · [X0X-RMX](https://mutant.cloud/?device=smk37#/p/fm1-x0x-rmx-andrewrasta) · [X0X SMK-37](https://mutant.cloud/?device=smk37#/p/x0x-smk-37) · [X0X37](https://mutant.cloud/?device=smk37#/p/x0x37) · [Clepsydra](https://mutant.cloud/?device=smk37#/p/clepsydra) · [noiz_demons](https://mutant.cloud/?device=smk37#/p/noiz-demons)

## O que vem no fm1-dock

O fm1-dock, de Joakim Eriksson, permite trocar de sintetizador segurando HOME, sem regravar o firmware a cada troca. A ficha no mutant.cloud destaca CS-1, Scintilla, OberVave e alguns módulos adicionais, como FM-1 SID, AMB-1 e FoMni. Essa lista mais curta me fez conferir os nomes no catálogo oficial. Lá constam também B3 ORGAN, KEYS, FMINI-1, ARP 2600, PROPHET, FM6, EMINENT, ENSEMBLE e MINIPOPS. [Ficha no mutant.cloud](https://mutant.cloud/?device=smk37#/p/fm1-dock) · [Catálogo oficial de módulos][dock-modulos]

A edição Standard já traz CS-1, Scintilla e OberVave. A Digital para SMK-37 inclui FM6, ARTIHIVE e KEYS. Para saber o que sobra para adicionar, vale consultar o catálogo de módulos depois de escolher a edição. [Página do fm1-dock][dock] · [Versão 1.1.2][dock-release]

## Fora das seis famílias

Uma parte grande do catálogo serve a outros objetivos. Há instrumentos pensados para montar faixas inteiras, experiências generativas, ferramentas de MIDI e até jogos.

- **Grooveboxes e sequenciadores.** O SLOOP tem várias adaptações. O Felucca e o Skiff também são caminhos para quem quer tocar e programar no teclado. [SLOOP Pro](https://mutant.cloud/?device=smk37#/p/sloop-pro) · [Snoop37](https://mutant.cloud/?device=smk37#/p/snoop37) · [sloop-smk37](https://mutant.cloud/?device=smk37#/p/sloop-smk37) · [Felucca SMK-37](https://mutant.cloud/?device=smk37#/p/felucca-smk-37) · [Skiff](https://mutant.cloud/?device=smk37#/p/skiff) · [Clipper Pro](https://mutant.cloud/?device=smk37#/p/clipper-pro) · [JamesOS](https://mutant.cloud/?device=smk37#/p/jamesos)
- **Experimentais e generativos.** jaak-stjaaques reúne síntese Karplus–Strong e uma Turing Machine no Beachcomber, quatro loops de fita no LOOPHEADS e uma colônia de formigas simulada no Anthem. [Beachcomber](https://mutant.cloud/?device=smk37#/p/beachcomber) · [Knots](https://mutant.cloud/?device=smk37#/p/knots) · [LOOPHEADS](https://mutant.cloud/?device=smk37#/p/loopheads) · [Anthem](https://mutant.cloud/?device=smk37#/p/anthem) · [FRASIL](https://mutant.cloud/?device=smk37#/p/frasil) · [AMB-1 SMK-37](https://mutant.cloud/?device=smk37#/p/amb-1-smk-37) · [Impressionism](https://mutant.cloud/?device=smk37#/p/fm-1-impressionism)
- **Acordes e arranjadores.** O FoMni usa os pads como superfície de dedilhado, à maneira do Omnichord. O Polly faz acompanhamento seguindo os acordes. [fm1-chord](https://mutant.cloud/?device=smk37#/p/fm1-chord-andrewrasta) · [FoMni SMK-37](https://mutant.cloud/?device=smk37#/p/fomni-smk-37) · [Polly SMK-37](https://mutant.cloud/?device=smk37#/p/polly-smk-37)
- **Jogos.** Um console PICO-8, uma coletânea de arcades e um jogo de leitura de notas. [picovave](https://mutant.cloud/?device=smk37#/p/picovave) · [cozy-fm1-games](https://mutant.cloud/?device=smk37#/p/cozyfm1games) · [NOTE RUSH 37](https://mutant.cloud/?device=smk37#/p/note-rush-37)

Também aparecem outros motores de síntese, como o SQ-80, o SID e o Kayak, ao lado de ferramentas como o controlador DUMBMIDI e as bases de desenvolvimento Dinghy e smk37-base. O catálogo reúne ainda os arquivos de fábrica por modelo. [SQ-80](https://mutant.cloud/?device=smk37#/p/sq-80) · [SID-1](https://mutant.cloud/?device=smk37#/p/sid-1-andrewrasta) · [Kayak](https://mutant.cloud/?device=smk37#/p/kayak) · [DUMBMIDI](https://mutant.cloud/?device=smk37#/p/dumbmidi) · [Dinghy](https://mutant.cloud/?device=smk37#/p/dinghy) · [smk37-base](https://mutant.cloud/?device=smk37#/p/smk37-base) · [Firmwares de fábrica](https://mutant.cloud/?device=smk37#/p/stock)

## Onde entra o Firmware Hub

O Firmware Hub é outra porta de entrada para o FM-1. Ele espelha projetos de código aberto e oferece instalação pelo navegador. Vários dos que aparecem ali têm adaptação para o SMK-37 no mutant.cloud, entre eles Felucca, SLOOP, X0X, Melodee, FM-106 e Skiff. Para zp12, ChoralRoot, FuMi-1, MYCELIUM e GHOULBOX, o filtro consultado não mostrou arquivo para o teclado. [Firmware Hub][hub] · [Catálogo filtrado][catalogo]

O FM-1+VA, de Madeline, tem código fechado e o Hub encaminha para o instalador da autora. Para o firmware de fábrica do FM-1, o Hub oferece restauração da V15 e aponta para a área de downloads da M-VAVE para a V16. [Baud Girl](https://baudgirl.com/work/FM-1+VA/install) · [Firmware Hub][hub] · [Downloads da M-VAVE](https://www.m-vave.com/download)

## Por onde vou começar

1. **Eletromecânicos.** Tocar o mesmo acorde no OrganVave e no Frodhes para comparar o efeito dos drawbars com a resposta do Rhodes à força das teclas.
2. **Mono analógico.** Usar o FMini-1, que já conheço do FM-1, como referência para baixos e melodias.
3. **Poli analógico.** Tocar acordes no OberVave e ouvir como as oito vozes se sustentam.
4. **FM digital.** Explorar os bancos DX7 do dxsloop no fluxo de trabalho do SLOOP, que já uso.
5. **Cordas.** Ouvir como os registros e o efeito de ensemble do Shine On mudam um acorde sustentado.
6. **Ritmo.** Combinar ritmos prontos no Rooster BB-1, como ponto de partida para ouvir o que me interessa nas caixas do tipo Mini Pops 7.

[familias]: /equipamento-musical/familias-de-instrumentos-eletronicos/
[meu-fm1]: /equipamento-musical/transformando-meu-fm1-num-synth-inspirado-no-minimoog/
[catalogo]: https://mutant.cloud/?device=smk37&file=yes
[catalogo-json]: https://mutant.cloud/firmware.json?device=smk37&kind=firmware&file=yes
[dock]: https://joakimeriksson.github.io/fm1-dock/
[dock-modulos]: https://github.com/joakimeriksson/fm1-dock/blob/main/docs/modules/modules.json
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2
[hub]: https://thefirmwarehub.com/
