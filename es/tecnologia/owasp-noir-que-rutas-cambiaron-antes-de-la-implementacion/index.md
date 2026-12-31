# OWASP Noir: ¿qué rutas cambiaron antes de la implementación?

Published: 2026-12-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/owasp-noir-que-rutas-cambiaron-antes-de-la-implementacion/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/owasp-noir-e-governanca-de-apis/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-12
Tags: APIs, Seguridad de la información, Gobernanza, Ingeniería de software, OWASP, OpenAPI

---

Un equipo cambia la versión de una API y actualiza el contrato. La versión anterior desaparece de la documentación. Esto no responde a la pregunta operativa: ¿alguien desactivó la versión anterior en todos los entornos?

La pregunta también se aplica en la dirección opuesta. Una ruta puede existir en código pero no estar activa en producción. Puede depender de una configuración, estar detrás de una puerta de enlace o pertenecer a un servicio que ni siquiera está desplegado en ese entorno.

[OWASP Noir](https://owasp.org/projects/noir) me llamó la atención porque ayuda a investigar esta diferencia antes de publicar una versión. Lee el código e inventarios de los puntos de entrada que puede identificar: rutas, métodos HTTP, parámetros y, cuando está disponible, los archivos de origen. Un rastreador depende de lo que puede descubrir en la aplicación en ejecución. Una ruta sin un enlace en la interfaz puede pasar desapercibida y aún aparecer en el análisis de código. [Noir Documentation](https://owasp-noir.github.io/noir/get_started/overview/)

## Tres mapas de la misma API
{: #three-maps-from-the-same-api }

Separaría tres cosas que normalmente aparecen mezcladas en la discusión:

1. **El contrato.** Lo que el equipo dice que mantiene y para quién. Una especificación OpenAPI puede ser parte de este registro.
2. **El código.** Lo que una revisión de repositorio puede identificar. Aquí es donde Noir ayuda.
3. **El despliegue.** Lo que está activo en cada host y entorno, quién puede acceder a él y bajo qué condiciones. Buscaría esta respuesta en los registros de implementación, en la configuración de la puerta de enlace y en el inventario de la nube, cruzando la versión implementada con las reglas de acceso para cada entorno.

[OWASP trata la mala gestión de inventario como un riesgo de seguridad de API](https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management/). La recomendación incluye el registro de hosts, versiones, entornos y quién debería tener acceso a la red. Ninguna lista extraída de un solo repositorio responde a todo esto.

El trabajo útil está en los desacuerdos. Si el código tiene una ruta que no aparece en el contrato, quiero saber si es interna, si se quedó atrás en una migración o si debe documentarse. Si la ruta ha desaparecido del código, pero una versión anterior sigue desplegada, la jubilación aún no ha terminado.

<figure class="editorial-photo">
  <a href="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp">
    <img src="/assets/images/owasp-noir-e-governanca-de-apis-diagrama.webp" alt="Diagrama con contrato, código y despliegue convergente para revisión en la solicitud pull. oasdiff, Spectral y Apicurio aparecen en el contrato; Noir en el código; despliegue, puerta de enlace y acceso en despliegue." width="1440" height="1080" loading="lazy" decoding="async">
  </a>
  <figcaption>El contrato, el código y la implementación proporcionan diferentes pruebas para la revisión. El diagrama representa el flujo que propondría, con la validación del equipo. Haga clic para ampliar.</figcaption>
</figure>

## El informe que pondría en la solicitud de extracción

La característica más interesante de Noir, para mí, es la [Git review comparison](https://owasp-noir.github.io/noir/usage/more_features/diff/). Separa las rutas agregadas, eliminadas y cambiadas. Dependiendo de lo que el analizador pueda reconocer, también señala cambios en los requisitos de acceso. La documentación en sí misma señala que un fallo de análisis puede hacer que una ruta aparezca como eliminada. Trataría cada cambio como una pista para revisar, no un veredicto.

Imagine una solicitud de extracción que agregue una operación de exportación. Un inventario con cientos de líneas hace que este cambio sea fácil de omitir. En la solicitud de extracción, una nueva línea con el archivo de origen le permite preguntar: **¿Quién necesita exportar estos datos y en qué entornos?** Si el requisito era el acceso interno, el revisor ya sabe lo que necesita para comprobar el código y la configuración de la implementación.

Para esta comparación en CI, la revisión de referencia debe estar disponible: en GitHub Actions, `fetch-depth: 0` es una forma de evitar el checkout superficial. El lado nuevo incluye archivos no rastreados; Si la ruta analizada no existiera en la revisión anterior, todas sus rutas aparecerán como agregadas. Yo verificaría estas condiciones antes de interpretar el volumen de cambios. [Git diff catchas](https://owasp-noir.github.io/noir/usage/more_features/diff/#diffing-against-a-git-revision)

Empezaría con un servicio que el equipo conoce bien. Usaría la salida `markdown-table`, preparada para los comentarios de solicitud de extracción, sin bloquear la fusión, y revisaría una muestra con quien mantenga la API. Antes de adoptar una regla de bloqueo, me gustaría saber si el informe hizo cambios que los revisores habrían pasado por alto, y cuánto trabajo tomó separar las señales útiles del ruido.

## Tres proyectos para completar la revisión

Noir te ayuda a entender lo que ha cambiado en el código. Colocaría tres proyectos junto a él, cada uno respondiendo una pregunta diferente.

**[oasdiff](https://github.com/oasdiff/oasdiff): ¿El cambio rompe el contrato?** Compara dos versiones de la especificación OpenAPI y señala incompatibilidades con clientes existentes. Hacer obligatorio un campo previamente opcional, por ejemplo, puede romper una integración sin agregar o quitar una sola ruta. Es la primera que pondría en la misma solicitud de extracción Noir: una muestra lo que cambió en el código; la otra, lo que cambió en el compromiso con aquellos que usan la API.

**[Espectral](https://stoplight.io/open-source/spectral): ¿El contrato sigue las reglas del equipo?** Spectral aplica reglas a la especificación. Comenzaría con una pequeña regla, como requerir documentación de una operación obsoleta para señalar su reemplazo. El equipo ya no necesitaría verificar esta convención a mano en cada revisión. El resultado dice si el documento cumple con la regla, no si el servicio se comporta como promete el documento.

**[Registro Apicurio](https://www.apicur.io/registry/): ¿Dónde está la versión aprobada del contrato?** Es un registro versionado para artefactos como especificaciones OpenAPI, esquemas de eventos y definiciones de herramientas MCP. [Las características de descubrimiento de agentes y las herramientas MCP son experimentales y están deshabilitadas de forma predeterminada](https://www.apicur.io/registry/docs/apicurio-registry/3.5.x/getting-started/assembly-agent-registry-quickstart.html#agent-data-and-feature-flags_registry). Esto es importante cuando varios equipos, servicios y agentes necesitan consultar la misma versión sin depender de archivos dispersos. El registro puede indicarle qué contrato se publicó; Vincular ese contrato a la versión en ejecución sigue siendo el trabajo de la implementación.

No instalaría los cuatro desde el principio. **Noir y Oasdiff** Agregaría Spectral cuando hay reglas que el equipo repite en cada revisión, y el registro cuando encuentra el contrato correcto comienza a tomar tiempo.

## ¿Dónde usaría un agente?

En [Cuando el atacante también tiene un agente de IA](/es/tecnologia/cuando-el-atacante-tambien-tiene-un-agente-de-ia/), escribí sobre la perspectiva de alguien que mira un sistema desde el exterior. Aquí estoy interesado en lo que el equipo puede hacer con la información que ya tienen: el código, las revisiones y las decisiones de implementación.

Noir proporciona un contexto estructurado para la revisión asistida por IA. Yo usaría un agente para resumir lo que ha cambiado, señalar el archivo que soporta cada observación y listar lo que aún necesita ser confirmado. Comenzaría con reglas estáticas, sin la característica opcional de inferir rutas con un modelo. Si necesitara esta característica para un marco mal cubierto, mantendría los resultados inferidos separados de los extraídos y verificaría qué se enviaría al proveedor antes de usar código privado. La documentación [detalles de lo que se envía a la](https://owasp-noir.github.io/noir/get_started/ai_power/#what-gets-sent) proveedor, incluyendo el contenido completo de los archivos seleccionados, y lista [proveedores disponibles](https://owasp-noir.github.io/noir/usage/ai_providers/).

Mi criterio para adoptar la herramienta es simple: necesita ayudar a alguien a tomar una mejor decisión sobre un cambio concreto. Si el resultado es simplemente más inventario para mantener, el equipo ha ganado otra cola. Si un cambio de acceso llega al revisor con suficiente evidencia para tomar una decisión antes de la implementación, el inventario comienza a servir la revisión.

*Este texto se basa en la documentación del proyecto y OWASP. No ejecuté las herramientas para este artículo; el ejemplo de exportación es hipotético.*
