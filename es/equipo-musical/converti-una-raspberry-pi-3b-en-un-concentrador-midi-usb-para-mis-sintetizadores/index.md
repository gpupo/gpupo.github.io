# Convertí una Raspberry Pi 3B+ en un concentrador MIDI USB para mis sintetizadores

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: gear_es
Content type: essay
Canonical: https://www.gpupo.com/es/equipo-musical/converti-una-raspberry-pi-3b-en-un-concentrador-midi-usb-para-mis-sintetizadores/
Language: es-ES
Portuguese original: https://www.gpupo.com/equipamento-musical/raspberry-pi-3b-hub-usb-midi-sintetizadores/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16

---

Quería conectar mis controladores a mis sintetizadores y reproducir sin dejar un ordenador en el medio. Después de [instalando fm1-dock en mis dos unidades M-VAVE FM1](/es/equipo-musical/dos-pequenos-sintetizadores-dieciocho-instrumentos-mi-laboratorio-fm1-dock/), era hora de construir la pieza que conectaría la configuración: una Raspberry Pi dedicada a MIDI.

<figure class="editorial-photo">
  <img src="/assets/images/raspberry-pi-3b-hub-usb-midi-sintetizadores/raspberry-pi-3b.webp" alt="Una placa de circuito verde vista desde arriba, con puertos USB y Ethernet a la derecha." width="1500" height="974" loading="lazy" decoding="async">
  <figcaption>Un Raspberry Pi 3 B+ como el que usé para este hub. Gareth Halfacree / <a href="https://commons.wikimedia.org/wiki/File:Raspberry_Pi_3_B%2B_(39906369025).png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El 12 de diciembre de 2026, establecí una **Raspberry Pi 3 Modelo B+** con **RaspiMIDIHub**. Comencé con una conexión definida entre un MicroLab de Arturia y FM1 #1, confirmé el sonido, reinicié el Pi y lo probé de nuevo. Luego cambié la configuración a la forma en que realmente quería usarlo: conecté los dispositivos y elegí cuál reproduce por canal MIDI, sin registrar una nueva ruta para cada intercambio.

Intercambiamos el FM1 y el controlador durante las pruebas, y seguí funcionando. Consideré que la configuración estaba completa.

Esto complementa la [cuenta de preparación del concentrador MIDI](/es/equipo-musical/preparando-un-concentrador-midi-de-raspberry-pi-para-conectar-el-beatstep-al-fm-1/). El plan requería un Pi 4, el BeatStep y rutas explícitas. La construcción tomó un camino diferente.

## Yo ya tenía la Raspberry Pi

El plan original requería un Pi 4, pero yo tenía un **Pi 3B+** disponible y una tarjeta microSD de aproximadamente **32 GB**. Decidí comenzar con él y validar mi configuración antes de considerar otro hardware.

El papel del Pi era claro: recibir y reenviar mensajes MIDI. Las unidades FM1 continúan generando su propio sonido. La salida de audio de cada instrumento va al sistema de escucha; esta compilación no mezcla ni transporta audio del sintetizador a través del enrutador MIDI.

Lo preparé con la ayuda de Codex en una máquina Linux, manteniendo un registro de los Pi y los registros de las operaciones. **Raspberry Pi 3 Modelo B Plus Rev 1.3**.

## Preparar y revisar la tarjeta

Cuando conecté el microSD al ordenador, descubrimos que ya tenía particiones del sistema Raspberry Pi, a pesar de ser la nueva tarjeta que había dejado de lado. Autoricé el borrado de su contenido antes de escribir.

