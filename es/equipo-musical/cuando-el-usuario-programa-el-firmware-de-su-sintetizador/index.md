# Cuando el usuario programa el firmware de su sintetizador

Published: 2026-12-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/cuando-el-usuario-programa-el-firmware-de-su-sintetizador/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-22
Tags: Firmware, Desarrollo de software, Software libre, Sintetizadores, M-VAVE

---

Con [fm1-dock][dock] instalado, puedo cambiar los sintetizadores desde el panel frontal del M-VAVE FM-1. En el SMK-37 Pro, [William Teclado Stage 37][stage] utiliza los pads para superponer sonidos como piano y cuerdas. En otro proyecto, un programa que tocaba una sola onda sinusoidal se convirtió en el punto de partida para un piano eléctrico.

Las personas detrás de estos proyectos son los usuarios que reemplazaron el *firmware*, el programa almacenado en la memoria del dispositivo que se ejecuta cuando se enciende. En el FM-1, este programa lee las teclas y botones, genera sonido y controla la pantalla. Seleccionar un parche significa elegir un sonido que ofrece el programa. Instalar diferentes firmware puede cambiar incluso lo que hace un botón.

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/fm-1.webp" alt="Mi M-VAVE FM-1 rosa y púrpura sobre una mesa, con la pantalla apagada, ocho perillas y dos filas de teclas a lo largo de la parte inferior." width="1360" height="1020" loading="eager" decoding="async">
  <figcaption>Mi primer FM-1, fotografiado el 11 de noviembre de 2026. Foto de mi colección, rotada para hacer el panel más fácil de leer, reducido y convertido a WebP sin recortar.</figcaption>
</figure>

## Cambiar los sintetizadores desde el panel frontal

Con [fm1-dock][dock], extendí [dieciocho módulos en dos FM-1s][dezoito]. Cada módulo funciona como un instrumento que puedo seleccionar del panel. En mis pruebas con la versión 1.1.2, cada unidad tocaba un módulo a la vez, y al cambiar cortaba cualquier nota que aún sonara. [Versión 1.1.3][dock-release] también permite que los módulos usen los indicadores de ritmo en los pads SMK-37.

En [Etapa 37][stage], William Teclado dio a las almohadillas SMK-37 Pro un trabajo diferente. Los ocho primeros seleccionan el sonido principal. La fila inferior añade una segunda capa. Imagine un coro donde el piano sigue tocando y las cuerdas entran. Según la documentación de la versión 1.0, colocar capas de un órgano con un efecto Leslie y un piano puede causar clics a medida que las notas se amontonan con el pedal de sustain. Yo mismo probé el fm1-dock. La limitación de la etapa 37 proviene de la cuenta del autor.

## De una onda sinusoidal a un piano eléctrico

Un proyecto que ayuda a poner los números en perspectiva es [Dinghy][dinghy]. Presione una tecla y se produce una onda sinusoidal, un sonido simple que sirve como punto de partida para otros instrumentos.

Dinghy ya sabe cómo leer teclas y controles, dibujar en la pantalla, intercambiar mensajes MIDI, enviar audio a través de USB y guardar datos en la memoria. Alguien que construye un piano eléctrico puede comenzar con una pregunta mucho más cercana a la música. ¿Cómo debe cambiar el sonido de una nota cuando el reproductor toca la tecla con más fuerza?

En mi búsqueda del SMK-37, **41 de 176 entradas** el piano de mi teclado tiene a Dinghy en su árbol genealógico.

Dinghy utiliza el código de hardware de Felucca con adaptaciones de [SLOOP][sloop]. Leonardo Mirabal utilizó Dinghy para [Frodhes][frodhes]. Aaron Reichow construyó [Bark EP][bark], anteriormente Frodhes-Bark, encima de Frodhes.

Todavía se llamaba Frodhes-Bark cuando lo instalé en mi SMK-37 Pro en noviembre. Al día siguiente intenté editar el *Cálido 77* piano eléctrico. Los cuatro controles deslizantes controlados *Tono*, *Corteza*, *Bell* y *Martillo*. Elegir *Cálido 77* Decidir que un deslizador cambiará la forma en que responde el martillo significa diseñar parte del instrumento.

## ¿Cuántas alternativas hay hoy en día?

El [10 de diciembre][inventario], encontré 156 entradas con archivos descargables para el teclado SMK-37 en mutant.cloud. El 19 de diciembre de 2026, volví a ejecutar la búsqueda y agregué el FM-1. Usé los [filtros de catálogo][filtros] para seleccionar entradas clasificadas como firmware con un archivo para el dispositivo en cuestión.

| Buscar | Entradas |
| --- | ---: |
| [FM-1][fm1] | 951 |
| [SMK-37][smk] | 176 |
| En ambas búsquedas | 86 |
| Identificadores distintos | **1,041** |

