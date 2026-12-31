# Lean puede convertirse en un desperdicio cuando comienza con la herramienta

Published: 2024-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/lean-puede-convertirse-en-un-desperdicio-cuando-comienza-con-la-herramienta/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/leanh-nem-sempre-tao-enxuto-assim/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Producto, Lean

---

Una empresa decide “implementar Lean” y comienza con entrenamiento, marcos, nuevos rituales y una lista de desperdicios. Meses después, la operación produce más informes, pero los tiempos de espera de los clientes siguen siendo los mismos.

<figure class="editorial-photo">
  <img src="/assets/images/leanh-nem-sempre-tao-enxuto-assim/assembly-line.webp" alt="Plataformas y maquinaria rodean el fuselaje de un avión." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>La línea de montaje final de un Airbus A321. DearEdward / <a href="https://commons.wikimedia.org/wiki/File:A321_final_assembly_%289351765668%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El problema no demuestra que Lean haya fracasado, sino que la iniciativa ha añadido un sistema de gestión sin demostrar qué obstáculo debe eliminar.

Si la adopción comienza con la herramienta, el esfuerzo por aparecer Lean puede convertirse en un desperdicio.

## Lean no es una etapa de madurez

La versión anterior de este texto separaba a las empresas “menos avanzadas”, que podían utilizar la comparación y el benchmarking, de las empresas “avanzadas”, que necesitarían un método dinámico llamado Lean. Esta clasificación no tiene base suficiente.

