# A capacidade de produzir software não é a capacidade de operar software

Published: 2027-01-02
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/
Tags: Arquitetura de software, Automação, Inteligência Artificial, Obsidian, Gestão de operações

---

Quando quero registrar uma intenção de compra, posso abrir o Obsidian, escolher a pasta e preencher os campos de uma nota. Também posso pedir a um agente que faça esse registro para mim.

Já experimentei os dois caminhos. Também usei o agente para registrar informações sobre potenciais clientes.

O agente opera localmente e tem acesso aos mesmos [arquivos Markdown que uso no Obsidian](/posts/publicar-parte-do-vault-obsidian/). Um arquivo `AGENTS.md` descreve o contexto e as regras de trabalho.

<figure class="editorial-photo">
  <a href="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/nota-em-markdown.webp">
    <img src="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/nota-em-markdown.webp" alt="Posso escrever uma nota no Obsidian ou pedir ao agente local que siga as regras do AGENTS.md. Os dois caminhos usam os mesmos arquivos Markdown." width="1440" height="810" loading="eager" decoding="async">
  </a>
  <figcaption>Posso abrir no Obsidian a nota que o agente escreveu e continuar trabalhando nela. <a href="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/nota-em-markdown.webp">Ampliar o diagrama</a>.</figcaption>
</figure>

O Obsidian continua sendo a interface que uso para trabalhar com as notas. O que construí em torno dele foi uma maneira de admitir dois operadores sobre os mesmos arquivos.

Isso me fez voltar a uma pergunta que deixei em [*A enchente de software*](/posts/a-enchente-de-software/). O que acontece quando a capacidade de produzir software cresce mais depressa que a de absorvê-lo?

Nos meus experimentos, comecei a questionar uma premissa dessa discussão. Se parte do trabalho de operar uma aplicação também puder ser delegada a um agente, até onde conseguimos ampliar a capacidade de operação com a atenção humana de que dispomos?

## A quantos projetos conseguimos voltar?

