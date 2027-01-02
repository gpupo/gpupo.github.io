# Um agente ou vários? O que muda ao separar responsabilidades

Published: 2026-06-12
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/multiplos-agentes-especializados/
Tags: IA, Agentes, Desenvolvimento, Codificação

---

Tenho acompanhado experiências com subagentes e testado formas de separar o
trabalho em fluxos de desenvolvimento com IA. Vejo valor na divisão de
responsabilidades, mas ainda não considero que vários agentes devam ser a
escolha padrão.

<figure class="editorial-photo">
  <img src="/assets/images/multiplos-agentes-especializados/orchestra.webp" alt="Orquestra sinfônica reunida em torno do regente em um palco iluminado." width="1280" height="426" loading="lazy" decoding="async">
  <figcaption>Orquestra Sinfônica de Cincinnati. Quincena Musical / <a href="https://commons.wikimedia.org/wiki/File:Cincinnati_Symphony_Orchestra_Wikivoyage_FTT.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Antes de escolher quantos agentes usar, eu separaria o que quero revisar em cada etapa. Posso pedir ao mesmo agente que planeje a mudança, defina os testes, implemente o código e só então revise o diff. Em que ponto valeria a pena chamar outro?

## O que a divisão resolve

Quando tudo acontece em uma única etapa, o agente precisa interpretar o
objetivo, decidir a estratégia, editar os arquivos e avaliar o próprio
resultado. Isso concentra muitas decisões em uma saída difícil de auditar.

Quando os papéis são separados, cada etapa produz um artefato que pode ser
inspecionado. O plano pode ser corrigido antes do código. Os testes podem ser
discutidos antes de a implementação criar uma falsa sensação de progresso. A
revisão recebe uma mudança concreta, e não apenas a promessa de que a tarefa foi
concluída.

A divisão não cria capacidade automaticamente. Ela cria pontos de controle,
mesmo quando o mesmo agente executa todas as etapas.

## Um contrato entre as etapas

Para o fluxo funcionar, eu definiria uma entrada e uma saída para cada papel. Por exemplo:

| Etapa | Entrada | Saída esperada |
| --- | --- | --- |
| Planejamento | problema, contexto e restrições | plano com arquivos e riscos |
| Testes | plano e comportamento esperado | casos de aceitação |
| Implementação | plano aprovado e testes | alteração que possa ser testada |
| Revisão | diff, testes e contexto | achados e decisão de aprovação |

Com um único agente, há menos coordenação e maior continuidade de contexto, mas
a revisão pode repetir as mesmas suposições usadas na implementação. Com vários
agentes, é possível obter uma segunda leitura ou executar partes independentes
em paralelo, ao custo de mais contexto, coordenação e consumo.

Também é possível combinar modelos diferentes. Um modelo econômico pode
explorar o repositório ou preparar uma primeira versão. Um modelo mais capaz
pode revisar uma alteração crítica. Essa distribuição só faz sentido quando a
independência ou o paralelismo compensam o custo adicional.

## Onde manter uma pessoa no circuito

Eu manteria aprovação humana quando o plano altera arquitetura, toca dados sensíveis, modifica operações ou pode gerar um custo relevante. A pessoa não precisa revisar cada linha, mas deve entender a decisão e ter uma forma de interromper o fluxo.

Também é importante evitar um fluxo em que todas as etapas compartilham a mesma
suposição errada. Testes independentes, revisão com critérios claros e execução
em ambiente controlado continuam necessários, com um ou vários agentes.

Eu começaria separando os artefatos e os pontos de verificação. Depois decidiria
se o mesmo agente deve percorrer todas as etapas ou se alguma delas justifica um
agente independente. A escolha depende da complexidade, do custo de coordenação,
da necessidade de paralelismo e do risco de uma revisão repetir as mesmas
suposições da implementação.
