# Plazo, presupuesto y valor: los proyectos necesitan los tres

Published: 2024-04-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/plazo-presupuesto-y-valor-los-proyectos-necesitan-los-tres/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/hendrix-e-o-foco-no-valor-ao-inves-de-prazos-e-orcamentos/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Producto, Estrategia

---

Un proyecto puede terminar a tiempo, cumplir con el presupuesto y no mejorar el resultado que justificó la inversión. Lo contrario también importa: una promesa de valor no hace que los costes ilimitados, los retrasos permanentes o los riesgos ignorados sean aceptables.

<figure class="editorial-photo">
  <img src="/assets/images/hendrix-e-o-foco-no-valor-ao-inves-de-prazos-e-orcamentos/jimi-hendrix.webp" alt="Un guitarrista está de pie junto a una planta que sostiene una guitarra eléctrica de color claro." width="746" height="1206" loading="lazy" decoding="async">
  <figcaption>Jimi Hendrix en 1967. A. Vente (VPRO) / <a href="https://commons.wikimedia.org/wiki/File:HendrixHoepla1967-2.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

La oposición entre “gestión tradicional” y “gestión orientada al valor” simplifica el problema. El plazo y el presupuesto responden a si la organización puede cumplir con las restricciones supuestas. Las medidas de resultado responden a si el cambio produjo el beneficio esperado. Son preguntas diferentes, y una no reemplaza a la otra.

## Entrega, resultado y beneficio por separado

Considere un proyecto para reducir el tiempo de servicio al cliente.

- **Entrega:** nuevo sistema de clasificación implementado.
- **Resultado operacional:** los boletos llegan al equipo correcto con menos transferencias.
- **Beneficio:** reducción del tiempo de resolución sin empeorar la calidad o un aumento desproporcionado del coste.

El sistema puede ser entregado sin ser adoptado. Puede ser adoptado y no reducir las transferencias. Puede reducir las transferencias y crear otro cuello de botella. Declarar el éxito en el momento de la implementación detiene el análisis demasiado pronto.

