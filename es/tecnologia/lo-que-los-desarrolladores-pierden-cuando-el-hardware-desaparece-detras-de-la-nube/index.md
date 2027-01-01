# Lo que los desarrolladores pierden cuando el hardware desaparece detrás de la nube

Published: 2024-04-30
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/lo-que-los-desarrolladores-pierden-cuando-el-hardware-desaparece-detras-de-la-nube/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/hardware-para-desenvolvedores-na-era-da-nuvem/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-07
Tags: Infraestructura, Nube, Hardware, Arquitectura

---

Cuando empecé a usar Linux, para configurar bien un equipo tenía que conocer sus componentes. Necesitaba entender cómo funcionaban la memoria, los discos y las controladoras, y cuáles eran los límites de la máquina.

Hoy puedo crear un servidor con un comando o una llamada a una API. Eso me ahorra trabajo y me permite probar ideas enseguida. También oculta algunas decisiones que sigo teniendo que tomar.

## La nube sigue siendo hardware

La nube centraliza los recursos y ofrece abstracciones sobre los servidores, la red, el almacenamiento y la virtualización. Dejo de administrar cada componente, pero me corresponde elegir el servicio, pagarlo y entender sus límites.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">
    <img src="/assets/images/referencias-wikipedia/data-center.jpg" alt="Servidores y un técnico en el centro de datos del Observatorio Gemini Sur, vistos con una lente ojo de pez a través de una cuadrícula." width="1100" height="1100" loading="lazy" decoding="async">
  </a>
  <figcaption>Centro de datos del Observatorio Gemini Sur, en Chile, fotografiado con un objetivo de ojo de pez. La foto ilustra la infraestructura física de los servicios informáticos. Muestra las instalaciones del observatorio, ajenas al laboratorio doméstico del autor. Foto de International Gemini Observatory/NOIRLab/NSF/AURA/Manuel Paredes. <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>. Copia optimizada.</figcaption>
</figure>

Si una aplicación necesita más memoria, la consola puede ofrecerme una instancia mayor. Aun así, tengo que valorar el coste de la memoria, el ancho de banda, la latencia, la E/S, el uso compartido de recursos y los fallos de hardware.

Ignorar estos factores es a menudo cómodo hasta la primera factura inesperada o interrupción causada por un recurso compartido.

## Preguntas antes de elegir la plataforma

Antes de llevar un sistema a la nube, me haría estas preguntas.

- ¿La carga es estable o tiene picos imprevisibles?
- ¿Dónde está el cuello de botella? ¿En la CPU, la memoria, la red o el almacenamiento?
- ¿Cuánto cuesta sacar los datos de la plataforma?
- ¿Qué latencia tolera la aplicación?
- ¿Qué sucede si una zona o proveedor no está disponible?
- ¿Cómo migraríamos la aplicación y los datos si dejáramos el servicio?
- ¿Sabe el equipo administrar la opción elegida?

Entre la nube y un centro de datos propio hay otras posibilidades. Según el uso, consideraría servidores dedicados, alojamiento de equipos propios en un centro de datos externo (colocation), un laboratorio local o una arquitectura híbrida.

## Volver a lo básico

Para entender qué se gana y qué se pierde con cada opción, no hace falta que todos los desarrolladores monten un servidor. Una prueba sencilla en un equipo antiguo puede enseñar más sobre memoria, discos y redes que recorrer las pantallas de una consola.

Conocer la capa física ayuda a interpretar las métricas de la capa de aplicación y también ayuda a cuestionar una opción aparentemente conveniente cuando el coste, la latencia o la capacidad de recuperación no coinciden con el diseño.

Incluso cuando no controlamos el hardware, vale la pena saber en qué plataforma se ejecutará el próximo sistema. La nube simplifica el acceso. No simplifica automáticamente la decisión.
