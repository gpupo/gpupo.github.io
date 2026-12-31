# Cómo orienta AGENTS.md a los agentes dentro de un repositorio

Published: 2026-08-14
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-orienta-agents-md-a-los-agentes-dentro-de-un-repositorio/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/agents-md-nao-e-um-readme/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-26
Tags: Documentación para agentes, Agentes de IA, Ingeniería de software, Documentación, Gobernanza, Inteligencia artificial

---

Cuanto más trabajo con agentes de IA escribiendo código, más me doy cuenta de que estamos viendo surgir una nueva pieza de arquitectura de repositorio: `AGENTS.md`.

Mucha gente todavía ve este archivo como una especie de README para la inteligencia artificial. Prefiero pensar en él de otra manera.

Un `README.md` explica el proyecto a una persona.

Un `AGENTS.md` enseña a un agente cómo trabajar dentro de ese proyecto.

La diferencia parece pequeña, pero cambia mucho el papel de este archivo.

## README explica. Guías de AGENTES.

El README sigue haciendo bien lo que siempre ha hecho:

* Explicar el propósito del proyecto;
* muestra cómo instalar y ejecutar;
* presenta la arquitectura;
* ayuda a nuevos colaboradores.

`AGENTS.md` puede asumir otra responsabilidad. Puede responder preguntas operativas:

* ¿Qué debe leer el agente antes de comenzar?
* ¿Qué documentos son fuentes canónicas?
* ¿Qué partes del repositorio se pueden modificar?
* ¿Qué estándares arquitectónicos se deben preservar?
* ¿Qué comandos deben ejecutarse?
* ¿Cómo validar el cambio?
* ¿Qué hay que limpiar antes de terminar?
* ¿Cuándo es necesario pedir la aprobación humana?

En este rol, el archivo funciona como un **bootstrap de comportamiento**: prepara al agente para operar en ese entorno antes de comenzar a modificar el código.

## El agente puede iniciar cada tarea de la manera correcta

Cuando entramos en un proyecto desconocido, solemos abrir el README, explorar directorios, leer algunos archivos e intentar descubrir patrones.

Tal vez haya un ADR. Tal vez haya un wiki. Tal vez algunas convenciones estén solo en el código. Y tal vez alguien necesite explicar en persona lo que nunca se ha documentado.

Con los agentes, podemos hacer este proceso más explícito:

```text
AGENTS.md
    ↓
Carregar governança
    ↓
Carregar padrões do projeto
    ↓
Carregar arquitetura e fontes canônicas
    ↓
Carregar instruções específicas do domínio
    ↓
Executar ferramentas necessárias
    ↓
Realizar o trabalho
    ↓
Validar
    ↓
Limpar
```

Me gusta esta idea porque convierte el contexto en algo que podemos diseñar.

En lugar de esperar a que el agente descubra cómo funciona el proyecto por sí mismo, podemos decirles por dónde empezar, qué fuentes consultar y qué comprobaciones realizar.

## AGENTS.md no necesita saberlo todo

`AGENTS.md` no necesita convertirse en un gigantesco archivo que contenga todo el conocimiento del proyecto. De hecho, prefiero exactamente lo contrario.

Puede funcionar como un pequeño router de contexto:

```text
Antes de modificar o projeto:

1. Leia docs/GOVERNANCE.md.
2. Leia docs/ARCHITECTURE.md.
3. Leia docs/ENGINEERING.md.
4. Se estiver trabalhando na API, leia docs/API.md.
5. Se alterar persistência, leia docs/DATA.md.
6. Execute scripts/project-check.sh.
```

El agente no recibe un manual de cientos de páginas para cada tarea. Aprende dónde encontrar el conocimiento necesario.

Esto crea una especie de **árbol de contexto**: el agente carga lo que necesita según lo requiera el trabajo.

Además de reducir el contexto innecesario, este enfoque preserva la responsabilidad. La arquitectura continúa en la documentación arquitectónica. La gobernanza permanece en el gobierno. Las instrucciones específicas permanecen cerca de sus dominios.

`AGENTS.md` conecta estas partes.

Dos ejemplos de esta separación ya aparecen en otros textos en este sitio. [ `PRD.md` preserva el tema, audiencia, alcance y criterios de aceptación](/es/tecnologia/prd-md-como-dar-contexto-de-producto-a-los-agentes-de-ia/), mientras que [ `DESIGN.md` registra la memoria visual y las decisiones de interacción](/es/tecnologia/design-md-como-dar-memoria-visual-a-los-agentes-de-ia/).

