# La ventana de contexto también influye en el coste

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/la-ventana-de-contexto-tambien-influye-en-el-coste/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/custo-da-janela-de-contexto/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: LLM, AI, Costes, Desarrollo, Observabilidad

---

Al trabajar con modelos de lenguaje en producción, comprobé que el coste podía variar incluso con el mismo modelo según la cantidad de contexto que enviaba.

<figure class="editorial-photo">
  <img src="/assets/images/custo-da-janela-de-contexto/abacus.webp" alt="Dibujo en blanco y negro de un ábaco con hileras numeradas de cuentas." width="1280" height="904" loading="lazy" decoding="async">
  <figcaption>Contar con un ábaco. Pearson Scott Foresman / <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Una sesión de desarrollo puede acumular archivos, historial, instrucciones, salidas de herramientas y mensajes. Cuando el contexto crece, cada nueva llamada puede llevar una mayor cantidad de entrada, incluso si la pregunta final es corta.

## El límite debe ser visible

En una configuración que utilicé, algunos modelos tuvieron un salto de precio cuando la entrada superó un cierto umbral, cerca de 200 mil tokens. Este valor no debe tratarse como una regla universal: los precios, los modelos y los métodos de facturación cambian.

El principio sigue siendo válido. Si el sistema no muestra el tamaño real de la solicitud, el equipo solo descubre el coste cuando llega la factura.

He añadido una alerta a mi agente de codificación para avisar cuando la sesión cruza un umbral configurado. La alerta no interrumpe el trabajo. Me permite decidir si vale la pena comprimir el historial, abrir una nueva sesión o continuar pagando por el contexto acumulado.

## Qué medir

Para controlar los costes, haría un seguimiento de:

- tokens de entrada por llamada;
- tokens de salida;
- el contexto acumulado en la sesión;
- coste estimado por tarea;
- número de compresiones y reinicios;
- resultado obtenido después de la reducción del contexto.

También separaría el contexto necesario del contexto conveniente. Un repositorio completo puede parecer útil, pero las instrucciones irrelevantes, los registros antiguos y las respuestas repetidas aumentan el volumen sin mejorar la decisión.

Además del volumen, [la capacidad efectiva de un contexto largo](https://www.bpstrat.com.br/post/longer-context/) necesita ser probada en la tarea real: el límite anunciado no garantiza que el modelo encontrará y usará cada pieza de información con la misma calidad.

## Comprimir sin perder la tarea

Al compactar el historial, no me limitaría a borrar mensajes antiguos. Conservaría el objetivo, las restricciones, las decisiones ya tomadas, los archivos cambiados, las pruebas ejecutadas y los problemas aún abiertos. El resumen debe ser un artefacto verificable, no una nueva fuente de ambigüedad.

En tareas con una base de código grande, el coste del contexto debe incluirse en el diseño del flujo de trabajo. Antes de poner una automatización en producción, mediría el tamaño habitual de las solicitudes y fijaría un presupuesto por tarea.

El modelo es parte del coste. El contexto que le enviamos también es una decisión de ingeniería.
