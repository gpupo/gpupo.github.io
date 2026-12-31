# DESIGN.md: cómo dar memoria visual a los agentes de IA

Published: 2026-08-06
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/design-md-como-dar-memoria-visual-a-los-agentes-de-ia/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/design-md-memoria-visual-agentes-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Documentación para agentes, Diseño, Sistemas de diseño, Agentes de IA, Interfaces, Inteligencia artificial

---

Las herramientas de IA ya pueden generar interfaces y código front-end a partir de una descripción de lenguaje natural. El problema aparece después de la primera pantalla.

<figure class="editorial-photo">
  <img src="/assets/images/design-md-memoria-visual-agentes-ia/color-wheel.webp" alt="Un círculo continuo de rojo, amarillo, verde, azul y magenta." width="670" height="670" loading="lazy" decoding="async">
  <figcaption>La rueda de color RGB. trébol de 8 hojas / <a href="https://commons.wikimedia.org/wiki/File:Linear_RGB_color_wheel.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Si lo desea, puede solicitar una página de inicio y un panel de control. A continuación, agregue un formulario, un área administrativa y un nuevo viaje de registro.

Poco a poco, el producto pierde coherencia. El botón principal cambia de color. Las tarjetas obtienen diferentes sombras. El espaciado varía entre páginas. Algunas pantallas se ven minimalistas; otras están llenas de elementos decorativos.

Esto no significa necesariamente que el modelo haya fallado, ya que sin una referencia persistente, el agente vuelve a tomar decisiones visuales con cada interacción.

`DESIGN.md` es una forma de registrar esta referencia dentro del proyecto.

## Qué es Design.md

`DESIGN.md` es un archivo Markdown con las reglas visuales y los principios de interfaz de un producto. Funciona como memoria de diseño para agentes de IA, siempre y cuando las instrucciones de diseño dicten que el archivo sea consultado.

En lugar de repetir en cada mensaje qué colores, fuentes, espaciado y componentes se deben usar, el equipo registra estas decisiones en el repositorio.

El archivo puede contener:

* paleta de colores;
* tipografía;
* escala de separación;
* radios de borde;
* comportamiento del botón;
* organización de las tarjetas;
* principios de diseño;
* reglas de respuesta;
* estados componentes;
* prácticas visuales que deben evitarse.

El ecosistema Google Stitch es un ejemplo público de este flujo. Un [oficial Google codelab][1] guía al agente para buscar un proyecto a través del MCP de Stitch, extraer la paleta y la tipografía y generar un `DESIGN.md` en la raíz del proyecto. Esto demuestra un posible uso del archivo, no la existencia de una especificación universal para su formato.

## Definir colores no es suficiente

Una primera versión de un `DESIGN.md` podría ser así:

```md
---
colors:
  primary: "#F97316"
  background: "#FFFFFF"
  surface: "#F8FAFC"
  text: "#172033"

rounded:
  sm: 4px
  md: 8px
---
```

Esto ya reduce algunas opciones, pero aún deja una pregunta importante: ¿cuándo se debe usar cada valor?

El agente conoce el color primario, pero puede aplicarlo a botones, títulos, iconos, bordes, gráficos y fondos al mismo tiempo. Técnicamente, respetaba la paleta. Visualmente, puede haber destruido la jerarquía.

Por lo tanto, un `DESIGN.md` útil combina valores objetivos con criterios de uso.

La primera capa registra códigos de color, tamaños de fuente, pesos tipográficos, espaciados, anchos, bordes y puntos de interrupción. La segunda explica el significado de estas decisiones:

> Utilice el color primario solo en acciones principales, estados activos y elementos que necesitan dirigir la atención.

> Las tarjetas operativas deben priorizar la densidad y la legibilidad, evitando grandes áreas vacías.

> No utilice más de una acción primaria por sección.

> Evita degradados decorativos y sombras exageradas.

Esta segunda capa transforma los tokens en guías de diseño.

## Los tokens dicen el valor; DESIGN.md explica la decisión

Los tokens de diseño mantienen valores consistentes en todo el código:

```css
--color-primary: #f97316;
--space-md: 16px;
--radius-md: 8px;
```

`DESIGN.md` puede registrar que el color primario debe usarse con moderación, que los paneles necesitan más densidad que las páginas institucionales y que la información secundaria debe perder contraste visual sin comprometer la legibilidad.

El código controla lo que se procesará. `DESIGN.md` guía algunas de las decisiones tomadas antes de que se escriba el código.

Esta separación también evita colocar la responsabilidad de la implementación en Markdown. El archivo puede decir que un botón necesita enfocarse, cargar y desactivar estados. El componente sigue siendo la fuente del comportamiento real.

## Un ejemplo más completo

Un archivo de inicio para un producto B2B podría tener esta estructura:

```md
---
name: BP Stack

colors:
  primary: "#F97316"
  background: "#FFFFFF"
  surface: "#F8FAFC"
  text: "#172033"
  muted: "#64748B"
  border: "#E2E8F0"

typography:
  fontFamily: "Inter, sans-serif"

rounded:
  sm: 4px
  md: 8px
  lg: 12px

spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
---

# Identidade visual

A interface deve parecer técnica, clara e operacional.

O produto deve transmitir confiabilidade sem parecer excessivamente
corporativo ou burocrático.

## Cores

Use laranja somente para:

- ações principais;
- estados ativos;
- indicadores que exigem atenção.

Não use a cor primária como decoração.

## Layout

Dashboards devem priorizar leitura rápida e boa densidade de informação.

Evite grandes áreas vazias em telas operacionais. Use largura máxima em
páginas de conteúdo; dashboards devem aproveitar melhor a área disponível.

## Cards

Cards devem ter bordas discretas e pouco relevo.

Use sombras somente quando forem necessárias para indicar sobreposição
ou hierarquia.

## Botões

Cada seção deve ter no máximo uma ação primária.

Ações secundárias devem usar menor contraste visual.

## Evitar

- gradientes decorativos;
- excesso de sombras;
- múltiplas cores de destaque;
- textos longos dentro de botões;
- cards dentro de cards sem necessidade;
- ícones meramente decorativos.
```