Na palestra [*Build the Workshop Before the Software Factory*](https://www.youtube.com/watch?v=JNexz3Tbiu8), Armin Ronacher apresenta dados das suas sessões de trabalho com o agente de programação Pi.

<figure class="editorial-photo">
  <a href="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/armin-ronacher.webp">
    <img src="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/armin-ronacher.webp" alt="Armin Ronacher segura um microfone diante de uma projeção." width="1440" height="1180" loading="lazy" decoding="async">
  </a>
  <figcaption>Armin Ronacher na DjangoCon de Berlim, em 2010. Foto de Tim Lossen / <a href="https://commons.wikimedia.org/wiki/File:Armin_Ronacher.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Reduzida e convertida para WebP, sem recorte.</figcaption>
</figure>

[Aos 6min11s](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=371s), Ronacher estima que fazia de 120 a 190 solicitações por dia, dependendo do mês. Enquanto isso, o tempo de atividade dos agentes cresceu a ponto de somar várias jornadas de trabalho em um dia, contando as sessões em paralelo.

[Aos 6min46s](https://www.youtube.com/watch?v=JNexz3Tbiu8&t=406s), ele conta que iniciou 141 projetos em cerca de um ano. Estima que voltava a fazer commits regularmente em 10 a 15 deles.

Esses números são aproximações da fala de Ronacher. Nos [gráficos da apresentação](https://ai.engineer/talks/JNexz3Tbiu8-build-workshop-before-software-factory), a média diária de solicitações chegou a 103 em um dos meses. O número de projetos em que trabalhou pelo menos cinco dias no mês variou de 6 a 13. Os 141 repositórios são o total acumulado no período.

Não sabemos quantos desses projetos precisavam continuar existindo. Um experimento pode cumprir seu propósito e ser encerrado. O que me interessa no [relato de Ronacher](/biblioteca/build-the-workshop-before-the-software-factory-armin-ronacher-earendil/) é a diferença entre iniciar um projeto e continuar dedicando atenção a ele.

Há ainda o problema de preservar a coerência interna de cada sistema. Um agente pode implementar uma funcionalidade exatamente como pedimos e, mesmo assim, o resultado pode dificultar a manutenção do conjunto. Ronacher propõe montar um ateliê antes de construir uma fábrica. Usar a capacidade produtiva adicional para fazer software melhor e mais ambicioso.

<figure class="editorial-photo">
  <a href="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/oficina-de-luteria.webp">
    <img src="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/oficina-de-luteria.webp" alt="Uma luthier trabalha à bancada, cercada de ferramentas e violinos em diferentes etapas de construção." width="640" height="480" loading="lazy" decoding="async">
  </a>
  <figcaption>Ateliê da luthier Hildegard Dodel em Cremona, Itália, em 2007. Foto de Hildegard Dodel / <a href="https://commons.wikimedia.org/wiki/File:Workshop_luthier.jpg">Wikimedia Commons</a>, domínio público. Conversão para WebP, sem recorte.</figcaption>
</figure>

## Quem vai operar o que construímos?

Uma empresa pode entregar mais aplicações e continuar levando o mesmo tempo para atender um cliente, resolver um incidente ou emitir um pedido. Pode até acrescentar trabalho a um processo que já era complicado.

No [exemplo do departamento de compras](/posts/produzir-mais-software-nao-significa-operar-melhor/), a equipe economizava horas preparando solicitações e a fila de aprovação continuava crescendo.

No caso das minhas notas, pude experimentar outra forma de operar um sistema que já existia. Em outros sistemas que venho experimentando, quero levar essa possibilidade para o projeto da própria aplicação. O que preciso decidir hoje se amanhã um agente puder executar parte das operações?

APIs, scripts, filas de mensagens e processos agendados já permitem que um programa opere outro há décadas. Com um agente, posso fazer um pedido menos estruturado e deixar que ele descubra as operações disponíveis e escolha quais executar dentro dos limites que defini.

Continuaria deixando os cálculos, as validações e a aplicação das regras a cargo do software convencional. O agente pode interpretar o pedido e coordenar o trabalho.

### O que fazer quando a resposta não chega?

Imagine que eu peça ao agente para registrar uma intenção de compra. Ele envia a solicitação e perde a conexão antes de receber a resposta. A nota foi gravada?

Se o agente repetir a operação sem conferir o resultado da primeira tentativa, posso acabar com duas notas para a mesma compra. Se desistir e der o trabalho por concluído, posso ficar sem nenhuma.

Ao projetar essa operação, eu gostaria de poder identificar a solicitação, consultar seu estado e, se a nota já existisse, obter uma referência para ela. Uma opção seria aceitar um identificador único por solicitação e devolver o resultado já registrado quando o mesmo pedido chegasse de novo.

Esse é um exemplo de contrato que eu consideraria ao construir uma aplicação. No experimento com o Obsidian, o que compartilho com o agente são os arquivos e as instruções de trabalho.

### Quando preciso participar?

Eu poderia autorizar de antemão o registro de uma intenção de compra. Já a emissão de um pedido ao fornecedor exigiria outra decisão. A autorização para escrever a nota termina onde, exatamente?

Essa é uma questão de arquitetura. Em algumas operações, uma política pode definir o que o agente tem permissão para fazer. Em outras, ele precisa parar e pedir uma decisão. Também preciso ter como interromper a execução, conferir o resultado e assumir o trabalho quando necessário.

<figure class="editorial-photo">
  <a href="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/controle-de-voo-iss.webp">
    <img src="/assets/images/a-capacidade-de-produzir-software-nao-e-a-capacidade-de-operar-software/controle-de-voo-iss.webp" alt="Controladores trabalham em fileiras de consoles diante de grandes telas com mapas e dados de voo." width="1440" height="956" loading="lazy" decoding="async">
  </a>
  <figcaption>Sala de controle de voo da Estação Espacial Internacional, em 2006. Foto de Robert Markowitz / NASA, via <a href="https://commons.wikimedia.org/wiki/File:ISS_Flight_Control_Room_2006.jpg">Wikimedia Commons</a>. Domínio público nos Estados Unidos. Reduzida e convertida para WebP, sem recorte.</figcaption>
</figure>

Se eu tiver que abrir cada nota, conferir todos os campos e corrigir a classificação, quanto tempo economizei ao delegar o registro?

## Como pretendo medir a capacidade de operação

Para começar, compararia os dois caminhos do diagrama com registros de dificuldade semelhante. Contaria o tempo que levo para escrever a nota e conferi-la. No caminho com o agente, incluiria o tempo de fazer o pedido, responder a dúvidas, verificar a nota e corrigir o que estivesse errado.

Quero acompanhar seis indicadores.

- Tempo de trabalho humano por operação concluída.
- Proporção de operações que exigem intervenção.
- Custo total de execução e supervisão.
- Frequência dos erros e esforço de recuperação.
- Proporção de operações interrompidas que consigo retomar.
- Volume de trabalho concluído com a mesma quantidade de atenção humana.

Ainda não tenho medições que me permitam dizer quanto ganhei, ou mesmo se ganhei capacidade operacional nesses experimentos. E o que funcionar para uma nota pessoal pode ser insuficiente para um pedido que compromete o dinheiro de uma empresa.

À proposta de Ronacher de construir um ateliê antes de construir uma fábrica, eu acrescentaria uma pergunta. Enquanto aprendemos a produzir software com agentes, como estamos projetando o software que esses agentes vão operar?
