# Mi plan de copias de seguridad sin conexión con PBS, LUKS y dos discos USB

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/copias-de-seguridad-sin-conexion-con-pbs-luks-y-dos-discos-usb-que-voy-alternando/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/backup-offline-pbs-usb-rotativo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Copia de seguridad, Proxmox, Homelab, Seguridad, LUKS

---

Una copia de seguridad que permanece conectada al servidor sigue expuesta al mismo incidente que interrumpe el servicio. Si el ransomware obtiene acceso al host, también puede llegar al destino de la copia de seguridad. Si el disco se rompe junto con el servidor, la copia local no resuelve el problema.

<figure class="editorial-photo">
  <img src="/assets/images/backup-offline-pbs-usb-rotativo/pendrive-kingston.webp" alt="Una memoria USB blanca y plateada con un lazo rojo descansa sobre una superficie pálida." width="1500" height="756" loading="lazy" decoding="async">
  <figcaption>Una unidad flash USB para comparar. Para la rotación tengo previsto usar discos externos. Dmitry Makeev / <a href="https://commons.wikimedia.org/wiki/File:Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Para reducir este riesgo en mi homelab, estoy diseñando una estrategia con Proxmox Backup Server (PBS), dos discos USB externos cifrados y una rotación semanal. El objetivo es simple: el disco que recibe la copia de seguridad no está conectado después de que el trabajo haya terminado.

Aún tengo que comprobar si puedo restaurar una máquina virtual crítica en menos de 15 minutos. Ese es el objetivo que guía el diseño.

## Diseño de soluciones

La producción continúa en Proxmox VE. PBS organiza los almacenes de datos y ejecuta las comprobaciones. Los discos USB funcionan como destinos alternativos:

```text
                 copia semanal
Proxmox VE ─────────────────────────▶ PBS
                                      │
                                      ├── PBS_ROT_A (conectado)
                                      └── PBS_ROT_B (desconectado)

Después de verify:
  desmontar → cerrar LUKS → retirar el disco
```

Cada disco recibe su propio contenedor LUKS y su propio sistema de archivos. PBS ve un almacén de datos montado; el sistema operativo solo ve los datos mientras el disco está desbloqueado y conectado.

La pila propuesta es:

- Proxmox VE para cargas de producción;
- Proxmox Backup Server para copias de seguridad y comprobaciones;
- dos discos USB externos, identificados como `PBS_ROT_A` y `PBS_ROT_B`;
- LUKS2/dm-crypt para el cifrado en reposo;
- ext4 para el sistema de archivos del almacén de datos;
- montaje manual o automatización controlada por systemd.

## Por qué alternar dos discos

Con un solo disco me quedaría sin copia desconectada cada vez que lo conectara para hacer la siguiente copia. Con dos discos, uno puede estar en el servidor y el otro almacenado en otro lugar mientras se lleva a cabo la operación.

| Semana | Disco utilizado en la copia de seguridad | Otro disco |
| --- | --- | --- |
| 1 | `PBS_ROT_A` | `PBS_ROT_B` fuera de línea |
| 2 | `PBS_ROT_B` | `PBS_ROT_A` fuera de línea |
| 3 | `PBS_ROT_A` | `PBS_ROT_B` fuera de línea |

La rotación no convierte automáticamente la copia de seguridad en una copia externa. Si los dos discos están en el mismo cajón, el fuego, el robo o un error físico pueden destruirlos. Para un mayor nivel de protección, movería uno de los discos a otra ubicación después de cada ciclo o agregaría una copia remota.

## Cómo comprobar el destino antes de preparar el disco

> **La preparación borra el disco**
>
> `cryptsetup luksFormat`, `wipefs` y la creación de particiones destruyen la estructura anterior. Ejecutaría estos comandos solo después de verificar el modelo, el número de serie y la ruta completa del dispositivo. Un error en este paso podría borrar el disco incorrecto.

Antes de crear las particiones, comprobaría el modelo, el número de serie y la ruta en `/dev/disk/by-id` con `lsblk`. Un nombre como `/dev/sdb` puede cambiar al conectar otro disco.

1. identificar el disco por la ruta estable en `/dev/disk/by-id`;
2. crear una tabla GPT y una partición que ocupe el disco;
3. aplicar LUKS2 a la partición;
4. abrir el contenedor con un nombre predecible;
5. crear el sistema de archivos ext4;
6. aplicar la etiqueta del disco;
7. montar el sistema de archivos en `/mnt/pbs-usb`;
8. crear el almacén de datos PBS dentro de este punto de montaje.

