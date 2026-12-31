# A liquidez da informação na era da inteligência artificial

Published: 2026-12-09
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/a-liquidez-da-informacao-na-era-da-inteligencia-artificial/
Tags: Inteligência Artificial, Sistemas de informação, Engenharia de software, Dados estruturados, Experiência do usuário

---

**E se a informação não precisasse nascer organizada para terminar organizada?**

Em muitos sistemas de informação, começamos identificando os dados necessários, definimos estruturas para armazená-los e construímos interfaces para que as pessoas alimentem essas estruturas. O formulário representa essa lógica: antes de entregar a informação ao computador, o usuário precisa distribuí-la entre os campos esperados.

Essa abordagem tem uma finalidade legítima. Precisamos de informações que possam ser relacionadas, verificadas e utilizadas em processos administrativos, financeiros ou operacionais. Mas a organização exigida na entrada também pode dificultar a coleta.

Uma conversa recente de consultoria sobre técnicos de campo me levou a reconsiderar onde esse esforço deveria acontecer. Minha proposta é explorar a IA para receber informações próximas de sua forma original e estruturar o que for necessário depois, mantendo critérios de confirmação. Não se trata de uma solução que eu já tenha implementado e avaliado nessa empresa.

<figure class="editorial-photo">
  <img src="/assets/images/a-liquidez-da-informacao-na-era-da-inteligencia-artificial.webp" alt="Uma forma de onda, uma foto de uma placa industrial e um caderno se ligam por linhas azuis a uma tabela com campos marcados e pendentes." width="1600" height="900" loading="eager" decoding="async">
  <figcaption>Ilustração editorial gerada por IA para este artigo.</figcaption>
</figure>

## Quando registrar o trabalho compete com executar o trabalho

Na conversa, discutimos as dificuldades de uma empresa para organizar as informações produzidas por seus técnicos de campo.

Para examinar o problema, imagine um profissional responsável pela manutenção de uma máquina industrial. Durante um atendimento, ele precisa diagnosticar a falha, identificar componentes, executar procedimentos, registrar horas, fotografar o equipamento e produzir um relatório.

Para a organização, esses registros podem alimentar o acompanhamento de custos, o planejamento de manutenções, o histórico dos equipamentos e o faturamento dos serviços.

Para o técnico, registrar tudo isso exige um trabalho adicional: interromper a execução, acessar sistemas, preencher campos, classificar fotos e elaborar documentos.

Nesse cenário, o registro pode acabar postergado. Fotografias permanecem no celular, informações circulam por mensagens e relatórios aguardam elaboração. Parte do conhecimento fica na memória de quem realizou o atendimento.

É a contradição que me interessa: a maneira como o sistema exige a organização da informação pode dificultar sua obtenção.

## A estrutura como condição de entrada

Quando projetamos um sistema a partir de entidades, atributos, relacionamentos e restrições, suas interfaces frequentemente refletem essas decisões.

Se precisamos armazenar o número de série, criamos um campo. Se precisamos identificar um componente, oferecemos uma lista. Se precisamos registrar um procedimento, pedimos uma descrição num formulário.

O usuário passa a fazer duas coisas: comunicar o que aconteceu e classificar essa comunicação segundo as categorias do sistema. Precisa reconhecer os campos correspondentes e adaptar seu relato ao modelo definido durante o desenvolvimento.

Esse esforço pode ser adequado para uma operação e desnecessariamente trabalhoso para outra. Minha pergunta é se precisamos exigir toda essa transformação no momento do registro.

## A liquidez da informação

Tenho pensado em um conceito que chamo de **liquidez da informação**. Uso a expressão, neste texto, para descrever a capacidade de uma informação transitar entre representações antes de adquirir a estrutura exigida por determinada finalidade.

Um relato pode começar como áudio, tornar-se uma transcrição, ser interpretado como um conjunto de eventos, alimentar registros num banco de dados e depois compor um relatório. Não precisa permanecer vinculado ao formato em que nasceu.

