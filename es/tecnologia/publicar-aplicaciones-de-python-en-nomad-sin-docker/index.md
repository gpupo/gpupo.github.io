# Publicar aplicaciones de Python en Nomad sin Docker

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/publicar-aplicaciones-de-python-en-nomad-sin-docker/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/publicando-apps-python-no-nomad-sem-docker/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Python, Nomad, DevOps, Despliegue, Homelab

---

Docker resuelve muchos problemas, pero en un entorno pequeño, también puede introducir problemas que aún no existen: crear imágenes, operar un registro, mantener capas, distribuir artefactos y averiguar dónde se está ejecutando una versión.

<figure class="editorial-photo">
  <img src="/assets/images/publicando-apps-python-no-nomad-sem-docker/server-computing.webp" alt="Las filas de servidores y cables son visibles a través de puertas abiertas del gabinete." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>Servidores de la Fundación Wikimedia, mostrados como ejemplo de infraestructura física. Victor Grigas / <a href="https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_35.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Tenía que desplegar unas cuantas aplicaciones internas de Python en mi homelab con Nomad, Consul y Traefik. Necesitaban una API, una URL, TLS, comprobaciones de estado y una forma previsible de volver a estar disponibles después de un `git push`. Podía prescindir de la portabilidad entre proveedores y de decenas de réplicas.

Para este contexto, mi decisión fue ejecutar Python directamente a través del controlador `raw_exec` de Nomad. El entorno de la aplicación está aislado en `.venv`, creado por `uv`, y el proceso de publicación sigue este flujo:

```text
git push
  → Forgejo Actions
  → SSH no host de deploy
  → git pull
  → uv sync
  → nomad job plan
  → nomad job run
  → nomad job restart
  → Consul valida a saúde
  → Traefik passa a rotear
```

En este entorno, la ruta completa suele tardar entre 15 y 20 segundos. Este número describe una pequeña aplicación, una red local y una sola réplica. No es una promesa de latencia para ninguna canalización.

## Lo difícil viene después de arrancar Python

Arrancar una aplicación FastAPI con `uvicorn` es sencillo. El trabajo empieza cuando hay que mantenerla en funcionamiento después de la primera demostración.

Necesitaba responder a preguntas básicas:

- ¿Dónde se guardan los datos que deben sobrevivir a cada despliegue?
- ¿Qué usuario puede modificar un job de Nomad?
- ¿Cómo descubre el proxy el puerto de la nueva instancia?
- ¿Cómo deja de recibir tráfico una asignación cuando falla la aplicación?
- ¿Cómo asegurar que el proceso en ejecución recibió el nuevo código?

Una imagen de contenedor resuelve parte del problema, pero tendría que construirla, asignarle una versión, subirla a un registro y descargarla en el nodo que elija el planificador. Con muchos servicios, varios entornos o requisitos de portabilidad, ese trabajo puede compensar. Para mis pocas aplicaciones internas preferí desplegar el código desde un repositorio Git y recrear el entorno virtual.

## Tres fronteras hacen que el despliegue sea más fácil de operar

Mi organización separa el código, los datos y la identidad operativa.

```text
/home/appuser/minha-aplicacao/
├── current/  ← repositório Git, código, especificações e scripts
└── data/     ← uploads, SQLite, logs e outros dados persistentes
```

`current/` es desechable. Si el directorio se pierde, puedo recrearlo con un `git clone` y `uv sync`. `data/` no participa en esta eliminación; necesita copia de seguridad, permisos propios y una decisión explícita sobre la recuperación.

Esta distinción evita un error común en implementaciones simples: tratar todo el directorio de aplicaciones como si tuviera el mismo ciclo de vida. El código debe ser reemplazable. Los datos deben sobrevivir al reemplazo.

El segundo límite es la identidad. El pipeline usa una cuenta exclusiva para el despliegue, distinta de mi cuenta personal y de `root`. Puede consultar el clúster y ejecutar solo las operaciones necesarias para planificar, aplicar y reiniciar los jobs.

En un entorno más sensible sustituiría los permisos amplios de `sudo` por ACL de Nomad, políticas por espacio de nombres y un gestor de secretos. Limitar la cuenta del pipeline ya reduce el riesgo de que una clave de CI dé acceso administrativo sin restricciones al servidor.

## Lo que Nomad necesita saber

En el job de Nomad describo el proceso, el puerto, los recursos y la comprobación de estado de la aplicación. Para una API pequeña basta con algo así.

```hcl
job "minha-aplicacao" {
  datacenters = ["homelab"]
  type        = "service"

  group "api" {
    network {
      port "http" {}
    }

    service {
      name = "minha-aplicacao"
      port = "http"

      check {
        type     = "http"
        path     = "/health"
        interval = "30s"
        timeout  = "3s"
      }
    }

    task "api" {
      driver = "raw_exec"
      user   = "appuser"

      config {
        command = "/home/appuser/minha-aplicacao/current/.venv/bin/uvicorn"
        args = [
          "app.main:app",
          "--app-dir", "/home/appuser/minha-aplicacao/current",
          "--host", "0.0.0.0",
          "--port", "${NOMAD_PORT_http}",
        ]
      }

      resources {
        cpu    = 200
        memory = 256
      }
    }
  }
}
```