Lean no está reservado para organizaciones que han agotado mejoras simples. El Lean Enterprise Institute lo define como una forma de pensar y practicar dirigida a crear el valor necesario con menos recursos y desperdicio, a través de la experimentación continua. La definición comienza con el problema del cliente y el trabajo que produce valor. ([Definición de Lean:](https://www.lean.org/explore-lean/what-is-lean/))

Esto puede ser útil en operaciones mal estructuradas o maduras, pero la intervención debe respetar el contexto. Un equipo sin datos confiables puede necesitar primero hacer visible su trabajo. Una operación regulada puede requerir controles que parecen esperar o redundancia pero reducen un riesgo material. Una actividad de descubrimiento no debe optimizarse como si la demanda y la solución ya fueran estables.

El punto de partida no es el supuesto nivel de madurez, es el problema observable.

## Definir valor antes de eliminar residuos

Eliminar pasos sin entender quién recibe el resultado crea eficiencia local y empeora el sistema. Un servicio puede reducir su duración transfiriendo casos difíciles a otra cola. Un equipo de software puede aumentar las entregas dejando las pruebas e incidentes a las operaciones. El indicador local mejora; el cliente espera más.

Antes de mapear el flujo, registraría:

- quien recibe el producto o servicio;
- que se debe satisfacer;
- donde el flujo comienza y termina;
- qué condiciones de calidad y seguridad son obligatorias;
- ¿Qué problema se observó?
- que medida mostrará mejoría y que evitará efectos adversos.

El Lean Enterprise Institute describe cinco principios: especificar valor, identificar el flujo de valor, crear flujo, permitir que la demanda impulse el trabajo y buscar la mejora continua. Guian el razonamiento, pero no determinan qué herramienta usar en cada situación. ([Principios de pensamiento lean](https://www.lean.org/lexicon-terms/lean-thinking-and-practice/))

## El benchmarking muestra la diferencia, no explica la causa

La comparación de unidades, períodos u organizaciones puede revelar una brecha. Si un equipo resuelve las solicitudes en dos días y otro toma diez, hay una diferencia que merece la investigación.

Todavía no sabemos por qué.

Volumen, complejidad, perfil de caso, capacidad, reglas y calidad de datos pueden ser diferentes. Copiar la práctica de la unidad más rápida supone que causó el resultado y que el contexto es comparable. El punto de referencia ayuda a formular una pregunta; observación y experimento ayuda a responder.

Usaría la comparación de esta manera:

1. confirmar que las métricas tienen la misma definición;
2. demanda y complejidad del segmento;
3. observar el trabajo donde sucede;
4. localizar cola, retrabajo, transferencia o falta de capacidad;
5. formular una hipótesis sobre la causa;
6. probar un cambio limitado;
7. compara resultados y contramedidas.

Esto es más lento que copiar una “mejor práctica”, pero reduce el riesgo de estandarizar la solución incorrecta.

## Mira todo el flujo

Un mapa de flujo de valor debería hacer visible el trabajo, la espera, el inventario, la información y las devoluciones predeterminadas. No es necesario que comience como un diagrama complejo. Una tabla puede ser suficiente:

| Paso | Tiempo de trabajo | Tiempo de espera | Población | Error o devolución |
| --- | --- | --- | --- | --- |
| Recibir | medida | medida | cuenta | clasificar |
| Analizar | medida | medida | cuenta | clasificar |
| Ejecutar | medida | medida | cuenta | clasificar |
| Validar | medida | medida | cuenta | clasificar |

“Medir” no significa inventar precisión. Si los sistemas no registran tiempos, comience con una muestra identificada y indique la limitación. El objetivo inicial es descubrir dónde una investigación producirá mejor una decisión, no crear un tablero definitivo.

Las métricas útiles dependen del proceso, pero a menudo incluyen:

- tiempo total entre la demanda y la entrega;
- el tiempo realmente funcionó;
- i) Artículos en curso;
- tasa de defecto, devolución o reapertura;
- variación de la demanda y la capacidad;
- calidad o resultado percibido por el receptor.

La optimización de la utilización por sí sola puede aumentar las colas. La reducción del inventario puede debilitar una operación expuesta a un suministro inestable. Cada medida debe leerse junto con sus consecuencias.

## Just-in-Time no significa operar sin protección

El sistema de producción de Toyota es apoyado por *jidoka* en la propia descripción de Toyota, *jidoka* La empresa también describe el objetivo de facilitar el trabajo de las personas, reducir el desperdicio y acortar el tiempo de entrega. ()[Toyota Production System, fuente oficial](https://global.toyota/en/company/vision-and-philosophy/production-system/))

Este origen industrial no autoriza copiar stock mínimo, kanban o andon a ningún entorno. Toyota describe un sistema de prácticas que funcionan juntas. Eliminar la capacidad de protección sin mejorar la calidad, la detección de fallas y el reemplazo solo puede hacer que la operación sea más vulnerable.

En software, por ejemplo, limitar el trabajo en curso puede exponer obstáculos, pero si las prioridades cambian diariamente y nadie resuelve las dependencias, la junta solo documenta la cola.

## Un experimento de mejora necesita condición de parada

Un cambio Lean puede ser registrado simplemente:

```yaml
problema_observado: solicitações aguardam validação por vários dias
hipotese: o lote semanal concentra trabalho e aumenta a espera
mudanca: validar diariamente uma categoria de baixo risco
medida_principal: tempo entre conclusão e validação
contramedidas:
  - erros não detectados
  - interrupções da pessoa validadora
escopo: uma categoria durante um ciclo definido
decisao: ampliar, adaptar ou reverter
```

El ejemplo no informa de un resultado real. Muestra cómo limitar el cambio y hacer explícito lo que podría invalidarlo.

Sin un plazo de revisión y criterios de detención, un piloto puede convertirse en un proceso permanente debido a la inercia. Sin contramedidas, el equipo puede mover el problema a otra parte del flujo.

## Señales de que la iniciativa está produciendo más gestión que mejora

Revisaría cómo estamos aplicando Lean si observo alguna de estas señales.

- se organiza la formación antes de elegir el problema que se quiere resolver;
- se valora más el uso de la herramienta que el resultado;
- mejoran los indicadores locales, pero aumenta el tiempo total desde la petición hasta la entrega;
- la gente oculta anomalías porque se penaliza a quien interrumpe el proceso;
- «eliminar desperdicios» pasa a significar recortar capacidad sin rediseñar el trabajo;
- se mantienen rutinas que ya no ayudan a tomar ninguna decisión;
- el equipo no sabe explicar qué hipótesis está poniendo a prueba.

Lean requiere disciplina y puede requerir inversión en medición, capacitación, calidad y seguridad. Por lo tanto, no es automáticamente barato o simple. La pregunta útil no es si la empresa es lo suficientemente madura para "desplegar Lean", sino si hay un problema importante, un flujo que se puede observar y la autoridad para cambiar el sistema de manera segura.

Si no existieran estas condiciones, no empezaría con un programa, empezaría con un problema delimitado, supervisaría el trabajo real y probaría el cambio más pequeño que podría mejorar el flujo sin transferir el coste a otra persona.
