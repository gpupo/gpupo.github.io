# Como o histórico da sessão afeta o custo de usar um LLM

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/custo-da-janela-de-contexto/
Tags: LLM, IA, Custos, Desenvolvimento, Observabilidade

---

Trabalhando com LLMs em produção, percebi que duas chamadas ao mesmo modelo podiam ter custos bem diferentes, mesmo quando a pergunta final era curta.

<figure class="editorial-photo">
  <img src="/assets/images/custo-da-janela-de-contexto/abacus.webp" alt="Desenho em preto e branco de um ábaco com fileiras numeradas de contas." width="1280" height="904" loading="lazy" decoding="async">
  <figcaption>Ábaco para contagem. Pearson Scott Foresman / <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Abacus_%28PSF%29.png#Licensing">domínio público</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Numa sessão de desenvolvimento, a pergunta pode ir acompanhada de arquivos, instruções, mensagens anteriores e resultados de ferramentas. O que pesa na conta é quanto desse histórico volta a cada chamada.

## O limite precisa ser visível

Em uma configuração que usei, o preço de alguns modelos subia quando a entrada passava de um limite próximo de 200 mil tokens. Esse limite dependia do modelo e da tabela de preços da época.

Se a equipe não consegue ver o tamanho das requisições, a primeira indicação do aumento pode vir na fatura.

Eu adicionei ao meu agente de codificação um alerta para avisar quando a sessão atravessa um limite configurado. O alerta não interrompe automaticamente o trabalho. Ele permite decidir se vale compactar o histórico, abrir uma nova sessão ou continuar pagando pelo contexto acumulado.

## O que medir

Para controlar o custo, eu acompanharia:

- tokens de entrada por chamada;
- tokens de saída;
- contexto acumulado na sessão;
- custo estimado por tarefa;
- número de compactações e reinícios;
- resultado obtido depois da redução de contexto.

Também separaria contexto necessário de contexto conveniente. Um repositório inteiro pode parecer útil, mas instruções irrelevantes, logs antigos e respostas repetidas aumentam o volume sem melhorar a decisão.

Além do volume, [a capacidade efetiva de um contexto longo](https://www.bpstrat.com.br/post/longer-context/) precisa ser testada na tarefa real: o limite anunciado não garante que o modelo localizará e usará cada informação com a mesma qualidade.

## Compactar sem perder a tarefa

Compactação não deveria ser apenas cortar mensagens antigas. Eu preservaria o objetivo, as restrições, decisões já tomadas, arquivos alterados, testes executados e problemas ainda abertos. O resumo precisa ser um artefato verificável, não uma nova fonte de ambiguidade.

Em tarefas com codebase grande, o custo de contexto precisa entrar no desenho do workflow. Antes de colocar uma automação em produção, eu mediria o tamanho típico das requisições e definiria um orçamento por tarefa.

Escolher quanto contexto enviar também é uma decisão de engenharia.
