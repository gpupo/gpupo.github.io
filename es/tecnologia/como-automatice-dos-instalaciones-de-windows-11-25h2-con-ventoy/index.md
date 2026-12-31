# Cómo automaticé dos instalaciones de Windows 11 25H2 con Ventoy

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-automatice-dos-instalaciones-de-windows-11-25h2-con-ventoy/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/windows-11-25h2-automatizado-com-ventoy/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Ventanas, Ventoy, Automatización, Hardware, Instalación

---

Necesitaba preparar dos instalaciones de Windows 11 25H2 para el mismo pendrive: una en portugués brasileño, con un teclado ABNT2, y otra en inglés de Estados Unidos, con un teclado estadounidense.

También quería reducir las decisiones tomadas durante la instalación. El equipo solo debía crear un usuario local, aplicar el idioma y la región correctos, configurar el teclado y evitar el paso obligatorio de crear una cuenta de Microsoft. El objetivo no era crear un ISO personalizado para la distribución. Estaba haciendo una instalación repetible que probablemente tendría que rehacer.

La solución final utilizó las imágenes oficiales intactas, Ventoy y dos archivos `autounattend.xml` seleccionados automáticamente de acuerdo con la ISO elegida.

## El problema no era solo quemar un ISO

Escribir una imagen en el pendrive es sencillo, el trabajo comienza cuando hay dos variantes y cada una necesita una configuración diferente.

Quería que la elección ISO también determinara:

- el idioma de instalación;
- el diseño del teclado;
- la región del sistema;
- el usuario local creado en el primer inicio;
- pasos de instalación automática.

Hacer esto manualmente con cada instalación aumentaría la posibilidad de elegir el XML incorrecto u olvidar un paso.Incrustar el XML directamente en cada ISO parecía una forma de completar el artefacto, pero creó otro problema: tendría que reconstruir y validar los medios de instalación que ya funcionaban.

## El intento con `xorriso` no preservó la imagen

Mi primer intento fue crear nuevas ISO con el archivo de instalación automatizado incorporado utilizando `xorriso`.

El proceso falló porque las imágenes oficiales de Windows 11 25H2 usan marcos de arranque El Torito que no se conservaron correctamente en la reconstrucción. El ISO resultante ya no era un artefacto confiable para arrancar.

Este error cambió la decisión, en lugar de insistir en modificar la ISO, empecé a separar los medios originales de la configuración que los acompañaba.

## La decisión: mantener la ISO oficial y trasladar la automatización a Ventoy

Ventoy ya era responsable del menú de arranque del USB stick. El plugin `auto_install` le permitió asociar cada ISO con un archivo de respuesta sin cambiar el contenido original de la imagen.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Ventoy-1.0.png">
    <img src="/assets/images/referencias-wikipedia/ventoy-menu.png" alt="Menú Ventay 1.0.54 con una lista de imágenes ISO y una de ellas seleccionada para el arranque." width="1024" height="768" loading="lazy" decoding="async">
  </a>
  <figcaption>Menú del historial de Ventoy 1.0.54, 2021. La captura ilustra la selección de ISOs; no muestra la memoria USB ni las imágenes de Windows 11 utilizadas en este informe. Autor: Fedkad. <a href="https://commons.wikimedia.org/wiki/File:Ventoy-1.0.png">Wikimedia Commons</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPLv3</a>. Copia optimizada.</figcaption>
</figure>

La configuración se dividió en tres partes:

1. las ISO oficiales, mantenidas sin cambios;
2. un `ventoy.json`, que hace la asociación entre la imagen y la plantilla;
3. dos archivos `autounattend.xml`, uno para cada idioma y teclado.

Esta separación hizo que el experimento fuera más fácil de entender y revertir. Si una configuración estaba mal, podría arreglar el XML sin reconstruir la ISO.

## La estructura del pendrive

La estructura final se veía así:

```text
Ventoy/
├── ISO/
│   └── Windows/
│       ├── Win11_25H2_BrazilianPortuguese_x64_v2.iso
│       └── Win11_25H2_English_x64_v2.iso
└── ventoy/
    ├── ventoy.json
    └── scripts/
        ├── autounattend-25H2-en-US-Admin.xml
        └── autounattend-25H2-pt-BR-Admin.xml
```

El mapa fue explícito:

| Imagen seleccionada | Archivo de respuesta |
| --- | --- |
| Windows 11 25H2 en Portugués | `autounattend-25H2-pt-BR-Admin.xml` |
| Windows 11 25H2 en español | `autounattend-25H2-en-US-Admin.xml` |

