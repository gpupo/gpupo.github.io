# Segurança em dependências transitivas

Published: 2026-06-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Canonical: https://www.gpupo.com/notas/2026-06-11-seguranca-em-dependencias-transitivas/

---

Segurança não é só o código que a gente escreve. Numa auditoria de rotina (`uv audit`), achamos vulnerabilidades críticas em dependências transitivas (como `idna` e `starlette`). Nenhuma estava declarada diretamente no projeto, mas iam pra produção. A correção? Atualização controlada no lockfile, sincronização e re-teste. Segurança também é disciplina operacional.

<figure class="editorial-photo">
  <img src="/assets/images/2026-06-11-seguranca-em-dependencias-transitivas/dependency-graph.webp" alt="Setas entre quatro vértices mostram dependências diretas e indiretas." width="281" height="144" loading="lazy" decoding="async">
  <figcaption>Grafo de dependências entre quatro elementos. Laurensmast / <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Dependencygraph.png#Licensing">domínio público</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>