Después de la creación, la etiqueta del sistema de archivos ayuda con la lectura, pero no debe reemplazar la identificación del hardware. La ruta del dispositivo y el nombre del contenedor LUKS deben estar registrados en el inventario de la infraestructura.

## El ciclo semanal

El procedimiento operativo que estoy considerando es el siguiente:

```text
1. conectar el disco de la semana
2. identificar el dispositivo
3. desbloquear el contenedor LUKS
4. montar el sistema de archivos
5. ejecutar la copia en PBS
6. ejecutar verify en el almacén de datos
7. probar una restauración pequeña cuando corresponda
8. desmontar el sistema de archivos
9. cerrar el contenedor LUKS
10. retirar el disco y registrar la rotación
```

Antes de desmontar un volumen que haya montado a mano, pondría el almacén de datos en [modo de mantenimiento sin conexión](https://pbs.proxmox.com/docs/maintenance.html) y esperaría a que terminaran las tareas en curso. Para un [almacén extraíble gestionado por PBS](https://pbs.proxmox.com/docs/storage.html), usaría la opción de desmontaje del propio PBS. Si falla, dejaría el disco conectado hasta resolver el problema.

Podría automatizar la copia y la verificación. De momento prefiero conectar, desbloquear y retirar el disco a mano. Solo daría por terminado el ciclo cuando el disco volviera a estar desconectado.

## Verificar no es restaurar

`verify` ayuda a detectar inconsistencias en el almacén de datos, pero no prueba que se inicie una máquina virtual o que un archivo importante haya vuelto al estado esperado.

Por lo tanto, el plan incluye pruebas de restauración en dos escalas:

- restaurar un archivo para validar la recuperación granular;
- restaurar un LXC o una VM para validar la recuperación operativa.

Para comprobar si puedo cumplir el objetivo de 15 minutos, registraría el tamaño de la copia de seguridad, el tiempo de transferencia, el tiempo de arranque y qué pasos aún requieren intervención manual.

La lista de verificación mensual se vería así:

```text
[ ] copia realizada
[ ] verify ejecutado
[ ] restauración de archivo probada
[ ] restauración de LXC o VM probada
[ ] estado SMART de ambos discos comprobado
[ ] rotación registrada
[ ] contenedor LUKS desbloqueado y cerrado correctamente
[ ] clave de recuperación accesible
```

## La clave de recuperación es parte de la copia de seguridad

El cifrado del disco protege los datos si se roban los medios, pero crea una nueva dependencia: alguien necesita poder desbloquearlo cuando el servidor original ya no existe.

Mantendría la clave de recuperación al menos de dos maneras controladas, por ejemplo:

- un gestor de contraseñas;
- una copia física guardada en un lugar seguro.

Si pierdo el servidor PBS, tendré que desbloquear el disco en otra máquina. Por eso evitaría guardar la única copia de la clave en el servidor.

También separaría la contraseña de desbloqueo de las credenciales utilizadas por PBS. Hay diferentes capas: una protege el volumen físico y la otra controla el servicio de copia de seguridad.

## ¿Qué protege esta arquitectura?

El diseño reduce algunos riesgos específicos:

- ransomware que llega al host mientras el disco está almacenado sin conexión;
- exposición de datos en caso de robo de disco, porque el volumen está cifrado;
- pérdida de todas las copias debido a un fallo aislado del disco;
- restauraciones que nunca han sido probadas, convirtiendo la restauración en una tarea mensual.

No resuelve todo. Dos discos en la misma ubicación siguen siendo vulnerables a incendios, inundaciones, robo simultáneo y errores operativos. El cifrado tampoco protege contra la pérdida de la clave de recuperación. Y ejecutar `verify` sin restauración no garantiza que la aplicación recuperada funcione.

## Próximo paso: medir la recuperación

Probaría un ciclo completo con datos no críticos.

1. identificar el disco por su ruta estable antes de prepararlo.
2. crear el almacén de datos y realizar una copia de seguridad;
3. ejecutar `verify`;
4. comprobar que el sistema de archivos esté desmontado y cerrar el contenedor LUKS;
5. desconectar el disco;
6. volver a conectar el disco más tarde, desbloquear y restaurar una máquina virtual de prueba;
7. documentar el tiempo y las decisiones manuales.

Después de esta prueba, se hace más fácil decidir si la rotación semanal es suficiente, si uno de los discos debe permanecer fuera de la casa o si una copia remota necesita entrar en la arquitectura.

Solo automatizaría más pasos después de recuperar el servicio siguiendo el procedimiento escrito, sin improvisar comandos.
