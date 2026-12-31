# Bases de Obsidian para organizar notas y trabajar con agentes de IA

Published: 2026-11-24
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/bases-de-obsidian-para-organizar-notas-y-trabajar-con-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/bases-obsidian-organizar-notas-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Obsidian, Gestión del conocimiento, Inteligencia artificial

---

Tengo una colección de software de música que he adquirido a lo largo de los años. Algunos venían con equipo, otros se ofrecían sin costo, pero requerían registrar la compra para obtener una licencia.

<figure class="editorial-photo">
  <img src="/assets/images/bases-obsidian-organizar-notas-agentes-ia/card-catalog.webp" alt="Bancos de cajones de madera bordean ambos lados de un pasillo iluminado." width="1150" height="1150" loading="lazy" decoding="async">
  <figcaption>Catálogo de tarjetas de la Universidad de Yale. Atribuido a Ragesoss / <a href="https://commons.wikimedia.org/wiki/File:Yale_card_catalog.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Yale_card_catalog.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Guardaba esta información en una hoja de cálculo. Con el tiempo, mi dificultad se convirtió en recordar para qué era cada software. El nombre solo no siempre ayudó.

Después de empezar a trabajar con agentes de IA, les pedí que organizaran esta colección en archivos individuales. Cada software ahora tiene su propia nota. Las Bases de Obsidian me dieron una forma de consultar el conjunto: ver los registros, filtrar categorías y abrir el archivo cuando necesito los detalles.

Este arreglo me interesa porque combina una vista organizada de la colección con archivos que puedo leer, revisar y entregar a un agente.

## Una línea en la tabla y una nota completa

