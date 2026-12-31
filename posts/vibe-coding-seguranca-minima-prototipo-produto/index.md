# Vibe coding: segurança mínima antes de tratar protótipo como produto

Published: 2026-08-27
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/vibe-coding-seguranca-minima-prototipo-produto/
Tags: Vibe coding, Segurança, Engenharia de Software, Inteligência Artificial, Qualidade

---

No [post anterior](/posts/vibe-coding-nao-elimina-engenharia/), comparei o que sei de construção civil com o que consigo testar por conta própria. Uma barraca eu monto, puxo daqui, empurro dali, jogo água por cima e decido se topo dormir dentro. Num prédio de vinte andares, eu gostaria de saber quem calculou as sapatas.

Em software, o curioso é **a velocidade com que uma barraca vira prédio**. O primeiro pedido ao agente pode ser bem modesto.

> quero uma página onde eu possa cadastrar meus clientes.

Depois vem o login. Cada pessoa precisa de uma conta. Os clientes querem enviar documentos, alguém precisa cobrar pelos serviços e lá vou eu pedir uma API e uma integração com outro sistema.

A página que montei numa tarde de vibe coding agora está na internet e guarda dados reais de outras pessoas. Como começo a avaliar se dá para confiar nela?

Eu dificilmente montaria uma operação de segurança do tamanho da de um banco para cuidar desse aplicativo. Também não encerraria o assunto só porque um scanner me devolveu uma tela toda verde.

<figure class="editorial-photo">
  <img src="/assets/images/vibe-coding-confiabilidade-camadas.jpg" alt="Edifício em corte com fundações, infraestrutura e verificações de segurança, desempenho, dados, compatibilidade e qualidade." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Confiabilidade surge da combinação de arquitetura, segurança, testes, operação e observação; nenhum selo isolado cobre o sistema inteiro.</figcaption>
</figure>

## Você consegue desenhar o que construiu?

Antes de tentar descobrir se o aplicativo é seguro, eu tentaria explicar como ele funciona. Dá para começar com um desenho destes.

```text
Browser
   |
   v
Aplicação
   |
   +--> Banco de dados
   |
   +--> Serviço de e-mail
   |
   +--> API externa
```

O navegador conversa com a aplicação. Ela acessa o banco de dados, envia e-mails e chama uma API externa. Agora eu voltaria às caixas e às setas do desenho para responder a algumas perguntas.

- Que dados ficam guardados e onde?
- Quem tem acesso a eles?
- Como a aplicação identifica o usuário e confere o que ele tem permissão para fazer?
- Quais informações saem do sistema e que serviços as recebem?
- Onde ficam as credenciais?
- A que partes desse desenho alguém consegue chegar diretamente pela internet?

Um desenho com seis caixas já ajuda bastante. Se eu não consigo explicar o que passa de uma caixa para outra, vou ter dificuldade para avaliar o risco, mesmo com cinquenta páginas de documentação.

## O que pode dar errado?

Uma calculadora de frete sem login e um aplicativo que guarda documentos pessoais têm muito pouco em comum quando faço esta pergunta.

> se alguém explorar esse sistema amanhã, qual é o pior resultado plausível?

Alguém poderia ler, alterar ou apagar dados de outro cliente? Assumir uma conta? Conseguir uma chave de API? A conta de um serviço externo poderia disparar? Minha infraestrutura poderia ser usada para enviar spam? O serviço inteiro poderia sair do ar?