En `AGENTS.md` puedo indicar cuándo leer cada documento, cuál tiene prioridad en su ámbito y cómo comprobar que el cambio respeta las decisiones registradas. Así me ahorro duplicar el contenido.

## Podemos hacer que los principios de ingeniería sean operativos

Los agentes son muy buenos para generar soluciones. A veces incluso demasiado buenos.

Una pequeña tarea puede convertirse rápidamente en una nueva abstracción, una interfaz, una fábrica, tres clases y una propuesta de refactorización completa.

Podemos hacer algunos principios explícitos antes de que comience el trabajo:

> Resolver el problema de la manera más sencilla compatible con la arquitectura
> existente.

> No cree abstracciones para necesidades hipotéticas.

> Prefiero reutilizar las estructuras existentes.

> No conviertas un pequeño cambio en una gran refactorización sin necesidad.

En otras palabras, podemos enseñar KISS al agente como parte de su modus operandi.

El valor aquí no es registrar un principio de ingeniería abstracta, sino hacer que influya en las decisiones tomadas durante una tarea.

## La higiene del depósito también puede ser parte del trabajo

Cualquiera que use agentes con frecuencia probablemente haya encontrado pequeños recuerdos en el camino:

* archivos temporales;
* registros;
* scripts exploratorios;
* los vertederos;
* copias de seguridad;
* documentos intermedios;
* artefactos utilizados sólo durante una investigación.

De forma aislada, casi siempre son pequeños problemas. Acumulados en cientos de tareas, se convierten en ruido.

La limpieza puede ser parte de la definición de la tarea:

```text
Antes de considerar a tarefa concluída:

- remova arquivos temporários;
- remova scripts exploratórios desnecessários;
- não deixe logs ou dumps no repositório;
- verifique git status;
- confirme que somente arquivos relacionados à tarefa foram modificados.
```

Es casi como enseñarle al agente: **limpiar el banco después de trabajar.**

Una regla simple, pero con un importante efecto acumulativo.

## La capacidad y la autorización son cosas diferentes

A medida que los agentes se vuelven más capaces, tenemos que distinguir dos preguntas:

**¿Puede el agente hacer esto?**

y

**¿Está autorizado el agente para hacer esto?**

`AGENTS.md` puede ayudar a hacer explícito este límite:

```text
O agente pode:

- modificar código da aplicação;
- criar e atualizar testes;
- atualizar documentação relacionada.

O agente deve pedir aprovação antes de:

- alterar infraestrutura;
- remover APIs públicas;
- modificar schemas de produção;
- alterar autenticação;
- trocar dependências críticas.
```

Esto crea un espacio claro para la autonomía.

Dentro de él, el agente puede trabajar. Fuera de él, usted necesita escalar la decisión.

Por supuesto, las instrucciones en un archivo no reemplazan los mecanismos de permiso y seguridad reales, pero pueden definir el comportamiento esperado antes de que estos mecanismos deban intervenir.

## También podemos definir lo que significa “terminado”

Los equipos humanos han estado discutiendo el **Definición de Done** durante décadas. Para un agente, podemos hacerlo bastante explícito:

```text
Uma tarefa somente está concluída quando:

1. a implementação estiver terminada;
2. os testes relevantes passarem;
3. lint e análise estática passarem;
4. a alteração estiver consistente com a arquitetura;
5. nenhuma modificação não relacionada permanecer;
6. git status tiver sido revisado;
7. riscos ou limitações forem reportados.
```

En este modelo, escribir código es solo una parte del trabajo.

Entregar también significa validar, revisar y limpiar.

Esto acerca el comportamiento del agente a lo que normalmente esperamos de un buen ingeniero.

## Comienza a aparecer una nueva capa

Cuando combinamos estas responsabilidades, surge una capa interesante en el proceso de desarrollo:

```text
Governança humana
      ↓
AGENTS.md
      ↓
Políticas e contexto
      ↓
Agente
      ↓
Código / Infra / Docs
      ↓
Validação automatizada
```

El código ya define cómo se comportan las aplicaciones, los pipelines controlan las entregas y las políticas rigen la infraestructura.

Ahora también escribimos instrucciones para los agentes que modifican todo eso.