[ `ventoy.json`](https://www.ventoy.net/es/plugin_autoinstall.html) contenía ambas asociaciones:

```json
{
  "auto_install": [
    {
      "image": "/ISO/Windows/Win11_25H2_BrazilianPortuguese_x64_v2.iso",
      "template": "/ventoy/scripts/autounattend-25H2-pt-BR-Admin.xml",
      "autosel": 1
    },
    {
      "image": "/ISO/Windows/Win11_25H2_English_x64_v2.iso",
      "template": "/ventoy/scripts/autounattend-25H2-en-US-Admin.xml",
      "autosel": 1
    }
  ]
}
```

Al seleccionar una imagen en el menú de Ventoy, el instalador aplicó el archivo correspondiente.

## Lo que se ha automatizado

Los archivos `autounattend.xml` se han ajustado para el contexto de esta máquina:

- crear solo el usuario local `Admin`;
- eliminar el usuario que estaba en la configuración anterior;
- hacer el primer inicio de sesión automáticamente;
- aplicar el idioma y la región;
- elegir ABNT2 para la instalación en portugués;
- elija el teclado de los E.E.U.U. para la instalación inglesa;
- evitar la creación obligatoria de una cuenta Microsoft durante este flujo.

El objetivo era automatizar la ruta inicial, no convertir XML en una política universal para cualquier ordenador. El nombre de usuario, el idioma, los controladores y los pasos del instalador dependen de la versión de la máquina y los medios.

> [!advertencia] Configuración de laboratorio
> La instalación utilizaba una credencial inicial simple para permitir el primer acceso. En una máquina de uso real, reemplazaría esta credencial inmediatamente, eliminaría el inicio de sesión automático y evitaría dejar una contraseña reutilizable dentro del XML o en la memoria USB.

## Lo que he validado antes de quitar el pendrive

La validación se realizó en dos etapas.

Primero, comprobé que Ventoy mostraba ambas imágenes y que cada selección apuntaba al XML esperado. Luego corrí las instalaciones y confirmé el idioma, el teclado, el usuario local y el primer inicio de sesión.

Antes de quitar el pendrive, corrí:

```bash
sync
```

El comando fuerza la escritura de los datos que aún se mantienen en la caché. En los medios utilizados para reinstalar sistemas, este último paso es pequeño, pero evita eliminar el dispositivo antes de que el sistema haya terminado de escribir archivos.

## Lo que esta experiencia enseñó

La primera lección fue evitar editar artefactos complejos cuando hay una capa de configuración externa. La ISO oficial ya llevaba una estructura de arranque válida. Modificarla aumentaba el riesgo sin resolver un problema que el Ventoy podía abordar desde el exterior.

El segundo fue separar el contenido del comportamiento:

- la ISO contiene el instalador;
- Ventoy elige la imagen;
- `ventoy.json` define la asociación;
- `autounattend.xml` describe las decisiones de instalación.

Esta división también facilita el diagnóstico. Si el arranque falla, miro la ISO o la Ventoy. Si el instalador elige el idioma o el teclado incorrectos, miro el XML. Si el archivo aplicado no es lo que esperaba, miro la asignación.

Por último, la automatización de la instalación no elimina las decisiones de seguridad, sino que facilita la repetición. Una cuenta local, un inicio de sesión automático y una credencial inicial pueden ser útiles en un entorno de prueba, pero deben eliminarse o reemplazarse antes de entregar la máquina para el uso diario.

## ¿Qué haríamos en una próxima versión?

Añadiría tres comprobaciones al proceso:

1. calcular y registrar el hash de los ISO antes de copiarlos;
2. mantener una copia versionada de los XML y `ventoy.json` fuera del pendrive;
3. Pruebe cada combinación de lenguaje, teclado y hardware en una máquina limpia antes de usar los medios en producción.

También documentaría qué pasos son específicos de Windows 11 25H2. Los archivos de respuesta dependen de la versión de medios y pueden requerir revisión cuando cambie el instalador.

## Conclusión

El resultado fue un pendrive con dos instalaciones automatizadas de Windows 11 25H2, sin reconstruir los ISO oficiales. La parte más importante no fue comandar Ventoy, sino la decisión de mantener cada responsabilidad en el lugar correcto.

Cuando el medio original ya funciona, empezaría a buscar una manera de acoplar la automatización al proceso de arranque. Solo modificaría el ISO después de confirmar que la capa externa no se ajusta a la carcasa.
