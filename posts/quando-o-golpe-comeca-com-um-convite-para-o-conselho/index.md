# Quando o golpe começa com um convite para o conselho

Published: 2026-12-08
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/quando-o-golpe-comeca-com-um-convite-para-o-conselho/
Tags: Segurança da informação, Engenharia social, Inteligência artificial, Agentes de IA, OSINT, Fraudes digitais, Governança

---

*Board Recruitment Scam: como informações profissionais públicas, reconhecimento e expectativas financeiras podem ser utilizados em ataques de engenharia social.*

<figure class="editorial-photo">
  <img src="/assets/images/quando-o-golpe-comeca-com-um-convite-para-o-conselho/board-of-directors.webp" alt="Participantes de uma reunião sentados em torno de uma mesa comprida." width="768" height="1024" loading="lazy" decoding="async">
  <figcaption>Reunião do conselho do Center for Interfaith Relations em 2013, em contexto independente do relato. Festival of Faiths / <a href="https://commons.wikimedia.org/wiki/File:Center_for_Interfaith_Relations_Board_of_Directors_meeting_April_25%2C_2013.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Em dezembro de 2026, recebi um e-mail de um suposto recrutador executivo interessado na minha participação em um conselho empresarial. A remuneração anual indicativa variava entre R$ 350 mil e R$ 1,6 milhão, podendo ser superior dependendo das responsabilidades assumidas.

A mensagem mencionava minha trajetória como CTO e CEO, minha atuação em estratégia de software, governança técnica e inteligência artificial aplicada.

Não era uma oferta genérica de emprego. Era uma oportunidade construída em torno do meu perfil profissional.

O assunto despertou meu interesse por outra razão: investigar como esse tipo de abordagem pode funcionar como um mecanismo de engenharia social.

## O golpe do recrutamento executivo

