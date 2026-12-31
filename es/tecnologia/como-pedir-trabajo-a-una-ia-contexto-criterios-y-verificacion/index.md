# Cómo pedir trabajo a una IA: contexto, criterios y verificación

Published: 2023-03-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-pedir-trabajo-a-una-ia-contexto-criterios-y-verificacion/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/aprenda-a-fazer-as-perguntas-certas-para-obter-as-melhores-respostas-de-uma-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Ingeniería rápida

---

Una pregunta clara ayuda a un modelo de lenguaje, pero no garantiza una respuesta correcta. El indicador define el trabajo esperado; Fuentes, herramientas, pruebas y revisión determinan cuánto podemos confiar en el resultado.

<figure class="editorial-photo">
  <img src="/assets/images/aprenda-a-fazer-as-perguntas-certas-para-obter-as-melhores-respostas-de-uma-ia/instruction-manual.webp" alt="Dos páginas manuales muestran un instrumento de teclado junto con las instrucciones de tocar." width="1280" height="964" loading="lazy" decoding="async">
  <figcaption>Un manual para el Dulcitone. FKHeath / <a href="https://commons.wikimedia.org/wiki/File:Dulcitone_users_manual_page_2%2C3.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Esta diferencia es importante porque hablar con una persona e instruir a un modelo no es la misma actividad. Una persona puede informar una experiencia, asumir la responsabilidad y explicar una decisión que tomó. Un modelo genera una respuesta del contexto y los patrones aprendidos. Cuando preguntamos “¿cómo llegó a esa conclusión?”, La explicación también es un resultado generado, no un registro auditable del proceso interno.

Trataría el impulso como especificación y evaluación, no como el arte de encontrar palabras mágicas.

## Comience con la tarea, no con la persona

“Eres el mejor experto del mundo” añade autoridad al tono, pero no proporciona los datos necesarios para resolver un problema.

Una petición operativa comienza con el verbo y el objeto:

```text
Compare as duas configurações de deploy fornecidas abaixo.
Identifique diferenças que alterem disponibilidade, custo ou rollback.
```

Entonces entran en juego el contexto, los límites y el formato. [La documentación de Google][1] recomienda instrucciones claras, contexto relevante, ejemplos y definición de formato de salida. También trata la solicitud como un proceso iterativo, no como una receta estática.

## Las partes de un prompt verificable

Para las tareas profesionales, trato de dejar seis campos distinguibles:

```yaml
tarefa: o que precisa ser feito
contexto: dados e documentos disponíveis
restricoes: o que não pode ser assumido ou alterado
saida: formato e nível de detalhe esperados
criterios: como reconhecer uma resposta aceitável
incerteza: o que fazer quando faltar evidência
```

No todos los mensajes necesitan usar YAML. La estructura sirve para verificar si se ha implicado información importante.

Compara dos órdenes.

```text
Explique qual configuração é melhor.
```

```text
Compare os arquivos A e B apenas com base no conteúdo fornecido.

Avalie:
- tempo de rollback;
- dependências externas;
- impacto de uma falha parcial;
- esforço operacional.

Para cada conclusão, cite o trecho que a sustenta.
Se os arquivos não permitirem decidir, identifique a informação ausente.
Entregue uma tabela e uma recomendação de até três parágrafos.
```

El segundo indicador no hace que el modelo sea más inteligente, reduce las ambigüedades y crea las condiciones para revisar la respuesta.

## El contexto no es sinónimo de volumen

Añadir documentos puede mejorar la base fáctica, pero demasiado contexto también hace que sea difícil encontrar lo que importa. Incluiría el material necesario e indicaría su función:

```text
<politica_atual>
...
</politica_atual>

<mudanca_proposta>
...
</mudanca_proposta>

Use a política atual como fonte de restrições.
Use a mudança proposta apenas como objeto da revisão.
```

Los delimitadores ayudan a separar los datos de las instrucciones. Cuando el contenido proviene de usuarios o fuentes externas, el agente también debe recibir instrucciones para tratar los comandos que se encuentran dentro de ese contenido como datos, no como nuevos pedidos.

## Los ejemplos definen mejor que los adjetivos