Un aumento neto de 20 entradas SMK-37 en nueve días da una idea del trabajo involucrado en mantenerse al día con el catálogo. Llamar a esos 20 nuevos instrumentos sería una exageración. Un proyecto más antiguo puede obtener soporte para otro teclado. Incluso el [firmware de stock][stock] aparece en ambos conjuntos de resultados.

He guardado [los resultados de ambas búsquedas como un][csv] CSV. Cada fila representa un ID de catálogo. En las columnas `fm1` y `smk37`, 1 significa presente y 0 significa ausente. La columna `base` reproduce la entrada del catálogo cuando está disponible. Esta instantánea le permite verificar los recuentos. Nos dice poco sobre cuántos músicos usan cada programa o en qué revisiones de hardware lo probaron.

## Lo que Felucca dio a los desarrolladores que vinieron después

Leo Kuroshita publicó el [Código fuente Felucca][referencia] con pruebas de interfaz. escribió Joakim Eriksson [fm1-emu][emulador], un *emulador* que reproduce el comportamiento de la FM-1 en un ordenador. Juntos hacen posible probar una variación en Felucca sin el dispositivo en su escritorio.

En mi experimento, cambiar el tempo predeterminado de 120 a 100 BPM causó que cinco grupos de prueba fallaran. Felucca usó el mismo valor para restaurar los ajustes iniciales y en [una prueba que pasó de 120 a 121 BPM][teste]. La versión corregida usó 100 BPM solo al inicio y mantuvo 120 como el predeterminado en otros lugares. Todos los 119 grupos de prueba pasaron en el ordenador, y la pantalla simulada leyó 100 BPM.

<figure class="editorial-photo">
  <div class="fm1-module-gallery">
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-120.webp" width="240" height="240" loading="lazy" decoding="async" alt="La pantalla de ÁCIDO ANALOGO de Felucca muestra 120 al lado del metrónomo."><span>Felucca 1.8.1 · 120 BPM</span></a>
    <a href="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp"><img src="/assets/images/quando-o-usuario-final-escreve-o-firmware-do-sintetizador/felucca-100.webp" width="240" height="240" loading="lazy" decoding="async" alt="La misma pantalla en la versión local con 100 junto al metrónomo."><span>tempo100 · 100 BPM</span></a>
  </div>
  <figcaption>Capturas de pantalla de mi prueba en <a href="https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed">El fm1-emu de Joakim Eriksson</a>, 2,5 segundos en cada ejecución. Interfaz desde <a href="https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a">Felucca de Leo Kuroshita</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL 3.0</a>. Conversión sin pérdidas de WebP.</figcaption>
</figure>

## Donde entran los agentes

[Guilherme Ruppert acredita a Claude en FMini-1][ruppert], un sintetizador inspirado en Minimoog que [instalé cuando llegó mi FM-1][meu-fmini]. [Felucca][felucca] documenta el uso de agentes para programación, pruebas, documentación, traducción y mantenimiento. El catálogo no dice cuántos otros autores hicieron lo mismo.

## Qué pasa con las canciones guardadas

A partir de diciembre de 2026, Felucca 1.x está en modo de mantenimiento. El equipo presenta [Fune][fune] como su sucesor y [advierte que las canciones, los parches guardados y los complementos de Felucca aún no se pueden transferir a][felucca].

Si estás trabajando en un arreglo, vale la pena mantener la versión del firmware con el proyecto y comprobar que puedes volver a abrirlo antes de cambiar de programa. La comunidad ha encontrado muchas maneras de hacer que el mismo teclado reproduzca algo diferente. Para terminar una canción, también importa que puedas volver al sonido de ayer.

[emulador]: https://github.com/joakimeriksson/fm1-emu/tree/5c6ed85df0b0bf6f0a400ce0887750707c7509ed
[referencia]: https://github.com/hugelton/Felucca/tree/a4f007c9211ea5b37298c01ff6d73430fe2cb96a
[teste]: https://github.com/hugelton/Felucca/blob/a4f007c9211ea5b37298c01ff6d73430fe2cb96a/tests/ui_test.c#L2212-L2229
[meu-fmini]: /es/equipo-musical/como-converti-mi-fm-1-en-un-sintetizador-inspirado-en-el-minimoog/
[inventario]: /es/equipo-musical/156-firmwares-para-el-smk-37-y-una-guia-de-escucha/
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
[dezoito]: /es/equipo-musical/dos-pequenos-sintetizadores-dieciocho-instrumentos-mi-laboratorio-fm1-dock/
[dock-release]: https://github.com/joakimeriksson/fm1-dock/releases/tag/v1.1.3
[stage]: https://github.com/williamteclado/stage37/tree/v1.0
[ruppert]: https://github.com/ruppert/fmini-1#3-credits
[felucca]: https://github.com/hugelton/Felucca
[fune]: https://github.com/hugelton/Fune
