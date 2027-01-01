# A vulnerabilidade pode estar na dependência que você não declarou

Published: 2026-06-11
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/seguranca-dependencias-transitivas/
Tags: Segurança, Python, Dependências, DevOps, CI/CD

---

Uma biblioteca que a gente instala pode trazer outros pacotes. São as dependências transitivas. Algumas delas chegam à produção sem que o nome apareça na lista de dependências diretas do projeto.

<figure class="editorial-photo">
  <img src="/assets/images/seguranca-dependencias-transitivas/chain.webp" alt="Elos metálicos interligados em diagonal, com as extremidades desfocadas." width="800" height="600" loading="lazy" decoding="async">
  <figcaption>Detalhe de uma corrente. Toni Lozano / <a href="https://commons.wikimedia.org/wiki/File:Broad_chain_closeup.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Numa verificação de rotina com `uv audit`, encontrei pacotes Python vulneráveis em produção que eu não tinha declarado diretamente no `pyproject.toml`.

## A correção não exigiu código novo

Pude manter o código da aplicação como estava. Atualizei de forma controlada as versões no lockfile, sincronizei o ambiente e repeti as verificações.

O fluxo foi:

1. executar a auditoria e identificar a cadeia afetada;
2. atualizar as dependências transitivas no lockfile;
3. sincronizar o ambiente a partir desse lockfile;
4. executar a auditoria novamente;
5. rodar a suíte de testes;
6. observar o comportamento da aplicação antes de promover a mudança.

Na execução que registrei depois da atualização, a auditoria analisou 53 pacotes e não apontou vulnerabilidades ativas. Os 199 testes automatizados passaram.

## O lockfile é parte da operação

Um lockfile não é apenas um detalhe de reprodutibilidade. Ele registra a árvore que será instalada e permite revisar a mudança antes de colocá-la em produção. Se cada ambiente resolve dependências de maneira diferente, o resultado da auditoria também fica difícil de interpretar.

Eu trataria a cadeia como um componente do sistema:

- auditoria periódica e também em mudanças relevantes;
- atualização controlada, com diff revisável;
- testes de regressão depois da atualização;
- geração de artefatos reproduzíveis;
- pipeline que impeça promover uma vulnerabilidade conhecida sem uma decisão explícita.

Também vale observar o contexto do alerta. Uma vulnerabilidade em uma biblioteca pode exigir uma configuração específica para ser explorável, mas isso não é motivo para ignorar a atualização. É motivo para documentar o risco e decidir com evidência.

Se eu revisar só os arquivos escritos pela equipe, deixo de fora parte do que roda em produção. Por isso, automatizaria a verificação da árvore inteira e testaria a aplicação depois de cada correção.