Este archivo no elimina ambigüedades, reduce el espacio de interpretación y proporciona criterios para revisar el resultado.

## Un AGENTS.md para la capa visual

A [ `AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/) le dice al agente cómo trabajar en el repositorio: organización de archivos, comandos de validación, patrones de código y límites de cambio.

`DESIGN.md` cumple un papel similar en la capa visual, informando qué lenguaje seguir, cómo priorizar elementos, qué componentes reutilizar y qué decisiones no deben reinventarse.

La instrucción del repositorio puede dictar que cualquier cambio de interfaz se refiera a `DESIGN.md`, reutilice los tokens y componentes existentes y actualice el documento cuando una decisión visual cambie intencionalmente.

Sin esta instrucción, el archivo puede existir y permanecer ignorado por el agente.

## Dónde entra el archivo en el flujo de trabajo

Un simple flujo podría seguir esta secuencia:

1. El equipo identifica o extrae patrones visuales ya utilizados en el producto.
2. Registrar los principios, restricciones y fuentes técnicas en `DESIGN.md`.
3. Verifica el archivo junto con el código.
4. Indica a los agentes que lo consulten antes de cambiar de interfaz.
5. Revisa los cambios en el lenguaje visual junto con la implementación.
6. Actualiza el documento cuando una nueva decisión entra en vigencia para el producto.

La ganancia operativa es tomar estas decisiones desde indicaciones aisladas y el conocimiento informal del equipo. Un cambio visual aparece en el historial del repositorio y se puede discutir en la misma solicitud de extracción que cambia la interfaz.

Este flujo, sin embargo, solo funciona cuando el documento describe el estado real del producto. Una regla obsoleta puede guiar al agente con la misma confianza que una regla correcta.

## Lo que DESIGN.md no reemplaza

`DESIGN.md` no sustituye a un sistema de diseño implementado. Tampoco sustituye a:

* componentes;
* variables CSS;
* Configuración de viento de cola;
* bibliotecas de interfaz;
* Libro de cuentos;
* Archivos Figma;
* pruebas de regresión visual;
* revisión de diseño;
* validación con usuarios.

Un botón documentado en Markdown no garantiza que todos los botones renderizados sean idénticos. La consistencia aún depende de la implementación y validación.

El papel del archivo es guiar al agente para encontrar y reutilizar las decisiones existentes antes de proponer otra solución.

## Comienza con conflictos recurrentes

Intentar documentar todo el sistema de diseño antes de usar el archivo tiende a producir un documento largo y difícil de mantener. Comenzaría con los puntos que causan la mayor inconsistencia:

* paleta y uso semántico de colores;
* tipografía;
* espaciamiento;
* botones y jerarquía de acciones;
*tarjetas;
* diseño de página;
* estados de respuesta e interacción;
* componentes que ya deberían reutilizarse;
* prácticas prohibidas.

Después, el documento puede evolucionar en función de los problemas observados. Si el agente crea demasiadas sombras, registre los criterios para usar sombras. Si cada panel aparece con una densidad diferente, documente el principio de densidad. Si varias acciones compiten por atención, haga explícita la jerarquía.

“La interfaz moderna y limpia” acepta demasiadas interpretaciones. “No usar gradientes, no crear un componente cuando ya existe un equivalente y no colocar más de una acción primaria en el mismo bloque” elimina las decisiones que son incompatibles con el producto.

## El riesgo de crear otra fuente de verdad

El proyecto puede terminar con diferentes versiones de la misma decisión en Figma, `DESIGN.md`, tokens, Tailwind, componentes y solicitudes de agentes.

En este escenario, el archivo no logra reducir la inconsistencia y crea otra capa de divergencia.

Una posible división es:

| Artefacto | Responsabilidad |
| --- | --- |
| Figma | Exploración y referencia visual |
| Fichas | Valores reutilizables |
| Componentes | Apariencia y comportamiento implementados |
| `DESIGN.md` | Principios, criterios e instrucciones para los agentes |
| Pruebas visuales | Comprobación del resultado renderizado |

Esta división no tiene por qué ser universal, lo importante es definir qué artefacto prevalece en caso de conflicto y hacer que `DESIGN.md` apunte a las fuentes técnicas existentes, en lugar de copiarlas innecesariamente.

## La memoria debe ser verificable

A medida que los agentes participan más en la construcción de interfaces, generar el código correcto ya no es el único criterio, sino que también necesitan reconocer el producto en el que están trabajando.

Archivos como `AGENTS.md`, ADRs y `DESIGN.md` hacen que parte de este contexto sea legible dentro del repositorio. El efecto práctico no es dar al modelo memoria permanente, sino proporcionar una referencia que pueda ser consultada y revisada para cada tarea.

Comenzaría con un archivo corto, vinculado a los tokens y componentes reales, y una instrucción explícita para que el agente lo lea antes de modificar la interfaz. La primera revisión debería buscar contradicciones entre el documento y el código.

Sin este mantenimiento, `DESIGN.md` envejece como cualquier documentación. Con responsabilidades claras, se convierte en un contrato versable entre diseño, producto, ingeniería y los agentes que cambian la interfaz.

[1]: https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch?hl=pt_br "Diseño para código com Antigravedad e Stitch MCP"
