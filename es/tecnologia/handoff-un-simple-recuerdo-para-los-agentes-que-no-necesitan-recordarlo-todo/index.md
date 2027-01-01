# Handoff. Una memoria sencilla para agentes que no necesitan recordarlo todo

Published: 2026-10-01
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/handoff-un-simple-recuerdo-para-los-agentes-que-no-necesitan-recordarlo-todo/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/handoff-memoria-simples-para-agentes/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Gestión del contexto, Entrega, Documentación, AGENTS.md

---

Cuando empezamos a trabajar con agentes de IA, es tentador intentar que **lo recuerden todo**.

<figure class="editorial-photo">
  <img src="/assets/images/handoff-memoria-simples-para-agentes/relay-race.webp" alt="Los corredores pasan filas de banderas cerca de la línea de meta de un relevo." width="839" height="823" loading="lazy" decoding="async">
  <figcaption>El equipo británico en el Campeonato Mundial de Orientación 2008. Pernak1, editado por Una Smith / <a href="https://commons.wikimedia.org/wiki/File:Gold_Relay_UK_WOC_2008-crop.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Toda la conversación, todas las decisiones, todos los detalles, todo lo que pasó ayer.

Para la mayoría de los trabajos, no necesito reconstruir cada paso, necesito saber cuál fue el objetivo, dónde se detuvo el trabajo y qué hacer a continuación.

Ahí es donde **traspaso** entra.

## Pasa el bastón

El traspaso es la transición de un trabajo entre turnos. Una persona termina su parte y otra se hace cargo. Antes de irse, ella registra:

- lo que se hizo;
- lo que estaba pendiente;
- qué decisiones se tomaron;
- donde se encuentran los archivos;
- los controles ya se hayan realizado;
- ¿Cuál debería ser el siguiente paso?

Con los agentes, funciona de la misma manera.

En lugar de confiar indefinidamente en una sesión larga, terminamos en un punto coherente y creamos un breve documento de tutorial.

```text
sessão 1
   ↓
handoff.md
   ↓
sessão 2
```

La siguiente sesión no necesita reconstruir toda la historia. Necesita suficiente contexto para continuar y referencias que le permitan verificar este contexto en el proyecto.

## Las sesiones crecen

Cuando trabajamos con un agente, la sesión acumula mensajes, respuestas, archivos, decisiones, intentos y correcciones. Este contexto tiene costes y límites.

