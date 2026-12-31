# Cómo preparar una Raspberry Pi como concentrador MIDI para conectar el BeatStep al FM-1

Published: 2026-11-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/preparando-un-concentrador-midi-de-raspberry-pi-para-conectar-el-beatstep-al-fm-1/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/criando-hub-midi-raspberry-pi-beatstep-fm1/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-12

---

**Actualización, 12 de diciembre de 2026:** la construcción es completa, usando un Pi 3B+, un MicroLab para la primera prueba, y el encaminamiento automático en la configuración final. [Convertí una Raspberry Pi 3B+ en un concentrador MIDI USB para mis sintetizadores](/es/equipo-musical/converti-una-raspberry-pi-3b-en-un-concentrador-midi-usb-para-mis-sintetizadores/). El texto que figura a continuación conserva la preparación de noviembre.

Después [instalación de FMini-1 en mi M-Vave FM-1](/es/equipo-musical/como-converti-mi-fm-1-en-un-sintetizador-inspirado-en-el-minimoog/), quería que otro dispositivo hablara con él: el Arturia BeatStep. La idea era usar sus pads, potenciómetros y una secuencia de notas sin dejar un ordenador funcionando entre medias.

Quería conectar los dispositivos, presionar Reproducir y hacer música. Luego vino el deseo de expandir el escritorio con más controladores y sintetizadores. Así es como comencé a preparar una Raspberry Pi 4 para actuar como un host USB y reenviar mensajes MIDI entre ellos.

Por ahora, las pruebas han tenido lugar en el equipo. He elegido el software y preparado los paquetes de instalación, pero **la caja Raspberry Pi aún no ha sido ensamblada o validada**.

<figure class="editorial-photo">
  <img src="/assets/images/criando-hub-midi-raspberry-pi-beatstep-fm1.webp" alt="Dibujo de punto de bola azul de un controlador de almohadilla y sintetizador compacto conectado por cables a una pequeña caja central, con auriculares al lado del sintetizador." width="1200" height="800" loading="eager" decoding="async">
  <figcaption>Ilustración conceptual generada por IA de la configuración planificada, con dispositivos estilizados; no es un diagrama de cableado o una instalación completa.</figcaption>
</figure>

## Primero, averiguando a dónde fueron las notas

Mi primer intento fue con un cable mono de 3,5 mm. No funcionó. Para la conexión MIDI entre estos dispositivos, un enchufe que se ajuste no es suficiente: el cable debe coincidir con el pinout en ambos extremos. Un cable estéreo de 3,5 mm tampoco resuelve esa cuestión.

Para eliminar ese cable de la investigación, conecté ambos dispositivos al ordenador a través de USB. Cada uno apareció como un dispositivo MIDI separado. El ordenador podía recibir mensajes de uno y reenviarlos al otro, siempre que creáramos esa conexión en el sistema.

Empecé con el destino. Con la ayuda de Codex, envié una frase corta en do mayor al FM-1 desde el terminal, en el canal MIDI 1. El dispositivo se reprodujo. Repetimos la misma frase en el canal 2 y escuchamos silencio.

Eso me dio una referencia para continuar: en esa configuración, la frase reproducida en el canal 1.El silencio en el canal 2 no fue suficiente para afirmar que no había mensajes en el dispositivo; lo que había confirmado era la ausencia de sonido en esa prueba.

Luego monitoreamos el BeatStep. Envió mensajes de Nota Activada y Nota Desactivada en el canal 1. En el pasaje observado, repitió la nota MIDI 60 a velocidad 64. También apareció el reloj MIDI, utilizado para sincronizar el tempo.

Con ambos dispositivos disponibles en Linux, conectamos sus puertos a través de ALSA, la infraestructura de audio y MIDI del sistema:

```text
BeatStep → USB → computer → USB → FM-1 → audio
```

La ruta fue creada y verificada en el sistema. La confirmación audible que grabé, sin embargo, fue para la frase enviada directamente al FM-1. Escuchar a todo el puente responder al BeatStep permaneció en la lista de verificación.

## La Raspberry Pi reenviará MIDI; la FM-1 aún hace el sonido

Esa distinción me ayudó a entender la caja que quería construir. La Raspberry Pi recibiría notas y controles y los enviaría al sintetizador. La FM-1 seguiría generando sonido, con auriculares o un altavoz conectado a ella.

