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
Tags: AI, LLM, Costes, Ingeniería rápida

---

El número de tokens de un mensaje depende del idioma, del texto y del vocabulario y el algoritmo de tokenización que utiliza el modelo. Dos instrucciones con significado similar, una en inglés y otra en portugués, pueden producir diferentes recuentos. La dirección y el tamaño de esta diferencia deben medirse en el modelo elegido.

<figure class="editorial-photo">
  <img src="/assets/images/prompts-em-ingles-e-tokenizacao/translation.webp" alt="Cuatro escenas iluminadas muestran figuras en túnicas azules y rojas sosteniendo libros." width="278" height="265" loading="lazy" decoding="async">
  <figcaption>Carlos V de Francia encarga traducciones de las obras de Aristóteles. Artista desconocido / <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Charles_V_ordonnant_la_traduction_d%27Aristote_copy.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

La documentación de Hugging Face sobre [algoritmos de tokenización](https://huggingface.co/docs/transformers/main/es/tokenizer_summary) muestra por qué la misma palabra se puede dividir de diferentes maneras dependiendo del vocabulario y el algoritmo. BPE, Unigram y WordPiece, por ejemplo, no aplican las mismas reglas de segmentación.

## Cuando importa

En una llamada aislada, la reducción de algunos tokens puede no cambiar ninguna decisión. En un flujo de volumen alto, una diferencia recurrente puede afectar el presupuesto. El impacto debe calcularse con el número real de solicitudes y la lista de precios actual.

El cálculo debe considerar más que el lenguaje del indicador:

- número de llamadas;
- cantidad de contexto enviado;
- tokens de entrada y salida;
- precio del modelo;
- coste de traducción o revisión;
- impacto en la calidad de la respuesta.

Traducir todo al inglés también puede cambiar los términos del dominio. Un nombre de producto, una regla legal o una instrucción operativa pueden perder precisión cuando se reescriben solo para guardar tokens. Por lo tanto, el recuento y la calidad deben ser parte de la misma prueba.

## ¿Cómo lo mediría?

Antes de cambiar el idioma de las indicaciones, crearía un conjunto de ejemplos reales y compararía las dos versiones en el mismo modelo. La prueba debería medir:

1. tokens de entrada;
2. latencia;
3. costo estimado;
4. tasa de respuestas correctas;
5. necesidad de revisión humana.

Se puede usar un tokenizador para estimar el tamaño, pero el precio final debe calcularse de acuerdo con la política del proveedor y la configuración real del servicio.

También vale la pena probar los comandos mixtos. Los términos técnicos, los nombres de API y los comandos pueden permanecer en el idioma utilizado por la documentación, mientras que la explicación y la salida permanecen en portugués. Esta opción debe cumplir con los mismos criterios de calidad y costo.

El punto no es declarar un idioma ganador. Los tokens son una unidad de costo, pero el idioma solo debe cambiarse después de que la comparación muestre ahorros sin pérdida material de calidad.
