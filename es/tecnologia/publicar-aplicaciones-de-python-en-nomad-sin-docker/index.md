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
Tags: Python, Nómada, DevOps, Despliegue, Homelab

---

Docker resuelve muchos problemas, pero en un entorno pequeño, también puede introducir problemas que aún no existen: crear imágenes, operar un registro, mantener capas, distribuir artefactos y averiguar dónde se está ejecutando una versión.

<figure class="editorial-photo">
  <img src="/assets/images/publicando-apps-python-no-nomad-sem-docker/server-computing.webp" alt="Las filas de servidores y cables son visibles a través de puertas abiertas del gabinete." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>Servidores de la Fundación Wikimedia, mostrados como ejemplo de infraestructura física. Victor Grigas / <a href="https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_35.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Tenía pocas aplicaciones internas de Python para publicar en un homelab con Nomad, Cónsul y Traefik. Necesitaban una API, una URL, TLS, *controles sanitarios* y un camino predecible para volver a estar en línea después de un `git push`. No necesitaban portabilidad entre proveedores o docenas de réplicas.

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

## El problema no estaba ejecutando Python

Cargar una FastAPI con `uvicorn` es sencillo. El trabajo comienza cuando el servicio necesita permanecer operativo después de la primera demostración.

Necesitaba responder a preguntas básicas:

- ¿Dónde están los datos que sobreviven a una implementación?
- ¿Qué usuario puede cambiar un trabajo en Nomad?
- ¿Cómo descubre el proxy el puerto de la nueva instancia?
- ¿Cómo deja de recibir tráfico una asignación cuando falla la aplicación?
- ¿Cómo asegurar que el proceso en ejecución recibió el nuevo código?

Una imagen de contenedor es una respuesta común a parte de estas preguntas. En este caso, crearía otro ciclo operativo: compilar, versión, enviar a un registro y descargar la imagen al nodo elegido por el planificador. Esto es adecuado cuando hay muchos servicios, múltiples entornos o una gran necesidad de portabilidad. Para una pequeña colección de aplicaciones internas, preferí mantener el artefacto desplegable como un repositorio Git y una solución reproducible. *entorno virtual*.

## Tres fronteras hacen que el despliegue sea más fácil de operar

Mi organización separa el código, los datos y la identidad operativa.

```text
/home/appuser/minha-aplicacao/
├── current/  ← repositório Git, código, especificações e scripts
└── data/     ← uploads, SQLite, logs e outros dados persistentes
```

`current/` es desechable. Si el directorio se pierde, puedo recrearlo con un `git clone` y `uv sync`. `data/` no participa en esta eliminación; necesita copia de seguridad, permisos propios y una decisión explícita sobre la recuperación.

Esta distinción evita un error común en implementaciones simples: tratar todo el directorio de aplicaciones como si tuviera el mismo ciclo de vida. El código debe ser reemplazable. Los datos deben sobrevivir al reemplazo.

El segundo límite es la identidad. La canalización utiliza un usuario dedicado a la implementación, no una cuenta personal o `root`. En mi caso, este usuario puede consultar el clúster y realizar solo las operaciones necesarias para planificar, aplicar y reiniciar trabajos.

No es una frontera de seguridad completa. En una infraestructura más sensible, reemplazaría los permisos amplios `sudo` con ACL Nomad, políticas de espacio de nombres y un administrador secreto. Aún así, limitar la cuenta de canalización ya reduce en gran medida el riesgo de convertir una clave de CI en acceso administrativo sin restricciones al host.

## Lo que Nomad necesita saber

El trabajo describe el proceso, el puerto, los recursos y cómo comprobar si la aplicación está en buen estado. Un fragmento suficiente para una API pequeña es este:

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

El Cónsul recibe el registro de servicio y el resultado de la operación. *chequeo de salud*. Traefik utiliza esta información para encontrar una asignación saludable y enrutar la solicitud. La aplicación no necesita conocer el puerto externo, ni el proxy necesita configurarse manualmente con cada implementación.

