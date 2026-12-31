# Dois pequenos sintetizadores, dezoito instrumentos: meu laboratório com o fm1-dock

Published: 2026-12-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: equipamento
Content type: essay
Canonical: https://www.gpupo.com/equipamento-musical/dois-fm1-dezoito-instrumentos-fm1-dock/
Tags: Equipamento musical, Sintetizador, M-Vave FM-1, fm1-dock, MIDI

---

Tenho dois pequenos sintetizadores M-VAVE FM-1. Juntos, eles agora abrigam dezoito módulos com propostas que vão do órgão de rodas fônicas à síntese FM, passando por referências como Minimoog, Prophet-5, Yamaha DX7 e Roland JP-8000. São diferentes maneiras de produzir e organizar sons dentro dos mesmos dois aparelhos.

Reuni essa seleção com o **[fm1-dock, de Joakim Eriksson](https://github.com/joakimeriksson/fm1-dock)**. Ele recebe instrumentos em módulos, guarda-os na memória do FM-1 e permite escolher qual tocar pelo próprio painel, sem reinstalar o firmware a cada mudança. Em cada aparelho, seleciono um módulo por vez; pistas e camadas internas dependem do instrumento escolhido.

A experiência começou pelo segundo FM-1, que chegou em 11 de dezembro de 2026 e recebeu dez módulos. Depois, no mesmo dia, voltei ao primeiro, no qual eu já tinha [instalado o FMini-1 inspirado no Minimoog](/equipamento-musical/transformando-meu-fm1-num-synth-inspirado-no-minimoog/), e montei uma seleção complementar de oito.

Depois da instalação, em 11 de dezembro, passei vários minutos explorando os instrumentos e me divertindo com eles. Minha reação à troca pelo painel foi: **“ficou muito bom”**.

<nav class="post-toc" aria-label="Índice do artigo" markdown="1">
## Neste artigo

- [Um mapa musical dos dezoito módulos](#mapa-musical)
- [Galeria: uma tela de cada instrumento](#galeria)
- [Como fiz a migração sem abrir mão da possibilidade de voltar atrás](#migracao)
- [Os dez módulos do segundo FM-1](#os-dez-módulos-do-segundo-fm-1)
- [Os oito módulos do primeiro FM-1](#os-oito-módulos-do-primeiro-fm-1)
- [Escolher um instrumento e começar a tocar](#tocar)
</nav>

## Um mapa musical dos dezoito módulos
{: #mapa-musical}

A seleção amplia o roteiro de [seis famílias de instrumentos eletrônicos](/equipamento-musical/familias-de-instrumentos-eletronicos/) que eu vinha organizando. Aqui entram também propostas híbridas, virtuais analógicas e generativas.

Este é um mapa para meu estudo, agrupado pelas referências e funções musicais dos módulos. **Todos são motores de software rodando no FM-1**: “analógico” e “eletromecânico” indicam as referências, não a construção física desses aparelhos. As categorias podem se sobrepor, e um módulo pode oferecer mais de um modo de vozes.

| Família ou proposta | Módulos disponíveis |
|---|---|
| Referências eletromecânicas e modelagem física | [B3 ORGAN](#b3-organ), [KEYS](#keys) |
| Referências analógicas monofônicas | [FMINI-1](#fmini-1), [FLAT-20](#flat-20), [ARP 2600](#arp-2600), [ATEK303](#atek303) |
| Referências analógicas polifônicas | [OBERVAVE](#obervave), [FM-106](#fm-106), [PROPHET](#prophet), [SCINTILLA](#scintilla), [CS-1](#cs-1) |
| Síntese digital FM | [FM6](#fm6) |
| Síntese híbrida | [ESQ-1](#esq-1) |
| Virtuais analógicos | [JT-80X0](#jt-80x0) |
| Máquinas de cordas e pads | [EMINENT](#eminent), [ENSEMBLE](#ensemble) |
| Máquinas de ritmo | [MINIPOPS](#minipops) |
| Música generativa | [AMB-1](#amb-1) |

No segundo FM-1, parti de OBERVAVE e fui acrescentando outras famílias de timbres. Para o primeiro, quis manter um instrumento de caráter Moog e abrir espaço para Super Saw, síntese híbrida, baixos acid, pianos e sons de ambiente. A ordem dos módulos nas descrições abaixo é a da minha seleção para cada unidade.

## Galeria: uma tela de cada instrumento
{: #galeria}

Cada miniatura leva à descrição e à imagem maior do módulo. São **telas de referência publicadas no catálogo do fm1-dock**, com créditos nas figuras individuais. As características descritas vêm dos projetos.

<div class="fm1-module-gallery">
  <a href="#obervave">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-obervave.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>OBERVAVE</span>
  </a>
  <a href="#fm-106">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm106.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FM-106</span>
  </a>
  <a href="#fm6">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm6.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FM6</span>
  </a>
  <a href="#prophet">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-prophet.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>PROPHET</span>
  </a>
  <a href="#b3-organ">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-b3.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>B3 ORGAN</span>
  </a>
  <a href="#scintilla">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-scintilla.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>SCINTILLA</span>
  </a>
  <a href="#cs-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-cs1.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>CS-1</span>
  </a>
  <a href="#eminent">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-eminent.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>EMINENT</span>
  </a>
  <a href="#arp-2600">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-arp2600.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ARP 2600</span>
  </a>
  <a href="#minipops">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-minipops.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>MINIPOPS</span>
  </a>
  <a href="#fmini-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fmini.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>FMINI-1</span>
  </a>
  <a href="#jt-80x0">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-jt80x0.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>JT-80X0</span>
  </a>
  <a href="#esq-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-esq1.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ESQ-1</span>
  </a>
  <a href="#flat-20">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-flat20.webp" alt="" width="240" height="240" loading="lazy" decoding="async">
    <span>FLAT-20</span>
  </a>
  <a href="#atek303">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-atek303.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ATEK303</span>
  </a>
  <a href="#amb-1">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-amb.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>AMB-1</span>
  </a>
  <a href="#keys">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-keys.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>KEYS</span>
  </a>
  <a href="#ensemble">
    <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-ensemble.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <span>ENSEMBLE</span>
  </a>
</div>

## Como fiz a migração sem abrir mão da possibilidade de voltar atrás
{: #migracao}

Usei o **[fm1-dock 1.1.2](https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2)**, no pacote **Empty para FM-1**. Ele traz o instrumento básico SINE e deixa espaço para escolher os módulos. Preferi o pacote publicado pelo projeto, sem modificar o código nem preparar um ambiente de compilação.

### Os aparelhos tinham pontos de partida diferentes

| Unidade | Chip de memória | Estado preservado antes do dock | Configuração final |
|---|---|---|---|
| Segundo FM-1 | `0x856014`, 1 MiB | Memória original, com firmware 015 e dados de fábrica | Dez módulos, OBERVAVE selecionado, 172 KiB livres |
| Primeiro FM-1 | `0xB36014`, 1 MiB | Estado com FMini-1 2.5.0; depois, V15 reinstalado e inicializado | Oito módulos, ENSEMBLE selecionado, 88 KiB livres |

No segundo aparelho, pude preservar a memória como veio de fábrica. No primeiro, antes de instalar o FMini-1, eu havia guardado somente uma gravação do som original. O backup integral feito agora preserva o estado já modificado. **Reinstalar o oficial e fazer outra cópia não recria o estado de fábrica anterior às minhas alterações.**

Para cada backup, usamos o **[M-Flasher 0.12.1](https://github.com/jvitkauskas/m-flasher)** e fizemos duas leituras independentes de toda a memória de 1 MiB. A ferramenta conferiu o CRC32 com o chip; depois comparamos os arquivos byte a byte e os SHA-256 com os metadados. Guardamos cada BIN junto do seu JSON, separado por unidade, data e estado do firmware.

A restauração física desses backups não foi testada. As cópias registradas permanecem no mesmo computador; a cópia em mídia independente ainda precisa ser providenciada. Um pacote oficial de firmware não substitui o backup integral da unidade.

### No primeiro FM-1, passei pelo oficial V15

Antes de trocar o FMini-1 pelo dock, pedi uma pesquisa sobre a recomendação de passar pelo firmware oficial. A [documentação de diagnóstico do dock](https://joakimeriksson.github.io/fm1-dock/midi.html) descreve um caso específico: quando faltam os dados de calibração do rádio e aparece **NO CAL**, a orientação é instalar o oficial, deixá-lo iniciar e depois reinstalar o dock.

Escolhi fazer essa passagem como preparação, sem termos confirmado NO CAL no meu aparelho nem uma obrigação de seguir esse caminho em toda troca. Usamos o **V15**, correspondente à identidade original registrada da unidade, com o pacote conferido contra uma revisão fixada do repositório oficial da M-VAVE. Depois de iniciar, desligar e ligar e confirmar **FM-1_015**, fizemos outro backup completo. Não decodificamos os dados de calibração nem testamos Bluetooth.

### Gravação conferida e módulos instalados em etapas

Antes de gravar o dock, reconferimos a unidade, seu estado e os arquivos. O checksum do pacote Empty coincidiu com o publicado pelo autor. Para os módulos, guardamos hashes calculados localmente, URLs, tamanhos, versões e o catálogo daquele momento.

O Empty foi instalado pelo M-Flasher, preservando o bootloader original. A ferramenta verificou a gravação pelo CRC32, e uma releitura integral confirmou que o bootloader e os bytes fora da região gravada permaneciam iguais aos backups anteriores. Os dois aparelhos responderam como **fm1-dock 1.1.2, build 04d94f9**. Enviamos os módulos por USB MIDI com `dock.py`.

No segundo FM-1, os dez módulos couberam na ordem escolhida. No primeiro, deixei **KEYS e ENSEMBLE por último**, porque estavam marcados como não testados no catálogo. Instalei os outros seis, confirmei **“tudo funcionando”** e fiz mais um backup da configuração antes de avançar. KEYS foi acrescentado e testado separadamente — **“testei OK”** — antes de ENSEMBLE. Depois dos reinícios, os oito continuavam presentes e OK.

Nas duas unidades, a primeira consulta após a instalação indicou **1CPU**, com bloqueio do segundo núcleo até desligar e ligar. Após esse ciclo de energia, confirmamos **2CPU ativos** e os módulos preservados. Não determinamos a causa da indicação inicial. As consultas finais mostraram zero overruns de áudio e zero timeouts do segundo núcleo; eram verificações daquele momento, não medições prolongadas de desempenho. No primeiro FM-1, dos 88 KiB livres, a maior área contínua era de 72 KiB.

### O Codex participou também do cuidado com os aparelhos

Fiz o processo com ajuda do Codex, no Linux. Ele auxiliou na identificação do hardware, nos comandos de leitura e gravação, na conferência dos arquivos, na organização dos artefatos e no registro de cada intervenção na ficha individual dos equipamentos. A primeira preparação da dependência Python falhou por falta das bibliotecas de desenvolvimento do ALSA; usamos Python 3.12 com um pacote binário pronto para continuar.

Os testes físicos e as impressões sonoras vieram de mim. As fichas guardam comandos, horários, saídas e resultados, incluindo o que continua sem verificação: salvamento e persistência de presets, ensaios prolongados de cada módulo e um relato detalhado dos timbres de ENSEMBLE. Os minutos que passei explorando os sons não substituem essas verificações.

## Os dez módulos do segundo FM-1

### OBERVAVE

O [OBERVAVE](https://github.com/zvenson/obervave), de zvenson, reúne oito vozes compartilhadas entre quatro pistas, com arpejador, sequenciador e efeitos. Sua proposta é a síntese polifônica de caráter analógico. As quatro pistas pertencem ao próprio módulo: não significam quatro outros instrumentos do dock carregados juntos.

Na página PERFORM, a tela reúne corte do filtro, ressonância, quantidade de envelope e release. Foi o módulo que deixei selecionado no segundo FM-1 para começar os testes.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-obervave.webp" alt="Tela do OBERVAVE no programa A DARK ARP, com quatro controles circulares de filtro e envelope, uma linha de onda e indicadores de passos." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_obervave.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/zvenson/obervave">zvenson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM-106

O [FM-106](https://github.com/PatttF/fm-106), de PatttF, toma o Roland Juno-106 como referência. O catálogo informa seis vozes, 128 presets de fábrica, chorus do tipo BBD, arpejador e sequenciador.

A interface combina controles em forma de faders com um osciloscópio. É uma maneira diferente de organizar a edição em relação aos quatro controles circulares do OBERVAVE, embora os dois estejam no grupo de propostas de caráter analógico.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm106.webp" alt="Tela do FM-106 com o preset A85 Rocket Men, indicadores de seis vozes, quatro faders do VCF e um osciloscópio azul." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm106.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/PatttF/fm-106">PatttF</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM6

O [FM6](https://github.com/keremimo/melodee), de Kerem Kilic, usa o motor do Melodee para oferecer síntese FM de seis operadores no estilo DX7. São 32 algoritmos de organização dos operadores, com feedback, envelopes e ajustes por região do teclado. O catálogo informa até dezesseis vozes com os dois núcleos.

Ele inclui 24 timbres próprios e aceita timbres DX7 enviados em SysEx. Isso distingue a compatibilidade de importação do banco que já vem instalado: o projeto não inclui vozes da Yamaha.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm6.webp" alt="Tela do FM6 no timbre TINE EP, com controles de algoritmo, feedback, brilho e envelope de modulação." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm6.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### PROPHET

O [PROPHET](https://github.com/keremimo/melodee) também vem do Melodee, de Kerem Kilic, mas segue a proposta do Prophet-5 Rev 4. O catálogo descreve oito vozes, Poly-Mod, dois caracteres de filtro, glide, uníssono e um controle Vintage.

O módulo traz INIT e oito patches próprios e permite enviar um banco compatível em SysEx. Os programas de fábrica da Sequential não acompanham essa seleção; os timbres incluídos são do projeto.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-prophet.webp" alt="Tela do PROPHET no patch STRINGS, com barras para cutoff, ressonância, quantidade de envelope e release." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_prophet.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### B3 ORGAN

O [B3 ORGAN](https://github.com/R-Jeb/setBfree-fm1), de R-Jeb, muda de família: é um órgão de rodas fônicas derivado do setBfree. O catálogo descreve três manuais, drawbars, percussão, vibrato e chorus, além de overdrive, reverb, equalização e efeito Leslie.

Os drawbars são os registros que combinam componentes do som do órgão. A tela mostra essas barras e separa informações dos manuais superior, inferior e de pedais, em vez de apresentar a edição como osciladores e filtro de um sintetizador.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-b3.webp" alt="Tela do B3 ORGAN 0.7.4 com nove drawbars superiores, informações LOWER e PEDAL e controles de percussão, Leslie, drive e reverb." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_b3.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/R-Jeb/setBfree-fm1">R-Jeb</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### SCINTILLA

O [SCINTILLA](https://github.com/joakimeriksson/scintilla-fm1), de Joakim Eriksson, tem como referência o Elka Synthex. A descrição do catálogo informa oito vozes e oitenta patches de fábrica, incluindo o som identificado como laser harp.

A imagem mostra RING MOD., com controles de filtro e envelope e um teclado desenhado na parte inferior. Essa é a apresentação do projeto; minha instalação confirmou a presença do módulo, sem uma comparação de seus patches com um Synthex físico.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-scintilla.webp" alt="Tela do SCINTILLA no preset RING MOD., com barras de cutoff, ressonância, envelope e release acima de um teclado." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_scintilla.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/scintilla-fm1">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### CS-1

O [CS-1](https://github.com/twochannels/CS-1), de twochannels, parte da proposta do Yamaha CS-80: um sintetizador polifônico com duas camadas por voz. O catálogo informa oito vozes, efeitos, presets do usuário e resposta à velocidade e à pressão das teclas.

Na tela, duas fileiras de seletores de timbre tornam visível a organização em camadas. A referência BLADE BRASS aparece ao lado dos controles de brilho, ressonância e mistura.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-cs1.webp" alt="Tela do CS-1 com duas fileiras coloridas de seletores TONES, timbres BRASS 1 e BRASS 2 e o preset BLADE BRASS." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_cs1.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/twochannels/CS-1">twochannels</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### EMINENT

O [EMINENT](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent), de Joakim Eriksson, concentra-se em cordas no estilo Eminent 310, com chorus de ensemble e phaser inspirado no Small Stone. O catálogo descreve quatro registros e dezesseis vozes.

Os controles principais ajustam ataque, release, chorus e phaser. A proposta é mais concentrada que a de um sintetizador com muitas páginas: trabalhar o crescimento, a duração e o movimento desse som de cordas.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-eminent.webp" alt="Tela do EMINENT 310 no registro STRINGS 8 pés mais 4 pés, com valores e barras de ataque, release, chorus e phaser." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_eminent.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ARP 2600

O [ARP 2600](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600), de Joakim Eriksson, combina uma voz monofônica com um sequenciador inspirado no 1601. O motor descrito no catálogo reúne dois osciladores, ruído, modulador em anel e filtro de 24 dB, além de envelopes e modulações.

O sequenciador tem dezesseis passos, e as teclas podem transpor a sequência. A tela escolhida pelo projeto mostra justamente essa parte, com o patch WARM BASS e duas fileiras de notas.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-arp2600.webp" alt="Tela do ARP 2600 no patch WARM BASS, com o sequenciador 1601 em duas fileiras de oito passos e andamento 128." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_arp2600.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### MINIPOPS

O [MINIPOPS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops), de Joakim Eriksson, é a caixa de ritmos desta seleção, inspirada na Korg Mini Pops 7. O catálogo descreve dez teclas de ritmo que podem ser combinadas, a seleção A/B e catorze sons de percussão que também podem ser acionados à mão.

Ele ocupa o lugar do instrumento selecionado no dock. Ter MINIPOPS instalado ao lado dos sintetizadores não cria, por si só, um acompanhamento para outro módulo.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-minipops.webp" alt="Tela do MINIPOPS no ritmo ROCK 1 a 120 BPM, com seleção A/B, dez barras de ritmo e indicações de tambourine, guiro e quijada." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_minipops.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## Os oito módulos do primeiro FM-1

### FMINI-1

O [FMINI-1](https://github.com/ruppert/fmini-1), de Guilherme Ruppert, mantém nesta seleção a proposta de um Moog de três osciladores, com ruído, filtro ladder de 24 dB e duzentos patches. O catálogo também descreve drive, chorus, delay e reverb.

O módulo usa motor, patches e efeitos do FMini-1 2.5.13, com interface e arpejador do dock. **O sequenciador do firmware independente não está incluído.** Foi uma continuidade do instrumento que eu já usava, com essa diferença de recursos.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fmini.webp" alt="Tela do FMINI-1 no patch PAD SWELL, página FILTER, com cutoff, emphasis, contour e controle pelo teclado." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fmini.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/ruppert/fmini-1">Ruppert</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### JT-80X0

O [JT-80X0](https://github.com/bk40-home/M-vance), de bk40-home, anteriormente chamado M-Vance, é um sintetizador virtual analógico inspirado no Roland JP-8000/8080. A proposta inclui Super Saw, filtro no estilo JP, arpejador, sequenciador de duas pistas e sessenta e quatro programas.

O catálogo informa oito vozes, modos polifônico, mono e uníssono, além de layer e split. Há efeitos e importação de patches compatíveis em SysEx. Era a opção de Super Saw que eu queria acrescentar ao primeiro FM-1.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-jt80x0.webp" alt="Tela do JT-80X0 no programa Pluck 04, com quatro controles circulares para cutoff, ressonância, delay e reverb." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_jt80x0.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/bk40-home/M-vance">bk40-home</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ESQ-1

O [ESQ-1](https://github.com/joakimeriksson/fm1-esq), de Joakim Eriksson, segue a proposta híbrida do Ensoniq ESQ-1: oito vozes, cada uma com três osciladores de wavetable passando por um filtro de quatro polos. Também oferece sequenciador e oito pistas por MIDI.

**O pacote do catálogo usa ondas substitutas e uma música própria.** As ROMs de ondas e os programas originais da Ensoniq não acompanham o módulo; a página do projeto permite ao usuário enviar suas próprias cópias compatíveis.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-esq1.webp" alt="Tela do ESQ-1 com caracteres segmentados, SEQUENCER, som EPIANO, indicadores de passo, compasso e andamento 84." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_esq1.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-esq">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FLAT-20

O [FLAT-20](https://github.com/thenewwazoo/FLAT-20), de Brandon Matthews, toma o Korg MS-20 como referência. O catálogo descreve uma voz monofônica, dois osciladores, filtros passa-altas e passa-baixas KORG35 e um painel de conexões com oito cabos virtuais.

Também há gerador de modulação, dois envelopes e vinte e seis presets. A imagem destaca os controles e gráficos de modulação e envelope; é a menor captura deste conjunto, mantida em seu tamanho original para preservar a nitidez.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-flat20.webp" alt="Tela do FLAT-20 com controles MODULATION GENERATOR e ENVELOPE GENERATOR 1 e gráficos amarelos de modulação e envelope." width="240" height="240" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_flat20.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/thenewwazoo/FLAT-20">Brandon Matthews (thenewwazoo)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ATEK303

O [ATEK303](https://animatek.github.io/FM1-Animatek/), de Animatek, é uma máquina de baixo acid no estilo TB-303, com gerador de padrões próprio. O catálogo descreve criação, mutação e edição de sequências de até sessenta e quatro passos.

A linha pode começar pelo PLAY e ser modificada nos controles de filtro e envelope. Drive, chorus, delay sincronizado e reverb completam os recursos anunciados. Ao salvar, o padrão acompanha o timbre, segundo o procedimento documentado pelo projeto.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-atek303.webp" alt="Tela do ATEK303 com COSMIC TRAX em PLAY, controles azuis de cutoff, ressonância, envelope e decay e uma fileira de passos." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_atek303.png">catálogo fm1-dock</a>. Módulo: <a href="https://animatek.github.io/FM1-Animatek/">Animatek</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### AMB-1

O [AMB-1](https://charlesvestal.github.io/fm1-amb/), de Charles Vestal, oferece música ambiente generativa. O catálogo o apresenta como uma máquina inspirada em Music for Airports: pads, sinos em loops e um baixo com deslizamento seguem tocando enquanto seus parâmetros são ajustados.

A interface troca as páginas escuras da maioria dos módulos por um campo claro com pontos e controles de evolução e movimento. É uma proposta de acompanhar e interferir em uma execução que se desenvolve, além de tocar notas diretamente.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-amb.webp" alt="Tela clara do AMB-1 no modo Garden, com D Dorian, acorde Dm7, pontos coloridos, quatro barras e controles Tempo, Evolve, Motion e Drift." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_amb.png">catálogo fm1-dock</a>. Módulo: <a href="https://charlesvestal.github.io/fm1-amb/">Charles Vestal</a> · <a href="https://www.mozilla.org/en-US/MPL/2.0/">MPL-2.0</a>.</figcaption>
</figure>

### KEYS

O [KEYS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys), de Joakim Eriksson, reúne clavinet, piano elétrico e piano acústico por modelos físicos. Em vez de apenas selecionar uma gravação, a proposta é gerar o som a partir de modelos de cordas, lâmina e caixa de ressonância. O catálogo descreve dez presets e resposta à velocidade nas três famílias.

A tela EP BARK mostra controles de timbre, duração e captador. Foi o módulo que testei separadamente e confirmei com **“testei OK”** antes de acrescentar ENSEMBLE.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-keys.webp" alt="Tela do KEYS com o preset EP BARK, família E.PIANO selecionada e barras de Tone, Decay, Pickup e Volume." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_keys.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ENSEMBLE

O [ENSEMBLE](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble), de Joakim Eriksson a partir do ENSEMBLE do Caravel, de bonszaimusic, reúne catorze pads de cordas, corais e caráter mais escuro. O catálogo descreve seis vozes e um efeito ensemble estéreo com três linhas de atraso.

Os controles permitem transitar entre essas famílias e ajustar timbre, profundidade, velocidade do efeito, envelope e registros. Foi o último módulo instalado e permaneceu selecionado após o reinício; não registrei uma descrição detalhada da sua sonoridade.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-ensemble.webp" alt="Tela do ENSEMBLE no pad GLASS CHOIR, com barras de ataque, release, registro e breath, e o texto ENVELOPE AND VOICE." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Tela de referência do <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_ensemble.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble">Joakim Eriksson, after bonszaimusic&#x27;s Caravel</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## Escolher um instrumento e começar a tocar
{: #tocar}

A troca pelo painel foi a parte mais satisfatória. Pelo procedimento do [guia do fm1-dock](https://joakimeriksson.github.io/fm1-dock/guide.html):

1. Seguro **HOME sozinho por cerca de 1,5 segundo**.
2. Giro **SELECT** ou **PRESETS** para escolher o instrumento.
3. Pressiono **SEL** para carregar.

Testei e funcionou. A troca corta as notas do instrumento anterior, então uma edição que eu queira guardar precisa ser salva antes. Cada aparelho toca o módulo selecionado: instalar MINIPOPS ao lado de OBERVAVE não faz a bateria acompanhar o sintetizador automaticamente.

Agora tenho uma maneira acessível de percorrer propostas diferentes de síntese e de teclados. Posso explorar o filtro do FMINI-1, começar a entender os operadores do FM6, mexer nos drawbars do B3 ORGAN e experimentar a Super Saw do JT-80X0. São adaptações em software que me dão um ponto de partida para estudar suas referências.

A instalação terminou, e já houve tempo para me divertir com os instrumentos. O estudo musical está começando.
