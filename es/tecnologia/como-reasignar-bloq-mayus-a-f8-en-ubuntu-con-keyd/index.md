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
Tags: Ubuntu, Linux, Wayland, claved, Productividad

---

Caps Lock ya no desempeñaba un papel relevante en mi flujo de trabajo y seguía siendo activado accidentalmente de vez en cuando. **F8** La solución era simple: hacer que cualquier presión física de Caps Lock fuera interpretada por el sistema como F8.

<figure class="editorial-photo">
  <img src="/assets/images/remapeando-caps-lock-para-f8-no-ubuntu/caps-lock.webp" alt="Un dedo presiona una tecla en el lado izquierdo de un teclado." width="862" height="1150" loading="lazy" decoding="async">
  <figcaption>La tecla de bloqueo de mayúsculas en un teclado mecánico. Arlo Barnes / <a href="https://commons.wikimedia.org/wiki/File:Depressing_caps_lock.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Este post registra la configuración que apliqué y validé en un **Dell Inspiron 15 3535**, Con **Ubuntu 26.04**, **GNOME**, **Wayland** y el [`keyd`](https://github.com/rvaiya/keyd) `2.5.0-5` paquete.

## ¿Por qué usar Keyd?

El remapping debe funcionar en todo el sistema, no solo en una aplicación o dentro de la sesión gráfica. `keyd` opera en el nivel de dispositivo de entrada, antes de GNOME, Wayland y aplicaciones. Por lo tanto, la misma regla se aplica en terminales, navegadores, aplicaciones gráficas y otras sesiones.

Soluciones tradicionales como `xmodmap` dependen de X11 y no son adecuados para una sesión moderna basada en Wayland. `gsettings` le permiten deshabilitar o cambiar algunos comportamientos predefinidos de bloqueo de mayúsculas, pero no ofrecen una reasignación arbitraria a F8 tan directamente.

## Instalación de keyd

En Ubuntu, la instalación se realiza a través del gestor de paquetes:

```bash
sudo apt update
sudo apt install keyd
```

## Crear el remap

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

Hay una particularidad en la versión empaquetada por Ubuntu. El servicio todavía se llama `keyd.service`, pero el ejecutable administrativo se instala como `keyd.rvaiya`, No sólo `keyd` como aparece en parte de la documentación del proyecto anterior.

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

Luego, simplemente presione la tecla Caps Lock física en una aplicación que use F8. En mi caso, el evento producido fue la tecla F8, tanto en aplicaciones gráficas como en el terminal.

Cuando necesite investigar el evento de entrada en detalle, la `keyd` ofrece un monitor:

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

### GNOME retoca y `gsettings`

Estas opciones son útiles para desactivar Caps Lock o modificar comportamientos predefinidos, pero no son la alternativa más directa a convertir la clave a F8.

### Reasignación de entrada

Input Remapper tiene una interfaz gráfica y soporte Wayland. Aún así, para una sola regla permanente, agrega más componentes y configuración de lo necesario. El archivo declarativo `keyd` resuelve el caso con solo unas pocas líneas.

## ¿Qué cambios en el uso diario?

El resultado es un pequeño cambio, pero con un efecto global:

- el bloqueo de tapas original ya no está disponible;
- cualquier teclado conectado se ve afectado por la regla;
- el servicio se inicia automáticamente durante el arranque;
- reasignación funciona en Wayland y fuera de la sesión de gráficos;
- la configuración sigue siendo pequeña, declarativa y verificable;
- no hay dependencia de las extensiones de GNOME o scripts de inicio de sesión.

Esta cobertura es precisamente la principal ventaja de `keyd`, pero también requiere atención: si otro teclado necesita mantener el comportamiento original de Caps Lock, el identificador `*` debe reemplazarse con reglas específicas para los dispositivos deseados.

## Revertir el cambio

Para desactivar temporalmente el remapeo y evitar que el servicio se inicie automáticamente:

```bash
sudo systemctl disable --now keyd
```

Para eliminar solo la configuración y reiniciar el servicio:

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

`keyd` solucionado el problema sin depender del servidor de gráficos. Después de la activación, el **Tapas Lock** la llave física comenzó a producir permanentemente el evento correspondiente a la **F8** en Ubuntu.

Para este tipo de ajuste, una pequeña configuración en el nivel correcto de la pila de entrada termina siendo más confiable que una solución vinculada al entorno de escritorio. Y en este caso, también convirtió una tecla casi inútil en un atajo que realmente uso.