Elegimos el [Imagen de arranque RaspiMIDIHub](https://github.com/wamdam/raspimidihub/tree/main/image), que prepara el primer arranque para instalar la aplicación a través de Internet. El manifiesto de imagen declaró el soporte para el Pi 3 de 64 bits.

Comprobamos los hashes SHA-256 tanto del archivo comprimido como de la imagen extraída. Luego preparamos una copia con Ethernet a través de DHCP, acceso SSH usando la clave pública de mi ordenador y la zona horaria America/SaoPaulPaulo. El primer arranque usaría un cable de red, sin ingresar credenciales Wi-Fi en esa etapa.

La escritura requiere la autenticación del administrador de Linux. Al finalizar, el **3.23 GB escritos** se leyeron de nuevo, y el hash coincidía con la imagen personalizada.

Al final había un detalle: el escritorio volvía a montar automáticamente una partición y la actualización de la tabla de particiones informaba de un dispositivo ocupado. La verificación del contenido ya había pasado. Desmontamos la partición y apagamos el lector a través del sistema antes de retirar la tarjeta.

## El primer arranque instalado RaspiMIDIHub

Inserté la tarjeta con el Pi apagado, conecté Ethernet al router y conecté la alimentación. Dejé los instrumentos MIDI desconectados mientras el sistema terminaba de prepararse.

El Pi apareció en la red, y pudimos iniciar sesión a través de SSH. El arranque se descargó e instaló **RaspiMIDIHub 6.0.1** y **rosetón 1.0.2**, El servicio se volvió activo, y la interfaz web respondió en el navegador.

Una diferencia con el plan anterior era la versión: ya tenía un estudio con paquetes 6.0.0 construidos en el equipo, pero para esta implementación utilicé la imagen bootstrap, que obtuvo la versión disponible en el primer arranque. La versión realmente instalada se registró en la documentación de la unidad.

El instalador también adoptó el nombre **raspimidihub-33CC**. Comencé a administrar la matriz a través del navegador, sin conectar un monitor o teclado al Pi. El sistema de archivos raíz se dejó solo de lectura, según lo preparado por rosetup.

## Ordenar la configuración inicial antes de conectar los instrumentos

La primera pantalla mostraba cero dispositivos y una advertencia sobre una configuración ilegible, con enrutamiento todo-a-todo como reserva hasta que se guardaba una configuración.

Investigamos los registros. Todavía no había una configuración guardada válida; no demostramos un defecto en la tarjeta. Iniciamos una configuración con rutas explícitas y sin conexiones automáticas, la guardamos y comprobamos la exportación. La advertencia ya no era una condición activa: la API confirmó una configuración válida sin cambios pendientes.

Ese comienzo nos dio una prueba simple en la que sabíamos exactamente qué fuente estaba conectada a qué destino.

## La primera ruta fue MicroLab → Pi → FM1 #1

El plan anterior comenzó con el BeatStep, pero el controlador que conecté para esta primera prueba fue el **Arturia MicroLab**. El otro dispositivo era **FM1 #1**, ya corriendo fm1-dock con sus ocho módulos.

El hub reconoció el MicroLab por su nombre. El FM1 apareció como **Felucca**, Confirmé qué unidad estaba conectada para evitar confundir mis dos dispositivos.

Hemos creado una ruta de ida:

**Arturia MicroLab → Raspberry Pi → FM1 #1**

Para esa prueba, usamos el canal 1 y configuramos el filtro para permitir notas, inclinación y presión. CC, cambios de programa, SysEx y reloj permanecieron bloqueados. Guardamos la configuración, tocamos el teclado y confirmamos que llegaron los mensajes, había sonido y las notas terminaron cuando solté las teclas.

La siguiente prueba fue reiniciar la Raspberry Pi a través del sistema. Después del arranque, los números de puerto internos de ALSA habían cambiado, pero el concentrador reconoció los dispositivos y recuperó la ruta guardada sin intervención. Volví a tocar y lo confirmé: **funcionó**.

## He cambiado a una configuración más general

Con la primera ruta validada, me di cuenta de que no quería administrar una conexión específica cada vez que cambiaba un controlador o conectaba otro sintetizador. Prefería la distribución general: el concentrador reenvía mensajes y elijo los canales en los dispositivos.

Hemos habilitado dos opciones complementarias: **todo-a-todo para los dispositivos actuales** y **conexiones automáticas para nuevos dispositivos**. Guardamos y comprobamos la configuración, conservando una exportación de la ruta anterior para poder volver.

En este modo, las conexiones son directas y se conservan los canales MIDI. Los mensajes de un controlador que transmite por el canal 2 pueden llegar a todos los destinos; entre los instrumentos configurados para recibir en un canal específico, el configurado para ese canal se reproduce. Dos instrumentos en el mismo canal pueden reproducirse juntos.

Lo que cambia es dónde organizo el rendimiento. En lugar de depender de una ruta individual en el Pi para cada dispositivo, ajusto la transmisión y la recepción en el equipo. Para reproducir destinos por separado, necesitan recibir en canales específicos, evitando TODO / OMNI cuando eso no se desea.

También he registrado que la amplia distribución permite otros mensajes a través, incluyendo CC, Cambio de Programa, SysEx, y el reloj. Reloj y transporte son [mensajes del sistema sin un canal](https://midi.org/summary-of-midi-1-0-messages), por lo que la fuente de sincronización debe ser elegido. MIDI a través y la configuración de eco en los dispositivos también necesitan atención para evitar la retroalimentación no deseada.

Después de ese cambio, **Intercambiaba el FM1 y el controlador, y todo seguía funcionando**. Los modelos exactos en la segunda combinación no se grabaron por separado, pero el intercambio con la respuesta audible se confirmó en uso. Esa era la flexibilidad que buscaba.

## Movimos la administración a Wi-Fi

Empecé con Ethernet para simplificar el primer arranque y la descarga. Luego configuré Wi-Fi y confirmé que la interfaz seguía siendo accesible, con la ruta MIDI conservada.

El navegador es para administrar la caja. En mi prueba, las notas todavía viajaban por cables USB entre el controlador, Pi y el sintetizador. Esto no era MIDI a través de Wi-Fi.

El nombre local se hizo disponible como **raspimidihub-33CC.local**. Las direcciones IP observadas se mantuvieron en el registro de la unidad porque pueden cambiar con la red.

## Los plugins se dejaron para otra sesión

RaspiMIDIHub también ofrece procesadores MIDI y superficies de control. Miré a través de los disponibles y guardé algunas ideas:

- **Esperar**, para sostener acordes y almohadillas sin mantener pulsadas las teclas.
- **Divisor de Notas**, para dividir el teclado entre canales e instrumentos.
- **Curva de velocidad**, para ajustar la dinámica de los pianos de la corteza y de las teclas.
- **Selector de canales**, para elegir canales usando botones que envían CC.
- **Arpegiador, generador de acordes y retardo MIDI**, para explorar patrones y repeticiones de notas.
- **Controles CC LFO y en pantalla**, para mover parámetros de instrumento compatibles.
- **Reloj maestro**, para la planificación de la sincronización futura.

No he activado estas características en esta etapa, ya que requieren trayectorias deliberadas a través de la matriz: si pongo un procesador entre el teclado y el sintetizador, necesito evitar que la misma interpretación llegue también a través de una trayectoria directa, duplicando notas o mezclando versiones procesadas y no procesadas.

Decidí terminar la construcción básica primero, ya que ya hacía lo que quería, y dejar esa exploración musical para más adelante. Las funciones se describen en la [Documentación](https://github.com/wamdam/raspimidihub) de RaspiMIDIHub.

## El resultado

Terminé con un **Raspberry Pi 3B+ dedicado a USB MIDI**, una interfaz web accesible, configuración guardada y modo automático todo-a-todo. Validé la primera ruta con sonido, su recuperación después de reiniciar el Pi y operación después de intercambiar el FM1 y el controlador.

El reinicio se probó con la ruta explícita inicial. No ejecutamos otra verificación de reinicio después de cambiar a todo para todos, o una sesión larga con cada dispositivo a la vez. Todavía no he realizado la prueba específica de desconectar un controlador durante una nota sostenida tampoco.

Los diagnósticos iniciales mostraron registros históricos de subtensión y estrangulamiento del rendimiento, sin indicaciones activas de esos problemas en el momento de la consulta, así como dos servicios auxiliares fallidos. Esos detalles fueron registrados; no asignamos una causa ni tratamos la prueba de sonido como una solución a esos diagnósticos.

Para el propósito de esta primera compilación, consideré que la configuración estaba completa. Puedo usar el Pi como el puente entre el controlador y el sintetizador y los dispositivos de intercambio sin rediseñar cada ruta. El registro mantiene la imagen utilizada, las versiones, la configuración y los resultados; Los complementos pueden esperar a la próxima sesión.
