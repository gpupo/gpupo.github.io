# Por qué sigo usando Thunderbird en 2026 y por qué lo instalé sin Snap

Published: 2026-08-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/por-que-sigo-usando-thunderbird-en-2026-y-por-que-lo-instale-sin-snap/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/thunderbird-sem-snap-ubuntu-2026/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Thunderbird, Ubuntu, Linux, Correo electrónico, Software libre

---

Cuando publiqué la captura de correo electrónico de Marvin sobre una actualización de mi homelab, mi amigo Eduardo no comentó sobre Langfuse, Nomad o la copia de seguridad restaurada. Se dio cuenta del programa en el que estaba abierto el mensaje y me preguntó, irónicamente, por qué todavía estaba usando Thunderbird en 2026.

Para él, un cliente de correo electrónico instalado en su ordenador ya no era de uso diario. Para mí, la pregunta produjo una memoria inmediata: En 1999, ayudé a la gente a configurar cuentas de Outlook Express. Servidor entrante, servidor saliente, nombre de usuario, contraseña y, cuando algo no funcionaba, la certeza de que el problema podría estar en cualquiera de estos pasos.

<figure class="editorial-photo">
  <img src="/assets/images/langfuse-upgrade-4-4-0-email.png" alt="Correo electrónico de Marvin abierto en Thunderbird" width="764" height="578" loading="lazy" decoding="async">
  <figcaption>Captura de pantalla del correo electrónico de Marvin sobre la actualización Langfuse 4.4.0 en Thunderbird.</figcaption>
</figure>

Fue esta captura la que llamó la atención de Eduardo. La interfaz puede sugerir un viejo hábito, pero mi uso es actual: hoy mantengo **5 cuentas de correo electrónico** en Thunderbird, incluyendo uno vinculado a homelab. Funcionan bien y permanecen en el mismo entorno, sin obligarme a tratar a cada proveedor como una aplicación o pestaña diferente.

Lo que ha cambiado desde 1999 no es solo el programa. En aquel entonces, configurar un cliente era casi una condición para usar el correo electrónico. En 2026, es una opción. Sigo haciendo esta elección porque aborda mejor el conjunto de cuentas que realmente tengo.

## Un cliente de correo electrónico parece viejo hasta que aparece la quinta cuenta

Para aquellos que trabajan con una sola cuenta dentro de un ecosistema bien integrado, el webmail puede ser suficiente. Esta es una situación diferente a la mía.

Las cinco cuentas representan diferentes contextos. La cuenta homelab, por ejemplo, recibe comunicaciones operativas como el informe Marvin. Otras cuentas sirven para relaciones personales y profesionales. Thunderbird no elimina esta separación, pero permite cruzarla sin cambiar aplicaciones, sesiones o modelos de navegación.

Las cinco cuentas se configuran, se usan diariamente y no me dan ninguna razón práctica para abandonar al cliente.

También hay una curiosa inversión en la pregunta de Eduardo. Thunderbird parece anticuado porque mantiene visible la idea de que el correo electrónico es un protocolo al que puede acceder un cliente elegido por el usuario. Muchos servicios actuales intentan hacer que la aplicación parezca inseparable de la cuenta. En mi caso, la posibilidad de reunir diferentes proveedores sigue siendo una ventaja.

## “No Snap” es una decisión de instalación, no una cruzada

