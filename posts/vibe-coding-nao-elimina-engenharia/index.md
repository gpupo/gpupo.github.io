# Vibe coding não elimina engenharia

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/vibe-coding-nao-elimina-engenharia/
Tags: Vibe coding, Inteligência Artificial, Engenharia de Software, Segurança, Qualidade

---

Tenho visto uma pergunta no Threads, tanto de desenvolvedores quanto de gente que começou a programar com a ajuda de IA.

> “E agora? Como eu sei se o app que eu vibe-codei é seguro?”

Os comentários costumam ser engraçados. A pergunta me faz pensar em engenharia civil.

Com o pouco que sei de construção, provavelmente conseguiria montar uma barraca. Veria quanto balança com o vento, jogaria água por cima para descobrir se entra chuva e, depois de algumas tentativas, talvez topasse dormir nela.

Agora imagine que eu resolvesse construir uma casa de três andares. Sem saber calcular uma estrutura, avaliar o solo ou dimensionar uma fundação, como eu descobriria se é seguro morar ali?

Eu bateria nas paredes, mediria as rachaduras, colocaria peso no piso. Poderia examinar cada centímetro da casa e continuar com medo de entrar. Como saber o que procurar se eu nem sei o que deveria ter calculado antes de construir?

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-engenharia-inspecao.jpg" alt="Maquete de um edifício de concreto sendo examinada com lupa, paquímetro e nível." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Uma interface que parece pronta não mostra se as decisões estruturais foram tomadas nem quais margens ainda existem.</figcaption>
</figure>

## Os silos do moinho de arroz

Meu irmão tem um moinho de arroz. Quando instalaram três silos enormes lá, fiquei impressionado com a quantidade de concreto e de barras de ferro que usaram só para fazer as sapatas. Antes de erguer o primeiro recipiente de metal, já era preciso saber como distribuir aquela carga no terreno.

Depois que encheram os silos, houve um pequeno recalque. A estrutura cedeu alguns centímetros.

Foi esse detalhe que ficou na minha cabeça. O engenheiro tinha previsto quanto a estrutura poderia ceder sob as cargas esperadas e ainda operar com segurança. Aqueles centímetros estavam dentro da margem do projeto.

Se eu chegasse lá com uma trena depois de tudo pronto, como distinguiria um recalque previsto de um problema na fundação?

## Quando a barraca vira um SaaS

Uma página pessoal, um utilitário ou uma ferramenta interna com poucos usuários e dados pouco sensíveis talvez sejam o equivalente à minha barraca. Consigo experimentar, corrigir problemas e ter uma ideia razoável do risco que estou correndo.

Agora acrescente login, recuperação de senha, um banco de dados, documentos enviados pelos usuários e pagamentos. O aplicativo guarda dados pessoais, chama APIs externas e recebe webhooks. Equipes de vários clientes usam o mesmo sistema, cada uma com suas permissões.

Já temos filas, tarefas em segundo plano, arquivos para armazenar, backups, logs e deploy contínuo. E, em várias propostas de produto que vejo por aí, tudo isso já vem no primeiro pedido ao agente. A pessoa começa pelo prédio de vinte andares.

## O que um teste consegue responder?

Imagine que um usuário pertença a duas organizações. Ao trocar de uma para outra, a quais documentos ele deve continuar tendo acesso? Onde o sistema verifica essa permissão?

Posso automatizar esse teste assim que souber qual é a regra. Se ninguém tomou a decisão, o teste corre o risco de confirmar que o código continua fazendo o que sempre fez.

Um pentest pode revelar vulnerabilidades. Um scanner pode identificar dependências com falhas conhecidas. A análise estática examina o código e a dinâmica avalia a aplicação em execução. Uso como referência o [Secure Software Development Framework do NIST](https://csrc.nist.gov/pubs/sp/800/218/final) porque distribui as práticas de segurança ao longo do desenvolvimento.

Algumas perguntas que eu faria ainda durante o projeto são bem concretas.

- Quais dados precisamos guardar? Quem pode acessá-los e como se recupera uma conta?

- Quem tem acesso à produção? Onde ficam as credenciais e quanto estrago uma só delas pode causar se vazar?

- Um arquivo enviado pelo usuário pode acabar sendo executado? Uma URL fornecida por ele pode levar meu servidor a acessar a rede interna?

- Se uma integração externa der uma resposta inesperada, o que acontece? Onde estão os limites de confiança do sistema?

- Se eu perder o banco de dados agora, consigo restaurá-lo?

## O que faço com o código que a IA gerou?

**Eu trataria o aplicativo como protótipo até ter evidências para tratá-lo como produto.** Aproveitaria o trabalho que a IA fez na interface, nas regras de negócio, nas migrações, nas APIs, nos testes e na infraestrutura.

Começaria pelos caminhos que os dados percorrem. Onde entram? Como são validados? Quem os lê? A partir daí, dá para modelar ameaças, rever autenticação e autorização, verificar dependências e configurações e escrever testes para os usos indevidos que conseguimos prever.

Parte desse trabalho vai me dizer o que preciso observar em produção, como recuperar o sistema e o que vou ter que manter. Em boas equipes, quem cuida da qualidade, da segurança e da operação participa dessas decisões enquanto o produto está sendo construído.

## “Mas está funcionando”

Uma ponte que aguentou dez carros durante um teste vai aguentar dez mil ao longo dos anos? E um SaaS que funcionou comigo por uma semana, como vai se comportar com acessos simultâneos, ataques automatizados, quedas de conexão e falhas de outros serviços? Daqui a cinco anos, vou conseguir recuperar os dados que prometi guardar?

A dificuldade de construir software às vezes limitava a complexidade do que eu conseguia colocar de pé. Hoje posso fazer um pedido destes.

> crie autenticação, multi-tenancy, pagamentos, painel administrativo, upload de documentos, integração com Stripe, envio de e-mails e deploy.

Em minutos, posso ter na tela o resultado de dias ou semanas de programação. É uma das vantagens do vibe coding para experimentar uma ideia. Também posso chegar, em minutos, a um sistema que já não consigo explicar.

Por isso, acho que ganha importância o profissional que conhece o negócio, reconhece onde uma falha pode se propagar e sabe perguntar se fazia sentido construir o sistema daquela maneira. É dele que espero ouvir quanto a estrutura pode ceder e qual margem ainda temos.

Na tela, o prédio já está lá. **Quem calculou as sapatas?**

Continue a leitura com [as verificações de segurança que eu faria antes de transformar um protótipo em produto](/posts/vibe-coding-seguranca-minima-prototipo-produto/).
