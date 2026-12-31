# Simplicidad, robustez y coste: tres criterios para la arquitectura

Published: 2025-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/simplicidad-robustez-y-coste-tres-criterios-para-la-arquitectura/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/simplicidade-robustez-e-custo/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Arquitectura, Infraestructura, Costes, Operaciones

---

Los microservicios, sin servidor, Big Data y escala web pueden ser excelentes opciones. El problema comienza cuando la tecnología se convierte en un requisito previo para que un sistema parezca importante.

<figure class="editorial-photo">
  <img src="/assets/images/simplicidade-robustez-e-custo/truss.webp" alt="Las vigas metálicas forman una serie de triángulos a lo largo de un puente sobre un río." width="800" height="400" loading="lazy" decoding="async">
  <figcaption>Un puente de celosía. Leonard G. / <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Antes de elegir una arquitectura, trataría de equilibrar tres criterios: simplicidad, robustez y costo. No producen la misma respuesta para cada proyecto, pero ayudan a que la decisión sea explícita.

## La simplicidad reduce el coste de cambiar

La complejidad accidental es una complejidad que no pertenece al problema original, sino que fue creada por la solución. Cada servicio, cola, protocolo e integración agrega contexto que alguien necesitará comprender, probar y operar.

Una arquitectura simple reduce el tiempo para que una nueva persona contribuya, facilita el diagnóstico de una falla y reduce el número de lugares que deben cambiarse para un pequeño cambio.

Antes de añadir una tecnología, la pregunta que me hago es: “¿hace esto que el sistema sea fundamentalmente más simple a largo plazo?” Si la respuesta depende de una promesa que es difícil de medir, el coste ya merece ser tratado como un riesgo.

## La robustez no es la ausencia de defectos

Un sistema robusto no es aquel que nunca falla, es aquel en el que las fallas son comprendidas, detectadas y contenidas.

Cuantos más componentes y conexiones haya, más combinaciones de fallas aparecerán. Un monolito bien probado y bien operado en una máquina puede tener un comportamiento más predecible que docenas de servicios distribuidos que el equipo no domina.

Quisiera señalar:

- cómo una dependencia no disponible afecta el flujo;
- si una operación puede repetirse sin duplicar los efectos;
- cómo el sistema vuelve a un estado conocido;
- que recibe la alerta y sabe cómo actuar;
- qué parte continúa funcionando durante el fallo.

## La infraestructura también es una decisión de producto

La nube es valiosa cuando vale la pena el precio de la elasticidad, los servicios administrados o la variabilidad del uso. Para cargas estables y pesadas, un servidor dedicado puede ser más predecible. La colocación o una arquitectura híbrida también pueden ser alternativas.

No es una decisión entre “nube” y “auto-servidor” para siempre. Es una comparación del coste total, incluyendo operación, transferencia de datos, disponibilidad, conocimiento del equipo y esfuerzo para cambiar las plataformas.

Cuando las compensaciones también involucran objetivos de dominio, estructura de equipo y negocios, el trabajo de [BP STRAT Software Strategy](https://www.bpstrat.com.br/servicos/software-strategy.html) conecta estas decisiones con la evolución técnica del sistema.

La simplicidad, robustez y coste no siempre se mueven en la misma dirección. La redundancia puede aumentar la robustez y el costo; un servicio administrado puede reducir el trabajo operativo y aumentar el precio o la dependencia. La arquitectura que elegiría es la que hace que estos conflictos sean explícitos para el contexto real, incluso cuando no es la opción más nueva.