Nomad elige el puerto. Consul recibe el registro del servicio y el resultado de la comprobación de estado. Traefik usa esa información para dirigir la petición a una instancia que funciona. La aplicación puede ignorar el puerto externo y me ahorro reconfigurar el proxy a mano en cada despliegue.

El punto final `/health` merece atención. No debe depender de una llamada lenta o inestable a un servicio externo solo para demostrar que el proceso existe. Comenzaría con una breve comprobación de la aplicación y agregaría dependencias críticas solo cuando la semántica del servicio lo justifique.

## Por qué `nomad job run` puede dejar el código anterior en ejecución

Esta fue la lección más importante del flujo.

El planificador compara la especificación del job. No sigue los cambios en el directorio Git que usa el proceso. Si solo cambia el código Python y el HCL sigue igual, `nomad job run` puede conservar la asignación existente. En ese caso, `uvicorn` sigue ejecutando la versión que tenía en memoria.

Por eso el pipeline reinicia explícitamente el job después de actualizar el repositorio y sincronizar las dependencias.

```bash
set -euo pipefail

cd /home/appuser/minha-aplicacao/current
uv sync

sudo nomad job plan deploy/minha-aplicacao.nomad.hcl
sudo nomad job run deploy/minha-aplicacao.nomad.hcl
sudo nomad job restart -on-error=fail minha-aplicacao
```

`plan` hace visible un cambio de especificación antes de aplicarlo. `restart` reinicia el proceso dentro de la asignación existente, haciendo que cargue el contenido que acaba de descargar Git. El parámetro `-on-error=fail` también evita que una ejecución sin TTY deje de esperar una confirmación de que el corredor no puede responder.

Con una sola réplica, el reinicio puede interrumpir el servicio unos instantes. Si la aplicación no admite esa pausa, usaría varias asignaciones, una estrategia de actualización adecuada a la carga y una forma de compartir el estado o guardarlo fuera del proceso.

## Qué necesita saber el pipeline de despliegue

El flujo de Forgejo solo tiene que autenticarse en el servidor, actualizar la copia de trabajo de Git y llamar al script que versiono junto con la aplicación.

```yaml
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: linux-amd64
    steps:
      - name: Atualizar e publicar
        run: |
          ssh appuser@deploy-host '
            set -euo pipefail
            git -C /home/appuser/minha-aplicacao/current pull --ff-only
            /home/appuser/minha-aplicacao/current/deploy/deploy.sh
          '
```

Las claves SSH y la dirección de host están en los secretos y variables de Forgejo. El script `deploy.sh` está en el repositorio. Esta división facilita la revisión de qué es el comportamiento de la aplicación y qué es la configuración del entorno.

Cuando la lógica operativa crece, un script versionado es más fácil de probar localmente, ejecutar sobre SSH durante un diagnóstico y compartir con alguien que necesita operar el servicio.

## Cuando esta elección funciona

Yo usaría este modelo cuando la aplicación tenga estas características:

- pocas réplicas y bajo volumen inicial;
- servidores que el equipo administra directamente;
- simple aplicación Python, lanzada por un proceso conocido;
- datos guardados fuera de la copia de trabajo de Git e incluidos en las copias de seguridad;
- dependencias reproducibles por `uv.lock`;
- necesita publicar rápidamente sin mantener su propio registro.

También es un buen punto de partida para herramientas internas, prototipos que ya necesitan un funcionamiento disciplinado y pequeñas API que se irán desarrollando poco a poco.

El modelo ya no es cómodo cuando el servicio necesita escalar horizontalmente con el estado local, cumplir con fuertes requisitos de aislamiento o ejecutarse en entornos que no admiten procesos nativos en el host. En estos casos, una imagen de contenedor, registro, ACL completas y una plataforma más estructurada compensan la complejidad adicional.

## ¿Qué mejoraría antes de tratar esto como una plataforma?

El flujo ya ofrece aplicaciones, pero aún no es una plataforma terminada.

Yo pondría estas evoluciones antes de aumentar demasiado el número de servicios:

1. automatizar la vuelta a una versión anterior tanto del job como de la copia de trabajo de Git;
2. reemplazar los secretos en las variables de entorno con una integración con Vault o mecanismo equivalente;
3. habilitar ACL y eliminar permisos genéricos de `sudo`;
4. registrar la versión de Git, la del job y el resultado de la comprobación de estado en cada despliegue;
5. definir una estrategia para compartir datos antes de agregar réplicas.

Estos puntos no invalidan la elección inicial. Indican dónde la simplicidad comienza a pasar factura. La ventaja de comenzar pequeño es poder ver este momento claramente, en lugar de cargar una plataforma más compleja antes de que la necesite.

## Conclusión

Para este homelab, ejecutar Python directamente en Nomad fue una decisión de reducir la superficie operativa. El resultado no depende de abandonar los contenedores como principio; depende de reconocer que el ciclo de entrega debe ser proporcional al número de aplicaciones, el equipo y el riesgo.

Si tuviera que aplicar esta idea en otro entorno, empezaría por separar el código de los datos, crear un usuario de despliegue limitado, agregar un punto final de salud y reiniciar la nueva versión para que funcione de forma explícita. Solo entonces decidiría si el coste de un registro y las imágenes aportan suficientes beneficios al problema real.
