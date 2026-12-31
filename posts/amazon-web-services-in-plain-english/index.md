# AWS em português claro: o que EC2, IAM, S3 e outros serviços fazem

Published: 2026-08-21
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/amazon-web-services-in-plain-english/
Tags: AWS, Cloud, Infraestrutura, Arquitetura de software, Computação em nuvem

---

Imagine que a AWS anuncie o **ContainerCache**, o **ElastiCast** e o **QR72**. Qual dos três eu inventei?

Os três.

O problema é que poderiam existir perfeitamente.

<figure class="editorial-photo">
  <img src="/assets/images/amazon-web-services-in-plain-english/cloud-storage.webp" alt="Diagrama em inglês liga aplicativos, serviços de armazenamento e infraestrutura." width="472" height="436" loading="lazy" decoding="async">
  <figcaption>Arquitetura de armazenamento em nuvem, exemplo genérico. Leoinspace / <a href="https://commons.wikimedia.org/wiki/File:Cloud_storage_architecture.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Já faz tempo que me divirto com uma brincadeira que volta e meia aparece na internet. Como se chamariam os serviços da AWS se o nome explicasse o que cada um faz?

Depois de tantos anos trabalhando com infraestrutura, nuvem e arquitetura, resolvi deixar aqui minha versão. É um pequeno tradutor de **AWSês** para português. Mantive o nome que você encontra no catálogo no título de cada seção. Os apelidos são por minha conta.

## O kit básico

Há alguns serviços que aparecem em praticamente qualquer conversa sobre AWS.

### EC2

Eu chamaria de **Amazon Virtual Servers**.

Serve para rodar máquinas virtuais. Você escolhe CPU, memória, disco, sistema operacional e sobe aquilo que, antes da nuvem, chamaríamos simplesmente de **servidor**.

> “Preciso de um Linux ligado em algum lugar.”

EC2.

### IAM

Eu chamaria de **Amazon Users, Permissions and Keys**.

Quem pode entrar? O que cada pessoa pode fazer? A quais serviços cada aplicação tem acesso? Que credenciais existem e que permissões concedemos?

> “Quem pode apertar este botão?”

IAM.

Tudo começa com um botão e pode terminar com uma política JSON que ninguém quer editar na sexta-feira às 17h42.

### S3

Eu chamaria de **Amazon Giant File Bucket**.

Você guarda imagens, backups, logs, artefatos de build, exportações, conjuntos de dados, documentos e arquivos estáticos.

E metade da AWS parece, em algum momento, querer colocar alguma coisa no S3 ou buscar alguma coisa de lá.

> “Preciso guardar um arquivo e não quero administrar um filesystem.”

S3.

### VPC

Eu chamaria de **Amazon Private Network**.

É a sua rede virtual dentro da AWS.

No começo, a descrição da rede cabe numa frase.

> “Tenho algumas máquinas na nuvem.”

Acrescente sub-redes, rotas, gateways, endereços IP e regras. A frase muda.

> “Tenho uma arquitetura de rede que agora precisa de um diagrama.”

Para quem conhece redes tradicionais, pense em switches, segmentos, roteamento e firewalls, só que definidos por software.

### Lambda

Eu chamaria de **Amazon Run This Function For Me**.

Você entrega uma pequena função. A AWS executa quando alguma coisa acontece.

Um arquivo chegou. Uma API foi chamada. Uma mensagem apareceu. Um evento ocorreu.

> “Quando acontecer X, rode esse código.”

Lambda.

É simples até alguém montar uma aplicação inteira com 137 funções e 46 gatilhos. A essa altura, quem ainda lembra quem chama quem?

## Construindo aplicações web

Agora entramos na parte que normalmente aparece quando alguém decide colocar uma aplicação na AWS.

### API Gateway

Eu chamaria de **Amazon API Front Door**.

Fica na frente da sua API.

Pode receber requisições, definir rotas, autenticação, limites e versões, além de encaminhar chamadas para outros componentes.

> “Tudo que chega na minha API passa primeiro por aqui.”

### RDS

Eu chamaria de **Amazon SQL Database**.