No veo esto necesariamente como más burocracia, lo veo como una oportunidad para transformar el conocimiento tácito en instrucciones operativas.

Lo que antes dependía de un desarrollador experimentado que explicaba cómo funcionan las cosas puede comenzar a grabarse de manera reutilizable para colaboradores humanos y artificiales.

## La documentación puede participar en el flujo de trabajo

Durante años tuvimos un problema recurrente.

Escribimos ADRs. Creamos diagramas. Documentamos convenciones. Creamos wikis.

Entonces esperamos que alguien encuentre y lea todo esto antes de implementar un cambio.

Con los agentes, podemos conectar estas fuentes directamente al flujo de trabajo:

```text
ADR
   ↓
AGENTS.md referencia
   ↓
Agente carrega
   ↓
Decisão influencia implementação
   ↓
CI valida parte da decisão
```

La documentación deja de ser solo una referencia que alguien pueda consultar y se convierte en parte del camino que toma el agente antes de llevar a cabo una tarea.

Esto no garantiza que se respete una decisión arquitectónica, pero crea una conexión operativa que a menudo no existía antes.

## El repositorio está ganando una nueva audiencia

Durante décadas, hemos pensado en repositorios principalmente para dos consumidores: máquinas y personas.

Código para máquinas.

README, documentación y comentarios para personas.

Ahora tenemos un tercer consumidor importante: los agentes de IA.

Esto nos obliga a pensar en una nueva interfaz:

```text
README.md       → humanos
AGENTS.md       → agentes
ADR / docs      → conhecimento canônico
CI/CD           → validação e enforcement
Código          → sistema executável
```

No necesitamos convertir el README en un indicador. Tampoco necesitamos poner toda la arquitectura dentro de `AGENTS.md`.

Podemos mantener responsabilidades claras y crear buenas interfaces entre estas capas.

## El comportamiento esperado también puede ser versionado

También hay una propiedad importante: `AGENTS.md` es texto.

Puede permanecer en Git. Puede enviarse a través de pull request. Puede recibir revisión de código. Puede evolucionar junto con la arquitectura.

Si una regla importante cambia, las instrucciones dadas a los agentes pueden cambiar en la misma confirmación.

Con esto, comenzamos a versionar no solo el software, sino también **la forma en que esperamos que los agentes trabajen en ese software**.

Para mí, esta es una de las características más interesantes de este modelo.

## No es un archivo mágico

Un `AGENTS.md` solo no es un sustituto de los permisos, la seguridad, CI / CD o la revisión humana.

No lo haría.

Tu papel puede ser mucho más específico: **darle al agente un buen punto de partida y explicarle cómo esperamos que trabaje.**

La guía de instrucciones.

Las herramientas validan.

Límite de permisos.

La revisión humana supervisa.

Estas capas se complementan entre sí.

## Una nueva interfaz dentro de la ingeniería de software

Cuanto más trabajo de esta manera, menos veo `AGENTS.md` como un archivo auxiliar.

Estamos empezando a estructurar repositorios no solo para que los humanos entiendan el código, sino también para que los agentes puedan operar en ellos de una manera más predecible y productiva.

Podemos hacer principios explícitos, conectar la documentación con la ejecución, cargar el contexto bajo demanda, registrar los límites de autonomía, automatizar validaciones y transformar el conocimiento tácito en conocimiento operativo.

Me gusta resumirlo así:

`README.md` explica el proyecto.

`AGENTS.md` enseña al agente cómo trabajar en él.

Uno presenta el sistema.

El otro prepara al agente para colaborar con él.

Y quizás la parte más interesante está ahí: no solo estamos enseñando a los agentes a escribir código, sino que estamos aprendiendo a diseñar entornos donde los humanos y los agentes puedan trabajar mejor juntos.




