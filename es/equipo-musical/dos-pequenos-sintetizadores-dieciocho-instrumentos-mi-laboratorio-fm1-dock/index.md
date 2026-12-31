# Dos pequeños sintetizadores, dieciocho instrumentos: mi laboratorio fm1-dock

Published: 2026-12-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/dos-pequenos-sintetizadores-dieciocho-instrumentos-mi-laboratorio-fm1-dock/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/dois-fm1-dezoito-instrumentos-fm1-dock/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-15

---

Tengo dos pequeños sintetizadores M-VAVE FM-1. Juntos, ahora tienen dieciocho módulos que van desde el órgano de la rueda tonal hasta la síntesis FM, con referencias que incluyen Minimoog, Prophet-5, Yamaha DX7 y Roland JP-8000. Ofrecen diferentes formas de producir y organizar sonidos dentro de los mismos dos dispositivos.

He reunido esta selección con **[fm1-dock, de Joakim Eriksson](https://github.com/joakimeriksson/fm1-dock)**. Acepta instrumentos como módulos, los almacena en la memoria del FM-1, y me permite elegir cuál reproducir desde el panel, sin reinstalar firmware para cada cambio. En cada dispositivo, selecciono un módulo a la vez; las pistas internas y las capas dependen del instrumento elegido.

La experiencia comenzó con el segundo FM-1, que llegó el 11 de diciembre de 2026, y recibió diez módulos. Más tarde ese día, volví al primero, donde ya había [instalado el FMini-1](/es/equipo-musical/como-converti-mi-fm-1-en-un-sintetizador-inspirado-en-el-minimoog/) inspirado en Minimoog, y ensamblado una selección complementaria de ocho.

Después de la instalación el 11 de diciembre, pasé varios minutos explorando y disfrutando de los instrumentos. Mi reacción al cambiar del panel fue: **“Resultó realmente bien”**

<nav class="post-toc" aria-label="Contenido del artículo" markdown="1">
## En este artículo

- [Un mapa musical de los dieciocho módulos](#musical-map)
- [Galería: una pantalla por cada instrumento](#gallery)
- [Cómo migré mientras mantenía un camino de regreso](#migration)
- [Los diez módulos](#los-diez-módulos-del-segundo-fm-1) del segundo FM-1
- [Los ocho módulos](#los-ocho-módulos-del-primer-fm-1) del primer FM-1
- [Elegir un instrumento y empezar a tocar](#playing)
</nav>

## Un mapa musical de los dieciocho módulos
{: #musical-map}

La selección amplía las [seis familias de instrumentos electrónicos](/es/equipo-musical/seis-familias-de-instrumentos-electronicos-desde-el-hammond-b3-hasta-el-yamaha-dx7/) que había estado organizando. Los enfoques híbridos, analógicos virtuales y generativos se unen a la imagen aquí.

Este es un mapa para mis estudios, agrupados por las referencias de los módulos y los roles musicales. **Todos son motores de software que funcionan con el FM-1**: “analógico” y “electromecánico” describen sus referencias, no la construcción física de estos dispositivos. Las categorías pueden superponerse, y un módulo puede ofrecer más de un modo de voz.

| Familia o enfoque | Módulos disponibles |
|---|---|
| Referencias electromecánicas y modelado físico | [B3 ORGAN](#b3-organ), [KEYS](#keys) |
| Referencias analógicas monofónicas | [FMINI-1](#fmini-1), [FLAT-20](#flat-20), [ARP 2600](#arp-2600), [ATEK303](#atek303) |
| Referencias análogas polifónicas | [OBERVAVE](#obervave), [FM-106](#fm-106), [PROPHET](#prophet), [SCINTILLA](#scintilla), [CS-1](#cs-1) |
| Síntesis FM digital | [FM6](#fm6) |
| Síntesis híbrida | [ESQ-1](#esq-1) |
| Analógico virtual | [JT-80X0](#jt-80x0) |
| Máquinas de cuerdas y almohadillas | [EMINENT](#eminent), [ENSEMBLE](#ensemble) |
| Máquinas de tambor | [MINIPOPS](#minipops) |
| Música generativa | [AMB-1](#amb-1) |

En la segunda FM-1, comencé con OBERVAVE y añadí otras familias de sonido. Para la primera, quería mantener un instrumento al estilo Moog y dejar espacio para Super Saw, síntesis híbrida, bajo ácido, pianos y sonidos ambientales. El orden del módulo en las descripciones a continuación sigue mi selección para cada unidad.

## Galería: una pantalla para cada instrumento
{: #gallery}

Cada miniatura enlaza con la descripción del módulo y la imagen más grande. Estos son **pantallas de referencia publicadas en el catálogo de fm1-dock**, con créditos en las figuras individuales. Las descripciones provienen de los proyectos.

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

## Cómo migré mientras mantenía un camino de regreso
{: #migration}

Yo usé **[fm1-dock 1.1.2](https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2)**, En el **Paquete vacío para FM-1**. Incluye el instrumento básico SINE y deja espacio para elegir módulos. Preferí el paquete publicado por el proyecto, sin modificar su código o configurar un entorno de compilación.

### Los dispositivos tenían diferentes puntos de partida

| Unidad | Chip de memoria | Estado preservado antes del muelle | Configuración final |
|---|---|---|---|
| Segunda FM-1 | `0x856014`, 1 MiB | Memoria original, con firmware 015 y datos de fábrica | Diez módulos, seleccionados OBERVAVE, 172 KiB gratis |
| Primer FM-1 | `0xB36014`, 1 MiB | Estado con FMini-1 2.5.0; luego V15 reinstalado e inicializado | Ocho módulos, ENSEMBLE seleccionados, 88 KiB gratis |

En el segundo dispositivo, pude preservar la memoria tal como venía de fábrica. En el primero, antes de instalar FMini-1, solo había guardado una grabación de su sonido original. La copia de seguridad completa hecha ahora conserva el estado ya modificado. **Reinstalar el firmware oficial y hacer otra copia no recrea el estado de fábrica desde antes de mis cambios.**

Para cada copia de seguridad, utilizamos **[M-Flasher 0.12.1](https://github.com/jvitkauskas/m-flasher)** e hizo dos lecturas independientes de toda la memoria de 1 MiB. La herramienta comprobó CRC32 contra el chip; luego comparamos los archivos byte por byte y sus hashes SHA-256 contra los metadatos. Cada BIN se mantuvo junto a su JSON, separado por unidad, fecha y estado de firmware.

No se ha probado la restauración física de esas copias de seguridad. Las copias grabadas permanecen en el mismo equipo; aún debe hacerse una copia en medios independientes. Un paquete de firmware oficial no reemplaza una copia de seguridad completa de la unidad.

### En el primer FM-1, pasé por el oficial V15

Antes de reemplazar FMini-1 con el dock, pedí que se investigara la recomendación de pasar el firmware oficial. [documentación de resolución de problemas de dock](https://joakimeriksson.github.io/fm1-dock/midi.html) describe un caso específico: cuando faltan datos de calibración de radio y **SIN CAL** parece, aconseja instalar el firmware oficial, lo que le permite iniciar y luego reinstalar el dock.

Elegí dar ese paso como preparación, sin haber confirmado que NO había CAL en mi dispositivo o un requisito para seguir ese camino para cada cambio. **V15**, que coincide con la identidad original registrada de la unidad, con el paquete verificado contra una revisión fijada del repositorio oficial de M-VAVE. Después del inicio, un ciclo de energía y la confirmación de **FM-101015**, hicimos otra copia de seguridad completa. No decodificamos los datos de calibración ni probamos Bluetooth.

### Escritura verificada y módulos instalados en etapas

Antes de escribir el dock, revisamos de nuevo la unidad, su estado y los archivos. La suma de comprobación del paquete vacío coincidía con el valor publicado del autor. Para los módulos, mantuvimos hashes, URL, tamaños, versiones y catálogo calculados localmente en ese momento.

Se instaló vacío a través de M-Flasher, preservando el gestor de arranque original. La herramienta verificó la escritura usando CRC32, y una lectura completa confirmó que el gestor de arranque y los bytes fuera de la región escrita permanecieron idénticos a los respaldos anteriores. Ambos dispositivos respondieron como **fm1-dock 1.1.2, compilación 04d94f9**. Enviamos módulos a través de USB MIDI usando `dock.py`.

En el segundo FM-1, los diez módulos encajan en el orden elegido. En el primero, me fui **CLAVES y ENSEMBLE hasta el final**, porque el catálogo los marcó sin probar. Instalé los otros seis, confirmado **“Todo funciona”** y realizó otra copia de seguridad de la configuración antes de continuar. CLAVES se agregó y se probó por separado, **“probado bien”,** después de reiniciar, los ocho seguían presentes y estaban bien.

En ambas unidades, la primera consulta después de la instalación mostró **1CPU**, con el segundo núcleo bloqueado hasta un ciclo de energía. Después de ese ciclo, confirmamos **2CPU activo** No determinamos la causa de la indicación inicial. Las consultas finales mostraron cero sobrecostes de audio y cero tiempos de espera de segundo núcleo; estas fueron comprobaciones en ese momento, no mediciones de rendimiento prolongadas. En el primer FM-1, de los 88 KiB libres, el área contigua más grande fue de 72 KiB.

### Codex también ayudó a cuidar los dispositivos

Llevé a cabo el proceso con la ayuda de Codex en Linux. Ayudé con la identificación del hardware, la lectura y escritura de comandos, la comprobación de archivos, la organización de artefactos y la grabación de cada intervención en los registros individuales de los dispositivos. El primer intento de preparar la dependencia de Python falló porque faltaban las bibliotecas de desarrollo de ALSA; usamos Python 3.12 con un paquete binario preconstruido para continuar.

Las pruebas físicas y las impresiones de escucha vinieron de mí. Los registros guardan comandos, tiempos, salidas y resultados, incluyendo lo que permanece sin verificar: guardar y retener presets, pruebas prolongadas de cada módulo y un relato detallado de los sonidos de ENSEMBLE. Los minutos que pasé explorando sonidos no reemplazan esos controles.

## Los diez módulos del segundo FM-1

### OBERVAVE

[OBERVAVE](https://github.com/zvenson/obervave), de zvenson, ofrece ocho voces compartidas entre cuatro pistas, con un arpegiador, secuenciador y efectos. Su enfoque es la síntesis polifónica con un carácter analógico. Las cuatro pistas pertenecen al módulo en sí: no significan otros cuatro instrumentos de dock cargados juntos.

En la página de ejecución, la pantalla reúne el corte del filtro, la resonancia, la cantidad de envolvente y la liberación. Este fue el módulo que dejé seleccionado en el segundo FM-1 para comenzar las pruebas.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-obervave.webp" alt="Pantalla OBERVAVE en un ARP OSCURO, con cuatro filtros circulares y controles de envolvente, una forma de onda e indicadores de paso." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_obervave.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/zvenson/obervave">zvenson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM-106

[FM-106](https://github.com/PatttF/fm-106), de PatttF, toma el Roland Juno-106 como referencia. El catálogo enumera seis voces, 128 preajustes de fábrica, coro estilo BBD, un arpegiador y un secuenciador.

La interfaz combina controles estilo fader con un osciloscopio, que organiza la edición de forma diferente a los cuatro controles circulares de OBERVAVE, aunque ambos pertenecen al grupo de estilo analógico.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm106.webp" alt="FM-106 pantalla en A85 Rocket Men, que muestra seis voces, cuatro faders VCF, y un osciloscopio azul." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm106.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/PatttF/fm-106">PatttF</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FM6

[FM6](https://github.com/keremimo/melodee), de Kerem Kilic, utiliza el motor de Melodee para ofrecer síntesis FM de seis operadores al estilo DX7. Hay 32 algoritmos de operador, con retroalimentación, sobres y escalado de teclado. El catálogo enumera hasta dieciséis voces utilizando ambos núcleos.

Incluye 24 sonidos originales y acepta voces DX7 enviadas a través de SysEx. Esto distingue la compatibilidad de importación del banco instalado: el proyecto no incluye voces Yamaha.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fm6.webp" alt="Pantalla FM6 en TINE EP, con control de algoritmo, retroalimentación, brillo y envolvente de modulación." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fm6.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### PROPHET

[PROPHET](https://github.com/keremimo/melodee) también proviene de Kerem Kilic's Melodee, pero sigue el enfoque Prophet-5 Rev 4. El catálogo describe ocho voces, Poly-Mod, dos caracteres de filtro, deslizamiento, al unísono y un control Vintage.

El módulo incluye INIT y ocho parches originales y permite enviar un banco compatible sobre SysEx. Los programas de fábrica de Sequential no forman parte de esta selección; los sonidos incluidos pertenecen al proyecto.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-prophet.webp" alt="Pantalla de PROFETA en STRINGS, con barras para corte, resonancia, cantidad de sobre y liberación." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_prophet.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/keremimo/melodee">Kerem Kilic (Melodee)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### B3 ORGAN

[B3 ORGAN](https://github.com/R-Jeb/setBfree-fm1), de R-Jeb, cambia de familia: es un órgano de rueda de tono derivado de setBfree. El catálogo describe tres manuales, barras de dibujo, percusión, vibrato y coro, así como overdrive, reverb, EQ y un efecto Leslie.

Las barras de dibujo son las paradas que combinan los componentes del sonido del órgano. La pantalla muestra estas barras y separa la información para los manuales superior, inferior y de pedal, en lugar de presentar la edición como osciladores y filtro de un sintetizador.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-b3.webp" alt="B3 ORGAN 0.7.4 pantalla con nueve barras de dibujo superiores, LOWER y PEDAL información, y percusión, Leslie, unidad, y los controles de reverberación." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_b3.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/R-Jeb/setBfree-fm1">R-Jeb</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### SCINTILLA

[SCINTILLA](https://github.com/joakimeriksson/scintilla-fm1), de Joakim Eriksson, toma como referencia el Elka Synthex. La descripción del catálogo enumera ocho voces y ochenta parches de fábrica, incluido el sonido identificado como arpa láser.

La imagen muestra el RING MOD., con controles de filtro y envolvente y un teclado dibujado en la parte inferior. Esa es la presentación del proyecto; mi instalación confirmó la presencia del módulo, sin comparar sus parches con un Synthex físico.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-scintilla.webp" alt="Pantalla SCINTILLA en ANILLO MOD., con corte, resonancia, sobre y barras de liberación sobre un teclado." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_scintilla.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/scintilla-fm1">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### CS-1

[CS-1](https://github.com/twochannels/CS-1), por doscanales, parte del concepto Yamaha CS-80: un sintetizador polifónico con dos capas por voz. El catálogo enumera ocho voces, efectos, ajustes preestablecidos de usuario y respuesta a la velocidad y presión clave.

En la pantalla, dos filas de selectores de tono hacen visible la organización en capas. BLADE BRASS aparece junto a los controles de brillo, resonancia y mezcla.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-cs1.webp" alt="Pantalla CS-1 con dos filas de colores de selectores TONES, BRASS 1 y BRASS 2, y el BLADE BRASS preset." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_cs1.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/twochannels/CS-1">doscanales</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### EMINENT

[EMINENT](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent), de Joakim Eriksson, se centra en las cuerdas de estilo Eminent 310, con coros y un phaser inspirado en Small Stone. El catálogo describe cuatro registros y dieciséis voces.

Los controles principales ajustan el ataque, la liberación, el coro y el phaser. El alcance está más enfocado que un sintetizador con muchas páginas: dando forma al crecimiento, la duración y el movimiento de ese sonido de cuerda.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-eminent.webp" alt="EMINENTE 310 pantalla en STRINGS 8 pies más 4 pies, con valores y barras para ataque, liberación, coro y phaser." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_eminent.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/eminent">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ARP 2600

[ARP 2600](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600), de Joakim Eriksson, combina una voz monofónica con un secuenciador inspirado en 1601. El motor descrito en el catálogo incluye dos osciladores, ruido, un modulador de anillo y un filtro de 24 dB, además de envolventes y modulación.

El secuenciador tiene dieciséis pasos, y las teclas pueden transponer la secuencia. La pantalla elegida del proyecto muestra exactamente esa parte, con el parche WARM BASS y dos filas de notas.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-arp2600.webp" alt="ARP 2600 pantalla en WARM BASS, con el 1601 secuenciador en dos filas de ocho pasos y tempo 128." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_arp2600.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/arp2600">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### MINIPOPS

[MINIPOPS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops), de Joakim Eriksson, es la caja de ritmos de esta selección, inspirada en el Korg Mini Pops 7. El catálogo describe diez teclas de ritmo que se pueden combinar, selección A/B, y catorce sonidos de percusión que también se pueden activar manualmente.

Toma el lugar del instrumento seleccionado en el dock. Tener MINIPOPS instalado junto a sintetizadores no proporciona por sí mismo acompañamiento para otro módulo.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-minipops.webp" alt="Pantalla MINIPOS en ROCK 1 a 120 BPM, con selección A/B, diez barras rítmicas y etiquetas de pandereta, guiro y quijada." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_minipops.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/minipops">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## Los ocho módulos del primer FM-1

### FMINI-1

[FMINI-1](https://github.com/ruppert/fmini-1), de Guilherme Ruppert, mantiene un instrumento de tres osciladores al estilo Moog en esta selección, con ruido, un filtro de escalera de 24 dB y doscientos parches. El catálogo también describe los efectos de drive, chorus, delay y reverb.

El módulo utiliza el motor, los parches y los efectos de FMini-1 2.5.13, con la interfaz y el arpegiador del dock. **El secuenciador del firmware independiente no está incluido.** Continúa el instrumento que ya estaba usando, con esa diferencia en características.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-fmini.webp" alt="Pantalla de FMINI-1 en PAD SWELL, FILTER page, con corte, énfasis, contorno y seguimiento de teclado." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_fmini.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/ruppert/fmini-1">Ruppert</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### JT-80X0

[JT-80X0](https://github.com/bk40-home/M-vance), de bk40-home, anteriormente llamado M-Vance, es un sintetizador analógico virtual inspirado en el Roland JP-8000/8080. Su enfoque incluye Super Saw, un filtro estilo JP, un arpegiador, un secuenciador de dos pistas y sesenta y cuatro programas.

El catálogo enumera ocho voces, polifónicas, mono y modos al unísono, además de capa y división. Incluye efectos e importación de parches SysEx compatibles. Esta fue la opción Super Saw que quería agregar al primer FM-1.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-jt80x0.webp" alt="Pantalla JT-80X0 en Pluck 04, con cuatro controles de corte circular, resonancia, retardo y reverberación." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_jt80x0.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/bk40-home/M-vance">bk40-home</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ESQ-1

[ESQ-1](https://github.com/joakimeriksson/fm1-esq), de Joakim Eriksson, sigue el enfoque híbrido del Ensoniq ESQ-1: ocho voces, cada una con tres osciladores de tabla de ondas que pasan a través de un filtro de cuatro polos. También ofrece un secuenciador y ocho pistas sobre MIDI.

**El paquete del catálogo utiliza ondas de reemplazo y una canción original.** Las ROMs y programas originales de Ensoniq no están incluidos; la página del proyecto permite a los usuarios enviar sus propias copias compatibles.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-esq1.webp" alt="Pantalla ESQ-1 con caracteres segmentados, SECUENCIAR, EPIANO, indicadores de paso y barra, y tempo 84." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_esq1.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-esq">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### FLAT-20

[FLAT-20](https://github.com/thenewwazoo/FLAT-20), de Brandon Matthews, toma como referencia el Korg MS-20, que describe una voz monofónica, dos osciladores, filtros de paso alto y paso bajo KORG35 y un panel de conexiones con ocho cables virtuales.

También hay un generador de modulación, dos envolventes y veintiséis presets. La imagen resalta la modulación y los controles y gráficos de envolvente; es la captura de pantalla más pequeña de este conjunto, mantenida en su tamaño original para preservar la nitidez.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-flat20.webp" alt="Pantalla FLAT-20 con controles del GENERADOR DE MODULACIÓN y GENERADOR DE ENVELOPE 1 y gráficos de modulación y envolvente amarillos." width="240" height="240" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_flat20.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/thenewwazoo/FLAT-20">Brandon Matthews (el nuevowazoo)</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ATEK303

[ATEK303](https://animatek.github.io/FM1-Animatek/), de Animatek, es una máquina de bajo ácido estilo TB-303 con su propio generador de patrones. El catálogo describe la creación, mutación y edición de secuencias de hasta sesenta y cuatro pasos.

La línea puede comenzar con PLAY y ser modificada a través de controles de filtro y envolvente. Drive, chorus, delay sincronizado y reverb completan las características anunciadas. Al guardar, el patrón se almacena con el sonido, de acuerdo con el procedimiento documentado del proyecto.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-atek303.webp" alt="Pantalla ATEK303 con COSMIC TRAX en controles de reproducción, corte azul, resonancia, envolvente y decaimiento, y una fila de pasos." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_atek303.png">catálogo fm1-dock</a>. Módulo: <a href="https://animatek.github.io/FM1-Animatek/">Animatek</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### AMB-1

[AMB-1](https://charlesvestal.github.io/fm1-amb/), de Charles Vestal, ofrece música ambiental generativa. El catálogo lo presenta como una máquina inspirada en Music for Airports: pads, campanas y un bajo deslizante que se reproducen mientras se ajustan sus parámetros.

La interfaz reemplaza las páginas oscuras de la mayoría de los módulos con un campo de luz de puntos y controles para la evolución y el movimiento. Invita a seguir e intervenir en una actuación que se despliega, junto con tocar notas directamente.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-amb.webp" alt="Pantalla AMB-1 ligera en el modo Jardín, con D Dorian, Dm7, puntos de colores, cuatro barras y controles Tempo, Evolve, Motion y Drift." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_amb.png">catálogo fm1-dock</a>. Módulo: <a href="https://charlesvestal.github.io/fm1-amb/">Charles Vestal</a> · <a href="https://www.mozilla.org/en-US/MPL/2.0/">MPL-2.0</a>.</figcaption>
</figure>

### KEYS

[KEYS](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys), de Joakim Eriksson, combina clavinet, piano eléctrico y piano acústico a través de modelos físicos. En lugar de simplemente seleccionar una grabación, genera sonido a partir de modelos de cuerdas, púas y tablas de sonido. El catálogo describe diez preajustes y respuesta de velocidad en las tres familias.

La pantalla EP BARK muestra los controles de tono, decaimiento y captación. Este fue el módulo que probé por separado y confirmé con **“probado OK”** antes de añadir ENSEMBLE.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-keys.webp" alt="Teclas de pantalla en EP BARK, E.PIANO familia seleccionada, con tono, Decay, pastilla y barras de volumen." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_keys.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/keys">Joakim Eriksson</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

### ENSEMBLE

[Ensemble](https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble), de Joakim Eriksson, basado en Ensemble de Caravel de bonszaimusic, reúne catorce cuerdas, coro y pads más oscuros. El catálogo describe seis voces y un efecto de conjunto estéreo con tres líneas de retardo.

Los controles permiten moverse entre estas familias y ajustar el tono, profundidad, velocidad de efecto, envolvente y registros. Fue el último módulo instalado y permaneció seleccionado después de reiniciar; No grabé una descripción detallada de su sonido.

<figure class="editorial-photo">
  <img src="/assets/images/dois-fm1-dezoito-instrumentos-fm1-dock/fm1-dock-ensemble.webp" alt="Pantalla ENSEMBLE en GLASS CHOIR, con barras de ataque, de liberación, de registro y de respiración y texto ENVELOPE AND VOICE." width="480" height="480" loading="lazy" decoding="async">
  <figcaption>Pantalla de referencia desde el <a href="https://raw.githubusercontent.com/joakimeriksson/fm1-dock/1371252c22c198268bf64125edeb636020ee69b7/docs/media/screen_ensemble.png">catálogo fm1-dock</a>. Módulo: <a href="https://github.com/joakimeriksson/fm1-dock/tree/main/modules/ensemble">Joakim Eriksson, después de la Carabela de Bonszaimusic</a> · <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0</a>.</figcaption>
</figure>

## Elige un instrumento y empieza a tocar
{: #playing}

La parte más satisfactoria fue el cambio de la pantalla. [guía de fm1-dock](https://joakimeriksson.github.io/fm1-dock/guide.html):

1. Yo sostengo **Solo en casa durante aproximadamente 1,5 segundos**.
2. Me vuelvo **SELECT** o **PRESETS** para elegir el instrumento.
3. Presiono **SEL** para cargarlo.

Lo probé y funcionó. El cambio corta las notas del instrumento anterior, por lo que cualquier edición que quiera conservar debe guardarse primero. Cada dispositivo reproduce el módulo seleccionado: la instalación de MINIPOPS junto con OBERVAVE no hace que la batería acompañe automáticamente al sintetizador.

Ahora tengo una manera accesible de explorar diferentes enfoques de síntesis y teclados. Puedo explorar el filtro de FMINI-1, comenzar a entender los operadores de FM6, ajustar las barras de dibujo de B3 ORGAN y probar la Super Saw de JT-80X0. Estas adaptaciones de software me dan un punto de partida para estudiar sus referencias.

La instalación ha terminado, y ya he tenido tiempo de disfrutar de los instrumentos. El estudio musical está comenzando.
