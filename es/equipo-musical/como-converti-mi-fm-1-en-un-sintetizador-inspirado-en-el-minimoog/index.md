# Cómo convertí mi FM-1 en un sintetizador inspirado en el Minimoog

Published: 2026-11-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/como-converti-mi-fm-1-en-un-sintetizador-inspirado-en-el-minimoog/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/transformando-meu-fm1-num-synth-inspirado-no-minimoog/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-11-14

---

<figure class="editorial-photo">
  <img src="/assets/images/transformando-meu-fm1-num-synth-inspirado-no-minimoog.webp" alt="M-Vave FM-1 rosa con teclas púrpuras, perillas negras y una pantalla sin encender, fotografiada diagonalmente en una mesa de madera." width="1200" height="1600" loading="eager" decoding="async">
  <figcaption>Mi M-Vave FM-1.</figcaption>
</figure>

Cuando llegó mi M-Vave FM-1, ya tenía una lista de proyectos de firmware para probar. Quería descubrir cuántos instrumentos diferentes podrían caber en el mismo dispositivo, utilizando proyectos desarrollados por su comunidad.

Después de investigar y probar algunas opciones en el emulador, elegí **FMini-1 v2.5.0**, por Guilherme Ruppert. El [el proyecto se describe a sí mismo][fmini] como una emulación Minimoog Modelo D para el FM-1, con efectos, un arpegiador y un secuenciador. Eso fue lo que me atrajo: explorar otra forma de síntesis en el hardware que ya poseía.

Antes de poder tocar, pasé por una investigación que involucraba USB, permisos de navegador y nombres de dispositivos MIDI. Trabajé en el proceso con Codex, usando una máquina Linux para consultar el dispositivo, registrar los resultados y, finalmente, enviar el firmware desde el terminal.

## Un recordatorio del sonido de fábrica

Comencé comprobando su funcionamiento original. El dispositivo produjo sonido, pero no mostró una versión de firmware al inicio, y no pude encontrar un número de identificación en la etiqueta. Sobre USB, Linux lo reconoció como un dispositivo de audio y MIDI. Una consulta de identidad MIDI devolvió `FM-1_015`, indicando la versión 15.

Antes de reemplazar el firmware, grabé quince segundos de reproducción preestablecidos **099 BLOQUE**, capturado directamente a través de USB en estéreo a 44,1 kHz y 24 bits. Escuché el archivo y confirmé que era lo que había reproducido. Mantuve el WAV crudo y los detalles de grabación.

Esta era una referencia de audio del instrumento original. No hice una copia de seguridad de memoria completa ni exporté sus presets, por lo que la grabación no me permitiría restaurar el estado anterior.

## El instalador encontró el dispositivo, luego lo perdió

Mi primer intento fue a través del navegador, en Firmware Hub. El sitio se quejó de que el acceso MIDI con SysEx no estaba permitido, incluso después de que otorgué permiso. El instalador necesitaba ese tipo de mensaje MIDI para comunicarse con el dispositivo y transferir el firmware.

En Linux, confirmamos que existía el puerto MIDI y que el permiso estaba registrado en el perfil principal de Chromium. Aun así, la página rechazó el acceso. El navegador instalado era la versión Snap, pero no demostramos que esto causó el problema.

También lo probé en Windows. Allí, el instalador encontró el FM-1 en el primer paso, pero cuando llegó el momento de enviar el firmware, dijo que ya no podía encontrar el dispositivo. El cambio de ordenadores no lo resolvió, y la causa de ese fallo permaneció sin confirmar.

Volvimos a Linux para probar el instalador de línea de comandos de [Felucca][felucca], el proyecto en el que se basa FMini-1. Esto permitió la comunicación MIDI sin depender de la autorización del navegador.

Descargamos `FMini-1-v2.5.0.fwsc` de la [versión oficial][release] y comprobamos su SHA-256 en el resumen publicado en GitHub. La herramienta aceptó el paquete sin forzar la validación. La versión declara soporte para el chip de memoria UC25HQ80 utilizado en unidades más nuevas, pero el chip específico en mi dispositivo no fue identificado.

## Estaba allí, bajo otro nombre

Con el FM-1 conectado directamente al ordenador, la consulta del terminal encontró `FM-1_015`. Iniciamos la actualización: el dispositivo respondió, verificó el paquete e ingresó al modo de instalación.

En ese momento, su nombre MIDI cambió a **`FMini-1 Update`**.

El dispositivo todavía estaba presente en Linux. Pero la herramienta buscaba puertos con nombres particulares, y su filtro no incluía `FMini-1`. Después de esperar, se detuvo e informó que no podía encontrar el cargador, el pequeño programa responsable de recibir y escribir la actualización.

Agregamos `fmini-1` al filtro de descubrimiento de puertos MIDI, preservando la lógica de validación y transferencia de paquetes de la herramienta original. Con ese ajuste, el instalador encontró el dispositivo ya en modo de actualización, identificado como `ota-FM-1_900`, y reanudó el envío.

El FM-1 se reinició y respondió con la identidad esperada, pero no se pudo confirmar. **`FM-1_900`**. Lo volvimos a preguntar para confirmar su regreso. Probé el dispositivo y finalmente pude decir: ¡funciona!

<figure class="editorial-photo">
  <img src="/assets/images/transformando-meu-fm1-fmini-1.gif" alt="Video en bucle de la M-Vave FM-1 rosa sobre una mesa de madera, con la cámara moviéndose hacia una pantalla que muestra una cuadrícula de bloques de colores." width="288" height="384" loading="lazy" decoding="async">
  <figcaption>Mi FM-1 en ejecución. GIF convertido desde el vídeo original, sin audio.</figcaption>
</figure>

El cambio de nombre explica el fallo que observamos en el terminal. No verificamos si también estaba relacionado con el problema de Windows. La negativa de Chromium a SysEx ocurrió antes de esa etapa y siguió siendo un problema separado.

Lo que más me llamó la atención fue descubrir que “dispositivo no encontrado” podría significar que estaba conectado, justo bajo un nombre que la herramienta no esperaba.

Esta primera confirmación cubrió la operación general; evaluar los controles, los sonidos y la persistencia preestablecida después de apagar se dejó para otra sesión.

Ahora viene la parte que motivó todo este trabajo: explorar los preajustes, ajustar los osciladores y el filtro, y crear mis propios sonidos en FMini-1.

Continué el experimento en [Preparando un concentrador MIDI de Raspberry Pi para conectar el BeatStep al FM-1](/es/equipo-musical/preparando-un-concentrador-midi-de-raspberry-pi-para-conectar-el-beatstep-al-fm-1/).

[fmini]: https://github.com/ruppert/fmini-1/tree/v2.5.0 "Guilherme Ruppert FMini-1, versión 2.5.0"
[felucca]: https://github.com/hugelton/Felucca "Proyecto de Florencia"
[release]: https://github.com/ruppert/fmini-1/releases/tag/v2.5.0 "Release oficial de FMini-1 v2.5.0"