Existe uma modalidade de fraude conhecida como *Board Recruitment Scam*, direcionada a executivos, empresários, consultores e profissionais com experiência em posições de liderança. A [Navigate Forward descreve esse padrão de abordagem](https://navigateforward.com/board-recruiting-scams-alert/), que parte de um convite para um conselho e pode evoluir para a cobrança por materiais profissionais.

Diferentemente dos golpes tradicionais de emprego, a vítima não precisa estar procurando trabalho. O contato pode acontecer justamente em um momento de estabilidade profissional.

O suposto recrutador apresenta uma oportunidade de participação em um conselho administrativo ou consultivo, geralmente associada a elementos como:

- Remuneração elevada;
- Confidencialidade do processo seletivo;
- Participação em decisões estratégicas;
- Reconhecimento da experiência profissional;
- Possibilidade de participação acionária;
- Acesso a uma rede de executivos e investidores.

Esses elementos também estão presentes em processos legítimos de recrutamento. É justamente essa semelhança que torna a fraude difícil de identificar.

## Quando a vítima já forneceu as informações necessárias

Durante anos, construímos nossa presença digital profissional. Publicamos artigos, atualizamos currículos, descrevemos projetos, compartilhamos experiências e participamos de eventos.

Essas informações ajudam clientes, parceiros e recrutadores a compreender nossa atuação.

Também estão disponíveis para pessoas mal-intencionadas.

Um perfil profissional público pode revelar:

- Experiências anteriores;
- Competências técnicas;
- Interesses profissionais;
- Posicionamento de mercado;
- Relacionamentos empresariais;
- Projetos recentes;
- Vocabulário utilizado pelo próprio profissional.

O atacante não precisa inventar uma história completamente nova. Pode construir uma narrativa utilizando informações verdadeiras.

Uma mensagem que reconhece precisamente nossa experiência tende a receber uma atenção diferente daquela que classificamos imediatamente como spam.

## A inteligência artificial reduz o custo da personalização

A engenharia social personalizada não é uma novidade. O que está mudando é a capacidade de realizar esse trabalho em escala.

Modelos de linguagem podem ser utilizados para analisar informações profissionais públicas e produzir mensagens adaptadas a diferentes perfis. Minha leitura é que essa capacidade reduz o esforço necessário para preparar uma abordagem personalizada.

Uma mesma operação fraudulenta pode abordar um diretor financeiro falando sobre governança financeira, um CTO falando sobre riscos tecnológicos e um executivo comercial falando sobre expansão de mercado.

Cada destinatário recebe uma oportunidade aparentemente específica.

Não tenho evidências de que a mensagem que recebi tenha sido produzida por inteligência artificial. O caso, entretanto, ilustra o tipo de personalização que essas ferramentas podem facilitar.

A qualidade da redação, por si só, não é um critério suficiente para avaliar a legitimidade.

## A primeira mensagem não precisa conter uma ameaça

Um aspecto interessante do e-mail que recebi é que ele não apresentava uma ameaça técnica imediata.

Não havia anexos executáveis, solicitação de pagamento, pedido de senha ou ameaça de perda da oportunidade.

Havia apenas um convite para uma conversa.

Analisei o arquivo original da mensagem, incluindo seus cabeçalhos SMTP. Os principais mecanismos de autenticação apresentavam resultados positivos:

| Mecanismo | Resultado |
|---|---|
| SPF | PASS |
| DKIM | PASS |
| DMARC | PASS |

A mensagem havia sido transmitida pela infraestrutura do Gmail.

Isso demonstrava que as verificações de autenticação do e-mail haviam passado, mas não comprovava a identidade profissional declarada nem o vínculo do remetente com a empresa apresentada.

O suposto sócio de uma empresa de recrutamento executivo utilizava uma conta gratuita do Gmail, apesar de informar um domínio institucional próprio.

Também identifiquei um pixel invisível de rastreamento de abertura da mensagem.

Nenhum desses elementos, isoladamente, comprova uma fraude. Entretanto, eles precisam ser considerados no contexto da abordagem.

**Autenticar um e-mail não é autenticar uma relação de confiança.**

## O currículo como oportunidade de monetização

Uma das variantes documentadas do golpe acontece depois que o candidato demonstra interesse.

O recrutador identifica uma suposta inadequação em sua documentação profissional. Pode ser um currículo fora dos padrões internacionais, a ausência de uma biografia executiva ou alguma certificação necessária para participação em conselhos.

O candidato é então direcionado para um prestador de serviços que promete solucionar o problema.

A oportunidade profissional passa a depender de um pagamento.

Em 2019, a [Federal Trade Commission (FTC), dos Estados Unidos, anunciou uma ação](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation) contra empresas acusadas de oferecer oportunidades executivas inexistentes e serviços enganosos de preparação de currículos. Segundo a FTC, candidatos pagaram antecipadamente entre US$ 1.200 e US$ 2.500 por serviços de currículo e recrutamento, conforme seu [alerta aos candidatos](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).

O valor da oportunidade prometida pode alterar a percepção sobre o custo do serviço.

Uma despesa de alguns milhares de reais pode parecer pequena quando comparada à expectativa de uma remuneração anual superior a um milhão.

O produto que está sendo vendido, nesse caso, não é necessariamente o currículo. É a expectativa de acesso à oportunidade.

## A confidencialidade como mecanismo de proteção

Processos legítimos de recrutamento executivo podem exigir confidencialidade.

Uma empresa pode estar substituindo um executivo, reorganizando seu conselho ou preparando uma mudança estratégica que ainda não foi anunciada ao mercado.

Entretanto, existe uma diferença importante entre preservar a identidade do contratante e impedir a verificação da identidade do recrutador.

Uma empresa legítima de recrutamento deve permitir que sua existência, seus representantes e seus canais de comunicação sejam verificados independentemente.

A confidencialidade do mandato não deveria tornar impossível a validação da empresa responsável pela seleção.

Quando isso acontece, a confidencialidade pode deixar de proteger uma operação empresarial e passar a proteger a narrativa apresentada ao candidato.

## O ataque acontece em camadas

Nem todo ataque de engenharia social procura obter dinheiro ou credenciais na primeira interação.

Uma abordagem inicial pode ter como único objetivo estabelecer confiança.

A interação pode evoluir para solicitações de currículos, referências profissionais, documentos pessoais, informações empresariais ou cadastro em plataformas de recrutamento.

Cada nova solicitação parece razoável quando considerada individualmente.

O problema aparece quando observamos o processo como um todo.

Na minha avaliação, essa progressão também representa um desafio para sistemas automatizados de segurança. Uma mensagem analisada isoladamente pode parecer inofensiva, enquanto a sequência de interações revela um comportamento suspeito.

## O desafio para agentes de segurança

Tenho explorado a utilização de agentes de inteligência artificial para avaliação de risco de golpes.

Esse caso ajuda a compreender por que um agente dessa natureza não deveria se limitar à análise técnica de uma mensagem.

Uma investigação mais abrangente precisa considerar diferentes dimensões:

| Dimensão | O que investigar |
|---|---|
| Autenticidade técnica | Cabeçalhos, SPF, DKIM e DMARC |
| Identidade | Existência e vínculo profissional do remetente |
| Infraestrutura | Domínios, certificados e histórico de registros |
| Reputação | Referências independentes e denúncias |
| Contexto | Compatibilidade da abordagem com o destinatário |
| Persuasão | Exclusividade, reconhecimento e expectativa financeira |
| Comportamento | Evolução das solicitações durante a interação |

O resultado não deveria necessariamente ser uma classificação binária entre legítimo e fraudulento.

Em muitos casos, a resposta mais útil é identificar um conjunto de riscos, explicitar as evidências disponíveis e indicar quais verificações ainda são necessárias.

Um agente de segurança também precisa saber reconhecer aquilo que não conseguiu verificar.

## Como verificar uma oportunidade

Antes de avançar em uma negociação executiva recebida por um contato desconhecido, considero importante adotar algumas práticas:

- Pesquisar independentemente a empresa de recrutamento;
- Verificar o histórico profissional do recrutador;
- Confirmar seu vínculo por um canal institucional;
- Investigar a idade e a reputação do domínio;
- Evitar o envio prematuro de documentos pessoais;
- Não utilizar links recebidos para autenticação em contas pessoais;
- Desconfiar de pagamentos exigidos como condição para continuar no processo seletivo.

A [Association of Executive Search and Leadership Consultants (AESC) mantém orientações específicas sobre fraudes envolvendo recrutamento executivo](https://www.aesc.org/recruitment-fraud-alert/).

A existência de um website institucional, de um perfil profissional ou de uma mensagem tecnicamente autenticada não elimina a necessidade dessas verificações.

## O reconhecimento profissional como superfície de ataque

Existe uma diferença entre uma mensagem que tenta assustar seu destinatário e outra que tenta valorizá-lo.

Estamos acostumados a identificar golpes associados a ameaças, cobranças inesperadas e situações de urgência.

Mas também existem abordagens que exploram reconhecimento, pertencimento, ambição e expectativas profissionais.

No caso que investiguei, encontrei características compatíveis com fraudes documentadas de recrutamento executivo. Não encontrei, entretanto, evidências suficientes para afirmar que aquela oportunidade específica era fraudulenta.

Minha decisão foi não avançar sem uma validação independente.

O aprendizado que fica é que a segurança digital não pode se limitar à proteção de dispositivos, credenciais e redes.

Nossa identidade profissional, nossa reputação e nossas expectativas também constituem superfícies de ataque.

E, às vezes, um ataque começa com uma mensagem que parece simplesmente reconhecer o valor do nosso trabalho.

## Referências

- Federal Trade Commission — [*Job seekers: Avoid executive placement scams*](https://consumer.ftc.gov/consumer-alerts/2019/02/job-seekers-avoid-executive-placement-scams).
- Federal Trade Commission — [*FTC Halts Fake Job Opportunity and Resume Repair Operation*](https://www.ftc.gov/news-events/news/press-releases/2019/02/ftc-halts-fake-job-opportunity-resume-repair-operation).
- AESC — [*Recruitment Fraud Alert: What Clients and Candidates Should Know*](https://www.aesc.org/recruitment-fraud-alert/).
- Navigate Forward — [*The Rise of Board Recruiting Scams: What Executives Need to Know*](https://navigateforward.com/board-recruiting-scams-alert/).
- Fast Company — [*These costly recruiter and résumé writer scams are targeting executives*](https://www.fastcompany.com/91611875/these-costly-recruiter-and-resume-writer-scams-are-targeting-executives-technology-recruting-resume-scams).