Para el reenvío MIDI, no necesito agregar una interfaz de audio al Pi. Si luego quiero combinar el audio de varios instrumentos o grabarlos, otras opciones entran en juego: un mezclador, una interfaz y conexiones de audio.

Al imaginar más dispositivos, mi primera idea fue reservar un canal para cada uno. Fue entonces cuando tuve que separar dos cosas que había estado mezclando: **Puerto MIDI y canal MIDI**.

En MIDI 1.0, los mensajes de canal pueden usar [16 canales][midi]. Dado que dos sintetizadores USB aparecen en puertos separados, ambos pueden recibir en el canal 1. El host debe enviar al puerto correcto. También puedo configurar una ruta que recibe en el canal 2 y entrega en el canal 1.

Eso abre posibilidades que quiero probar: la misma interpretación que reproduce dos sonidos, o controla el ir a un instrumento mientras la secuencia va a otro, dentro de las capacidades del controlador. Elegir canales no crea secuencias independientes adicionales en el BeatStep.

El reloj y el transporte requieren otra decisión. El reloj MIDI, Inicio y Parada son [mensajes del sistema, sin un canal][midi]. Quiero elegir quién suministra el reloj y qué instrumentos lo siguen. El BeatStep es mi candidato inicial, pero la sincronización con FMini-1 todavía necesita verificación.

## He encontrado un proyecto que ya ha hecho mucho de esto

Consideré escribir un servicio para administrar las conexiones. Primero, busqué lo que ya existía y encontré [RaspiMIDIHub][hub]. El proyecto ofrece enrutamiento entre dispositivos, filtros y asignaciones por conexión, y una interfaz web accesible desde un teléfono. También proporciona recuperación de conexión y configuraciones guardadas.

Creé un fork para seguir el código y preparar mi instalación. En lugar de iniciar un router desde cero, comencé a elegir una revisión, generar paquetes e identificar lo que necesitaría verificar con mis dispositivos.

De esa lectura surgieron dos detalles. El README describía conexiones automáticas entre todos los dispositivos, mientras que el código y el manual de la revisión analizados indicaban que los nuevos pares estaban desconectados por defecto. Para mi compilación, quiero definir las rutas explícitamente.

También vi que los scripts de instalación y actualización todavía apuntaban al repositorio original. La clonación de mi bifurcación no haría que el instalador usara automáticamente ese código. Para controlar la versión que se estaba preparando, construí los paquetes desde la caja local.

Durante esta preparación, la suite terminó con **937 pruebas aprobadas y una deseleccionada**. `make all` raspiMIDIHub 6.0.0 y `rosetup` 1.0.2 paquetes, este último opcional, para preparar la operación con un sistema de archivos de solo lectura. Comprobamos el contenido esencial del paquete y guardamos sus hashes.

Eso fue un progreso en la preparación del software. La potencia, la estabilidad y la recuperación USB con los instrumentos conectados aún dependen de la construcción física.

## Lo que quiero comprobar una vez que la caja esté ensamblada

Voy a utilizar una tarjeta dedicada en la Raspberry Pi 4 porque la instalación cambia los servicios del sistema y la configuración. También necesito para dimensionar la fuente de alimentación de los periféricos; a medida que la configuración crece, planeo utilizar un concentrador USB alimentado.

El primer intento será pequeño: encender el Pi con el BeatStep y FM-1 conectados y escuchar notas en el canal 1, sin abrir el terminal. Luego desenchufe y vuelva a conectar los cables, reinicie y compruebe que la ruta regrese por sí sola.

Cuando agrego otro FM-1, quiero observar cómo cada unidad se identifica a través de USB. Si no tienen números de serie distintos, tendré que usar los puertos físicos del concentrador como parte de la organización. El cambio de orden de conexión no debe enviar notas al instrumento equivocado.

También quedan algunas pruebas menos glamorosas: desenchufar el controlador durante una nota larga, interrumpir una actuación con el compromiso sostenido y usar el control remoto. *pánico* Quiero saber cómo reacciona la configuración antes de confiar en ella para tocar.

Por ahora, el ordenador ha ayudado a separar las preguntas: el FM-1 respondió a las notas, el BeatStep envió mensajes y la ruta apareció en Linux. Lo que espero a continuación es encender esa pequeña caja, presionar Reproducir y dejar el ordenador fuera del escritorio.

[midi]: https://midi.org/summary-of-midi-1-0-messages "Resumen oficial del mensaje MIDI 1.0"
[hub]: https://github.com/wamdam/raspimidihub "RaspiMIDIHub, proyecto original"
