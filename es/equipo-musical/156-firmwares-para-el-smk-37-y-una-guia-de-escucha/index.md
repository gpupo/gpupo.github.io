# 156 firmwares para el SMK-37 y una guía de escucha

Published: 2026-12-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/156-firmwares-para-el-smk-37-y-una-guia-de-escucha/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/inventario-firmwares-smk37-seis-familias/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-10

---

El M-VAVE SMK-37 puede convertirse en un órgano, piano eléctrico, sintetizador o caja de ritmos con un cambio de firmware. Cuando busqué lo que estaba disponible para el teclado, encontré 156 opciones en mutant.cloud. Quería decidir por dónde empezar a escuchar.

<figure class="editorial-photo">
  <img src="/assets/images/inventario-firmwares-smk37-seis-familias.webp" alt="Teclado inspirado en SMK-37 en primer plano bajo un arco de seis instrumentos, desde órgano hasta batería." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustración editorial generada por IA.</figcaption>
</figure>

Utilicé las mismas [seis familias del artículo anterior][familias] para organizar la selección. Ayudan a comparar cosas que el catálogo coloca al lado del otro, como un órgano inspirado en Hammond B3 y un piano eléctrico inspirado en Rhodes. Todavía no he instalado el firmware de esta encuesta en el SMK-37. Las descripciones provienen de los proyectos, y las comparaciones de sonido esperan escuchar.

## Lo que entró en el conteo

El 10 de diciembre de 2026, mutant.cloud enumeró 1.198 proyectos y herramientas de firmware para varios dispositivos. **156 entradas**, incluyendo versiones estables y de prueba. De estos, 77 también llevaban la etiqueta FM-1, y 75 ofrecían un archivo FM-1 en esta selección. Una entrada puede tener diferentes archivos para el SMK-37 Pro y Elite. *Prueba* se puede escuchar en el emulador del navegador. [Catálogo filtrado][catalogo] · [Datos JSON][catalogo-json]

## 1. Instrumentos electromecánicos

El emulador de órgano de código abierto setBfree es la base de los proyectos de cuatro ruedas tonales.