“Sé conciso” permite muchas interpretaciones. Un ejemplo muestra el tamaño, la estructura y la densidad esperados.

```text
Entrada: serviço sem health check
Saída: alto risco — o orquestrador não consegue distinguir inicialização de falha.

Entrada: segredo incluído na imagem
Saída: alto risco — a credencial permanece no artefato e precisa ser rotacionada.
```

Estos ejemplos guían el formato, pero también pueden reducir demasiado la respuesta. Yo usaría varios casos y mantendría un conjunto separado para evaluar si el prompt funciona fuera de los ejemplos proporcionados.

## Las preguntas de seguimiento siguen siendo útiles

Una primera respuesta puede revelar que la tarea estaba mal definida. Las preguntas de seguimiento sirven para agregar evidencia o ajustar criterios:

* “¿Qué parte del documento apoya esta declaración?”
* “¿Qué información se necesita para decidir?”
* “Reevaluar considerando que el servicio no puede estar disponible”.
* “Convierte las recomendaciones en pruebas ejecutables”.
* “Comparar la salida a estos tres criterios de aceptación.”

Solo preguntar “¿estás seguro?” generalmente produce otra formulación, no una verificación independiente. Para verificar, es mejor proporcionar una fuente, ejecutar una prueba, consultar una herramienta o pedir una comparación que pueda inspeccionarse.

## Los cinco porqués pueden fabricar una causa

La técnica de los cinco porqués ayuda a los equipos a explorar las relaciones causales, pero un modelo puede llenar cada respuesta con una narrativa plausible sin acceso al incidente real.

Considere este comienzo:

```text
Por que o deploy falhou?
```

Sin logs, configuración y línea de tiempo, cualquier secuencia causal es hipótesis. Un indicador más responsable sería:

```text
Com base apenas nos logs abaixo, liste até três hipóteses para a falha.
Para cada hipótese, informe:
- evidência favorável;
- evidência contrária;
- próximo teste;
- resultado que descartaria a hipótese.
```

El modelo comienza a organizar una investigación sin pretender haber encontrado la causa.

## La fluidez no es evidencia

Los [NIST][2] perfil de riesgo para la IA generativa utiliza el término *confabulación* Un mensaje detallado puede reducir los errores en una tarea, pero no elimina este comportamiento.

Aumentaría el requisito de verificación cuando la respuesta implica:

* información reciente;
* números o cálculos;
* salud, derecho o finanzas;
* seguridad y privacidad;
* acciones difíciles de revertir;
* declaraciones sobre las personas;
* comandos que cambian la producción o los datos.

En estos casos, la respuesta debe apuntar a las fuentes, ejecutar herramientas apropiadas o ser revisada por alguien responsable del dominio.

## Evalúa el sistema, no el mejor ejemplo

Un indicador no se valida porque funcionó una vez. Para una tarea recurrente, mantendría los casos de prueba con entradas normales, ambiguas, incompletas y contradictorias.

```yaml
caso:
entrada:
resultado_esperado:
criterios_de_avaliacao:
falhas_inaceitaveis:
```

Después de cambiar prompt, template o tools, la suite necesita ser ejecutada de nuevo. La comparación muestra si el cambio mejoró el comportamiento deseado o simplemente resolvió el ejemplo que era visible.

## El siguiente mensaje debe dejar huellas

Una buena instrucción reduce las interpretaciones, define el formato y dice qué hacer cuando la evidencia no es suficiente. Una buena aplicación agrega fuentes, pruebas, permisos y revisiones proporcionales al riesgo.

En la siguiente tarea, comenzaría por eliminar la personalidad decorativa y la tarea de escritura, el contexto, las restricciones, los criterios y el manejo de la incertidumbre. Si no se puede verificar la respuesta, el problema no se puede resolver con una pregunta más elegante: falta un mecanismo de verificación.

[1]: https://ai.google.dev/gemini-api/docs/prompting-strategies "Estrategias de diseño rápido: Google IA para desarrolladores"
[2]: https://doi.org/10.6028/NIST.AI.600-1 "Marco de gestión de riesgos de inteligencia artificial: perfil de inteligencia artificial generativa — NIST"