Com auxílio de IA, podemos experimentar entradas mais próximas da comunicação utilizada durante o trabalho: áudios, fotos, anotações e mensagens. Ao final, o processo ainda pode exigir dados estruturados.

A informação pode nascer desestruturada sem permanecer assim. O que proponho mudar é o momento em que exigimos sua organização e quem assume cada parte desse esforço.

## O mesmo trabalho, outra interface

No cenário do técnico, em vez de preencher todo o formulário depois da manutenção, ele poderia registrar uma mensagem de voz como esta:

> Identifiquei uma falha no sistema de refrigeração. Substituí o componente danificado, revisei as conexões e realizei os testes de funcionamento. O equipamento voltou a operar normalmente.

Esse é um exemplo hipotético, não uma transcrição do atendimento discutido na consultoria. O técnico poderia acrescentar uma foto da etiqueta do componente e imagens do equipamento.

Um agente poderia propor um registro separando:

- diagnóstico relatado;
- componente substituído, quando identificado no relato ou nas imagens;
- procedimentos informados;
- evidências anexadas;
- resultado relatado dos testes;
- condição operacional informada;
- dados ainda pendentes de identificação ou confirmação.

A mensagem não identifica a máquina, o componente, os testes executados ou o tempo gasto. O agente precisaria solicitar essas informações ou consultar uma fonte autorizada, em vez de completar as lacunas por plausibilidade.

O técnico informou que realizou testes e que o equipamento voltou a operar. O registro deve atribuir essa informação ao relato. Se o processo exigir confirmação do resultado dos testes, o agente ainda precisa pedir a evidência correspondente.

O técnico continuaria responsável por comunicar o trabalho com precisão. Parte da tarefa de distribuir o relato entre campos seria assumida pelo sistema.

## Da interface estática à interface adaptativa

Um formulário define antecipadamente o que espera receber. Ele pode oferecer preenchimento automático, campos condicionais e consultas a outros registros; essas capacidades não dependem necessariamente de IA.

O que um agente acrescentaria, nesta proposta, é a possibilidade de interpretar materiais variados antes de decidir o que perguntar. Com acesso autorizado ao cadastro do equipamento, aos documentos e ao contexto do atendimento, poderia comparar o que recebeu com o que o processo exige.

Se o número de série já estiver confirmado numa ordem de serviço vinculada, não haveria motivo para solicitá-lo novamente. Se houver duas máquinas possíveis, a interação deveria se concentrar nessa ambiguidade.

Diferentes pessoas poderiam percorrer caminhos diferentes para chegar a registros compatíveis com a mesma estrutura. A interface pode se adaptar sem que o modelo de dados perca rigor.

## A informação como matéria-prima reutilizável

Uma descrição de manutenção pode conter elementos úteis para diferentes processos:

| Finalidade | Informação que pode ser aproveitada, quando disponível |
|---|---|
| Atendimento técnico | Diagnóstico e procedimentos realizados |
| Gestão financeira | Horas e materiais explicitamente registrados |
| Gestão de ativos | Falhas e componentes substituídos |
| Engenharia | Condições operacionais e ocorrências para análise posterior |
| Atendimento ao cliente | Informações confirmadas para o relatório do serviço |
| Gestão do conhecimento | Experiências que possam orientar outros atendimentos |

Preservar o material original permite considerar outras representações sem pedir que a pessoa reescreva tudo para cada departamento.

Isso não significa que o relato inicial contenha todos os dados. Não se pode extrair o tempo de trabalho de uma mensagem que não o informa, nem transformar uma ocorrência isolada em um padrão de defeitos. Alguns dados precisam ser complementados; algumas conclusões exigem outros registros.

A oportunidade é reduzir o registro repetido daquilo que já foi comunicado, respeitando as permissões de acesso de cada processo. O destino também importa. Um relato suficiente para o histórico da máquina pode deixar o financeiro esperando pelas horas trabalhadas.