- Los órganos inspirados en Hammond de Ruppert, con barras de extracción y un altavoz giratorio. [OrganVave](https://mutant.cloud/?device=smk37#/p/organvave) · [OrganVave-1](https://mutant.cloud/?device=smk37#/p/organvave-1)
- Otras dos versiones derivadas de setBfree, por R-Jeb y ograndebe. [setBfree-fm1](https://mutant.cloud/?device=smk37#/p/setbfree-fm1) · [fm1wheel](https://mutant.cloud/?device=smk37#/p/fm1wheel)
- El proyecto de Orgelbobo también se describe a sí mismo como un órgano. [orgías](https://mutant.cloud/?device=smk37#/p/orgigs)

Los pianos eléctricos utilizan modelado físico. Frodhes, de Leonardo Mirabal, también modelos vibráfono y marimba. Bark EP, de Aaron Reichow, es un derivado previamente llamado Frodhes-Bark, con modelos Rhodes y Wurlitzer. [Frodhes](https://mutant.cloud/?device=smk37#/p/frodhes) · [Corteza EP](https://mutant.cloud/?device=smk37#/p/bark-ep)

fm1-dock también ofrece B3 ORGAN y KEYS. El primero proviene del setBfree-fm1 de R-Jeb. Este último combina piano modelado, piano eléctrico y clavinet. [Catálogo de módulos oficiales][dock-modulos]

## 2. sintetizadores análogos monofónicos

Son recreaciones digitales de instrumentos analógicos que sirven como referencias para líneas de bajo y melodías tocadas una nota a la vez.

- Tres osciladores y un filtro de escalera de 24 dB por octava en el firmware inspirado en Minimoog de Ruppert. Este es el que yo [ya instalado en mi FM-1][meu-fm1]. [FMini-1](https://mutant.cloud/?device=smk37#/p/fmini)
- Un monosinto analógico virtual inspirado en Arturia MiniBrute, con sierra ultrasierra y una onda cuadrada PWM. [MB-1](https://mutant.cloud/?device=smk37#/p/mb1)
- Un suboscilador y filtro resonante en el proyecto de Andrew GG inspirado en el Roland S-1 y SH-101. Tiene un modo mono y también toca acordes. [S1Vave](https://mutant.cloud/?device=smk37#/p/s1vave)
- Un TB-303 modelado en circuito y un sintetizador inspirado en Polivoks, ambos de HanzVolt y listados con un archivo Elite. [HV-303](https://mutant.cloud/?device=smk37#/p/hv-303) · [P-Vox](https://mutant.cloud/?device=smk37#/p/p-vox)
- Un monosynth con retardo espacial y un sintetizador de matriz pin inspirado en EMS Synthi AKS, ambos con archivos Pro. [YANKI](https://mutant.cloud/?device=smk37#/p/yanki-smk37-pro) · [ziviSynthi-AKS](https://mutant.cloud/?device=smk37#/p/zivisynthi-aks)

Nano Freak también comienza desde FMini-1, con el MicroFreak como referencia. Lo mantengo cerca de esta familia debido a los orígenes del código. El catálogo de fm1-dock también enumera un módulo ARP 2600 dedicado. [Nano Freak](https://mutant.cloud/?device=smk37#/p/nano-freak-fm1) · [Catálogo de módulos oficiales][dock-modulos]

## 3. sintetizadores análogos polifónicos

Aquí es donde encontré la mayor cantidad de referencias del artículo anterior como proyectos de firmware separados. La idea aquí es tocar acordes y escuchar cómo cada motor maneja sus voces.

- Ocho voces en el proyecto de zvenson inspiradas en los polisintos americanos de finales de los años 70 y principios de los 80. Hay una variante MPE de RainViert. [OberVave](https://mutant.cloud/?device=smk37#/p/obervave) · [ObervaveMPE_RAIN](https://mutant.cloud/?device=smk37#/p/obervavempe-rain)
- Dos adaptaciones de andrewrasta, una inspirada en la serie Yamaha CS y otra en la Juno-106. Jr-106 también está en el catálogo, con una descripción genérica que deja abierta su referencia Juno. [CS-1](https://mutant.cloud/?device=smk37#/p/cs-1-andrewrasta) · [FM-106](https://mutant.cloud/?device=smk37#/p/fm-106-andrewrasta) · [Jr-106](https://mutant.cloud/?device=smk37#/p/jr-106)
- Una recreación inspirada en OB-6 y firmware que combina OberVave con tambores JIANT DRUM-X. [knobi-seis](https://mutant.cloud/?device=smk37#/p/knobi-six) · [SMKSYNTH](https://mutant.cloud/?device=smk37#/p/smksynth)
- Un polisinto basado en Felucca con un arpegiador, una adaptación de ocho voces de la recreación Synth1 y una variante S1Vave con bancos de patrones. [Golana](https://mutant.cloud/?device=smk37#/p/golana-andrewrasta) · [M-Vsynth2](https://mutant.cloud/?device=smk37#/p/mvsynth2) · [S1Vave-Banks](https://mutant.cloud/?device=smk37#/p/s1vave-banks)

Duell pone dos sonidos en un firmware, permite cambiar entre dos versiones de cada sonido e incluye motores digitales como wavetable. Para las referencias de Elka Synthex y Prophet-5, fm1-dock enumera Scintilla y PROPHET. Saadet también ofrece un motor Prophet y un motor inspirado en Juno-106. [DUELL](https://mutant.cloud/?device=smk37#/p/duell) · [Catálogo de módulos oficiales][dock-modulos] · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet)

## 4. Sintetizadores digitales de FM

Encontré rutas para sonidos DX7 en diferentes entornos. dxsloop trae bancos DX7 en el flujo de trabajo SLOOP. Melodee incluye el motor Dexed, y Saadet le permite reproducir FM6 como uno de sus motores. fm1-dock ofrece FM6 como módulo. [dxsloop](https://mutant.cloud/?device=smk37#/p/dxsloop-andrewrasta) · [Melodee](https://mutant.cloud/?device=smk37#/p/melodee) · [Saadet](https://mutant.cloud/?device=smk37#/p/saadet) · [Catálogo de módulos oficiales][dock-modulos]

- FM de cuatro operadores inspirado en el Sega Genesis YM2612, y FM polifónico de ocho voces también adecuado para drones. [OPN-1](https://mutant.cloud/?device=smk37#/p/opn-1-andrewrasta) · [ARTIHIVE KHAV](https://mutant.cloud/?device=smk37#/p/artihive)
- Una modificación del firmware de fábrica para cargar una voz de tambor DX7 por pad. [SMK-37 Pro Acidsound Mod](https://mutant.cloud/?device=smk37#/p/smk-37-pro-acidsound-mod)
- Un controlador para el plugin VIBE FM, que produce sonido en el equipo. learning-fm-smk apareció en la búsqueda del nombre, con un archivo Elite y sin descripción que aclare lo que hace. [Enlace de FM VIBE](https://mutant.cloud/?device=smk37#/p/vibe-link) · [learning-fm-smk](https://mutant.cloud/?device=smk37#/p/learning-fm-smk)

## 5. Máquinas de cuerdas

Shine On, de zvenson, parte de OberVave y simula el enfoque de división de las máquinas de cuerdas de los años 70. FMEL-1 y SMKTRON alcanzan cuerdas, flautas y coros a través del Mellotron y sus cintas como referencia. El FMEL-1 de Antonio Altea tiene archivos SMK-37 y también recibió una adaptación de genkigenki. [Brillando](https://mutant.cloud/?device=smk37#/p/shineon) · [FMEL-1](https://mutant.cloud/?device=smk37#/p/fmel) · [Adaptación de FMEL-1](https://mutant.cloud/?device=smk37#/p/fmel-1-smk-37) · [SMKTRON](https://mutant.cloud/?device=smk37#/p/smktron)

Dentro de fm1-dock, EMINENT sigue la referencia Eminent 310 con un phaser. ENSEMBLE combina cuerdas, coros y almohadillas. [Catálogo de módulos oficiales][dock-modulos]

## 6. Máquinas de tambor

Rooster BB-1, de Baarar şnder, es el más cercano a la batería que quería estudiar. Se inicia desde el Booster BRX-12 y ofrece 27 ritmos que se pueden combinar. fm1-dock también enumera MINIPOPS, inspirado en el Korg Mini Pops 7. [Gallo BB-1](https://mutant.cloud/?device=smk37#/p/roosterbb1) · [Catálogo de módulos oficiales][dock-modulos]

Entre las máquinas programables, Hortator tiene ocho pistas. Las adaptaciones X0X combinan 808 y 909 baterías con 303 bajos. Clepsydra parte de la idea de un reloj de agua, y noiz_demons explora la percusión a través de la aleatorización. [Hortador](https://mutant.cloud/?device=smk37#/p/hortator-andrewrasta) · [X0X-RMX](https://mutant.cloud/?device=smk37#/p/fm1-x0x-rmx-andrewrasta) · [X0X SMK-37](https://mutant.cloud/?device=smk37#/p/x0x-smk-37) · [X0X37](https://mutant.cloud/?device=smk37#/p/x0x37) · [Clepsidra](https://mutant.cloud/?device=smk37#/p/clepsydra) · [noiz_demons](https://mutant.cloud/?device=smk37#/p/noiz-demons)

## Lo que viene con fm1-dock

fm1-dock, de Joakim Eriksson, te permite cambiar los sintetizadores manteniendo HOME, sin reescribir el firmware para cada cambio. Su entrada mutant.cloud destaca CS-1, Scintilla, OberVave y algunos módulos adicionales como FM-1 SID, AMB-1 y FoMni. Esa lista más corta me hizo revisar los nombres en el catálogo oficial. También enumera B3 ORGAN, KEYS, PROMINI-1, ARP600, [entrada de mutant.cloud](https://mutant.cloud/?device=smk37#/p/fm1-dock) · [Catálogo de módulos oficiales][dock-modulos]

La edición estándar ya incluye CS-1, Scintilla y OberVave. Digital para SMK-37 incluye FM6, ARTIHIVE y KEYS. Para saber qué queda disponible para agregar, consulte el catálogo del módulo después de elegir una edición. [fm1-dock página][dock] · [Versión 1.1.2][dock-release]

## Más allá de las seis familias

Gran parte del catálogo sirve para otros propósitos, como instrumentos diseñados para construir pistas completas, experimentos generativos, herramientas MIDI e incluso juegos.

- **Grooveboxes y secuenciadores.** SLOOP tiene varias adaptaciones, Felucca y Skiff son también rutas para tocar y programar en el teclado. [SLOOP Pro](https://mutant.cloud/?device=smk37#/p/sloop-pro) · [Snoop37](https://mutant.cloud/?device=smk37#/p/snoop37) · [sloop-smk37](https://mutant.cloud/?device=smk37#/p/sloop-smk37) · [Felucca SMK-37](https://mutant.cloud/?device=smk37#/p/felucca-smk-37) · [Esquife](https://mutant.cloud/?device=smk37#/p/skiff) · [Clipper Pro](https://mutant.cloud/?device=smk37#/p/clipper-pro) · [JamesOS](https://mutant.cloud/?device=smk37#/p/jamesos)
- **Experimental y generativo.** jaak-stjaaques combina la síntesis KarplusSStrong y una máquina de Turing en Beachcomber, cuatro bucles de cinta en LOOPHEADS y una colonia de hormigas simuladas en Anthem. [Beachcomber](https://mutant.cloud/?device=smk37#/p/beachcomber) · [Nudos](https://mutant.cloud/?device=smk37#/p/knots) · [LOOPHEADS](https://mutant.cloud/?device=smk37#/p/loopheads) · [Himno](https://mutant.cloud/?device=smk37#/p/anthem) · [FRASIL](https://mutant.cloud/?device=smk37#/p/frasil) · [AMB-1 SMK-37](https://mutant.cloud/?device=smk37#/p/amb-1-smk-37) · [Impresionismo](https://mutant.cloud/?device=smk37#/p/fm-1-impressionism)
- **Acordes y arreglos.** FoMni utiliza las almohadillas como una superficie de rasgueo estilo Omnichord. Polly proporciona acompañamiento siguiendo los acordes. [fm1-cuerda](https://mutant.cloud/?device=smk37#/p/fm1-chord-andrewrasta) · [FoMni SMK-37](https://mutant.cloud/?device=smk37#/p/fomni-smk-37) · [Polly SMK-37](https://mutant.cloud/?device=smk37#/p/polly-smk-37)
- **Juegos.** Una consola PICO-8, una colección de arcade y un juego de lectura de notas. [picovave](https://mutant.cloud/?device=smk37#/p/picovave) · [cosy-fm1-games](https://mutant.cloud/?device=smk37#/p/cozyfm1games) · [NOTA RUSH 37](https://mutant.cloud/?device=smk37#/p/note-rush-37)

También aparecen otros motores de síntesis, como SQ-80, SID y Kayak, junto con herramientas como el controlador DUMBMIDI y las bases de desarrollo Dinghy y smk37. El catálogo también incluye archivos de fábrica por modelo. [SQ-80](https://mutant.cloud/?device=smk37#/p/sq-80) · [SID-1](https://mutant.cloud/?device=smk37#/p/sid-1-andrewrasta) · [Kayak](https://mutant.cloud/?device=smk37#/p/kayak) · [DUMBMIDI](https://mutant.cloud/?device=smk37#/p/dumbmidi) · [Dinghy](https://mutant.cloud/?device=smk37#/p/dinghy) · [smk37-base](https://mutant.cloud/?device=smk37#/p/smk37-base) · [Firmware de fábrica](https://mutant.cloud/?device=smk37#/p/stock)

## Donde encaja Firmware Hub

Firmware Hub es otro punto de entrada para el FM-1. Refleja proyectos de código abierto y ofrece instalación de navegadores. Varios proyectos tienen adaptaciones SMK-37 en mutant.cloud, incluyendo Felucca, SLOOP, X0X, Melodee, FM-106, y Skiff. Para zp12, ChoralRoot, FuMi-1, MYCELIUM y GHOULBOX, el filtro consultado no mostró ningún archivo de teclado. [Hub de firmware][hub] · [Catálogo filtrado][catalogo]

FM-1+VA, de Madeline, es de código cerrado, y el Hub dirige a los usuarios al instalador del autor. Para el firmware FM-1 de fábrica, el Hub ofrece restauración V15 y apunta al área de descargas de M-VAVE para V16. [Chica Baud](https://baudgirl.com/work/FM-1+VA/install) · [Hub de firmware][hub] · [M-VAVE descargas](https://www.m-vave.com/download)

## Donde empezaré

1. **Electromecánica.** Toca el mismo acorde en OrganVave y Frodhes para comparar las barras de extracción con la respuesta de Rhodes a la fuerza clave.
2. **Mono analógico.** Utiliza FMini-1, que ya conozco de la FM-1, como referencia para líneas de bajo y melodías.
3. **Polianalógico.** Toca acordes en OberVave y escucha cómo se sostienen las ocho voces.
4. **FM digital.** Explore los bancos DX7 de dxsloop en el flujo de trabajo de SLOOP que ya uso.
5. **Cuerdas.** Escucha cómo los registros y el efecto de conjunto de Shine On cambian un acorde sostenido.
6. **Ritmo.** Combina ritmos ya hechos en Rooster BB-1 como punto de partida para escuchar lo que me interesa en las máquinas estilo Mini Pops 7.

[familias]: /es/equipo-musical/seis-familias-de-instrumentos-electronicos-desde-el-hammond-b3-hasta-el-yamaha-dx7/
[meu-fm1]: /es/equipo-musical/como-converti-mi-fm-1-en-un-sintetizador-inspirado-en-el-minimoog/
[catalogo]: https://mutant.cloud/?device=smk37&file=yes
[catalogo-json]: https://mutant.cloud/firmware.json?device=smk37&kind=firmware&file=yes
[dock]: https://joakimeriksson.github.io/fm1-dock/
[dock-modulos]: https://github.com/joakimeriksson/fm1-dock/blob/main/docs/modules/modules.json
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.2
[hub]: https://thefirmwarehub.com/
