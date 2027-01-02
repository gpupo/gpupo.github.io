# Simplicidade, robustez e custo: três critérios para a arquitetura

Published: 2025-08-04
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/simplicidade-robustez-e-custo/
Tags: Arquitetura, Infraestrutura, Custos, Operações

---

Se eu separar uma operação em dois serviços e o segundo parar de responder, posso repetir a chamada sem executar a operação duas vezes? Essa pergunta pesa mais na minha escolha entre um monólito e microsserviços do que o tamanho que imagino para o sistema daqui a alguns anos.

<figure class="editorial-photo">
  <img src="/assets/images/simplicidade-robustez-e-custo/truss.webp" alt="Vigas metálicas formam triângulos ao longo de uma ponte sobre um rio." width="800" height="400" loading="lazy" decoding="async">
  <figcaption>Ponte em treliça. Leonard G. / <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg#Licensing">domínio público</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Antes de escolher uma arquitetura, eu tentaria equilibrar três critérios: simplicidade, robustez e custo. Eles não produzem a mesma resposta para todos os projetos, mas ajudam a tornar a decisão explícita.

## Simplicidade reduz o custo de mudança

Complexidade acidental é aquela que não pertence ao problema original, mas foi criada pela solução. Cada serviço, fila, protocolo e integração adiciona contexto que alguém precisará entender, testar e operar.

Uma arquitetura simples reduz o tempo para uma pessoa nova contribuir, facilita diagnosticar uma falha e diminui a quantidade de lugares que precisam ser alterados para uma mudança pequena.

Antes de adicionar uma tecnologia, eu escolheria uma mudança frequente e compararia os passos para fazê-la hoje e com a arquitetura proposta. Se a economia for difícil de demonstrar, já tenho um custo a investigar.

## Robustez não é ausência de falhas

Para avaliar a robustez, eu observaria como a equipe identifica, entende e contém uma falha.

Quanto mais componentes e conexões existem, mais combinações de falha aparecem. Um monólito bem testado e operado em uma máquina pode ter comportamento mais previsível do que dezenas de serviços distribuídos que a equipe não domina.

Eu observaria:

- como uma dependência indisponível afeta o fluxo;
- se uma operação pode ser repetida sem duplicar efeitos;
- como o sistema retorna a um estado conhecido;
- quem recebe o alerta e sabe agir;
- qual parte continua funcionando durante a falha.

## A infraestrutura também é uma decisão de produto

A nuvem é valiosa quando elasticidade, serviços gerenciados ou variabilidade de uso compensam o preço. Para uma carga estável e intensa, um servidor dedicado pode ser mais previsível. Colocation ou uma arquitetura híbrida também podem ser alternativas.

Não é uma decisão entre “nuvem” e “servidor próprio” para sempre. É uma comparação do custo total, incluindo operação, transferência de dados, disponibilidade, conhecimento da equipe e esforço para mudar de plataforma.

Quando os trade-offs também envolvem domínio, estrutura de times e objetivos de negócio, o trabalho de [Software Strategy da BP STRAT](https://www.bpstrat.com.br/servicos/software-strategy.html) conecta essas decisões à evolução técnica do sistema.

A redundância pode aumentar a robustez e a conta. Um serviço gerenciado pode poupar trabalho e tornar a migração mais cara. No exemplo dos dois serviços, eu incluiria na comparação o trabalho de descobrir se a segunda operação terminou quando a resposta não chegou.