El punto final `/health` merece atención. No debe depender de una llamada lenta o inestable a un servicio externo solo para demostrar que el proceso existe. Comenzaría con una breve comprobación de la aplicación y agregaría dependencias críticas solo cuando la semántica del servicio lo justifique.

## `nomad job run` no nota un cambio de código

Esta fue la lección más importante del flujo.

El programador compara la especificación del trabajo. No realiza un seguimiento del contenido del directorio Git utilizado por el proceso. Si la HCL sigue siendo la misma y solo el código Python ha cambiado, ejecutando `nomad job run` puede mantener la asignación existente. `uvicorn` continúa ejecutando la versión que ya estaba en memoria.

Por lo tanto, después de actualizar el repositorio y sincronizar las dependencias, la canalización reinicia explícitamente el trabajo:

```bash
set -euo pipefail

cd /home/appuser/minha-aplicacao/current
uv sync

sudo nomad job plan deploy/minha-aplicacao.nomad.hcl
sudo nomad job run deploy/minha-aplicacao.nomad.hcl
sudo nomad job restart -on-error=fail minha-aplicacao
```

`plan` hace visible un cambio de especificación antes de aplicarlo. `restart` reinicia el proceso dentro de la asignación existente, haciendo que cargue el contenido que acaba de descargar Git. El parámetro `-on-error=fail` también evita que una ejecución sin TTY deje de esperar una confirmación de que el corredor no puede responder.

Hay un costo: un reinicio puede causar una breve falta de disponibilidad cuando hay una sola réplica. Para las aplicaciones que no pueden aceptar este rango, usaría más de una asignación, una estrategia de actualización compatible con la carga de trabajo y una forma de compartir o externalizar el estado.

## El gasoducto debe tener poco contexto

El flujo de trabajo de Forgejo tiene una pequeña responsabilidad: autenticarse con el host, actualizar la comprobación y llamar al script versionado dentro de la aplicación.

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
- anfitriones que el equipo gestiona directamente;
- simple aplicación Python, lanzada por un proceso conocido;
- datos de pago separados y cubiertos por la copia de seguridad;
- dependencias reproducibles por `uv.lock`;
- necesita publicar rápidamente sin mantener su propio registro.

También es un buen punto de partida para herramientas internas, prototipos que ya necesitan un funcionamiento disciplinado y pequeñas API que se irán desarrollando poco a poco.

El modelo ya no es cómodo cuando el servicio necesita escalar horizontalmente con el estado local, cumplir con fuertes requisitos de aislamiento o ejecutarse en entornos que no admiten procesos nativos en el host. En estos casos, una imagen de contenedor, registro, ACL completas y una plataforma más estructurada compensan la complejidad adicional.

## ¿Qué mejoraría antes de tratar esto como una plataforma?

El flujo ya ofrece aplicaciones, pero aún no es una plataforma terminada.

Yo pondría estas evoluciones antes de aumentar demasiado el número de servicios:

1. automatizar el retroceso a una versión anterior del trabajo y el pago;
2. reemplazar los secretos en las variables de entorno con una integración con Vault o mecanismo equivalente;
3. habilitar ACL y eliminar permisos genéricos de `sudo`;
4. versión Git, versión de trabajo y *chequeo de salud* en cada despliegue;
5. Definir una estrategia para compartir datos antes de agregar réplicas.

Estos puntos no invalidan la elección inicial. Indican dónde la simplicidad comienza a pasar factura. La ventaja de comenzar pequeño es poder ver este momento claramente, en lugar de cargar una plataforma más compleja antes de que la necesite.

## Conclusión

Para este homelab, ejecutar Python directamente en Nomad fue una decisión de reducir la superficie operativa. El resultado no depende de abandonar los contenedores como principio; depende de reconocer que el ciclo de entrega debe ser proporcional al número de aplicaciones, el equipo y el riesgo.

Si tuviera que aplicar esta idea en otro entorno, empezaría por separar el código de los datos, crear un usuario de despliegue limitado, agregar un punto final de salud y reiniciar la nueva versión para que funcione de forma explícita. Solo entonces decidiría si el coste de un registro y las imágenes aportan suficientes beneficios al problema real.
