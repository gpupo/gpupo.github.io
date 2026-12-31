# Cómo consulta mi agente la agenda a través de Thunderbird

Published: 2026-09-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/una-herramienta-mas-pequena-que-la-factura/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/uma-ferramenta-menor-que-a-conta/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Agentes de IA, Thunderbird, CLI, SQLite, Automatización, Privacidad

---

«¿Qué tengo mañana?» A mí me bastaba con abrir Thunderbird para averiguarlo. Mi agente de IA se ejecutaba en el mismo ordenador, pero aún no tenía una forma fiable de consultar la agenda.

<figure class="editorial-photo">
  <img src="/assets/images/uma-ferramenta-menor-que-a-conta/calculator.webp" alt="Una calculadora negra con una pantalla de doce dígitos y teclas grises." width="1064" height="1150" loading="lazy" decoding="async">
  <figcaption>Una calculadora de escritorio Casio. Mc681 / <a href="https://commons.wikimedia.org/wiki/File:Casio_calculator_JS-20WK_in_201901_002.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Podía conectar el agente a Google Calendar. Tendría que gestionar las credenciales, definir los permisos y mantener una integración más. Thunderbird ya sincronizaba mi calendario mediante CalDAV. ¿Podía aprovechar la copia que tenía en casa?

Creé `tb-calendar`, un comando que recibe un intervalo y devuelve los eventos en JSON. Thunderbird sigue encargándose de la sincronización.

```text
Google Calendar
      ↕
 Thunderbird
      ↓
 cache local
      ↓
 tb-calendar
      ↓
    JSON
      ↓
   agente
```

## ¿Dónde estaban los eventos?

Empecé por el archivo que me parecía más lógico, `local.sqlite`. Antes de escribir el código de lectura, revisé el esquema y conté los registros de cada calendario. Encontré todas las tablas que esperaba y ni un solo evento. Los del calendario sincronizado estaban en `cache.sqlite`.

El siguiente recuento fue más interesante. Para el mismo calendario encontré **511 eventos** en el archivo principal y **579** al incluir el WAL (*write-ahead log*). Parte de los cambios recientes seguía en ese archivo aparte.

Con Thunderbird abierto, la conexión habitual de solo lectura devolvía `database is locked`. Con `immutable=1` pude leer el archivo principal, pero en mi prueba quedaron fuera los cambios del WAL. Si lo hubiera dejado ahí, habría tenido una consulta que funcionaba y 68 eventos menos.

El comando `tb-calendar` copia `cache.sqlite` y su WAL en un directorio temporal privado. Si detecta cambios en los archivos de origen durante la copia, vuelve a intentarlo. Abre la copia con `mode=ro` y `query_only=ON` y elimina el directorio al terminar. No ejecuta ninguna sentencia SQL sobre la base de datos original.

## ¿Y si la reunión del jueves se ha trasladado al viernes?

Un `SELECT` me devuelve filas. Para reconstruir la agenda, necesito saber si una de las reuniones de una serie semanal se ha cancelado o ha cambiado de hora. La caché guarda por separado las horas y las zonas horarias, representa de forma específica los eventos de día completo y usa estructuras distintas para las repeticiones, las exclusiones y las modificaciones.

Usé Python y `python-dateutil`. Probé una serie semanal, una fecha excluida, una cita reprogramada y un evento de día completo. Al consultar un periodo amplio de mi calendario real, comprobé que cada una de las 36 excepciones aparecía una sola vez. Las pruebas automatizadas usan datos ficticios y cubren también la lectura del WAL, el acceso de solo lectura y la búsqueda de huecos libres.

## Qué recibe el agente

En el terminal puedo escribir `tb-calendar tomorrow`. También puedo consultar las citas de hoy, las de la semana, las de cualquier intervalo o los huecos libres. Para listar las reuniones de agosto de 2026, el agente puede ejecutar el mismo programa con `--json`.

```bash
tb-calendar query \
  --from 2026-08-01T00:00:00-03:00 \
  --to 2026-09-01T00:00:00-03:00 \
  --json
```

El intervalo termina a medianoche del primer día de septiembre, sin incluir ese instante. Las horas se expresan en `America/Sao_Paulo`. Este es un ejemplo simplificado con datos ficticios.

```json
{
  "events": [{
    "title": "Reunião de planejamento",
    "start": "2026-08-11T10:00:00-03:00",
    "end": "2026-08-11T10:30:00-03:00",
    "all_day": false,
    "location": null
  }]
}
```

Además de `title`, `start`, `end`, `all_day` y `location`, la herramienta puede devolver `busy` y `recurrence_id`. Dejé fuera las descripciones, las listas de invitados, las credenciales y las propiedades internas.

## ¿Qué hice en junio?

Más adelante usé el comando para los balances mensuales que preparo [en Obsidian](/es/tecnologia/como-gestiono-mis-notas-personales-en-el-3t-de-2026-los-conceptos-basicos-de-tomar-notas-y-mantener-registros/). Entre los 36 registros de junio encontré un posible duplicado, dos citas a la misma hora y títulos tan genéricos que solo con la agenda era imposible saber de qué trataban las reuniones.

La agenda me dice qué tenía previsto hacer. Una cita no demuestra que haya asistido. Un hueco tampoco demuestra que haya descansado.

La implementación también tiene límites. El comando consulta un único calendario autorizado y solo ve lo que Thunderbird ha sincronizado. Si la sincronización se retrasa, la respuesta se queda desactualizada. Aún necesito más ejemplos reales de zonas horarias personalizadas y eventos recurrentes de día completo. La herramienta no crea, modifica ni elimina eventos.

## ¿Qué merece la pena delegar?

En `AGENTS.md` anoté la ruta del ejecutable, un ejemplo de intervalo y la indicación de usar el comando en lugar de abrir mi perfil de Thunderbird. Como el agente se ejecuta en la misma máquina, bastaron unos parámetros previsibles y una respuesta estable en JSON. Me ahorré mantener un proceso en segundo plano, un servidor web o un servidor MCP.

Podría hacer algo parecido con una API, una base de datos local o un archivo si el formato y los permisos permiten automatizar la lectura sin eludir controles. Que yo tenga acceso a la información no significa que esté autorizado a delegar la consulta.

```text
sistema inteiro  ✗

operação autorizada
       ↓
  dados mínimos
       ↓
interface estável
       ↓
     agente
```

Antes de darle otra herramienta al agente, me haría las mismas preguntas.

1. ¿Estoy autorizado a delegar este acceso?

2. ¿Cuál es la operación mínima que responde a la pregunta?

3. ¿Puedo limitarla a la lectura?

4. ¿Qué datos puedo dejar fuera?

5. ¿Cómo indico la fuente, el intervalo y los límites de la respuesta?

6. ¿Puedo comprobar el resultado sin modificar la fuente?

Para decirme qué tengo mañana, al agente le basta con preguntar por un día. Thunderbird ya se ha encargado de traer la agenda.