Essa lista já é uma forma rudimentar de **modelagem de ameaças**. Quando preciso transformar o que identifiquei em requisitos que consigo verificar, uma referência é o [Application Security Verification Standard (ASVS) da OWASP](https://owasp.org/www-project-application-security-verification-standard/). Ele me ajuda a escolher o que revisar numa aplicação web. Percorrer a lista não confere uma certificação automática ao aplicativo.

## O que posso deixar de fora?

Se ninguém precisa enviar arquivos, posso dispensar o upload. Se ninguém vai entrar com uma conta de rede social, por que configurar cinco provedores OAuth?

Cada recurso acrescenta código, configuração, dependências e possíveis caminhos de ataque. Numa aplicação pequena, vale começar com uma arquitetura simples. Se a API pode ficar privada, mantenha-a privada. Uma chave usada só para leitura precisa apenas desse acesso. Se o banco de dados pode ficar fora do alcance da internet pública, deixe-o lá.

## O que acontece se eu publicar uma credencial?

Uma das primeiras verificações que eu faria no código seria procurar por trechos como estes.

```text
API_KEY=
SECRET=
PASSWORD=
TOKEN=
PRIVATE_KEY=
```

Chaves de API, senhas, tokens e outras credenciais devem ficar fora do código e do Git. Use variáveis de ambiente ou um mecanismo adequado de gestão de segredos.

Se um segredo foi publicado, trate-o como comprometido. **Não basta apagá-lo do arquivo.** Pode haver cópias no histórico do Git, em logs, em artefatos de build ou em caches. Faça a rotação da credencial.

A [orientação da OWASP sobre gestão de segredos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) também recomenda revogar ou rotacionar credenciais expostas. Enquanto uma cópia continuar válida, o incidente continua em aberto.

## Quanto código estou executando?

Quando a IA monta uma aplicação, é comum instalar dezenas de dependências, às vezes centenas. Você pode ter escrito mil linhas e estar executando muito mais do que isso.

Vale conferir o que foi instalado, quais versões estão fixadas e quais têm vulnerabilidades conhecidas. Que bibliotecas deixaram de receber manutenção? Quais posso remover?

As ferramentas automáticas encontram problemas conhecidos a um custo baixo. É um bom trabalho para delegar.

## Análise estática antes do merge

Outra verificação relativamente barata é a análise estática. Ela pode apontar uso inseguro de funções, consultas construídas de forma perigosa, execução de código arbitrário, credenciais expostas, falta de validação e bibliotecas vulneráveis.

Um projeto pequeno pode rodar essa análise antes de cada merge ou deploy, mesmo sem uma equipe de segurança de aplicações disponível para revisar cada commit.

Gosto de pensar nessas ferramentas como detectores de fumaça. Uma casa com detector também pode pegar fogo. Ainda assim, prefiro a casa com detector.

## De quem é a fatura?

A autenticação responde a “quem é você?”. A autorização responde a “o que você pode fazer?”. Acho a segunda pergunta bem mais interessante.

Imagine que eu tenha entrado na minha conta e esteja olhando a minha fatura.

```text
/invoices/123
```

Se eu mudar o endereço para este aqui, o que acontece?

```text
/invoices/124
```

Consigo ver a fatura de outro cliente?

Quero testes para as ações que minhas regras deveriam impedir. Um usuário consegue ler ou editar registros de outra pessoa? Abrir uma tela administrativa? Executar uma ação sem a permissão correspondente? A aplicação verifica os mesmos limites quando recebe uma chamada direta ao endpoint ou um identificador diferente do que o navegador enviaria?

Se eu encerrar o teste assim que o cliente conseguir entrar, vou continuar sem saber de quem é a fatura que ele consegue abrir.

## Onde entram os dados?

Campos de formulário, parâmetros de consulta, cabeçalhos, arquivos enviados, JSON recebido pelas APIs, webhooks e URLs trazem dados que a aplicação precisa conferir.

Minha regra inicial para um projeto pequeno seria **validar a entrada na fronteira do sistema**. Confira tipo, formato, tamanho e valores permitidos.

Sempre que possível, aproveite bibliotecas e frameworks que já tratam classes conhecidas de vulnerabilidade. Eu teria especial cuidado antes de inventar uma solução própria para autenticação, criptografia ou gestão de sessões.

## Duas contas de teste

Com a aplicação funcionando, eu faria um exercício no meu ambiente de testes.

1. Criaria duas contas.
2. Guardaria dados diferentes em cada uma.
3. Conferiria se a conta B consegue ver os dados da conta A.
4. Variaria os parâmetros das requisições.
5. Enviaria campos que a aplicação não espera.
6. Testaria entradas muito grandes.
7. Conferiria como os endpoints respondem sem autenticação.
8. Observaria que informações aparecem nas mensagens de erro.

É quase um pentest artesanal. Se o risco justificar um pentest profissional, ele continua necessário. Para uma aplicação pequena, esse exercício já me diz bem mais do que “cliquei no botão e funcionou”.

## Quem precisa ver os detalhes do erro?

Durante o desenvolvimento, quero ver a pilha de chamadas, a consulta SQL, as variáveis, os diretórios internos, os nomes dos serviços e as mensagens da infraestrutura.

Em produção, para quem está usando o aplicativo, muitas vezes basta uma mensagem assim.

```text
Não foi possível concluir a operação.
```

Os detalhes de que vou precisar para investigar a falha ficam nos logs.

## Se acontecer alguma coisa estranha, vou perceber?

Antes de pensar num centro de operações de segurança funcionando 24 horas por dia, eu gostaria de conseguir reconstruir o que aconteceu no meu aplicativo.

Para isso, começaria registrando alguns eventos.

- Tentativas repetidas de login e falhas de autenticação
- Alterações de permissões e ações administrativas
- Erros inesperados e falhas de integração
- Criação e exclusão de recursos importantes

Escolha o que registrar. Senhas, tokens e dados sensíveis devem ficar fora dos logs.

## Consigo restaurar o backup?

“Tenho backup” deixa de fora a parte que mais me interessa.

Faça uma cópia. Apague um **ambiente de teste**. Restaure o banco de dados, suba a aplicação e veja se funciona.

Um backup nunca testado é apenas esperança armazenada em outro disco.

## Depois do primeiro deploy

As dependências envelhecem, aparecem vulnerabilidades, APIs externas mudam e frameworks deixam de receber suporte. Eu criaria uma rotina simples.

```text
periodicamente:

dependências
    ↓
vulnerabilidades conhecidas
    ↓
atualizações
    ↓
testes
    ↓
deploy
```

Não preciso instalar toda versão nova no dia em que ela sai. Preciso saber quando vou voltar a olhar para o que deixei rodando. Software abandonado na internet tende a envelhecer mal.

## O que ainda depende da minha memória?

Se eu estivesse transformando hoje um aplicativo feito com vibe coding em um pequeno produto, tentaria chegar logo a um pipeline parecido com este.

```text
commit
   ↓
testes
   ↓
lint
   ↓
análise estática
   ↓
scan de dependências
   ↓
scan de secrets
   ↓
build
   ↓
deploy
```

O que me agrada nesse arranjo é que as verificações acontecem até no dia em que eu esquecer de fazê-las.

**Quando uma regra precisa ser lembrada toda vez, tente transformá-la em mecanismo.**

## Peça à IA que revise o código que produziu

Eu experimentaria alguns pedidos em sessões diferentes, variando o contexto e a abordagem.

> analise esta aplicação procurando problemas de autorização entre usuários.

> identifique todas as fronteiras onde dados externos entram no sistema.

> produza um modelo de ameaças para esta arquitetura.

> procure caminhos em que um usuário comum poderia executar operações administrativas.

Para mim, essa revisão vale como **mais um detector**. Eu teria dificuldade de dar a palavra final sobre a segurança do código ao mesmo tipo de sistema que o gerou.

## Quanto trabalho cabe entre o pedido e o deploy?

Um SaaS pequeno pode começar com um processo bem curto.

```text
prompt
↓
código
↓
deploy
```

Compare com esta segunda versão.

```text
prompt
↓
código
↓
entendimento da arquitetura
↓
revisão
↓
testes
↓
security checks
↓
deploy
↓
observabilidade
↓
manutenção
```

Na segunda, alguém entende a arquitetura, revisa o código, roda os testes e confere a segurança. Depois do deploy, alguém consegue observar o sistema e cuidar da manutenção. Com IA, esse caminho ainda pode ser muito rápido.

## O que já dá para afirmar?

Dizer que um sistema **é seguro** costuma ser uma afirmação grande demais para o que consigo demonstrar. Prefiro perguntas menores.

- Sabemos quais dados temos e onde ficam as fronteiras do sistema?
- Testamos o isolamento entre usuários?
- Conferimos as dependências e protegemos as credenciais?
- Conseguimos restaurar o sistema?
- Perceberíamos um comportamento estranho?
- Alguém consegue explicar a arquitetura?

Cada “sim” reduz um pouco a incerteza. É o que me faz lembrar das sapatas dos silos que mencionei no post anterior. A estrutura podia se mover. O engenheiro tinha calculado quanto ela podia ceder sob as cargas previstas e que margem ainda precisava preservar.

## Vibe coding pode continuar sendo divertido

Continue conversando com o agente. Peça que faça a tela, implemente o endpoint, escreva os testes, configure o pipeline ou analise uma dependência. Peça também que explique por que uma regra de autorização está correta.

Provavelmente vamos delegar cada vez mais dessas tarefas. Ainda quero saber **quem assume a responsabilidade pelo sistema**.

Talvez a evolução natural do vibe coding apareça na própria conversa. Ela começa com “faça funcionar”. Depois vem um pedido que me interessa bastante.

> me ajude a entender o que construímos.

> vamos tentar quebrar.

> vamos colocar mecanismos para impedir que algumas coisas quebrem.

E sobra uma decisão para quem vai colocar o aplicativo no ar.

> quais riscos ainda decidimos aceitar?

A essa altura, já estamos fazendo engenharia. Só que com ferramentas muito melhores.

No próximo texto, conto [o que é preciso para manter a aplicação funcionando depois do deploy](/posts/depois-do-deploy-devops-minimo-app-vibe-coded/).