La guía de PMI conecta la estrategia, la entrega y la medición del éxito a lo largo de un ciclo de beneficios. La contribución útil aquí es considerar lo que sucede después de la entrega, no abandonar la disciplina de diseño. ([Guía de realización de beneficios del PMI](https://www.pmi.org/standards/benefits-realization))

## El “valor” necesita receptor y medida

Valor es una palabra vacía cuando no indica quién recibe el beneficio y qué cambio se observará. Reducir el coste de un área puede aumentar el tiempo de espera para los clientes. Aumentar la conversión puede aumentar el fraude o las cancelaciones. Automatizar una tarea puede transferir el trabajo a otro equipo.

Antes de aprobar la iniciativa, registraría:

```yaml
problema: chamados passam por várias equipes antes da resolução
publico_afetado: clientes e equipes de atendimento
entrega: mecanismo de classificação e novo fluxo de encaminhamento
resultado_esperado: menos transferencias por chamado
beneficio_esperado: menor tempo de resolucao com qualidade preservada
contramedidas:
  - reabertura de chamados
  - satisfacao do cliente
  - custo operacional
responsavel_pelo_beneficio: lider da operacao de atendimento
prazo_de_avaliacao: definido conforme o ciclo real do atendimento
```

Este ejemplo muestra la estructura, no los resultados, de un proyecto real. Las medidas y el plazo deben definirse en función de una línea de base y el proceso en cuestión.

## El caso de negocio contiene hipótesis

Entre la entrega y el beneficio hay una cadena de suposiciones:

```text
entrega disponível
→ pessoas adotam a mudança
→ comportamento operacional muda
→ indicador intermediário responde
→ benefício aparece
```

Cada flecha puede fallar. Por lo tanto, el caso de negocio debe hacer explícito:

- la línea de base;
- el mecanismo que conecta la entrega con el resultado;
- dependencias fuera del control del proyecto;
- los costes de ejecución y operación;
- el tiempo necesario para observar el efecto;
- efectos adversos que deben ser monitoreados;
- la condición para revisar o interrumpir la inversión.

El gobierno británico *Libro verde* Aunque fue creado para las decisiones públicas en el Reino Unido, el principio es aplicable: defender una iniciativa requiere compararla con alternativas, incluido el mantenimiento de la situación actual.[Oficial *Libro verde* Colección](https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents))

Los beneficios proyectados siguen siendo hipótesis. El caso de negocios no los convierte en hechos; documenta por qué la inversión parece justificable y qué debe medirse.

## La fecha límite y el presupuesto siguen siendo señales de control

La planificación de costes y cronogramas le permite evaluar la capacidad, las dependencias y la exposición al riesgo. Una estimación no tiene que fingir certeza para ser útil. Puede trabajar con intervalos, instalaciones y escenarios.

La guía de estimación de la Oficina de Responsabilidad Gubernamental de los Estados Unidos recomienda hacer explícito el alcance, la base técnica, las suposiciones, los datos, la sensibilidad y el riesgo, y actualizar las estimaciones con los costos reales. La guía está diseñada para programas públicos y grandes adquisiciones; Aplicar todo el proceso a un pequeño cambio de software sería desproporcionado. El principio relevante es mantener la estimación rastreable y actualizable. ([Guía de estimaciones de costos GAO](https://www.gao.gov/products/gao-20-195g))

Seguiría cuatro preguntas por separado:

| Pregunta | Ejemplo de medición |
| --- | --- |
| ¿Estamos cumpliendo lo que acordamos? | alcance y calidad técnica aceptados |
| ¿Es fiable el pronóstico? | costo estimado y fecha con las hipótesis actuales |
| ¿Se está adoptando el cambio? | uso correcto en el proceso objetivo |
| ¿Se muestra el beneficio? | resultados y contramedidas versus línea base |

Una iniciativa puede ser verde en la primera línea y roja en la última. Esta es una señal para revisar la inversión, no para ocultar el coste bajo una definición abstracta de valor.

## La realización generalmente continúa después del proyecto

Muchos beneficios dependen de la operación: capacitación, cambios en los procesos, calidad de los datos, aceptación de la administración o manejo de excepciones. El equipo del proyecto puede ofrecer una capacidad, pero no puede controlar por sí solo el comportamiento que viene después.

Por lo tanto, es necesario nombrar a alguien responsable del beneficio en el área que recibirá el cambio. La guía británica de gestión de beneficios asigna responsabilidades a los roles de proyecto y operativos y reconoce que el logro abarca el ciclo de entrega. La estructura está dirigida a grandes proyectos, pero evita un problema común a cualquier escala: dejar la métrica sin propiedad después de la implementación.[guía para la gestión de beneficios en grandes proyectos](https://www.gov.uk/government/publications/guide-for-effective-benefits-management-in-major-projects))

Esta persona responsable no debe ser considerada responsable de un beneficio imposible. Necesita participar en la definición de la línea de base, validar dependencias y tener la autoridad para cambiar el proceso.

## Revise la inversión en hitos de decisión

Un proyecto basado en valores no recibe libertad ilimitada. Crea momentos explícitos para decidir:

1. ¿Siguen siendo válidos el problema y la línea de base?
2. ¿Es la opción elegida mejor que las alternativas?
3. ¿Han cambiado materialmente el costo, el plazo y los riesgos?
4. ¿Hay evidencia de adopción y resultado intermedio?
5. ¿Debemos continuar, cambiar, reducir o cerrar?

Los proyectos irreversibles o regulados requieren validaciones más formales. Los cambios pequeños y reversibles pueden usar ciclos cortos. El mecanismo es el mismo: actualizar la decisión con evidencia, sin reescribir el historial para que la predicción original parezca correcta.

Si el beneficio aún no se puede observar, infórmelo como se espera. Si hay un resultado intermedio, identifíquelo como tal. Y, si se superó el plazo o el presupuesto, registre la variación y la nueva decisión. El valor no es una licencia para perder el control; Por eso vale la pena controlar su inversión.
