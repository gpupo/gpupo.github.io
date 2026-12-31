# En los proyectos con agentes, la especificación es el artefacto que permanece

Published: 2026-01-19
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/en-los-proyectos-con-agentes-la-especificacion-es-el-artefacto-que-permanece/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/spec-artefato-duravel-projetos-agentes/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Agentes, Desarrollo, Especificación, Ingeniería de software

---

Un agente puede abrir un repositorio, proponer una arquitectura, cambiar docenas de archivos y ejecutar pruebas en poco tiempo. El problema aparece en la siguiente sesión: alguien pregunta por qué se tomó una decisión, qué comportamiento se esperaba o si un cambio posterior aún respeta el objetivo inicial.

<figure class="editorial-photo">
  <img src="/assets/images/spec-artefato-duravel-projetos-agentes/technical-drawing.webp" alt="Un dibujante usa una regla para dibujar líneas en un tablero de dibujo." width="421" height="621" loading="lazy" decoding="async">
  <figcaption>Elaboración de un dibujo técnico a mano. Oficina de Estadísticas Laborales / <a href="https://commons.wikimedia.org/wiki/File:Drafter_at_work.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Drafter_at_work.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

El historial de conversaciones rara vez responde bien. Es largo, fragmentado y no participa naturalmente en la revisión del código. Una lista de tareas ayuda durante la implementación, pero se hace vieja rápidamente. El código muestra lo que se entregó, no necesariamente lo que debería haberse entregado.

Por lo tanto, en proyectos con agentes, trataría la especificación como el artefacto duradero de la funcionalidad.

No es un gran mensaje almacenado en Markdown. Es un registro versionado del problema, el comportamiento esperado, los límites y los criterios que nos permiten decir si el resultado es correcto. Los planes y tareas se pueden volver a trabajar a medida que aprendemos. La especificación debe continuar explicando la intención.

## El agente acelera la ejecución y expone el contexto que falta

Antes de los agentes, una vaga petición también creaba reelaboración. Pero la velocidad estaba limitada por el tiempo de implementación. Ahora una instrucción ambigua puede convertirse rápidamente en un cambio grande, plausible y difícil de revisar.

Considere una solicitud como esta:

> Agregar exportación de datos para el cliente.

Deja preguntas importantes sin respuesta:

* ¿Qué datos se pueden exportar?
* ¿Quién puede solicitar la exportación?
* ¿El archivo es inmediato o asíncrono?
* ¿Qué formato es necesario?
* ¿Hay datos personales que deban eliminarse?
* ¿Cómo sabe el usuario que la operación ha terminado?
* ¿Qué caracteriza a una exportación correcta?

Una persona con experiencia quizá detecte esas lagunas al hablar con el equipo. Un agente también puede preguntar, pero podría dar las respuestas por supuestas y seguir adelante. Cuanta más autonomía tenga para editar, ejecutar comandos y abrir pull requests, más conviene dejar claras esas decisiones antes de implementar el cambio.

## La especificación registra la intención; los otros artefactos tienen diferentes funciones

Separaría cuatro cosas que a menudo terminan mezcladas en un solo documento.

| Artefacto | Pregunta que responde | ¿Cuánto tiempo debe durar? |
| --- | --- | --- |
| Normas de depósito | ¿Cómo trabajar de forma segura en este proyecto? | Mientras el proyecto exista |
| Espec. de funcionalidad | ¿Qué debe cambiar y cómo saber si funcionó? | Mientras exista la funcionalidad |
| Plan técnico | ¿Qué enfoque cumple con las especificaciones en este momento? | Hasta que el enfoque cambie |
| Tareas | ¿Cuál es la secuencia de ejecución actual? | Hasta que la implementación termine |

Las reglas de repositorio pueden estar en `AGENTS.md`, `CONTRIBUTING.md` o documento equivalente, incluyendo comandos de compilación y prueba, organización de directorios, convenciones, límites operativos y reglas de seguridad.

La especificación es específica de una característica, describe el problema, quién se ve afectado, los flujos, los criterios de aceptación, lo que estaba fuera de alcance y las decisiones que aún deben tomarse.

El plan es técnico y revisable deliberadamente. Puede comparar dos enfoques, listar archivos que probablemente cambien y explicar una migración. La lista de tareas divide el plan en unidades pequeñas y verificables.

Esta separación evita dos extremos: usar una especificación que es demasiado abstracta para guiar el trabajo o convertir la especificación en sí misma en un diario de implementación que es imposible de mantener.

## Una pequeña especificación debe eliminar la ambigüedad, no las palabras

“Minimal” no significa “corto a cualquier costo”. Una especificación de una página puede ser suficiente para un cambio localizado. Una integración de pagos o migración de datos puede requerir más detalles.

