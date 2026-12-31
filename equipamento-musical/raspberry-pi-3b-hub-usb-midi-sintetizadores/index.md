# Transformei um Raspberry Pi 3B+ em um hub USB MIDI para meus sintetizadores

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: equipamento
Content type: essay
Canonical: https://www.gpupo.com/equipamento-musical/raspberry-pi-3b-hub-usb-midi-sintetizadores/
Tags: Equipamento musical, MIDI, Raspberry Pi, RaspiMIDIHub, Arturia MicroLab, M-Vave FM-1

---

Eu queria conectar meus controladores aos sintetizadores e tocar sem deixar um computador no meio do caminho. Depois de [instalar o fm1-dock nos meus dois M-VAVE FM1](/equipamento-musical/dois-fm1-dezoito-instrumentos-fm1-dock/), chegou a vez de montar a peça que ligaria esse conjunto: um Raspberry Pi dedicado ao MIDI.

<figure class="editorial-photo">
  <img src="/assets/images/raspberry-pi-3b-hub-usb-midi-sintetizadores/raspberry-pi-3b.webp" alt="Placa verde vista de cima, com entradas USB e Ethernet à direita." width="1500" height="974" loading="lazy" decoding="async">
  <figcaption>Um Raspberry Pi 3 B+, o modelo usado neste hub; não é o meu exemplar. Foto: Gareth Halfacree / <a href="https://commons.wikimedia.org/wiki/File:Raspberry_Pi_3_B%2B_(39906369025).png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.pt-br">CC BY-SA 2.0</a>. Cópia reduzida e otimizada, sem recorte.</figcaption>
</figure>

Em 12 de dezembro de 2026, preparei um **Raspberry Pi 3 Model B+** com o **RaspiMIDIHub**. Comecei com uma conexão definida entre um Arturia MicroLab e o FM1 #1, confirmei som, reiniciei o Pi e testei novamente. Depois mudei a configuração para o uso que eu realmente queria: conectar os aparelhos e escolher quem toca pelo canal MIDI, sem cadastrar uma rota nova a cada troca.

Troquei o FM1 e o controlador durante os testes e continuou funcionando. Considerei o setup concluído.

Este é o complemento do [relato de preparação do hub MIDI](/equipamento-musical/criando-hub-midi-raspberry-pi-beatstep-fm1/). O plano previa um Pi 4, o BeatStep e rotas explícitas. A montagem tomou outro caminho.

## Aproveitei o Raspberry Pi que já tinha

O planejamento inicial previa um Pi 4, mas eu tinha um **Pi 3B+** disponível e um cartão microSD de aproximadamente **32 GB**. Decidi começar com ele e validar o meu conjunto antes de pensar em outro hardware.

O papel do Pi ficou bem definido: receber e encaminhar mensagens MIDI. Os FM1 continuam produzindo seus próprios sons. A saída de áudio de cada instrumento segue para o sistema de escuta; esta montagem não mistura nem transporta o áudio dos sintetizadores pelo roteador MIDI.

Fiz a preparação com ajuda do Codex em uma máquina Linux, mantendo uma ficha para o Pi e os logs das operações. A placa foi identificada como **Raspberry Pi 3 Model B Plus Rev 1.3**.

## Preparei e conferi o cartão

Ao conectar o microSD ao computador, descobrimos que ele já tinha partições de um sistema Raspberry Pi, apesar de ser o cartão novo que eu havia separado. Autorizei apagar o conteúdo antes da gravação.

