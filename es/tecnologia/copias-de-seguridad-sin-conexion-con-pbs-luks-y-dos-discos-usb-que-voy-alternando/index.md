# Copias de seguridad sin conexión con PBS, LUKS y dos discos USB que voy alternando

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

Una copia de seguridad que permanece conectada al servidor permanece expuesta al mismo incidente que reduce la producción. Si el ransomware obtiene acceso al host, también puede llegar al destino de la copia de seguridad. Si el disco se rompe junto con el servidor, la copia local no resuelve el problema.

<figure class="editorial-photo">
  <img src="/assets/images/backup-offline-pbs-usb-rotativo/pendrive-kingston.webp" alt="Una memoria USB blanca y plateada con un lazo rojo descansa sobre una superficie pálida." width="1500" height="756" loading="lazy" decoding="async">
  <figcaption>Una unidad flash USB para comparar. Mi rotación de copia de seguridad utiliza unidades externas. Dmitry Makeev / <a href="https://commons.wikimedia.org/wiki/File:Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Para reducir este riesgo en mi homelab, estoy diseñando una estrategia con Proxmox Backup Server (PBS), dos discos USB externos encriptados y una rotación semanal. El objetivo es simple: el disco que recibe la copia de seguridad no está conectado después de que el trabajo haya terminado.

Esta es una arquitectura planificada, no un informe de una restauración ya medida en producción. El valor del diseño está en dejar en claro las operaciones, los puntos de falla y las pruebas que aún hay que hacer.

## Diseño de soluciones

La producción continúa en el Proxmox VE. PBS organiza los almacenes de datos y ejecuta las comprobaciones. Los discos USB funcionan como destinos alternativos:

```text
                 backup semanal
Proxmox VE ─────────────────────────▶ PBS
                                      │
                                      ├── PBS_ROT_A (conectado)
                                      └── PBS_ROT_B (offline)

Depois do verify:
  desmontar → fechar LUKS → remover o disco
```

Cada disco recibe su propio contenedor LUKS y su propio sistema de archivos. PBS ve un almacén de datos montado; el sistema operativo solo ve los datos mientras el disco está desbloqueado y conectado.

La pila propuesta es:

- Proxmox VE para cargas de producción;
- Proxmox Backup Server para copias de seguridad y comprobaciones;
- dos discos USB externos, identificados como `PBS_ROT_A` y `PBS_ROT_B`;
- LUKS2/dm-crypt para el cifrado en reposo;
- ext4 para el sistema de archivos del almacén de datos;
- montaje manual o automatización controlada por systemd.

## Por qué dos discos giratorios

Un solo disco sin conexión crea una ventana sin copia cuando se conecta para recibir la copia de seguridad. Con dos discos, uno puede estar en el servidor y el otro almacenado en otro lugar mientras se lleva a cabo la operación.

| Semana | Disco utilizado en la copia de seguridad | Otro álbum |
| --- | --- | --- |
| 1 | `PBS_ROT_A` | `PBS_ROT_B` fuera de línea |
| 2 | `PBS_ROT_B` | `PBS_ROT_A` fuera de línea |
| 3 | `PBS_ROT_A` | `PBS_ROT_B` fuera de línea |

La rotación no convierte automáticamente la copia de seguridad en una copia externa. Si los dos discos están en el mismo cajón, el fuego, el robo o un error físico pueden destruirlos. Para un mayor nivel de protección, movería uno de los discos a otra ubicación después de cada ciclo o agregaría una copia remota.

## La preparación del disco debe ser destructiva y explícita

El flujo de preparación es corto:

1. identificar el disco por la ruta estable en `/dev/disk/by-id`;
2. crear una tabla GPT y una partición que ocupe el disco;
3. aplicar LUKS2 a la partición;
4. abrir el contenedor con un nombre predecible;
5. crear el sistema de archivos ext4;
6. aplicar la etiqueta del disco;
7. montar el sistema de archivos en `/mnt/pbs-usb`;
8. cree el almacén de datos PBS dentro de este punto de montaje.

El punto más importante es no usar `/dev/sdb` u otro nombre que pueda cambiar cuando se conecta un segundo disco. El identificador debe verificarse con `lsblk` y el contenido de `/dev/disk/by-id` antes de cualquier operación.

> [!advertencia] La preparación borra el disco
> `cryptsetup luksFormat`, `wipefs` y la creación de particiones destruyen la estructura anterior. Ejecutaría estos comandos solo después de verificar el modelo, el número de serie y la ruta completa del dispositivo. Un error en este paso podría borrar el disco incorrecto.

Después de la creación, la etiqueta del sistema de archivos ayuda con la lectura, pero no debe reemplazar la identificación del hardware. La ruta del dispositivo y el nombre del contenedor LUKS deben estar registrados en el inventario de la infraestructura.