[Bases es una característica nativa de Obsidian](https://obsidian.md/help/bases) que permite crear vistas sobre archivos y sus propiedades. En una vista de tabla, cada fila representa un archivo y las columnas muestran propiedades.

Puedo ver una lista de software, encontrar lo que estoy buscando y abrir la nota correspondiente. En el formulario, tengo espacio para la descripción, referencias y observaciones que serían incómodas en una celda.

En mi colección, también pedí miniaturas para ayudar con la identificación visual. Organicé columnas de categoría y mostré, durante una clase, cómo podía buscar software de reverberación.

La tabla resuelve la consulta establecida. La nota le permite profundizar en un registro específico.

## Dónde están los datos

Nota: los datos permanecen en los archivos Markdown y sus propiedades. [Configuración de base](https://obsidian.md/help/bases/syntax)  — como visualizaciones, filtros y fórmulas — puede estar en un archivo con la extensión `.base`.

Esta separación es importante para entender cómo funciona. La base define cómo presentar y consultar los registros; cada registro conserva su contenido.

Una nota de software podría comenzar así, en un ejemplo ficticio:

```markdown
---
tipo: software
fabricante: Fabricante Exemplo
categoria:
  - reverb
situacao: adquirido
---

# Reverb Exemplo

## Para que serve

Reverberação para uso em produção musical.

## Referências

Links para documentação e informações de instalação.

## Observações

Anotações de uso e avaliação.
```

Las propiedades de encabezado le permiten organizar la consulta. El cuerpo de la nota contiene explicaciones y observaciones más extensas.

Si quiero filtrar por categoría, necesito registrarlo como una propiedad. Escribir “este software es una reverb” en un párrafo no es equivalente a rellenar el campo utilizado por el filtro.

## Los mismos registros pueden responder a diferentes preguntas

Una base puede tener [varias vistas](https://obsidian.md/help/bases/views), cada una con su propia configuración de pantalla, pedidos y filtros.

Para un catálogo de software, podría organizar consultas como estas:

| Ver | Pregunta que quiero responder |
| - | - |
| Todo el software | ¿Qué he registrado? |
| Reverb | ¿Qué registros se clasifican como reverb? |
| Por fabricante | ¿Qué software tengo de un fabricante en particular? |
| Inscripción incompleta | ¿Qué tarjetas están todavía sin categorizar? |

Estas vistas consultan los mismos registros. No necesito guardar una copia del archivo para cada forma de navegar por la colección.

La elección de propiedades comienza con las preguntas que quiero hacer. Si la información necesita servir como filtro, vale la pena definir cómo se completará.

## El agente organiza los archivos y yo reviso el conjunto

Un agente con acceso autorizado a archivos puede ayudar a crear archivos, rellenar propiedades y organizar contenido disperso. Para que esto funcione bien, necesito definir el patrón de registro.

En clase, usamos un registro ficticio de miembros de una celda de la iglesia. Primero, pedí un formulario para cada persona. Luego, solicité una base para consultar el conjunto.

El ejemplo hizo visible una posibilidad práctica: recibir información en un texto y distribuirla entre los registros correspondientes. El agente podría ayudar con este relleno, mientras que yo usaría Obsidian para verificar el resultado.

Hay una diferencia entre explicar cómo completar un registro y actualizar realmente sus archivos. Este flujo permite que el agente realice la actualización y deje una entrega que puedo inspeccionar.

Para iniciar un catálogo de software, una guía podría ser:

> Cree una nota de Markdown para cada software a partir del material proporcionado. Utilice las propiedades de tipo, fabricante, categoría y situación. Preservar referencias y registrar información incierta como problemas pendientes. No invente datos faltantes. Cree una base con una tabla de registros y una vista para registros sin categorizar.

Luego, abriría la Base para revisar la organización y consultar las notas para verificar los detalles.

## La consistencia debe entrar en la instrucción

Si cada listado usa un nombre diferente para la misma propiedad, la consulta se vuelve difícil de mantener. `categoria`, `categorias` y `tipo_de_efeito` podrían terminar representando la misma cosa en diferentes registros.

Por lo tanto, trato de definir unos pocos campos, con nombres estables y ejemplos de relleno.

También necesito separar la ausencia de información de una conclusión. Un campo vacío puede indicar que aún no he investigado esos datos. El agente no debe completar una categoría solo para completar la tabla.

La visualización le ayuda a localizar huecos. La verificación depende de volver al registro y las fuentes.

En el caso de los registros de personas, también considero qué información se necesita y quién tendrá acceso a los archivos. La facilidad de crear campos no es razón para acumular datos personales.

## La forma también sirve como contexto para otros trabajos

Una de las posibilidades que mencioné en clase fue usar una nota ya organizada como punto de partida para una conversación con un agente especializado.

Si quiero estudiar un software, puedo proporcionar su archivo, indicar referencias y pedir ayuda con una tarea específica. El registro recopila información que tendría que buscar nuevamente.

Esto conecta la organización de la colección con el uso de la IA: el agente ayuda a estructurar los archivos, yo los reviso y los archivos comienzan a respaldar el trabajo posterior.

Todavía necesito indicar qué archivos consultar. Que la nota esté en la bóveda no garantiza que su contenido estará disponible para el agente en esa sesión. Esta diferencia aparece en la [analogía entre la ventana de contexto y la tabla de trabajo](/es/tecnologia/la-ventana-de-contexto-y-la-superficie-de-un-escritorio/). Para reanudar el proyecto en otra sesión, también necesito [preservar las decisiones y prepararme para la continuidad](/es/tecnologia/el-trabajo-del-agente-necesita-sobrevivir-a-la-conversacion/).

## Comience con una consulta que sea necesaria

Para experimentar con Bases, comenzaría con un pequeño conjunto de registros y una pregunta concreta.

En mi caso, fue entender para qué era el software que ya tenía. En otros proyectos, podría ser localizar componentes de la máquina, consultar un catálogo de productos o rastrear oportunidades comerciales.

A partir de esta pregunta, defino las propiedades necesarias, organizo algunos archivos y creo la primera visualización. Luego observo lo que realmente ayuda en la consulta.

Lo que me atrae de esta combinación es poder trabajar en dos escalas: pasar por el conjunto a través de la Base y abrir cada nota para entender sus detalles. Con los archivos organizados, también tengo material más claro para guiar el próximo trabajo del agente.

## Referencias

- [Introducción a Bases — Documentación de Obsidian](https://obsidian.md/help/bases)

- [Previews — Obsidian documentation](https://obsidian.md/help/bases/views)

- [Bases sintácticas — Obsidian documentation](https://obsidian.md/help/bases/syntax)