Escolhemos a [imagem bootstrap do RaspiMIDIHub](https://github.com/wamdam/raspimidihub/tree/main/image), que prepara o primeiro boot para instalar o aplicativo pela internet. O manifesto da imagem declarava suporte ao Pi 3 de 64 bits.

Conferimos os hashes SHA-256 tanto do arquivo compactado quanto da imagem extraída. Depois preparamos uma cópia com Ethernet por DHCP, acesso SSH pela chave pública do meu computador e fuso America/Sao_Paulo. O primeiro boot seria por cabo de rede, sem precisar digitar credenciais de Wi-Fi nessa etapa.

A gravação exigiu autenticação de administrador do Linux. Ao terminar, releram-se os **3,23 GB gravados** e o hash conferiu com a imagem personalizada.

Houve um detalhe no final: o desktop remontou uma partição automaticamente, e a atualização da tabela de partições acusou dispositivo ocupado. A verificação do conteúdo já havia passado. Desmontamos a partição e desligamos o leitor pelo sistema antes de retirar o cartão.

## O primeiro boot instalou o RaspiMIDIHub

Coloquei o cartão no Pi desligado, conectei Ethernet ao roteador e liguei a fonte. Deixei os instrumentos MIDI desconectados enquanto o sistema terminava de se preparar.

O Pi apareceu na rede, e conseguimos entrar por SSH. O bootstrap baixou e instalou **RaspiMIDIHub 6.0.1** e **rosetup 1.0.2**, depois reiniciou. O serviço ficou ativo e a interface web respondeu pelo navegador.

Uma diferença em relação ao planejamento anterior foi a versão: eu já tinha um estudo com pacotes 6.0.0 compilados no computador, mas nesta implantação usei a imagem bootstrap, que buscou a versão disponível no upstream no primeiro boot. A versão efetivamente instalada ficou registrada na ficha.

O instalador também adotou o nome **raspimidihub-33CC**. Passei a administrar a matriz pelo navegador, sem ligar monitor ou teclado ao Pi. O sistema ficou com a raiz em modo somente leitura, preparado pelo rosetup.

## Resolvi a configuração inicial antes de conectar os instrumentos

A primeira tela mostrava zero dispositivos e um aviso de configuração ilegível, com roteamento todos para todos como alternativa até salvar uma configuração.

Investigamos os logs. Ainda não havia uma configuração válida salva; não demonstramos um defeito no cartão. Inicializamos uma configuração com rotas explícitas e sem conexões automáticas, salvamos e conferimos a exportação. O aviso deixou de ser uma condição ativa: a API confirmou configuração válida e sem alterações pendentes.

Esse começo serviu para fazer uma prova simples, sabendo exatamente qual origem estava ligada a qual destino.

## A primeira rota foi MicroLab → Pi → FM1 #1

O planejamento mais antigo começava pelo BeatStep, mas o controlador que conectei nesta primeira prova foi o **Arturia MicroLab**. O outro aparelho era o **FM1 #1**, já com fm1-dock e seus oito módulos.

O hub reconheceu o MicroLab pelo nome. O FM1 apareceu como **Felucca**, o nome USB exposto naquele firmware. Confirmei qual unidade estava conectada para não confundir meus dois aparelhos.

Criamos uma rota unidirecional:

**Arturia MicroLab → Raspberry Pi → FM1 #1**

Nessa prova, usamos o canal 1 e configuramos o filtro para deixar passar notas, pitch bend e pressão. CC, troca de programas, SysEx e clock ficaram bloqueados. Salvei a configuração, toquei no teclado e confirmei que as mensagens chegavam, havia som e as notas terminavam ao soltar as teclas.

O teste seguinte foi reiniciar o Raspberry Pi pelo sistema. Depois do boot, os números internos das portas ALSA mudaram, mas o hub reconheceu os aparelhos e recuperou a rota salva sem intervenção. Toquei novamente e confirmei: **funcionou**.

## Mudei para uma configuração mais genérica

Com a primeira rota validada, percebi que não queria administrar uma ligação específica toda vez que mudasse um controlador ou conectasse outro sintetizador. Minha preferência era uma distribuição geral: o hub encaminha as mensagens, e eu escolho os canais nos aparelhos.

Ativamos, então, duas opções complementares: **todos para todos nos dispositivos presentes** e **conexão automática para dispositivos novos**. Salvamos e conferimos a configuração, mantendo uma exportação da rota anterior para retorno.

Nesse modo, as conexões são diretas e os canais MIDI são preservados. As mensagens de um controlador transmitindo no canal 2 podem chegar a todos os destinos; entre os que recebem em um canal específico, toca o instrumento configurado para esse canal. Dois instrumentos no mesmo canal podem tocar juntos.

O que muda é onde organizo a execução. Em vez de depender de uma rota individual no Pi para cada aparelho, ajusto transmissão e recepção nos equipamentos. Para tocar destinos separadamente, eles precisam receber em canais específicos, evitando ALL/OMNI quando isso não for desejado.

Também deixei registrado que a distribuição ampla passa outras mensagens, como CC, Program Change, SysEx e clock. Clock e transporte são [mensagens de sistema, sem canal](https://midi.org/summary-of-midi-1-0-messages), então a origem de sincronismo precisa ser escolhida. MIDI Thru e echo nos aparelhos também merecem configuração para evitar retornos indesejados.

Depois dessa mudança, **troquei o FM1 e o controlador e continuou tudo funcionando**. Os modelos exatos dessa segunda combinação não foram registrados separadamente, mas a troca com resposta sonora foi confirmada no uso. Era a flexibilidade que eu procurava.

## Passei a administrar por Wi-Fi

Comecei pela Ethernet para facilitar o primeiro boot e o download. Depois configurei o Wi-Fi e confirmei que a interface permanecia acessível, com a rota MIDI preservada.

O navegador serve para administrar a caixa. No teste que fiz, as notas continuavam viajando pelos cabos USB entre controlador, Pi e sintetizador. Não era uma configuração de MIDI por Wi-Fi.

O nome local ficou disponível como **raspimidihub-33CC.local**. Os endereços IP observados foram guardados na ficha, pois podem mudar conforme a rede.

## Os plugins ficaram para outra sessão

O RaspiMIDIHub também oferece processadores de MIDI e superfícies de controle. Consultei os disponíveis e guardei algumas ideias:

- **Hold**, para sustentar acordes e pads sem manter as teclas pressionadas.
- **Note Splitter**, para dividir o teclado entre canais e instrumentos.
- **Velocity Curve**, para ajustar a dinâmica dos pianos do Bark e do KEYS.
- **Channel Selector**, para escolher canais usando botões que enviam CC.
- **Arpeggiator, Chord Generator e MIDI Delay**, para explorar padrões e repetições de notas.
- **CC LFO e controles na tela**, para movimentar parâmetros compatíveis nos instrumentos.
- **Master Clock**, para uma futura organização do sincronismo.

Não ativei esses recursos nesta etapa. Eles exigem caminhos deliberados na matriz: se eu colocar um processador entre o teclado e o sintetizador, preciso evitar que a mesma execução chegue também pelo caminho direto, duplicando notas ou misturando versões processadas e não processadas.

Decidi encerrar primeiro a montagem básica, que já fazia o que eu queria, e deixar essa exploração musical para depois. As funções estão descritas na [documentação do RaspiMIDIHub](https://github.com/wamdam/raspimidihub).

## O resultado

Terminei com um **Raspberry Pi 3B+ dedicado ao USB MIDI**, interface web acessível, configuração salva e modo automático todos para todos. Validei a primeira rota com som, seu retorno após reinício do Pi e o funcionamento depois de trocar o FM1 e o controlador.

O reboot foi testado com a rota explícita inicial. Não fizemos outra conferência de reboot depois de mudar para todos para todos, nem um ensaio prolongado com todos os aparelhos ao mesmo tempo. Também não executei ainda o teste específico de retirar um controlador durante uma nota sustentada.

No diagnóstico inicial apareceram registros históricos de subtensão e limitação de desempenho, sem indicação ativa desses problemas na consulta, além de dois serviços auxiliares com falha. Esses dados ficaram registrados; não atribuímos uma causa ou tratamos a prova sonora como solução desses diagnósticos.

Para o objetivo desta primeira montagem, considerei o setup concluído. Consigo usar o Pi como a ponte entre controlador e sintetizador e trocar os aparelhos sem redesenhar cada rota. A ficha guarda a imagem utilizada, as versões, a configuração e os resultados; os plugins podem esperar a próxima sessão.
