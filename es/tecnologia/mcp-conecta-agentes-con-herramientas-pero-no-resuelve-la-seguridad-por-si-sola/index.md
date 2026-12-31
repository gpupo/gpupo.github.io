# MCP conecta agentes con herramientas, pero no resuelve la seguridad por sí sola

Published: 2025-06-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/mcp-conecta-agentes-con-herramientas-pero-no-resuelve-la-seguridad-por-si-sola/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/mcp/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Agentes, MCP

---

Un agente necesita consultar datos o realizar acciones en otros sistemas. Sin una interfaz común, cada integración requiere su propio conector, con diferentes formatos, autenticación y manejo de errores.

<figure class="editorial-photo">
  <img src="/assets/images/mcp/lock-and-key.webp" alt="Un candado de latón y dos llaves se encuentran en una mesa de madera." width="1264" height="1150" loading="lazy" decoding="async">
  <figcaption>Control de acceso con una llave física. Trougnouf / <a href="https://commons.wikimedia.org/wiki/File:Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El Protocolo de Contexto Modelo (MCP) intenta estandarizar parte de esta ruta, definiendo cómo una aplicación puede descubrir recursos y herramientas que ofrece un servidor e intercambiar mensajes con él.

Esta definición necesita un límite claro: **MCP es un protocolo de conmutación de contexto. No es el agente, no decide cuándo se debe realizar una acción y no hace que una integración sea segura por sí misma.** [Visión arquitectónica](https://modelcontextprotocol.io/docs/learn/architecture) El protocolo no determina cómo la aplicación utiliza el modelo ni cómo gestiona el contexto recibido.

## El host, el cliente y el servidor tienen diferentes responsabilidades

La arquitectura cuenta con tres participantes:

- **Anfitrión MCP:** la aplicación de IA que coordina las conexiones, presenta herramientas al modelo y aplica las reglas del producto;
- **Cliente MCP:** el componente creado por el host para mantener la comunicación con un servidor específico;
- **Servidor MCP:** el programa que ofrece datos u operaciones a través de las primitivas de protocolo.

Un host puede mantener varios clientes, normalmente uno para cada servidor, y puede ejecutarse en la misma máquina o en un servicio remoto.

```text
Pessoa
  │
  ▼
Aplicação de IA — host MCP
  │
  ├── cliente MCP ── servidor de arquivos
  ├── cliente MCP ── servidor de observabilidade
  └── cliente MCP ── servidor de CRM
```

Esta separación es importante porque el modelo no debe tener acceso sin restricciones al sistema operativo o a una API. El host elige qué servidores conectarse, qué primitivas exponer al modelo, qué llamadas permitir y cuándo solicitar confirmación humana.

## Lo que un servidor puede ofrecer

En la documentación vigente a partir de agosto de 2026, las tres primitivas de núcleo ofrecidas por los servidores son:

- **herramientas:** funciones ejecutables, como consultar una API, crear un registro u operar un archivo;
- **recursos:** fuentes de contexto, como el contenido de un documento, un esquema de base de datos o una respuesta de API;
- **solicita:** plantillas reutilizables para estructurar una interacción.

El cliente puede averiguar qué primitivas están disponibles antes de usarlas. Una herramienta declara el nombre, la descripción y el esquema de entrada; Esto ayuda al host a validar el formato y presentarlo al modelo.

El esquema reduce las ambigüedades de integración, pero no prueba que la llamada sea correcta. Una solicitud puede estar bien formada y aún así intentar eliminar el registro incorrecto, consultar datos a los que la persona no debería acceder o repetir una operación no idempotente.

## El flujo de una llamada

Considere una solicitud para reprogramar una reunión:

1. el anfitrión recibe la solicitud;
2. el modelo identifica que necesita consultar la agenda;
3. el anfitrión asocia la intención con una herramienta disponible;
4. el cliente envía la llamada al servidor MCP;
5. el servidor valida los argumentos y realiza la operación autorizada;
6. el resultado vuelve al host y entra en el contexto de la conversación.

Una política de producto podría detener el flujo antes del quinto paso y pedir confirmación. Haría esto cuando hay un efecto externo relevante: enviar un mensaje, modificar un horario, mover dinero, eliminar datos o cambiar una configuración de producción.

El protocolo organiza el descubrimiento y la llamada. La decisión sobre la confirmación, reversibilidad e impacto pertenece a la aplicación.

## MCP no solo significa HTTP

El texto anterior decía que la comunicación se realizaba a través de JSON-RPC sobre HTTP. La descripción estaba incompleta.

Los [especificación de transporte](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) publicado el 28 de julio de 2026 define dos transportes estandarizados:

- **stdio:** mensajes delimitados por línea en los flujos estándar de un proceso iniciado por el cliente, comunes en servidores locales;
- **HTTP en streaming:** cada mensaje se envía a un punto final HTTP, con una respuesta en JSON o un flujo SSE asociado con la solicitud.

También es posible el transporte personalizado. JSON-RPC define la codificación y la estructura de los mensajes; el transporte define cómo se entregan. Ni JSON-RPC ni HTTP solo son una propiedad de seguridad.

## Donde realmente entra la seguridad

El post original llamaba a MCP un “puente seguro”. Esta formulación ocultó las decisiones que la implementación aún necesita tomar.

Los [especificación de autorización](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) define un flujo basado en los estándares OAuth para transportes HTTP, pero la adopción de la autorización es opcional en el protocolo. `stdio`, la especificación misma ordena que las credenciales se obtengan del entorno, fuera de ese flujo de OAuth.

En la práctica, evaluaría al menos:

1. **Identidad:** ¿Qué persona, aplicación o proceso originó la solicitud?
2. **Autorización:** ¿Puede esta identidad ejecutar esta herramienta en este recurso?
3. **Alcance:** ¿El token solo permite operaciones necesarias?
4. **Validación:** ¿El servidor comprueba el esquema de dominio, los valores y las reglas?
5. **Confirmación:** ¿Qué efectos requieren la decisión humana antes de la ejecución?
6. **Auditoría:** ¿Se registran la entrada, la identidad, la herramienta y el resultado?
7. **Contención:** ¿Hay límites de tiempo, cantidad, coste y repetición?
8. **Recuperación:** ¿Se puede revertir o compensar la acción?

Para servidores remotos, también entran en juego TLS, validación de origen, protección de tokens y restricciones de red. Para servidores locales, los permisos de proceso, los directorios accesibles y las variables de entorno limitan el posible impacto. El oficial [prácticas de seguridad](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) detalles de guía riesgos como el robo de tokens, *confundido diputado* y el desvío de credenciales inadecuado.

## ¿Cuándo usaría MCP?

El MCP tiende a tener sentido cuando:

- la aplicación necesita conectar herramientas de diferentes fuentes;
- más de un host debe reutilizar las mismas integraciones;
- descubrimiento de capacidad en tiempo de ejecución es útil;
- el equipo quiere separar la interfaz ofrecida al agente de la implementación del sistema externo.

No adoptaría automáticamente el protocolo para una aplicación que llama a una sola API estable. En este caso, un cliente directo puede ser más simple de probar, operar y asegurar. Agregar un servidor MCP crea otro proceso o servicio, además de un límite de autorización y una dependencia de compatibilidad.

Tampoco convertiría cada punto final existente en una herramienta. El conjunto expuesto al agente debe ser más pequeño que la superficie total de la API. Las herramientas con un propósito específico, argumentos restringidos y efectos claros son más fáciles de revisar que una operación genérica capaz de ejecutar cualquier solicitud.

## Una decisión arquitectónica, no un sello

La ventaja de MCP es que hace que las capacidades de descubrimiento, descripción y llamada sean más interoperables, lo que reduce el trabajo de integración repetido cuando múltiples clientes y servidores necesitan colaborar.

El protocolo no elimina el resto de la arquitectura, pero el host aún necesita decidir qué puede ver el modelo, qué acciones puede proponer, qué llamadas están autorizadas y cómo se contendrá un fallo.

Mi recomendación es comenzar con una herramienta de lectura, alcance limitado y resultado verificable. Después de observar la autenticación, los registros, los errores y el comportamiento del host, se puede agregar una operación reversible. La autonomía debe crecer después de los controles, no antes de ellos.

> Nota de la versión: Este texto fue revisado el 7 de agosto de 2026 basado en
> documentación del protocolo `2026-07-28`. MCP continúa evolucionando; antes
> para implementar, compruebe la versión soportada por el host, el SDK y el servidor.
