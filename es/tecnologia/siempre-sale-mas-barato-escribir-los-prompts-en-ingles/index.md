# ¿Siempre sale más barato escribir los prompts en inglés?

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/siempre-sale-mas-barato-escribir-los-prompts-en-ingles/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/prompts-em-ingles-e-tokenizacao/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, LLM, Costes, Ingeniería de prompts

---

Dos prompts que dicen casi lo mismo en inglés y en portugués pueden consumir cantidades distintas de tokens. ¿Cuál consume menos y por cuánto? Depende de la redacción, del vocabulario del modelo y de su algoritmo de tokenización. Lo mediría con el modelo que vaya a usar.

<figure class="editorial-photo">
  <img src="/assets/images/prompts-em-ingles-e-tokenizacao/translation.webp" alt="Cuatro escenas iluminadas muestran figuras en túnicas azules y rojas sosteniendo libros." width="278" height="265" loading="lazy" decoding="async">
  <figcaption>Carlos V de Francia encarga traducciones de las obras de Aristóteles. Artista desconocido / <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

La documentación de Hugging Face sobre [algoritmos de tokenización](https://huggingface.co/docs/transformers/main/es/tokenizer_summary) muestra por qué la misma palabra se puede dividir de diferentes maneras dependiendo del vocabulario y el algoritmo. BPE, Unigram y WordPiece, por ejemplo, no aplican las mismas reglas de segmentación.

## Cuando importa

En una llamada aislada, la reducción de algunos tokens puede no cambiar ninguna decisión. En un flujo de volumen alto, una diferencia recurrente puede afectar el presupuesto. El impacto debe calcularse con el número real de solicitudes y la lista de precios actual.

El cálculo debe considerar más que el idioma del prompt:

- número de llamadas;
- cantidad de contexto enviado;
- tokens de entrada y salida;
- precio del modelo;
- coste de traducción o revisión;
- impacto en la calidad de la respuesta.

Traducir todo al inglés también puede cambiar los términos del dominio. Un nombre de producto, una regla legal o una instrucción operativa pueden perder precisión cuando se reescriben solo para ahorrar tokens. Por lo tanto, el recuento y la calidad deben ser parte de la misma prueba.

## ¿Cómo lo mediría?

Antes de cambiar el idioma de los prompts, crearía un conjunto de ejemplos reales y compararía las dos versiones en el mismo modelo. La prueba debería medir:

1. tokens de entrada y de salida, por separado;
2. latencia;
3. coste estimado;
4. tasa de respuestas correctas;
5. necesidad de revisión humana.

Se puede usar un tokenizador para estimar el tamaño, pero el precio final debe calcularse de acuerdo con la política del proveedor y la configuración real del servicio.

También vale la pena probar prompts en varios idiomas. Los términos técnicos, los nombres de API y los comandos pueden permanecer en el idioma utilizado por la documentación, mientras que la explicación y la salida permanecen en portugués. Esta opción debe cumplir con los mismos criterios de calidad y coste.

Solo cambiaría de idioma si la comparación mostrara un ahorro tras incluir el tiempo de revisión, sin una pérdida apreciable de calidad.
