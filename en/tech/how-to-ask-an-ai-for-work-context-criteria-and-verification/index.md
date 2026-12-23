# How to ask an AI for work: context, criteria and verification

Published: 2023-03-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/how-to-ask-an-ai-for-work-context-criteria-and-verification/
Language: en
Portuguese original: https://www.gpupo.com/artigos/aprenda-a-fazer-as-perguntas-certas-para-obter-as-melhores-respostas-de-uma-ia/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Prompt Engineering

---

A clear question helps a language model, but it does not guarantee a correct answer. The prompt defines the expected work; Sources, tools, testing, and review determine how much we can trust the result.

<figure class="editorial-photo">
  <img src="/assets/images/aprenda-a-fazer-as-perguntas-certas-para-obter-as-melhores-respostas-de-uma-ia/instruction-manual.webp" alt="Two manual pages show a keyboard instrument alongside playing instructions." width="1280" height="964" loading="lazy" decoding="async">
  <figcaption>A manual for the Dulcitone. FKHeath / <a href="https://commons.wikimedia.org/wiki/File:Dulcitone_users_manual_page_2%2C3.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Uncropped WebP copy.</figcaption>
</figure>

This difference matters because talking to a person and instructing a model are not the same activity. A person can report an experience, take responsibility, and explain a decision they made. A model generates a response from context and learned patterns. When we ask “how did you come to that conclusion?”, the explanation is also a generated output, not an auditable record of the internal process.

I would treat prompting as specification and evaluation, not as the art of finding magic words.

## Start with the task, not the persona

“You are the best expert in the world” adds authority to the tone, but does not provide the data needed to solve a problem.

An operational request begins with the verb and the object:

```text
Compare as duas configurações de deploy fornecidas abaixo.
Identifique diferenças que alterem disponibilidade, custo ou rollback.
```

Then context, limits and format come in. [Google's prompting documentation][1] recommends clear instructions, relevant context, examples, and output format definition. It also treats prompting as an iterative process, not a static recipe.

## The parts of a verifiable prompt

For professional tasks, I try to leave six distinguishable fields:

```yaml
tarefa: o que precisa ser feito
contexto: dados e documentos disponíveis
restricoes: o que não pode ser assumido ou alterado
saida: formato e nível de detalhe esperados
criterios: como reconhecer uma resposta aceitável
incerteza: o que fazer quando faltar evidência
```

Not every prompt needs to use YAML. The structure serves to check whether important information has been implied.

Compare two orders.

```text
Explique qual configuração é melhor.
```

```text
Compare os arquivos A e B apenas com base no conteúdo fornecido.

Avalie:
- tempo de rollback;
- dependências externas;
- impacto de uma falha parcial;
- esforço operacional.

Para cada conclusão, cite o trecho que a sustenta.
Se os arquivos não permitirem decidir, identifique a informação ausente.
Entregue uma tabela e uma recomendação de até três parágrafos.
```

The second prompt doesn't make the model smarter. It reduces ambiguities and creates conditions for reviewing the answer.

## Context is not synonymous with volume

Adding documents can improve the factual basis, but too much context also makes it difficult to find what matters. I would include the necessary material and indicate its function:

```text
<politica_atual>
...
</politica_atual>

<mudanca_proposta>
...
</mudanca_proposta>

Use a política atual como fonte de restrições.
Use a mudança proposta apenas como objeto da revisão.
```

Delimiters help separate data from instructions. When content comes from users or external sources, the agent also needs to be instructed to treat commands found within that content as data, not new orders.

## Examples define better than adjectives

“Be concise” allows for many interpretations. An example shows expected size, structure and density.

```text
Entrada: serviço sem health check
Saída: alto risco — o orquestrador não consegue distinguir inicialização de falha.

Entrada: segredo incluído na imagem
Saída: alto risco — a credencial permanece no artefato e precisa ser rotacionada.
```

These examples guide the format, but they can also narrow the answer too much. I would use varied cases and keep a separate set to evaluate whether the prompt works outside of the examples provided.

## Follow-up questions still help

A first response may reveal that the task was poorly defined. Follow-up questions serve to add evidence or adjust criteria:

* “Which part of the document supports this statement?”
* “What information is needed to decide?”
* “Reevaluate considering that the service cannot be unavailable.”
* “Turn recommendations into executable tests.”
* “Compare the output to these three acceptance criteria.”

Just asking “are you sure?” usually produces another formulation, not an independent verification. To verify, it's best to provide a source, run a test, consult a tool, or ask for a comparison that can be inspected.

## The five whys can manufacture a cause

The five whys technique helps teams explore causal relationships, but a model can fill each answer with a plausible narrative without access to the actual incident.

Consider this start:

```text
Por que o deploy falhou?
```

Without logs, configuration and timeline, any causal sequence is hypothesis. A more responsible prompt would be:

```text
Com base apenas nos logs abaixo, liste até três hipóteses para a falha.
Para cada hipótese, informe:
- evidência favorável;
- evidência contrária;
- próximo teste;
- resultado que descartaria a hipótese.
```

The model starts to organize an investigation without pretending to have found the cause.

## Fluency is not evidence

The [NIST][2] risk profile for generative AI uses the term *confabulation* for false or incorrect content presented with confidence. A detailed prompt can reduce errors in a task, but it does not eliminate this behavior.

I would increase the verification requirement when the answer involves:

* recent information;
* numbers or calculations;
* health, law or finance;
* security and privacy;
* actions difficult to reverse;
* statements about people;
* commands that change production or data.

In these cases, the answer must point to sources, run appropriate tools, or be reviewed by someone responsible for the domain.

## Evaluate the system, not the best example

A prompt is not validated because it worked once. For a recurring task, I would maintain test cases with normal, ambiguous, incomplete, and adversarial inputs.

```yaml
caso:
entrada:
resultado_esperado:
criterios_de_avaliacao:
falhas_inaceitaveis:
```

After changing prompt, template, or tools, the suite needs to be run again. The comparison shows whether the change improved the desired behavior or just resolved the example that was visible.

## The next prompt needs to leave traces

A good instruction reduces interpretations, defines the format and tells what to do when the evidence is not enough. A good application adds sources, testing, permissions and review proportional to the risk.

In the next task, I would start by removing the decorative persona and writing task, context, constraints, criteria and handling of uncertainty. If the answer cannot be checked, the problem cannot be solved with a more elegant question: a verification mechanism is missing.

[1]: https://ai.google.dev/gemini-api/docs/prompting-strategies "Prompt design strategies — Google AI for Developers"
[2]: https://doi.org/10.6028/NIST.AI.600-1 "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile — NIST"