Mi Ubuntu ofrece Thunderbird a través de la ruta Snap. Más precisamente, en Ubuntu 26.04 el `thunderbird` El paquete disponible a través de APT es un paquete de transición que instala Snap, como se muestra en el [catálogo oficial de paquetes Ubuntu](https://packages.ubuntu.com/search?keywords=thunderbird&searchon=names&suite=resolute).

Quería otro borde para esta instalación:

- utilizar la versión oficial de Thunderbird;
- mantener los archivos de la aplicación dentro de mi directorio de usuario;
- no agregue una instalación global a `/opt` o `/usr`;
- no introducir otro formato de paquete en este caso;
- utilizar la interfaz en inglés americano;
- puede eliminar o reemplazar el programa sin cambiar los paquetes del sistema.

Estos requisitos me llevaron al archivo oficial distribuido por Mozilla y a una instalación local en `~/.local`.

Mozilla documenta más de una ruta a Linux. En Debian y Ubuntu, la recomendación actual es utilizar el repositorio DEB mantenido por Mozilla. La documentación también describe la instalación manual dentro de la cuenta de usuario, incluso para aquellos que prefieren mantener el programa fuera de los directorios globales. Esta segunda alternativa corresponde mejor a los límites que establecí para esta máquina. Las opciones y procedimientos actuales están en la guía oficial [Instalar Thunderbird en Linux](https://support.mozilla.org/en-US/kb/installing-thunderbird-linux).

Las alternativas no son equivalentes; cada una transfiere responsabilidades a un lugar diferente:

| Método | Lo que simplifica | ¿Qué requiere de mí? |
| --- | --- | --- |
| Ubuntu Snap | integración y actualización a través del ecosistema Snap | aceptar el modelo de Snap runtime y embalaje |
| Mozilla DEB Repository | instalación y actualización por APT | añadir y confiar en un repositorio externo a Ubuntu |
| Flatpak | distribución independiente de la versión Ubuntu | también mantener el tiempo de ejecución y los permisos de Flatpak |
| Archivo oficial del usuario | control de ubicación, canal e idioma | integrar la aplicación y supervisar sus actualizaciones |

Para la mayoría de las personas, una opción administrada por el sistema de paquetes tiende a requerir menos mantenimiento. La instalación local no es un atajo para evitar la responsabilidad; me transfiere esa responsabilidad.

## La instalación que utilizo

Registré esta decisión el 29 de julio de 2026. El programa está ubicado en:

```text
~/.local/opt/thunderbird
```

El comando disponible en mi `PATH` es un enlace simbólico:

```text
~/.local/bin/thunderbird
  → ~/.local/opt/thunderbird/thunderbird
```

Antes de la instalación, cerré Thunderbird. Para repetir el procedimiento, es prudente mantener también una copia de seguridad actual del perfil: los comandos a continuación reemplazan la aplicación, no protegen los datos de la cuenta. A continuación, descargué la versión de Linux de 64 bits, en inglés americano, a través del redirector oficial de Mozilla:

```bash
download_dir="$(mktemp -d)"
thunderbird_archive="$download_dir/thunderbird.tar.xz"

curl --fail --location \
  "https://download.mozilla.org/?product=thunderbird-latest-SSL&os=linux64&lang=en-US" \
  --output "$thunderbird_archive"

tar --extract \
  --file "$thunderbird_archive" \
  --directory "$download_dir"

mkdir -p \
  "$HOME/.local/opt" \
  "$HOME/.local/bin" \
  "$HOME/.local/share/applications"
```

Como ya había una instalación en el destino, moví el directorio anterior en lugar de eliminarlo inmediatamente. El sufijo de fecha le permite confirmar la nueva versión antes de descartar la anterior:

```bash
previous_install="$HOME/.local/opt/thunderbird.previous-$(date +%Y%m%d-%H%M%S)"

if [ -e "$HOME/.local/opt/thunderbird" ]; then
  mv "$HOME/.local/opt/thunderbird" "$previous_install"
fi

mv "$download_dir/thunderbird" "$HOME/.local/opt/thunderbird"

ln -sfn \
  "$HOME/.local/opt/thunderbird/thunderbird" \
  "$HOME/.local/bin/thunderbird"
```

Esta precaución solo protege los archivos de la instalación anterior. No reemplaza una copia de seguridad de perfil.

## Integración con el escritorio

Una carpeta extraída no crea la integración esperada en GNOME por sí sola. Para que Thunderbird aparezca en el menú y pueda manejar enlaces `mailto:`, creé `~/.local/share/applications/thunderbird-local.desktop`:

```bash
cat > "$HOME/.local/share/applications/thunderbird-local.desktop" <<EOF
[Desktop Entry]
Name=Thunderbird
Comment=Email and calendar client
Exec=$HOME/.local/opt/thunderbird/thunderbird %u
Icon=$HOME/.local/opt/thunderbird/chrome/icons/default/default128.png
Terminal=false
Type=Application
Categories=Network;Email;
MimeType=x-scheme-handler/mailto;
StartupNotify=true
StartupWMClass=thunderbird
EOF

update-desktop-database \
  "$HOME/.local/share/applications" 2>/dev/null || true
```

Después de eso, confirmé el lanzamiento a través del menú del sistema y el funcionamiento de las cinco cuentas. El resultado observado fue una instalación restringida al usuario, con la versión oficial y la interfaz `en-US`, sin depender de Snap.

En el momento de revisar este artículo, el 10 de agosto de 2026, el archivo de instalación `application.ini` registró Thunderbird `153.0.1`, con compilación `20260728090639`. Estos números identifican el resultado observado; No son una recomendación para fijar esta versión después de que haya una actualización.

## El programa y el perfil no son lo mismo

Thunderbird mantiene los datos de usuario en un perfil separado de los archivos de la aplicación. Mozilla también utiliza esta separación en su procedimiento para mover datos entre equipos: el programa se puede reinstalar mientras los mensajes, la configuración y otros datos permanecen en el directorio del perfil. El procedimiento y sus condiciones se documentan en [Mover datos de Thunderbird a un nuevo ordenador](https://support.mozilla.org/en-US/kb/moving-thunderbird-data-to-a-new-computer).

Esta arquitectura hace que la instalación en `~/.local/opt` sea más fácil de reemplazar, pero no hace que los datos sean invulnerables. Un cambio de versión puede convertir estructuras de perfil, extensiones pueden perder compatibilidad y un error de copia sigue siendo un error de copia. Antes de cambiar de canal, migrar la instalación o realizar una actualización importante, el perfil aún necesita ser respaldado.

## ¿Qué pasa con las actualizaciones?

Este es el principal coste de mi elección. Ubuntu no administra esta copia y una `apt upgrade` no lo sustituye.

De acuerdo con la documentación de Thunderbird, las instalaciones manuales comprueban si hay actualizaciones por defecto y pueden aplicarlas desde el propio programa. La recomendación del proyecto es mantener este mecanismo habilitado para recibir correcciones de seguridad. La configuración está en **Configuración → General → Actualizaciones de Thunderbird**, Como se describe en el [Administración de actualizaciones de Thunderbird](https://support.mozilla.org/en-US/kb/managing-thunderbird-updates) guía.

Si la actualización interna falla, el procedimiento de reserva es descargar una nueva copia y reemplazar el directorio de la aplicación, conservando una versión anterior hasta la validación. Esta ruta es más trabajo que dejar todo a un administrador de paquetes. Acepté este coste cuando elegí mantener la instalación dentro de mi cuenta.

Puedo usar cinco cuentas en Thunderbird y mantener una instalación oficial, local y reversible sin Snap. Ese es el resultado que necesitaba dentro de las condiciones que elegí.

## De Outlook Express a correo electrónico de Marvin

En 1999, ayudar a alguien con Outlook Express significaba hacer que el correo electrónico fuera accesible en un ordenador. En 2026, nadie necesita instalar Thunderbird para abrir una bandeja de entrada. El correo web y las aplicaciones móviles resolvieron esto hace mucho tiempo.

Aún así, tener opciones sigue siendo valioso. Eduardo encontró el Thunderbird extraño porque ya no es parte de su vida diaria. Sigo usándolo porque es parte de mí: hay cinco cuentas, proveedores y contextos diferentes combinados en un cliente que funciona bien.

La captura de correo electrónico de Marvin terminó mostrando dos historias. La más obvia era sobre cómo opero mi homelab. El otro estaba en el encuadre del mensaje: Después de más de dos décadas, todavía prefiero mis cuentas de correo electrónico para adaptarme a mi cliente elegido, en lugar de al revés.
