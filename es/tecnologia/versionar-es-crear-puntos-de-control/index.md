# Versionar es crear puntos de control

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/versionar-es-crear-puntos-de-control/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/versionar-e-criar-checkpoints/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-24
Tags: Agentes de IA, Git, Versiones, Documentación

---

Cuando empecé a explicar el control de versiones a un equipo que construía sus primeros agentes de IA, utilicé una analogía simple: **control de videojuegos**.

Has llegado a un punto importante, guarda y continúa. Si algo sale mal más tarde, hay un estado conocido al que volver.

La analogía tiene un límite importante: en Git, el punto de control no aparece solo. Alguien tiene que elegir lo que se grabará y crear un compromiso.

Con los agentes de IA, este hábito se ha vuelto aún más importante. Un agente puede cambiar las indicaciones, `AGENTS.md`, plantillas, scripts y muchos otros archivos rápidamente. Esto acelera el trabajo, pero también hace que sea fácil perder un estado que estaba funcionando.

La pregunta aparece temprano:

> **Ayer funcionó. ¿Qué cambió?**

Sin una versión anterior registrada, se inicia una investigación. Con ella, podemos comparar el estado actual con un punto que ya había sido validado.

<figure class="editorial-photo">
  <img src="/assets/images/versionar-e-criar-checkpoints.png" alt="El esquema dibujado a mano muestra versiones de los paquetes A y B que componen un estado conocido de una pila." width="802" height="593" loading="lazy" decoding="async">
  <figcaption>Un punto de control puede registrar qué versiones de los componentes formaron un estado conocido del proyecto.</figcaption>
</figure>

## Registros Git puntos de control

La herramienta principal para esto es [Git](https://git-scm.com/). Es un sistema de control de versiones que registra los cambios en los archivos. Git no es GitHub: [GitHub es una plataforma basada en Git](https://docs.github.com/pt/get-started/start-your-journey/what-is-github), capaz de alojar repositorios y agregar funciones de colaboración. Puede usar Git localmente sin publicar el proyecto en GitHub.

En la analogía, cada **comprometer** después de preparar el repositorio, un ciclo mínimo podría ser:

```bash
git status
git add AGENTS.md templates/ scripts/
git commit -m "Preserva primeiro fluxo funcional do agente"
```

`git status` muestra lo que ha cambiado. `git add` selecciona los archivos que formarán parte del punto de control. `git commit` registra ese conjunto de cambios en el historial.

Así es como se forma una línea de tiempo:

```text
checkpoint validado
   ↓
mudanças
   ↓
checkpoint validado
   ↓
mudanças
   ↓
checkpoint validado
```

Si los resultados empeoran, puedo inspeccionar la diferencia y recuperar un estado anterior. Git no decide si el punto de control fue bueno; preserva lo que se ha registrado. Por lo tanto, vale la pena señalar en el commit qué funcionó y cómo se verificó.

## No es solo para código

En proyectos con agentes, podemos versión:

- `AGENTS.md`;
- prompts;
- habilidades;
- plantillas;
- normas;
- documentación;
- HTML;
- scripts y configuraciones.

Son archivos que transforman un modelo genérico en un agente adaptado al proyecto. Cuando cambian, el comportamiento también puede cambiar. Mantenerlos en el mismo historial te ayuda a comparar no solo el código, sino el contexto que guió cada ejecución.

## La versión y la intención no son lo mismo

Cada estado que vale la pena preservar puede convertirse en un compromiso. Esto no significa que cada compromiso necesite ser asignado a un número de versión.

Cuando un punto de control será distribuido, desplegado o utilizado por otro proyecto, podemos marcarlo como una versión. Si hay un contrato de compatibilidad claro, una posible convención es [Semantic Versioning](https://semver.org/lang/pt-BR/):

```text
MAJOR.MINOR.PATCH

2.4.1
```

**PATCH** indica un parche soportado:

```text
2.4.0 → 2.4.1
```

**MINOR** añade una capacidad manteniendo la compatibilidad con el contrato existente:

```text
2.4.1 → 2.5.0
```

**MAJOR** indica un cambio incompatible en este contrato:

```text
2.5.0 → 3.0.0
```

Para un agente, este contrato puede incluir el formato de entrada y salida, los comandos disponibles, la estructura de una plantilla o un comportamiento del que dependen otros componentes. Sin definir lo que necesita para seguir siendo compatible, los números se comunican poco.

Durante el desarrollo inicial, Semantic Versioning reserva la serie `0.y.z` para una API que aún no es estable:

```text
0.1.0
0.2.0
0.2.1
...
1.0.0
```

En este sistema, `1.0.0` define la primera API pública. Esto no significa que el proyecto esté libre de errores; esto significa que hay un contrato que las versiones futuras deben considerar.

## La sesión es temporal, el proyecto es persistente

También hay una consecuencia importante para trabajar con agentes de IA.

La sesión es temporal. Termina, se puede resumir y no debe ser el único guardián de una decisión importante. Si una regla necesita guiar el próximo trabajo, debe salir de la conversación y entrar en el proyecto.

```text
AGENTS.md
skills/
templates/
docs/
output/
```

No todos los resultados generados deben entrar en Git, y los secretos no deben registrarse. Pero las reglas, decisiones y resultados que requieren auditoría pueden convertirse en archivos y formar parte del historial.

La distinción es simple:

```text
sessão → temporária

projeto versionado → fonte persistente
```

## El primer hábito

No es necesario aprender todo sobre Git para comenzar. El primer hábito ya reduce en gran medida el riesgo:

> **Cuando llego a un estado que vale la pena preservar, hago un
> punto de control.**

Un punto de control es más útil cuando su mensaje le ayuda a reconocer lo que estaba funcionando en ese momento y cómo se verificó.

La IA ha hecho que sea muy barato cambiar las cosas. Git hace que sea barato comparar estos cambios y volver a un punto conocido. Lo que nunca se registró, sin embargo, no tiene un punto de control al que volver.