El tamaño correcto depende del número de decisiones que no se pueden delegar al azar.

Para empezar, usaría esta estructura:

```markdown
# Exportação mensal de dados

## Problema
Administradores precisam obter os registros de um período sem acesso direto ao banco.

## Resultado esperado
Um administrador autenticado solicita uma exportação mensal e recebe um arquivo CSV
com os campos permitidos para seu perfil.

## Fora do escopo
- Não criar relatórios com filtros arbitrários.
- Não alterar os dados de origem.

## Cenários de aceitação
1. Um administrador escolhe um mês concluído e inicia a exportação.
2. O arquivo contém apenas registros pertencentes à sua organização.
3. Campos sensíveis definidos pela política não aparecem no arquivo.
4. Uma solicitação sem permissão recebe erro de autorização.
5. Falhas geram um status compreensível e não deixam arquivo parcial disponível.

## Limites
- Sempre: registrar a solicitação e executar os testes relevantes.
- Perguntar antes: adicionar dependência ou mudar o esquema do banco.
- Nunca: incluir segredos, dados de outra organização ou arquivos gerados no Git.
```

En este ejemplo no se elige una cola, un marco, una biblioteca CSV o un servicio de almacenamiento. Estas son decisiones de plan. La especificación corrige el comportamiento que la implementación debe conservar, incluso si la tecnología cambia más adelante.

## Los criterios de aceptación son una interfaz de revisión

El punto más útil de la especificación son los criterios de aceptación, que cierran la brecha entre la intención del producto y la verificación objetiva.

Para cada criterio, trataría de identificar una pieza de evidencia:

| Criterio | Evidencia esperada |
| --- | --- |
| Usuarios autorizados exportan sus datos | pruebas de integración o pruebas manuales documentadas |
| Los datos de otra organización no aparecen | prueba de aislamiento de datos |
| Los campos prohibidos no se exportan | aserción sobre columnas y contenido |
| Se maneja el error de autorización | prueba de permiso y respuesta esperada |
| El fracaso no deja el resultado incompleto | pruebas de flujo de error y limpieza |

El agente puede generar parte de las pruebas, pero el equipo aún necesita decidir si la evidencia realmente representa el riesgo. Una prueba que simplemente confirma que la ruta devuelta HTTP 200 no prueba que la exportación respete el aislamiento entre organizaciones.

Esta es una diferencia importante entre “el código se ejecuta” y “la funcionalidad cumple con lo solicitado”.

## Las reglas del repositorio evitan que cada tarea comience de cero

Una especificación no debe contener todos los comandos, convenciones y riesgos del proyecto. Si lo hace, cada característica duplica el contexto y aumenta la posibilidad de quedar obsoleto.

Mantendría reglas estables cerca del código. Un `AGENTS.md` delgado puede decirle al agente:

```markdown
## Comandos
- Teste rápido: `uv run pytest tests/unit -q`
- Teste completo: `uv run pytest`
- Verificação de estilo: `uv run ruff check .`

## Estrutura
- Código da aplicação: `src/`
- Testes: `tests/`
- Migrações: `migrations/`

## Limites
- Nunca ler ou editar arquivos `.env`.
- Perguntar antes de criar uma migração.
- Não modificar configurações de produção.
```

Los ejemplos deben ser reales: un comando inventado o una regla demasiado genérica solo produce una apariencia de gobierno.

GitHub recomienda que la guía para agentes cubra comandos, pruebas, estructura de proyecto, estilo de código, flujo de Git y límites. Este conjunto es útil porque responde a las preguntas operativas más frecuentes sin requerir que cada mensaje repita el historial del repositorio. [La encuesta de archivos `AGENTS.md`](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/) de GitHub detalla estos elementos.

## La planificación en modo de lectura evita cambios prematuros

Después de aprobar la especificación, le pediría al agente que explorara el repositorio sin cambiar los archivos y que produjera un plan técnico.

Un plan útil debe indicar:

* qué módulos probablemente necesitan cambiar;
* qué contratos, tablas o eventos de API se ven afectados;
* cuáles son las dependencias y los riesgos;
* cómo se probarán los criterios de aceptación;
* qué decisiones requieren aún la aprobación humana;
* Cómo revertir el cambio si es necesario.

Este paso es especialmente importante en las bases de código existentes. El agente puede descubrir que la exportación ya tiene un mecanismo de autorización reutilizable, que hay una cola predeterminada para operaciones largas o que el modelo de datos no permite distinguir organizaciones como se supone en la especificación.

Es mejor fijar la especificación o el plan en este punto que aceptar una gran diferencia y descubrir en la revisión que la implementación resolvió un problema diferente.

