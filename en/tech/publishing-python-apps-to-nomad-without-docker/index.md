# Publishing Python apps to Nomad without Docker

Published: 2026-08-05
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/publishing-python-apps-to-nomad-without-docker/
Language: en
Portuguese original: https://www.gpupo.com/artigos/publicando-apps-python-no-nomad-sem-docker/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: Python, Nomad, DevOps, Deploy, Homelab

---

Docker solves many problems. In a small environment, it can also introduce problems that don't yet exist: building images, operating a registry, maintaining layers, distributing artifacts, and figuring out where a version is running.

<figure class="editorial-photo">
  <img src="/assets/images/publicando-apps-python-no-nomad-sem-docker/server-computing.webp" alt="Rows of servers and cables are visible through open cabinet doors." width="1280" height="853" loading="lazy" decoding="async">
  <figcaption>Wikimedia Foundation servers, shown as an example of physical infrastructure. Victor Grigas / <a href="https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_35.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

I had few internal Python applications to publish in a homelab with Nomad, Consul and Traefik. They needed an API, a URL, TLS, *health checks* and a predictable path to get back online after a `git push`. They didn't need portability between providers or dozens of replicas.

For this context, my decision was to run Python directly through Nomad's `raw_exec` driver. The application environment is isolated in `.venv`, created by `uv`, and the publication process follows this flow:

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

In this environment, the complete path usually takes between 15 and 20 seconds. This number describes a small application, a local network, and a single replica. It is not a promise of latency for any pipeline.

## The problem was not running Python

Uploading a FastAPI with `uvicorn` is simple. Work begins when the service needs to remain operable after the first demonstration.

I needed to answer basic questions:

- Where is the data that survives a deployment?
- Which user can change a job in Nomad?
- How does the proxy discover the port of the new instance?
- How does an allocation stop receiving traffic when the application fails?
- How to ensure that the running process received the new code?

A container image is a common answer to part of these questions. In this case, it would create another operational cycle: build, version, send to a registry and download the image to the node chosen by the scheduler. This is suitable when there are many services, multiple environments, or a strong need for portability. For a small collection of internal applications, I preferred to keep the deployable artifact as a Git repository and a reproducible *virtual environment*.

## Three borders make deployment easier to operate

My organization separates code, data, and operational identity.

```text
/home/appuser/minha-aplicacao/
├── current/  ← repositório Git, código, especificações e scripts
└── data/     ← uploads, SQLite, logs e outros dados persistentes
```

`current/` is disposable. If the directory is lost, I can recreate it with a `git clone` and `uv sync`. `data/` does not participate in this disposal; needs backup, own permissions, and an explicit decision about recovery.

This distinction avoids a common mistake in simple deployments: treating the entire application directory as if it had the same life cycle. Code must be replaceable. Data needs to survive replacement.

The second limit is identity. The pipeline uses a user dedicated to deployment, not a personal account or `root`. In my case, this user can query the cluster and perform only the operations necessary to plan, apply and restart jobs.

This is not a complete security border. In a more sensitive infrastructure, I would replace `sudo` broad permissions with Nomad ACLs, namespace policies, and a secret manager. Still, limiting the pipeline account already greatly reduces the risk of turning a CI key into unrestricted administrative access to the host.

## What Nomad needs to know

The job describes the process, port, resources and how to check if the application is healthy. A sufficient snippet for a small API is this:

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

Nomad chooses the door. The Consul receives the service record and the result of the *health check*. Traefik uses this information to find a healthy allocation and route the request. The application does not need to know the external port, nor does the proxy need to be manually configured with each deployment.

The `/health` endpoint deserves attention. It should not rely on a slow or unstable call to an external service just to prove that the process exists. I would start with a short check of the application and add critical dependencies only when the semantics of the service justify it.

## `nomad job run` does not notice a code change

This was the most important lesson from the flow.

The scheduler compares the job specification. It does not keep track of the contents of the Git directory used by the process. If the HCL remains the same and only the Python code has changed, running `nomad job run` can maintain the existing allocation. `uvicorn` continues running the version that was already in memory.

Therefore, after updating the repository and synchronizing dependencies, the pipeline explicitly restarts the job:

```bash
set -euo pipefail

cd /home/appuser/minha-aplicacao/current
uv sync

sudo nomad job plan deploy/minha-aplicacao.nomad.hcl
sudo nomad job run deploy/minha-aplicacao.nomad.hcl
sudo nomad job restart -on-error=fail minha-aplicacao
```

`plan` makes a specification change visible before applying it. `restart` restarts the process within the existing allocation, causing it to load the content that was just downloaded by Git. The `-on-error=fail` parameter also prevents an execution without TTY from stopping waiting for a confirmation that the runner cannot respond to.

There is a cost: a restart may cause brief unavailability when there is a single replica. For applications that cannot accept this range, I would use more than one allocation, a workload-compatible update strategy, and a way to share or externalize state.

## The pipeline should carry little context

The Forgejo workflow has a small responsibility: authenticating with the host, updating the checkout and calling the versioned script within the application.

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

The SSH keys and host address are in Forgejo secrets and variables. The `deploy.sh` script is in the repository. This division makes it easier to review what is application behavior and what is environment configuration.

I would avoid focusing all deployment on YAML. When the operational logic grows, a versioned script is easier to test locally, run over SSH during a diagnostic, and share with someone else who needs to operate the service.

## When this choice works

I would use this model when the application has these characteristics:

- few replicas and low initial volume;
- hosts that the team manages directly;
- simple Python application, launched by a known process;
- separate checkout data and covered by backup;
- dependencies reproducible by `uv.lock`;
- need to publish quickly without maintaining your own registry.

It's also a good starting point for internal tools, prototypes that already need disciplined operation, and small APIs that will be evolved little by little.

The model is no longer comfortable when the service needs to scale horizontally with local state, meet strong isolation requirements, or run in environments that do not support native processes on the host. In these cases, a container image, registry, complete ACLs and a more structured platform compensate for the additional complexity.

## What would I improve before treating this as a platform

The flow already delivers applications, but it is not yet a finished platform.

I would put these evolutions before increasing the number of services too much:

1. automate rollback to a previous version of the job and checkout;
2. replace secrets in environment variables with an integration with Vault or equivalent mechanism;
3. enable ACLs and remove generic permissions from `sudo`;
4. record Git version, job version and *health check* result in each deployment;
5. Define a strategy for shared data before adding replicas.

These points do not invalidate the initial choice. They indicate where simplicity starts to take its toll. The advantage of starting small is being able to see this moment clearly, rather than loading a more complex platform before you need it.

## Conclusion

For this homelab, running Python directly on Nomad was a decision to reduce operational surface. The result does not depend on abandoning containers as a principle; it depends on recognizing that the delivery cycle needs to be proportionate to the number of applications, the team and the risk.

If I were to apply this idea in another environment, I would start by separating code from data, creating a limited deploy user, adding a health endpoint and making the restart that puts the new version running explicit. Only then would I decide whether the cost of a registry and images brings enough benefit to the real problem.
