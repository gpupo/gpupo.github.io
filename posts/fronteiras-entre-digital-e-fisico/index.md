# Quando os dados dos sensores mudam uma decisão na fábrica

Published: 2024-05-07
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/fronteiras-entre-digital-e-fisico/
Tags: Indústria, IoT, Dados, Automação, Operações

---

Uma fábrica pode ganhar sensores, dashboards e software novo e continuar com a mesma parada recorrente. Se a informação chega tarde demais ou ninguém sabe quem pode agir, o problema continua lá.

<figure class="editorial-photo">
  <img src="/assets/images/fronteiras-entre-digital-e-fisico/industrial-robot.webp" alt="Braço robótico laranja trabalha junto a metal incandescente." width="400" height="400" loading="lazy" decoding="async">
  <figcaption>Automação industrial em uma fundição. KUKA Roboter GmbH, Bachmann / <a href="https://commons.wikimedia.org/wiki/File:Automation_of_foundry_with_robot.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Automation_of_foundry_with_robot.jpg#Licensing">domínio público</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Eu começaria pela decisão que o dado precisa orientar. Depois de medir o que acontece, interpretar o resultado e agir, é preciso medir de novo para saber se algo mudou.

## O ciclo precisa começar pelo processo

Em uma operação puxada, a produção responde à demanda real em vez de fabricar apenas com base em previsão. Para isso funcionar, a empresa precisa enxergar o que está acontecendo com rapidez suficiente para ajustar capacidade, estoque e logística.

As tecnologias disponíveis podem ajudar em partes diferentes do ciclo:

- sensores coletam eventos e condições do processo;
- conectividade transmite os dados;
- armazenamento preserva histórico e contexto;
- análise identifica desvios e restrições;
- software apoia a decisão;
- robótica ou pessoas executam a ação;
- novas medições mostram se a intervenção funcionou.

O que me interessa é quanto tempo conseguimos tirar do intervalo entre identificar um problema e tomar uma decisão útil.

## Por onde começar

Eu começaria por um gargalo conhecido, não por uma lista de tecnologias. Alguns exemplos são uma parada recorrente, uma inspeção manual demorada, uma divergência de estoque ou uma etapa cuja qualidade só é verificada tarde demais.

Depois, definiria o mínimo necessário:

1. qual evento precisa ser observado;
2. qual decisão depende dessa informação;
3. quem pode agir;
4. qual latência é aceitável;
5. como o processo funciona se o sistema estiver indisponível.

Mesmo com um painel completo, quem opera a linha precisa saber como continuar o trabalho se a automação falhar.

## Não transformar tudo em software

Digitalizar uma operação também pode significar adicionar dependência, custo de integração e novos pontos de falha. O produto ou processo precisa gerar algum benefício mensurável: menos espera, menos desperdício, menor variação, mais segurança ou melhor capacidade de planejar.

Eu testaria a integração nesse primeiro gargalo e mediria o resultado antes de ampliá-la.

Se o dado chegasse mais cedo, que decisão mudaria na fábrica?