Las herramientas de desarrollo basadas en especificaciones normalmente organizan el flujo en `spec → plan → tasks → implement`, con aclaraciones adicionales y pasos de análisis cuando la funcionalidad tiene ambigüedad relevante. [El kit de especificaciones de GitHub](https://github.github.com/spec-kit/) describe este modelo y los artefactos que alimentan cada fase.

## Las tareas deben ser desechables pero rastreables

Se utiliza una lista de tareas para convertir un plan en un trabajo revisable. No es necesario que sea la fuente histórica de la funcionalidad.

Una buena tarea tiene un alcance limitado, dependencias claras y una forma de validación. En lugar de:

```text
Implementar exportação de dados
```

Prefiero algo como:

```text
1. Adicionar política que autoriza exportação por organização.
2. Criar serviço que seleciona apenas campos permitidos.
3. Expor requisição assíncrona e estado da exportação.
4. Cobrir isolamento entre organizações com teste de integração.
5. Cobrir falha de geração sem deixar arquivo disponível.
```

Esto ayuda a distribuir el trabajo entre agentes o personas sin perder el orden de dependencias. También le permite detener la ejecución después de un paso y revisar antes de aumentar la superficie de cambio.

Cuando el plan cambia, yo regeneraría las tareas. Intentar mantener una lista antigua solo para preservar el historial a menudo crea instrucciones que describen una implementación que ya no existe.

## El ciclo termina con la reconciliación, no con la última prueba verde

Después de implementarlo, lo revisaría en dos direcciones.

Primero: ¿el código, las pruebas y la observabilidad cumplen con los criterios de especificación?

Segundo: ¿la especificación todavía describe el comportamiento que quedó en el repositorio?

A veces la implementación revela una limitación legítima. La exportación puede necesitar ser asíncrona porque el volumen de datos es mayor de lo previsto. Tal vez el formato CSV no sea suficiente. Si la decisión ha cambiado, la especificación debe actualizarse antes de la fusión o la implementación debe ajustarse para volver a lo acordado.

Lo que evitaría es dejar que los dos diverjan en silencio. En el próximo cambio, el agente tendrá acceso a una especificación incorrecta y podrá reconstruir un comportamiento que el equipo ya ha abandonado.

Una simple revisión podría usar esta tabla:

| Pregunta | Resultado previsto |
| --- | --- |
| ¿Cada criterio de aceptación tiene evidencia? | enlaces a pruebas, registros o validación manual |
| ¿No se entregó ningún comportamiento en la especificación? | eliminar, justificar o actualizar las especificaciones |
| ¿Se han mantenido sin implementar los requisitos de especificaciones? | corregir antes de combinar o grabar una decisión explícita |
| ¿Se respetaron los límites? | no hay cambios prohibidos o secretos incluidos |
| ¿La siguiente persona entiende por qué existe el cambio? | especificaciones y decisión técnica accesibles en el repositorio |

## Donde este proceso falla a menudo

El primer error es reemplazar la especificación con un indicador gigantesco. Demasiado contexto no equivale a contexto útil. El agente necesita recibir las partes relevantes para la tarea actual, con una jerarquía clara entre reglas permanentes, requisitos y plan.

El segundo error es limitar la especificación a una lista de tecnologías. «Usa la cola X, la base de datos Y y el framework Z» puede orientar la implementación, pero deja dos preguntas abiertas. ¿Qué problema resuelve el usuario? ¿Cómo evaluaremos el resultado? Dejaría la elección de tecnologías para el plan y describiría en la especificación el comportamiento esperado y sus límites.

Si el documento no sigue las decisiones reales, se convierte en una fuente de errores más peligrosa que la ausencia de documentación.

El cuarto es aplicar el proceso completo a los cambios triviales. Renombrar un campo interno o corregir un texto no requiere la misma ceremonia que un permiso, pago o cambio de datos. El proceso debe ser proporcional al riesgo y reversibilidad del cambio.

## Un punto de partida para la siguiente característica

Empezaría con una única característica que implica cierta ambigüedad real. Antes de pedir la implementación, respondería por escrito:

1. ¿Qué problema se resolverá y para quién?
2. ¿Qué puede hacer el usuario cuando la función está lista?
3. ¿Qué casos no forman parte de esta entrega?
4. ¿Cómo se demostrará que el comportamiento es correcto?
5. ¿Qué cambios requieren aprobación antes de realizarse?
6. ¿Qué archivos, datos o entornos puede el agente nunca tocar?

Este ciclo de requisitos, diseño, especificación, pruebas y validación también estructura el entrenamiento [BP STRAT Spec-Driven Development training](https://www.bpstrat.com.br/servicos/treinamentos/sdd.html).

Después de eso, el agente puede transformar la especificación en un plan y tareas. El equipo revisa los puntos que requieren decisión. La implementación se detiene dependiendo de la memoria de la conversación y comienza dependiendo de un artefacto que permanece en el repositorio.
