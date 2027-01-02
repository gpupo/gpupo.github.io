# Cómo reasignar Bloq Mayús a F8 en Ubuntu con keyd

Published: 2026-08-03
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-reasignar-bloq-mayus-a-f8-en-ubuntu-con-keyd/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/remapeando-caps-lock-para-f8-no-ubuntu/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Ubuntu, Linux, Wayland, keyd, Productividad

---

Apenas usaba Bloq Mayús y de vez en cuando la pulsaba sin querer. En cambio, uso **F8** a menudo. Decidí que el sistema interpretara cada pulsación de Bloq Mayús como si hubiera pulsado F8.

<figure class="editorial-photo">
  <img src="/assets/images/remapeando-caps-lock-para-f8-no-ubuntu/caps-lock.webp" alt="Un dedo presiona una tecla en el lado izquierdo de un teclado." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>La tecla de bloqueo de mayúsculas en un teclado mecánico. Arlo Barnes / <a href="https://commons.wikimedia.org/wiki/File:Depressing_caps_lock.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Probé esta configuración en un **Dell Inspiron 15 3535** con **Ubuntu 26.04**, **GNOME**, **Wayland** y la versión `2.5.0-5` del paquete [`keyd`](https://github.com/rvaiya/keyd).

## Por qué elegí keyd

La reasignación debía funcionar en todo el sistema, no solo en una aplicación o dentro de la sesión gráfica. `keyd` opera en el nivel de dispositivo de entrada, antes de GNOME, Wayland y aplicaciones. Por lo tanto, la misma regla se aplica en terminales, navegadores, aplicaciones gráficas y otras sesiones.

Descarté `xmodmap` porque depende de X11. GNOME Tweaks y `gsettings` permiten desactivar Bloq Mayús o cambiar algunos comportamientos predefinidos, pero asignarle F8 no es tan sencillo.

## Instalación de keyd

En Ubuntu, la instalación se realiza a través del gestor de paquetes:

```bash
sudo apt update
sudo apt install keyd
```

## Configurar la reasignación
{:#crear-el-remap}

El archivo de configuración utilizado por el servicio es `/etc/keyd/default.conf`:

```bash
sudoedit /etc/keyd/default.conf
```

Su contenido es:

```ini
[ids]
*

[main]
capslock = f8
```

El identificador `*` hace que la configuración se aplique a todos los teclados reconocidos por el servicio, por lo que la regla no se limita al teclado interno del portátil: también se aplica a los teclados externos conectados al ordenador.

## Activar el servicio

Para habilitar el servicio al arrancar e iniciarlo inmediatamente:

```bash
sudo systemctl enable --now keyd
```

Hay una particularidad en la versión empaquetada por Ubuntu. El servicio todavía se llama `keyd.service`, pero el ejecutable administrativo se instala como `keyd.rvaiya`. En parte de la documentación original aparece simplemente como `keyd`.

Después de cambiar el archivo, vuelvo a cargar la configuración con:

```bash
sudo keyd.rvaiya reload
```

## Validar el resultado

El estado del servicio puede ser consultado con:

```bash
systemctl is-active keyd
```

El resultado esperado es:

```text
active
```

Pulsa Bloq Mayús en una aplicación que utilice F8. En mi caso, recibí el evento de F8 tanto en las aplicaciones gráficas como en el terminal.

Para examinar el evento de entrada en detalle, `keyd` ofrece un monitor:

```bash
sudo keyd.rvaiya monitor
```

Los registros de servicio están disponibles en el diario de systemd:

```bash
sudo journalctl -u keyd -n 30 --no-pager
```

## Alternativas consideradas

### `xmodmap`

No he adoptado `xmodmap` porque depende de X11. En una sesión de Wayland, puede que el remapeo no funcione o puede estar restringido a componentes específicos.

### GNOME Tweaks y `gsettings`
{:#gnome-retoca-y-gsettings}

Estas opciones son útiles para desactivar Bloq Mayús o modificar comportamientos predefinidos, pero no son la alternativa más directa para reasignar la tecla a F8.

### Input Remapper
{: id="reasignación-de-entrada"}

Input Remapper tiene una interfaz gráfica y es compatible con Wayland. Aun así, para una sola regla permanente, agrega más componentes y configuración de lo necesario. El archivo declarativo `keyd` resuelve el caso con solo unas pocas líneas.

## ¿Qué cambia en el uso diario?
{: id="qué-cambios-en-el-uso-diario"}

El resultado es un pequeño cambio, pero con un efecto global:

- la función original de Bloq Mayús ya no está disponible;
- cualquier teclado conectado se ve afectado por la regla;
- el servicio se inicia automáticamente durante el arranque;
- la reasignación funciona en Wayland y fuera de la sesión gráfica;
- la configuración sigue siendo pequeña, declarativa y fácil de mantener bajo control de versiones;
- no hay dependencia de las extensiones de GNOME o scripts de inicio de sesión.

Esta cobertura es precisamente la principal ventaja de `keyd`, pero también requiere atención: si otro teclado necesita mantener el comportamiento original de Bloq Mayús, el identificador `*` debe reemplazarse con reglas específicas para los dispositivos deseados.

## Revertir el cambio

Para desactivar temporalmente el remapeo y evitar que el servicio se inicie automáticamente:

```bash
sudo systemctl disable --now keyd
```

El siguiente comando elimina el archivo entero. Si hay otras reglas en `/etc/keyd/default.conf`, borra solo la línea de Bloq Mayús en el editor y vuelve a cargar la configuración. Si esta es la única regla, puedes eliminar el archivo y reiniciar el servicio.

```bash
sudo rm -f /etc/keyd/default.conf
sudo systemctl restart keyd
```

Para eliminar completamente el paquete:

```bash
sudo systemctl disable --now keyd
sudo apt remove keyd
```

## Resultado

Desde que activé `keyd`, cada pulsación de **Bloq Mayús** genera el evento de **F8** en Ubuntu sin depender del servidor gráfico.

Ahora tengo una segunda tecla F8 donde antes pulsaba Bloq Mayús por accidente.