## El ciclo semanal

El procedimiento operativo que estoy considerando es el siguiente:

```text
1. conectar o disco da semana
2. identificar o dispositivo
3. desbloquear o container LUKS
4. montar o filesystem
5. executar o backup no PBS
6. executar verify no datastore
7. testar um restore pequeno quando previsto no calendário
8. desmontar o filesystem
9. fechar o container LUKS
10. remover o disco e registrar a rotação
```

La copia de seguridad solo finaliza cuando el disco se desconecta de nuevo, dejando el USB montado porque `verify` ha terminado convierte una copia fuera de línea en un volumen permanentemente disponible para el host.

La automatización futura podría llamar al trabajo de PBS y `verify`, pero mantendría la conexión física, el desbloqueo y la eliminación como pasos conscientes hasta que el procedimiento esté bien probado. La simplicidad aquí es una característica de seguridad, no una falta de automatización.

## Verificar no es restaurar

`verify` ayuda a detectar inconsistencias en el almacén de datos, pero no prueba que se inicie una máquina virtual o que un archivo importante haya vuelto al estado esperado.

Por lo tanto, el plan incluye pruebas de restauración en dos escalas:

- restaurar un archivo para validar la recuperación granular;
- restaurar un LXC o una VM para validar la recuperación operativa.

El objetivo inicial es poder restaurar una máquina virtual crítica en menos de 15 minutos. Este número es un objetivo del proyecto, no un resultado ya medido. Para convertirlo en evidencia, registraría el tamaño de la copia de seguridad, el tiempo de transferencia, el tiempo de arranque y qué pasos aún requieren intervención manual.

La lista de verificación mensual se vería así:

```text
[ ] backup executado
[ ] verify executado
[ ] restore de arquivo testado
[ ] restore de LXC ou VM testado
[ ] SMART dos discos verificado
[ ] rotação registrada
[ ] LUKS desbloqueado e fechado corretamente
[ ] recovery key acessível
```

## La clave de recuperación es parte de la copia de seguridad

El cifrado del disco protege los datos si se roban los medios, pero crea una nueva dependencia: alguien necesita poder desbloquearlo cuando el servidor original ya no existe.

Mantendría la clave de recuperación al menos de dos maneras controladas, por ejemplo:

- un gestor de contraseñas;
- una copia física guardada en un lugar seguro.

La clave no solo debe existir en el host de PBS. Si el host y los discos se pierden en el mismo incidente, la copia que queda en el servidor no ayudará con la restauración.

También separaría la contraseña de desbloqueo de las credenciales utilizadas por PBS. Hay diferentes capas: una protege el volumen físico y la otra controla el servicio de copia de seguridad.

## ¿Qué protege esta arquitectura?

El diseño reduce algunos riesgos específicos:

- ransomware que llega al host mientras el disco está almacenado sin conexión;
- exposición de datos en caso de robo de disco, porque el volumen está cifrado;
- pérdida de todas las copias debido a un fallo aislado del disco;
- restauraciones que nunca han sido probadas, convirtiendo la restauración en una tarea mensual.

No resuelve todo. Dos discos en la misma ubicación siguen siendo vulnerables a incendios, inundaciones, robo simultáneo y errores operativos. El cifrado tampoco protege contra la pérdida de la clave de recuperación. Y una `verify` sin restauración no garantiza que la aplicación recuperada funcione.

## Próximo paso: medir la recuperación

El siguiente paso es no comprar más almacenamiento. Está ejecutando un ciclo completo con datos no críticos:

1. Preparar uno de los discos usando un mango estable;
2. crear el almacén de datos y realizar una copia de seguridad;
3. ejecutar `verify`;
4. desmontar y cerrar las LUKS;
5. desconectar el disco;
6. más tarde vuelva a conectar, desbloquear y restaurar una máquina virtual de prueba;
7. documentar el tiempo y las decisiones manuales.

Después de esta prueba, se hace más fácil decidir si la rotación semanal es suficiente, si uno de los discos debe permanecer fuera de la casa o si una copia remota necesita entrar en la arquitectura.

## Conclusión

El principio de la estrategia es mantener el destino de la copia de seguridad desconectado por defecto y hacer restaurar una operación practicada, no una promesa. PBS organiza la copia y la comprobación; LUKS reduce la exposición física; los dos discos crean rotación; la prueba de restauración muestra si el conjunto realmente funciona.

Para mi contexto, comenzaría con este pequeño ciclo, documentado y auditable. Solo aumentaría la automatización después de demostrar que puedo recuperar un servicio sin depender de la memoria o de comandos improvisados.
