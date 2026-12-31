# Como meu agente consulta a agenda pelo Thunderbird

Published: 2026-09-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/uma-ferramenta-menor-que-a-conta/
Tags: Agentes de IA, Thunderbird, CLI, SQLite, Automação, Privacidade

---

“O que tenho amanhã?” Eu conseguia responder a essa pergunta abrindo o Thunderbird. Meu agente de IA, rodando na mesma máquina, ainda não tinha uma maneira confiável de consultar a agenda.

<figure class="editorial-photo">
  <img src="/assets/images/uma-ferramenta-menor-que-a-conta/calculator.webp" alt="Calculadora preta com visor de doze dígitos e teclas cinza." width="1064" height="1150" loading="lazy" decoding="async">
  <figcaption>Calculadora de mesa Casio. Mc681 / <a href="https://commons.wikimedia.org/wiki/File:Casio_calculator_JS-20WK_in_201901_002.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Eu poderia integrar o agente ao Google Calendar. Teria que cuidar das credenciais, definir permissões e manter mais uma integração. Só que o Thunderbird já sincronizava minha agenda via CalDAV. Será que dava para aproveitar a cópia que eu tinha em casa?

Criei o `tb-calendar`, um comando que recebe um intervalo e devolve os compromissos em JSON. A sincronização continua por conta do Thunderbird.

```text
Google Calendar
      ↕
 Thunderbird
      ↓
 cache local
      ↓
 tb-calendar
      ↓
    JSON
      ↓
   agente
```

## Onde estavam os compromissos?

Comecei pelo arquivo que me parecia óbvio, `local.sqlite`. Antes de escrever o código de leitura, conferi o esquema e contei os registros de cada calendário. Encontrei todas as tabelas que esperava e nenhum evento. Os compromissos do calendário sincronizado estavam em `cache.sqlite`.

A segunda contagem foi mais interessante. Para o mesmo calendário, encontrei **511 eventos** no arquivo principal e **579** quando incluí o WAL (*write-ahead log*), um arquivo separado que ainda continha parte das alterações recentes.

Com o Thunderbird aberto, a conexão habitual em modo de leitura devolvia `database is locked`. Com `immutable=1`, consegui ler o arquivo principal, mas, no meu teste, as alterações do WAL ficaram de fora. Se eu tivesse parado ali, teria uma consulta funcionando e 68 eventos a menos.

O `tb-calendar` copia `cache.sqlite` e o WAL para um diretório temporário privado. Se detectar que os arquivos de origem mudaram durante a cópia, tenta de novo. Abre a cópia com `mode=ro` e `query_only=ON` e remove o diretório ao terminar. Nenhum comando SQL é executado no banco original.

## E se a reunião de quinta passou para sexta?

Um `SELECT` me devolve registros. Para montar a agenda, preciso saber se uma ocorrência de uma reunião semanal foi cancelada ou mudou de horário. O cache separa horários e fusos, trata eventos de dia inteiro de maneira própria e distribui recorrências, exclusões e alterações por estruturas diferentes.

Usei Python e `python-dateutil`. Testei uma série semanal, uma data excluída, uma ocorrência remarcada e um evento de dia inteiro. Ao consultar um período amplo do meu calendário, conferi que as 36 exceções existentes apareceram uma vez cada. Os testes automatizados usam dados fictícios e cobrem também a leitura do WAL, o modo somente leitura e a busca de horários livres.

## O que o agente recebe

No terminal, posso digitar `tb-calendar tomorrow`. Também posso consultar o dia de hoje, a semana, um intervalo qualquer ou os horários livres. Para listar as reuniões de agosto de 2026, o agente pode executar o mesmo programa com `--json`.

```bash
tb-calendar query \
  --from 2026-08-01T00:00:00-03:00 \
  --to 2026-09-01T00:00:00-03:00 \
  --json
```

O intervalo termina à meia-noite do primeiro dia de setembro, sem incluir esse instante. Os horários saem em `America/Sao_Paulo`. Este é um exemplo simplificado com dados fictícios.

```json
{
  "events": [{
    "title": "Reunião de planejamento",
    "start": "2026-08-11T10:00:00-03:00",
    "end": "2026-08-11T10:30:00-03:00",
    "all_day": false,
    "location": null
  }]
}
```

Além de `title`, `start`, `end`, `all_day` e `location`, a ferramenta pode devolver `busy` e `recurrence_id`. Deixei de fora a descrição, a lista de convidados, as credenciais e as propriedades internas.

## O que fiz em junho?

Mais tarde, usei o comando nas retrospectivas mensais que preparo [no Obsidian](/posts/como-eu-lido-com-minhas-notas-pessoais-em-2026q3/). Nos 36 registros de junho, encontrei uma possível duplicação, dois compromissos no mesmo horário e títulos tão genéricos que não consegui recuperar o assunto só pela agenda.

A agenda me diz o que eu pretendia fazer. Uma reunião marcada não prova que compareci. Um espaço em branco tampouco prova que descansei.

Há ainda os limites da implementação. O comando consulta um único calendário autorizado e só enxerga o que o Thunderbird já sincronizou. Se a sincronização atrasar, a resposta também ficará desatualizada. Ainda preciso de mais exemplos reais de fusos personalizados e recorrências de dia inteiro. A ferramenta não cria, edita ou exclui eventos.

## O que vale a pena delegar?

Registrei no `AGENTS.md` o caminho do executável, um exemplo de intervalo e a instrução de usar o comando em vez de abrir o perfil do Thunderbird. Para um agente na mesma máquina, parâmetros previsíveis e uma resposta estável em JSON bastaram. Não precisei manter um daemon, um servidor web ou um servidor MCP.

Posso repetir a ideia com uma API, uma base local ou um arquivo, desde que o formato e as permissões permitam automatizar a leitura sem contornar controles. Ter acesso a uma informação não me dá automaticamente autorização para delegar a consulta.

```text
sistema inteiro  ✗

operação autorizada
       ↓
  dados mínimos
       ↓
interface estável
       ↓
     agente
```

Antes de oferecer outra ferramenta ao agente, eu faria as mesmas perguntas.

1. Tenho autorização para delegar esse acesso?

2. Qual é a menor operação capaz de responder à pergunta?

3. Dá para limitar a operação à leitura?

4. Que dados posso deixar de fora?

5. Como informo a origem, o intervalo e os limites da resposta?

6. Consigo testar o resultado sem alterar a fonte?

Para saber o que tenho amanhã, o agente só precisa fazer uma pergunta sobre um dia. O Thunderbird já fez o trabalho de buscar a agenda.