Você quer PostgreSQL, MySQL ou algum outro banco relacional sem precisar administrar cada detalhe da máquina onde ele roda.

RDS.

> “Quero um PostgreSQL, mas prefiro não passar meu domingo atualizando PostgreSQL.”

### Route 53

Eu chamaria de **Amazon DNS**.

É DNS. Aqui você configura domínios, registros, resolução de nomes, verificações de disponibilidade e roteamento.

O nome faz referência à porta 53, usada pelo DNS. Naturalmente, o número da porta é a primeira coisa que passa pela cabeça de qualquer desenvolvedor quando precisa configurar um domínio.

> “Quero que api.exemplo.com aponte para alguma coisa.”

Route 53.

### SES

Eu chamaria de **Amazon Send Email**.

Serve para enviar e-mails por aplicações.

Confirmação de cadastro. Recuperação de senha. Alertas. Notificações. Campanhas, dependendo de como você construir a solução.

> “Minha aplicação precisa mandar e-mail.”

SES.

### CloudFront

Eu chamaria de **Amazon CDN**.

Distribui conteúdo por diversos pontos da infraestrutura da AWS para entregá-lo mais perto do usuário.

> “Quero que este arquivo chegue mais rápido para alguém do outro lado do planeta.”

CloudFront.

### ElastiCache

Eu chamaria de **Amazon Managed Cache**.

Redis, Valkey, Memcached e coisas dessa família.

A ideia é evitar ir ao banco toda vez que alguém pergunta a mesma coisa.

> “Já calculei isso uma vez. Posso guardar o resultado por alguns minutos?”

ElastiCache.

### DynamoDB

Eu chamaria de **Amazon Very Fast NoSQL Database**.

É um banco de dados distribuído, projetado para trabalhar em grande escala. A AWS cuida dos servidores.

> “Preciso guardar e buscar dados muito rapidamente e meu problema não exige necessariamente SQL.”

DynamoDB.

## Mensagens e integração

Mais cedo ou mais tarde, quem trabalha com sistemas distribuídos descobre que **às vezes é melhor deixar um recado do que ficar esperando o outro sistema responder.**

É aí que começam filas, eventos e mensageria.

### SQS

Eu chamaria de **Amazon Queue**.

É uma fila. Um componente deixa uma mensagem e outro pega depois.

> “Faça isso quando puder.”

SQS.

É uma das ideias mais simples e úteis de arquitetura distribuída.

Aqui a mensagem é uma unidade de trabalho à espera de processamento. Pode esquecer o WhatsApp, o SMS e o e-mail.

### SNS

Eu chamaria de **Amazon Publish This Everywhere**.

Você publica uma mensagem e vários interessados podem recebê-la.

> “Aconteceu uma coisa. Avisem quem estiver interessado.”

SNS.

### EventBridge

Eu chamaria de **Amazon Something Happened**.

Um cliente fez um pedido, um arquivo terminou de ser processado, o deploy acabou ou o pagamento foi confirmado. Outros sistemas podem reagir a cada um desses eventos.

> “Quando acontecer X, quem quiser pode fazer Y.”

## Containers

Naturalmente, a AWS precisava de várias respostas para a mesma pergunta.

> “Onde eu rodo meu container?”

### ECS

Eu chamaria de **Amazon Run My Containers**.

Você tem containers. A AWS coordena onde e como eles vão rodar.

> “Tenho Docker. Quero executar isso na AWS sem necessariamente adotar Kubernetes.”

ECS.

### EKS

Eu chamaria de **Amazon Kubernetes**.

É Kubernetes administrado pela AWS.

> “Quero Kubernetes.”

EKS.

Vale lembrar que a frase acima e a de baixo têm significados diferentes.

> “Quero simplicidade.”

### Fargate

Eu chamaria de **Amazon Containers Without Thinking About Servers**.

Você quer executar containers, mas não quer ficar escolhendo e administrando os servidores que estarão por trás deles.

> “Só roda meu container.”

Fargate.

## Deploy e infraestrutura

Em algum momento, alguém percebeu que clicar cinquenta vezes no console não é exatamente uma estratégia operacional.

