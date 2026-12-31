# Una skill tiene mucha menos magia de lo que parece

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/una-skill-tiene-mucha-menos-magia-de-lo-que-parece/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/uma-skill-e-muito-menos-magica-do-que-parece/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Habilidades, Gestión del contexto, Documentación

---

Cuando empezamos a trabajar con agentes de IA, aparece rápidamente una nueva palabra: **Habilidad**.

<figure class="editorial-photo">
  <img src="/assets/images/uma-skill-e-muito-menos-magica-do-que-parece/toolbox.webp" alt="Cofres de herramientas negros sobre ruedas, uno con la tapa levantada." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>Almacenamiento de herramientas en un sitio de construcción. 5Diraptor / <a href="https://commons.wikimedia.org/wiki/File:%22site_toolbox_Armorgard_TuffBank_London_construction_site_20_November_2019.jpg%22.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Hay repositorios, catálogos y paquetes con docenas de ellos. El lenguaje alrededor del concepto puede hacer que parezca que estamos tratando con algún componente muy sofisticado.

Vale la pena limpiar parte del humo.

Como modelo mental, una habilidad es algo simple:

**una instrucción organizada para que pueda ser reutilizada.**

En la implementación descrita por [official OpenAI documentation](https://developers.openai.com/api/docs/guides/tools-skills), un Skill es un directorio anclado por un archivo `SKILL.md`. Este directorio solo puede contener instrucciones, pero también puede incluir referencias, scripts y plantillas. Por lo tanto, puede ser más grande que un indicador, aunque sigue siendo menos misterioso de lo que sugiere el nombre.

## Un ejemplo sencillo

Imagine que varios agentes de una empresa necesitan consultar el mismo CRM.

Todo el mundo necesita saber:

- donde mirar;
- ¿Qué campos importan?
- cómo interpretar cierta información
- cuáles son las normas que deben respetar;
- lo que pueden o no pueden cambiar.

Una opción sería repetir estas instrucciones dentro de cada `AGENTS.md`:

```text
agente-comercial
    └── instruções para consultar CRM

agente-documentos
    └── instruções para consultar CRM

agente-pos-venda
    └── instruções para consultar CRM
```

Pero ahora tenemos tres copias de la misma cosa. Cuando la regla cambia, tenemos que recordar cambiar las tres.

Aquí es donde una habilidad comienza a tener sentido:

```text
skills/
└── consultar-crm/
    ├── SKILL.md
    ├── references/
    │   └── campos-do-crm.md
    └── scripts/
        └── consultar-cliente.sh
```

No todas las habilidades necesitan estas carpetas adicionales. Si la instrucción es suficiente, el directorio solo puede contener `SKILL.md`:

```markdown
---
name: consultar-crm
description: Consulte dados comerciais no CRM quando a tarefa depender do histórico de um cliente.
---

Use o identificador do cliente informado na tarefa.

Consulte apenas os campos necessários para responder à solicitação.

Não altere registros sem autorização explícita.

Informe quando um dado não estiver disponível ou estiver desatualizado.
```

El nombre y la descripción ayudan al agente a reconocer **qué hace la capacidad y cuándo considerarla**. El cuerpo contiene las instrucciones completas.

Los agentes que necesitan esta capacidad comienzan a reutilizar la misma fuente. Esta es la composición.

## La habilidad no es la herramienta

En el ejemplo de CRM, la habilidad no crea acceso al sistema. El agente aún necesita una herramienta, API o conexión que pueda consultar los datos, así como las credenciales y permisos apropiados.

La separación se ve así:

```text
Skill
→ quando e como executar o trabalho

ferramenta ou API
→ consultar ou alterar o sistema

permissões
→ limitar aquilo que pode ser feito
```

Esta distinción es importante especialmente para las operaciones de escritura. Una frase como “no cambie los registros sin autorización” ayuda a guiar al agente, pero una operación crítica también debe estar protegida por la herramienta en sí o por un flujo de aprobación. La instrucción no reemplaza el control de acceso.

Una Habilidad tampoco es un agente independiente. Ofrece una capacidad que el agente puede usar dentro de un trabajo más grande. Esta diferencia se discute con más detalle en [Las Habilidades de IA son flujos reutilizables, no agentes](/es/tecnologia/las-habilidades-de-ia-son-flujos-reutilizables-no-agentes/).

## La habilidad es una forma de reutilizar el conocimiento

Podemos tener habilidades como:

```text
consultar-crm
gerar-documento
validar-documento
versionar-projeto
fazer-handoff
comparar-propostas
```

Una capacidad puede ser utilizada por múltiples agentes sin que cada agente mantenga una copia independiente de las instrucciones.

Esto parece algo que hemos hecho en el software durante décadas: encontrar una responsabilidad coherente, darle un nombre, definir su interfaz, y seguir construyendo cosas más grandes a su alrededor.

La analogía tiene un límite. Las habilidades no son necesariamente funciones deterministas. El modelo aún interpreta las instrucciones, y el resultado puede variar. Reutilizar una habilidad reduce la duplicación; no garantiza, por sí mismo, que todas las carreras serán iguales.

## Cargar cuando sea necesario

Las habilidades también ayudan a controlar el contexto.

Imagine un `AGENTS.md` que contenga absolutamente todo lo que un agente podría necesitar saber:

- generar documentos;
- consultar CRM;
- analizar hojas de cálculo;
- escribir minutos;
- producir PDF;
- archivos de versión;
- contratos de control;
- hacer investigación.

Para una tarea específica, puede que solo necesite consultar el CRM. Colocar todas las instrucciones detalladas en el contexto principal aumenta el volumen que debe considerarse incluso cuando la mayoría no se aplica.

En la implementación documentada por OpenAI, el agente ve primero el nombre, la descripción y la ruta de las habilidades disponibles. Cuando elige uno de ellos, lee `SKILL.md` y los archivos de soporte necesarios. Es una forma de revelar detalles progresivamente:

```text
consultar-crm
→ use quando a tarefa exigir o histórico comercial de um cliente
→ carregue as instruções completas quando a capacidade for necessária
```

Este mecanismo puede mejorar dos cosas al mismo tiempo: **reutilización y enfoque**.

Esto no significa que menos contexto sea siempre mejor. Demasiado poco contexto puede omitir una regla decisiva. El objetivo es mantener en contexto permanente lo que es válido para todo el trabajo y cargar detalles especializados cuando se vuelven relevantes.

## ¿Cuándo convertir algo en una habilidad?

Una buena pregunta es:

> **¿Estoy enseñando esto otra vez?**

Si la respuesta es sí, tal vez hay una habilidad esperando ser creada.

También buscaría otras señales:

- hay una situación reconocible que debería activar la capacidad;
- las instrucciones producen un resultado identificable;
- hay reglas, ejemplos o plantillas que necesitan permanecer juntos;
- más de un agente o proyecto puede reutilizar el procedimiento;
- la capacidad cambia a un ritmo diferente al de las reglas generales del agente.

Otra situación surge cuando `AGENTS.md` comienza a crecer demasiado. Hay secciones fundamentales para cualquier tarea en ese proyecto. Esas probablemente deberían permanecer allí. Otras solo se importan ocasionalmente y se pueden extraer.

Una posible separación:

```text
AGENTS.md
→ responsabilidade, limites e regras permanentes do projeto

skills/
→ capacidades específicas usadas quando necessário
```

Este borde no es universal. Si una regla necesita ser obedecida en cada tarea, ocultarla en una Habilidad opcional aumenta el riesgo de que no se cargue. En este caso, [ `AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/) sigue siendo un lugar más adecuado.

## Las habilidades también pueden evolucionar

Una vez que una capacidad se ha separado, ya no pertenece exclusivamente a un agente. Se puede mejorar una vez y reutilizarse en varios lugares.

```text
              consultar-crm
              /     |     \
             /      |      \
       comercial documentos pós-venda
```

El aprendizaje ya no está ligado al lugar donde sucedió y se convierte en una pieza reutilizable. Esta ventaja también crea una responsabilidad: un cambio en la Habilidad puede afectar a múltiples consumidores.

Por lo tanto, yo haría una versión de estos cambios y probaría los flujos que dependen de ellos. Un cambio centralizado es más fácil de distribuir, pero también centraliza el riesgo de regresión.

## Una habilidad debe ser revisada

El formato simple no hace que una habilidad sea inofensiva. Sus instrucciones pueden influir en la planificación, el uso de herramientas y la ejecución de comandos. Si hay scripts, pueden ejecutar código en el entorno cuando se activan.

La documentación de OpenAI recomienda tratar las Habilidades como instrucciones privilegiadas y revisar los paquetes de terceros antes de ponerlos a disposición del agente. Aplicaría la misma precaución que para una dependencia:

- entender de dónde viene;
- lee `SKILL.md`;
- inspeccionar guiones y referencias;
- comprobar qué herramientas y datos puede alcanzar;
- limitar las acciones destructivas o escritas;
- prueba con entradas representativas.

Un catálogo grande no es automáticamente una ventaja. El origen y la calidad de las capacidades importan más que la cantidad instalada.

## No conviertas todo en una habilidad

También existe la exageración opuesta.

Si creamos una Habilidad para cada pequeña instrucción, simplemente reemplazamos un archivo grande con cientos de directorios que son difíciles de entender, descubrir y mantener.

El objetivo no es maximizar el número de habilidades. Se trata de encontrar capacidades con **coherencia, un desencadenante reconocible y potencial de reutilización**.

En [IA Skills for GPT-5.6 Sol: Less Instruction, More Contract](/es/tecnologia/habilidades-de-ia-para-gpt-5-6-sol-menos-instrucciones-un-contrato-mas-claro/), I show how I've be be revising old Skills to conservating constrictions and completement criteria without micromanagement each step, en donde se muestra cómo he estado revisando las habilidades más antiguas para preservar las restricciones y los criterios de finalización sin microgestionar cada paso.

## Menos magia, más ingeniería

La parte interesante de las habilidades no es alguna inteligencia oculta dentro de ellas, sino en la organización.

Tomamos una instrucción que funcionó. Le damos un nombre. Explicamos cuándo debe usarse. Recopilamos los recursos necesarios. Lo separamos del resto del contexto. Y comenzamos a reutilizarlo.

En lugar de imaginar las habilidades como poderes especiales instalados en el agente, prefiero una descripción menos emocionante:

> **Las habilidades son conocimientos operativos empaquetados para su reutilización.**

Es precisamente cuando el concepto parece menos mágico que comienza a ser más útil.