<section class="editorial-carousel" data-editorial-carousel data-carousel-separator=" de " aria-roledescription="carrusel" aria-labelledby="agents-md-nao-e-um-readme-title">
  <h2 id="agents-md-nao-e-um-readme-title">Cómo funcionan las guías de AGENTS.md</h2>
  <p>Collages editoriales generados con IA de este artículo. Las imágenes conservan el texto original en portugués. La transcripción está en español.</p>
  <p class="editorial-carousel__hint">Desliza el dedo para pasar de diapositiva. Con el foco en el carrusel, puedes usar las flechas del teclado.</p>
  <div class="editorial-carousel__viewport" id="agents-md-nao-e-um-readme-slides" data-carousel-viewport tabindex="0" role="group" aria-label="Diapositivas del carrusel">
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="1 de 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/01.webp" title="Abrir la diapositiva 1 a tamaño original">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/01.webp" alt="Original en portugués. README explica. AGENTS.md orienta.. El README presenta el proyecto. AGENTS.md guía cómo el agente debe trabajar en él. Ilustración editorial del collage sobre papel azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 1 de 5 · README explica. AGENTS.md orienta. · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="2 de 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/02.webp" title="Abrir la diapositiva 2 a tamaño original">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/02.webp" alt="Diapositiva original en portugués. Un enrutador contextual. AGENTS.md puede decirle qué leer y cuándo. La arquitectura, la gobernanza y las reglas de dominio permanecen en sus fuentes. Ilustración editorial de collage sobre papel azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 2 de 5 · Un router de contexto · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="3 de 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/03.webp" title="Abrir la diapositiva 3 a tamaño original">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/03.webp" alt="Original diapositiva en portugués. Autonomía con límites. Define lo que el agente puede modificar y cuándo necesita solicitar la aprobación. Las instrucciones no reemplazan los permisos reales. Ilustración editorial de collage sobre papel azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 3 de 5 · Autonomía con límites · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="4 de 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/04.webp" title="Abrir la diapositiva 4 a tamaño original">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/04.webp" alt="Diapositiva original en portugués. ¿Qué significa terminado? Implementar, validar, revisar y limpiar. Las pruebas relevantes, la arquitectura respetada y los riesgos informados son parte de la entrega. Ilustración editorial del collage en papel azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 4 de 5 · ¿Qué significa terminar? · Ilustración generada por IA.</figcaption>
    </figure>
    
    <figure class="editorial-carousel__slide" role="group" aria-roledescription="diapositiva" aria-label="5 de 5">
      <a href="/assets/images/carousels/agents-md-nao-e-um-readme/05.webp" title="Abrir la diapositiva 5 a tamaño original">
        <img src="/assets/images/carousels/agents-md-nao-e-um-readme/05.webp" alt="Diapositiva original en portugués. Cada capa tiene su función. La guía de instrucciones. Las herramientas validan. Límite de permisos. La revisión humana supervisa. Ilustración editorial del collage en papel azul, verde y ocre." width="1080" height="1350" loading="lazy" decoding="async">
      </a>
      <figcaption>Diapositiva 5 de 5 · Cada capa tiene su función · Ilustración generada por IA.</figcaption>
    </figure>
    
  </div>
  <div class="editorial-carousel__controls" data-carousel-controls hidden>
    <button class="btn" type="button" data-carousel-previous aria-controls="agents-md-nao-e-um-readme-slides" aria-label="Diapositiva anterior" disabled><span aria-hidden="true">←</span> Anterior</button>
    <span class="editorial-carousel__status" data-carousel-status role="status" aria-live="polite" aria-atomic="true">1 de 5</span>
    <button class="btn" type="button" data-carousel-next aria-controls="agents-md-nao-e-um-readme-slides" aria-label="Diapositiva siguiente">Siguiente <span aria-hidden="true">→</span></button>
  </div>
  <details class="editorial-carousel__transcript">
    <summary>Leer la transcripción</summary>
    <ol>
      <li><p>README explica. AGENTS.md orienta.<br />
<br />
El README introduce el proyecto.<br />
AGENTS.md guía cómo el agente debe trabajar en él.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Un router de contexto<br />
<br />
AGENTS.md puede decirle qué leer y cuándo.<br />
La arquitectura, la gobernanza y las reglas de dominio siguen siendo sus fuentes.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Autonomía con límites<br />
<br />
Definir lo que el agente puede modificar y cuándo necesita solicitar la aprobación.<br />
Las instrucciones no reemplazan los permisos reales.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>¿Qué significa terminar?<br />
<br />
Implementar, validar, revisar y limpiar.<br />
Pruebas relevantes, arquitectura respetada y riesgos reportados son parte de la entrega.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
      <li><p>Cada capa tiene su función<br />
<br />
La guía de instrucciones.<br />
Las herramientas validan.<br />
Límite de permisos.<br />
La revisión humana supervisa.<br />
<br />
Gilmar Pupo · gpupo.com</p></li>
    </ol>
  </details>
</section>
<script src="/assets/js/editorial-carousel.js" defer></script>