### CloudFormation

Eu chamaria de **Amazon Infrastructure Definition File**.

Você descreve sua infraestrutura. A AWS tenta construir aquilo para você.

Servidor. Rede. Banco. Load balancer. Permissões. Outros serviços.

> “Em vez de clicar tudo novamente, quero declarar como minha infraestrutura deve ser.”

CloudFormation.

Tem gente que já foi um pouco mais longe.

> “O YAML agora administra meu datacenter.”

### CodePipeline

Eu chamaria de **Amazon CI/CD Pipeline**.

Organiza etapas de build, teste e deploy.

> “Quando alguém fizer commit, quero que uma sequência de coisas aconteça.”

### CodeDeploy

Eu chamaria de **Amazon Put This Version Into Production**.

Ajuda a distribuir novas versões de aplicações para ambientes de execução.

> “A versão nova está pronta. Coloque-a nos servidores sem transformar isso num ritual.”

### Elastic Beanstalk

Eu chamaria de **Amazon Please Deploy My App**.

Você entrega sua aplicação. O serviço configura boa parte da infraestrutura necessária para executá-la.

> “Eu tenho uma aplicação. Não quero começar desenhando subnets.”

Beanstalk tenta ajudar.

## Dados

Quando você acumula dados suficientes, a AWS naturalmente oferece outra coleção inteira de serviços.

### Kinesis

Eu chamaria de **Amazon Firehose of Events**.

Serve para receber grandes fluxos de dados continuamente.

Telemetria. Eventos. Logs. Clicks. Sensores. Transações.

> “Tem uma quantidade enorme de dados chegando sem parar.”

Kinesis.

### Redshift

Eu chamaria de **Amazon Data Warehouse**.

Serve para armazenar e consultar grandes volumes de dados analíticos.

> “Temos muitos dados e agora alguém quer um dashboard.”

Redshift.

### Glue

Eu chamaria de **Amazon Data Plumbing**.

Ajuda a descobrir, preparar, catalogar e transformar dados.

> “Os dados estão espalhados por todo lado e precisamos transformar isso em alguma coisa utilizável.”

Glue.

O nome, curiosamente, é um dos poucos que até faz sentido.

É cola.

### Athena

Eu chamaria de **Amazon SQL Over Files**.

Você tem arquivos no S3 e quer executar SQL sobre eles.

Athena.

> “Será que eu consigo consultar esse monte de CSV e Parquet sem subir um banco?”

Sim.

## Backup e arquivos que você talvez nunca mais queira ver

### Glacier

Eu chamaria de **Amazon Put This Somewhere Cheap**.

Serve para arquivamento de longo prazo.

> “Preciso guardar isso durante anos, mas provavelmente ninguém vai abrir amanhã.”

Perfeito para guardar o arquivo `backup_final_final_agora-vai_2019.zip`

## Redes corporativas

Para empresas que ainda possuem datacenters, isto é, praticamente qualquer empresa suficientemente grande, existem serviços específicos.

### Direct Connect

Eu chamaria de **Amazon Private Cable To AWS**.

Cria conectividade dedicada entre sua infraestrutura e a AWS.

> “Não quero depender somente da internet pública para ligar meu datacenter à AWS.”

### Storage Gateway

Eu chamaria de **Amazon Cloud Storage Pretending To Be Local Storage**.

Faz a ponte entre ambientes locais e armazenamento AWS.

> “Tenho sistemas antigos esperando encontrar armazenamento aqui, mas quero colocar os dados lá.”

### WorkSpaces

Eu chamaria de **Amazon Remote Desktop**.

Desktop virtual hospedado na AWS.

> “Preciso entregar um computador corporativo para alguém sem entregar fisicamente um computador.”

## Segurança

Depois de montar tudo isso, sobra uma pequena dúvida.

> Está seguro?

A AWS também vende algumas respostas.

### WAF

Eu chamaria de **Amazon Web Request Bouncer**.

Analisa requisições HTTP e pode bloquear padrões indesejados.

Bots. Ataques. Tentativas repetidas. Requests suspeitas.