## Estrutura tardia não significa ausência de estrutura

Interpretar conteúdo livre não elimina a necessidade de esquemas, regras de negócio, restrições de integridade e validação.

Uma foto pode ser lida incorretamente. Um áudio pode ser ambíguo. O modelo pode produzir uma interpretação inadequada e apresentá-la num formato perfeitamente válido. A [documentação de saídas estruturadas da OpenAI][structured-outputs], por exemplo, distingue a conformidade ao esquema da possibilidade de erros nos valores produzidos.

Por isso, considero útil separar quatro estados:

- **Original:** o que foi efetivamente comunicado ou registrado.
- **Interpretado:** o que o agente compreendeu a partir desse material.
- **Estruturado:** o que foi organizado segundo o modelo de dados.
- **Validado:** o que passou pelos critérios de confirmação do processo.

Esses estados não precisam ser uma sequência rígida para o documento inteiro. Um registro pode ter a identificação do equipamento validada e o componente substituído ainda pendente. A confirmação deve acompanhar cada informação relevante, com seu critério e sua origem.

Uma estrutura válida não torna verdadeiro o seu conteúdo.

## Preservar a origem da informação

Eu projetaria essa transformação de modo a manter a relação entre o registro e a fonte que o originou, dentro das políticas de acesso e retenção da organização.

Se uma mensagem se torna um registro técnico, deve ser possível descobrir quais trechos sustentam seus campos, o que foi inferido e o que alguém confirmou depois. A [família de especificações PROV, do W3C][prov], oferece uma referência para representar a proveniência de dados e as atividades envolvidas em sua produção. Não é preciso adotar toda essa especificação para reconhecer a necessidade de rastrear as transformações.

Essa relação permite revisar interpretações, corrigir classificações e produzir outras representações. Também ajuda a evitar que a revisão de um modelo apague o registro anterior sem deixar histórico.

Preservar a origem não significa guardar todos os áudios e fotos para sempre. Eu definiria quais materiais precisam ser retidos, por quanto tempo e quem pode acessá-los. A rastreabilidade também precisa respeitar esses limites.

Um valor desconhecido deve ficar identificado como tal. Se for obrigatório para concluir a operação, o sistema precisa manter o atendimento pendente e direcionar a pergunta a quem pode responder.

## Nem tudo precisa ser uma conversa

Não considero que formulários devam desaparecer. Selecionar uma opção, preencher um campo ou pressionar um botão pode ser mais rápido e confiável do que conversar com um agente.

Algumas informações precisam ser capturadas com precisão na origem. Leituras de sensores, identificação por código de barras e escolhas entre opções conhecidas podem ser entradas melhores do que uma descrição livre.

A proposta é ampliar o repertório: combinar formulários, sensores, documentos, conversas, fotografias, APIs e agentes conforme a tarefa.

Para experimentar esse caminho, eu escolheria um tipo de atendimento e compararia o processo atual com o registro assistido. Observaria o esforço do técnico, as correções exigidas, os dados que continuam faltando e o trabalho de validação transferido a outras pessoas. Reduzir o preenchimento não ajuda se o esforço apenas reaparece, maior, na revisão.

## O ser humano não precisa pensar como um banco de dados

Se o sistema aceita um relato livre, a engenharia passa a cuidar de como interpretá-lo, confirmar o que importa e registrar suas origens. Também precisa oferecer um caminho quando o modelo erra, uma integração falha ou o técnico prefere preencher diretamente os campos.

Antes de pedir outro formulário ao técnico, eu verificaria quanto do que precisamos ele já comunicou e o que ainda falta para transformar esse material em um registro confiável.

[structured-outputs]: https://developers.openai.com/api/docs/guides/structured-outputs "OpenAI — Structured model outputs: conformidade ao esquema e limites de correção dos valores"
[prov]: https://www.w3.org/TR/prov-overview/ "W3C — PROV: representação e intercâmbio de informações de proveniência"