Algunos sistemas pueden comprimirlo. En la API de respuestas de OpenAI, por ejemplo, [compresión](https://developers.openai.com/api/docs/guides/compaction) lleva un estado reducido con información de giros anteriores a la siguiente ventana. La documentación en sí misma dice que este estado es opaco y no está destinado a la lectura humana.

Esto ayuda a mantener una interacción larga, pero resuelve un problema diferente. La compresión conserva el contexto para que el sistema continúe. El traspaso registra, de manera legible y deliberada, lo que la siguiente persona o sesión necesita verificar.

Por eso empecé a preferir una práctica explícita:

> **Cuando llego a un punto de equilibrio, me entrego.**

Grabo el estado actual y puedo comenzar otra sesión sin tratar la conversación anterior como la única fuente de continuidad.

## Un traspaso puede ser simple

No se requiere ninguna plataforma especial. Un archivo Markdown ya resuelve mucho:

```markdown
# Handoff

Atualizado em: 2026-10-01

## Objetivo
Gerar a nova versão da proposta comercial.

## O que foi feito
- dados técnicos consolidados;
- template escolhido;
- primeira versão do HTML gerada.

## Decisões
- usar o template B;
- manter valores na moeda original;
- não incluir opcionais ainda.

## Verificações
- HTML aberto e revisado no navegador;
- valores comparados com dados/equalizacao.md.

## Pendências
- validar prazo;
- revisar condições comerciais;
- gerar PDF.

## Próximo passo
Confirmar o prazo com a área comercial antes de gerar o PDF.

## Arquivos
- output/proposta-v03.html
- dados/equalizacao.md
```

Al día siguiente, otra sesión lee este archivo, comprueba si las rutas todavía existen y continúa.

Una fecha de actualización ayuda a detectar un traspaso antiguo. En proyectos con cambios paralelos, también puede ser útil registrar la rama o confirmación utilizada como referencia. El documento sigue siendo corto, pero ya no depende de un estado implícito del repositorio.

## El traspaso no es memoria completa

Esta distinción es importante. El traspaso no trata de salvarlo todo. Conserva **lo que es necesario para la continuidad**.

Es la diferencia entre darle a alguien cientos de páginas de conversación o decirle:

> He llegado hasta aquí.<br>
> Estas decisiones ya se han tomado.<br>
> Estos son los archivos.<br>
> Esto queda por hacer.

Para muchos trabajos, esto es suficiente. No es suficiente cuando necesitamos reconstruir toda la secuencia de cambios, demostrar la aprobación formal o auditar cada acción. En estos casos, el traspaso debe apuntar al historial de Git, registros de decisiones, tickets, registros u otros artefactos apropiados.

`handoff.md` describe el estado actual. La [versión conserva los puntos de control](/es/tecnologia/versionar-es-crear-puntos-de-control/) que nos llevaron allí.

## El conocimiento permanente reside en otra parte

El traspaso tampoco reemplaza la base del agente.

Si descubrimos una regla permanente mientras trabajamos, probablemente debería ir a [ `AGENTS.md`](/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/). Si descubrimos un procedimiento reutilizable, tal vez debería convertirse en una habilidad. Si producimos un buen ejemplo, puede permanecer entre los artefactos de referencia.

Una separación útil es:

```text
AGENTS.md
→ como trabalhar

skills/
→ como executar capacidades específicas

knowledge/
→ o que precisa ser conhecido

handoff.md
→ onde paramos
```

El traspaso registra el estado de la obra, no todo el conocimiento del agente. Si una regla sigue siendo válida después de que termine la tarea, ocultarla en el traspaso hace que sea difícil encontrarla nuevamente.

## Mantenga el traspaso confiable

Un traspaso puede fallar incluso si está bien escrito. Esto sucede cuando se vuelve obsoleto, menciona archivos que ya no existen o declara que una comprobación nunca se realizó como completa.

Antes de cerrar la sesión, comprobaría cuatro cosas:

1. los caminos mencionados existen;
2. las decisiones se separan de las sugerencias aún no aprobadas
3. los controles efectuados se separan de los que aún no se han efectuado;
4. el siguiente paso puede comenzar sin volver a leer toda la conversación.

Tampoco convertiría `handoff.md` en un diario acumulativo. Cuando se resuelve un problema, el estado debe actualizarse. Si el historial es importante, ya tiene mejores lugares para vivir.

## Esto permite descartar sesiones

Cuando hay un traspaso confiable, la sesión ya no es un activo valioso.

Podemos cerrarlo, abrir otro, cambiar de modelo, reanudar mañana el trabajo o pasar la tarea a otra persona. Esta portabilidad tiene límites: diferentes modelos y herramientas pueden interpretar las instrucciones de diferentes maneras. Sin embargo, un estado legible y verificable reduce la dependencia de una conversación específica.

Esta práctica complementa la idea de que [cada agente se despierta con amnesia](/es/tecnologia/todos-los-agentes-se-despiertan-con-amnesia/). No necesitamos prevenir la amnesia. Necesitamos dejar el proyecto listo para continuar a pesar de ello.

## Una pequeña memoria puede ser mejor

Hay proyectos que requieren mecanismos de memoria más sofisticados. Un agente que sigue relaciones durante meses, sirve a muchas personas o necesita recuperar miles de hechos no debe confiar únicamente en un archivo Markdown.

Para trabajos con un comienzo reconocible, estado actual y siguiente paso, comenzaría con la solución más simple:

**persiste lo que importa y pasa el testigo.**

El objetivo no es hacer que el agente recuerde todo, es asegurarse de que lo sepa. **donde estamos y a donde tenemos que ir**.

Para comprobar si el traspaso sirve, abriría otra sesión. ¿Puedo saber qué se ha comprobado y qué toca hacer sin releer toda la conversación?