> “Antes dessa requisição chegar na minha aplicação, veja se parece uma péssima ideia.”

WAF.

### Inspector

Eu chamaria de **Amazon Security Inspector**.

Aqui os responsáveis pelos nomes quase acertaram.

Procura vulnerabilidades e problemas de segurança em workloads.

> “Dê uma olhada nisso e diga onde estou potencialmente encrencado.”

### Secrets Manager

Eu chamaria de **Amazon Please Don't Put Passwords In Git**.

Guarda senhas, tokens e outras credenciais.

> “Onde colocamos aquela senha que definitivamente não deveria estar no `.env.production` enviado por Slack?”

Aqui.

## Os serviços para administrar os serviços

Essa talvez seja minha categoria favorita.

A AWS ficou poderosa o suficiente para ser complexa.

Depois criou serviços para ajudar você a administrar a complexidade dos serviços que ela própria criou.

É quase uma categoria filosófica.

### CloudWatch

Eu chamaria de **Amazon Metrics, Logs and Alarms**.

Você observa aplicações e infraestrutura.

Métricas. Logs. Alarmes. Dashboards.

> “Quero descobrir que alguma coisa quebrou antes do cliente me ligar.”

CloudWatch.

### CloudTrail

Eu chamaria de **Amazon Who Did That?**

Registra atividades realizadas na sua conta AWS.

Quem chamou determinada API? Quem mudou uma configuração? Quando?

> “Quem mexeu nisso?”

CloudTrail.

É logo depois de ouvir a frase a seguir que eu mais daria valor ao CloudTrail.

> “Eu não alterei nada.”

### AWS Config

Eu chamaria de **Amazon What Changed?**

Mantém histórico e avalia configurações dos seus recursos.

> “Ontem funcionava. O que mudou?”

### Trusted Advisor

Eu chamaria de **Amazon You Are Wasting Money Here**.

Analisa seu ambiente e oferece recomendações relacionadas a custo, desempenho, segurança e outros aspectos.

> “Tem alguma coisa ligada que ninguém usa?”

Frequentemente, sim.

## Uma reunião perfeitamente normal

Você pode participar de uma reunião séria e dizer uma coisa dessas.

> “Coloca o ALB na frente do ECS dentro da VPC, usa IAM para acessar S3, manda eventos pelo SNS para SQS e observa tudo no CloudWatch.”

E ninguém chama a polícia.

Depois de alguns anos, a frase soa perfeitamente normal. O que me interessa é como chegamos a esse ponto.

A nuvem transformou em serviço quase tudo que eu precisava administrar. Primeiro o servidor e o disco. Depois a fila, o DNS, o banco de dados, o cache e o balanceador de carga. Logs, segredos, eventos e permissões também ganharam serviços próprios. Até administrar os serviços virou serviço.

Dá para delegar uma quantidade extraordinária de trabalho. Também ajuda a explicar como uma arquitetura na nuvem pode ficar tão complicada.

## A pergunta que faço antes de abrir o catálogo

Quando avalio uma arquitetura na AWS, tento esquecer por alguns minutos os nomes dos produtos. Se a conversa começa com “Vamos usar EventBridge, SNS ou SQS?”, quero saber o que precisa acontecer depois que, por exemplo, o cliente faz um pedido.

Temos um trabalho para alguém executar mais tarde? Precisamos avisar vários consumidores de que o pedido foi criado? Queremos que um sistema possa continuar trabalhando enquanto o outro está indisponível?

Só depois volto ao catálogo. A essa altura, talvez baste a versão curta do meu tradutor.

- **EC2** é um servidor.
- **S3** guarda arquivos.
- **RDS** é banco de dados relacional.
- **SQS** é uma fila.
- **SNS** distribui mensagens.
- **Lambda** executa funções.
- **CloudFront** é CDN.
- **Route 53** é DNS.
- **IAM** controla quem pode fazer o quê.
- **CloudWatch** ajuda a descobrir o que está acontecendo.

E AWS?

Talvez devesse se chamar **Amazon Datacenter as an API**.

Mas provavelmente alguém do marketing teria achado simples demais.
