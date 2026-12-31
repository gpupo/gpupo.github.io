# Postgres-only, até deixar de ser

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/postgresql-primeiro-outro-servico-quando-houver-um-motivo/
Tags: PostgreSQL, Arquitetura, Banco de dados, Homelab, Engenharia de software

---

Eu não tinha milhões de traces no meu homelab. Mesmo assim, lá estava eu instalando o ClickHouse.

Queria atualizar o [Langfuse](/posts/langfuse-2026q3-observabilidade-avaliacao-engenharia-sistemas-ia/). Na versão 2, o PostgreSQL guardava os traces. Na versão 3, para continuar hospedando o Langfuse em casa, eu precisava manter também o ClickHouse, o Redis e um armazenamento compatível com S3.

É o tipo de coisa que costumo evitar. Cada serviço que instalo ganha credenciais, ocupa espaço em disco e precisa de atualização. Tenho que decidir o que entra no backup e, quando alguma coisa para de funcionar, descobrir o que aconteceu.

O departamento de operações tem exatamente uma pessoa.

Por isso, antes de instalar mais alguma coisa, costumo dar uma olhada no que consigo fazer com o PostgreSQL que já está rodando. No caso do Miniflux, os dados de que eu precisava já estavam lá.

<figure class="editorial-photo">
  <img src="/assets/images/postgres-only-arquitetura-modular-editorial.webp" alt="Ilustração de uma estrutura modular sobre uma planta de projeto, com módulos ligados por setas azuis e um cilindro central iluminado" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Cada componente que acrescento ao homelab é mais um serviço que preciso manter.</figcaption>
</figure>

## Quando a notícia some, o que acontece com o resumo?

Em junho de 2026, eu estava trabalhando numa automação que lê as notícias do Miniflux e produz resumos com IA. Para cada notícia, precisava guardar o resumo no idioma original e a tradução.

Se eu guardasse os textos em outro banco, como saberia que o Miniflux tinha apagado uma notícia e que já podia apagar o resumo também?

A notícia já estava na tabela `entries` do PostgreSQL. Criei outra tabela no mesmo banco e liguei as duas por uma chave estrangeira.

```sql
CREATE TABLE entries_summaries (
    entry_id bigint PRIMARY KEY
        REFERENCES entries(id) ON DELETE CASCADE,
    summary_original text,
    summary_translation text,
    created_at timestamptz DEFAULT now()
);
```

O `ON DELETE CASCADE` resolve a questão. Quando o Miniflux apaga a notícia, o PostgreSQL apaga o resumo e a tradução junto com ela. Para montar o boletim, basta fazer um `JOIN`.

Não precisei escrever uma rotina para sincronizar os identificadores das notícias. E, se precisar restaurar um backup, a notícia e o resumo estão no mesmo banco.

Deixei as tabelas do Miniflux intactas, mas a minha depende de `entries(id)`. Como o Miniflux não garante a compatibilidade com essa extensão, a cada atualização cabe a mim conferir se ela continua funcionando.

## O que fica no catálogo de vídeos

No [Video Data Product](/artigos/biblioteca-pessoal-videos-podcasts/), meu projeto para organizar vídeos, quero achar um vídeo pelo título, pelo canal ou pelo identificador. Depois de encontrá-lo, posso precisar da transcrição inteira.

No PostgreSQL, guardo o catálogo, as coleções, as avaliações e os dados que me dizem onde encontrar cada vídeo e em que pé está o processamento. Na tabela principal, dois campos [`jsonb`](https://www.postgresql.org/docs/current/datatype-json.html) acomodam os metadados e os estados que variam de um processamento para outro.

Para a [busca textual](https://www.postgresql.org/docs/current/textsearch-controls.html), dei ao título e ao identificador um peso maior que o do canal.

```sql
search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(video_id, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(title, '')), 'A')
    || setweight(to_tsvector('simple', coalesce(channel, '')), 'B')
) STORED
```

Criei um índice GIN sobre essa coluna. Para as consultas que faço no catálogo, isso bastou. O Elasticsearch ficou de fora.

Já as descrições, as transcrições e os artefatos semânticos podem ficar grandes, e em geral quero ler cada um por inteiro. Guardo esses arquivos num serviço compatível com S3. Se perder a cópia que está no cache local, posso baixá-la de novo.

Aqui aceitei o trabalho de coordenar os backups dos dois lados. E, se o arquivo ainda não estiver no cache, preciso esperar pelo download.

## Quanto custa fazer o papel de outro serviço?

Acho divertido descobrir o que mais dá para fazer com o PostgreSQL. Se quiser buscar vetores por similaridade, por exemplo, posso experimentar o [pgvector](https://github.com/pgvector/pgvector). A busca é exata por padrão. Também posso usar um dos índices de busca aproximada, HNSW ou IVFFlat.

Eu testaria os dois com o volume de dados e os filtros da aplicação. Mediria a latência e compararia os resultados com os da busca exata. Dos dez vizinhos mais próximos, por exemplo, quantos a busca aproximada encontrou? Essa proporção é o *recall*.

Construir um índice HNSW costuma exigir mais memória e mais tempo do que construir um IVFFlat. Isso também pesa na escolha.

Com o [particionamento](https://www.postgresql.org/docs/current/ddl-partitioning.html), eu começaria pelas consultas também. Quais delas conseguiriam pular partições inteiras? Se ainda não sei responder, prefiro adiar o trabalho de criar e manter as partições.

Uma tabela `UNLOGGED` pode reduzir o custo de escrita, mas [as garantias de recuperação e replicação mudam](https://www.postgresql.org/about/featurematrix/detail/unlogged-tables/). Antes de cogitar usá-la no lugar do Redis ou do Valkey, quero saber o que posso perder se o servidor cair.

Pense numa aplicação que usa [`LISTEN` e `NOTIFY`](https://www.postgresql.org/docs/current/sql-notify.html) para avisar a outra que chegou uma notícia. Se a segunda estiver desligada na hora do aviso, como vai descobrir o que perdeu quando voltar?

Só com `LISTEN` e `NOTIFY`, ela não tem como saber. Posso guardar os eventos numa tabela e controlar até onde cada consumidor leu. Assim cada um pode retomar a leitura de onde parou ou reler eventos antigos. Também posso usar um *broker* que já faça esse trabalho.

Ao comparar as duas opções, preciso incluir na conta o código que vou escrever e manter para ficar com um serviço a menos.

## Por que instalei o ClickHouse

Segundo o [guia de migração do Langfuse](https://langfuse.com/self-hosting/upgrade/upgrade-guides/upgrade-v2-to-v3), os mantenedores encontraram gargalos na ingestão e nas consultas quando as tabelas chegaram a milhões de traces. Daí a escolha do ClickHouse para os eventos analíticos.

A equipe chegou a considerar um adaptador para que as instalações pequenas pudessem continuar só com o PostgreSQL. Acabou descartando a ideia pelo custo de manter duas arquiteturas.

Do meu lado, o adaptador pouparia a instalação do ClickHouse. Do lado deles, cada atualização teria que funcionar com e sem ele.

Podia ficar na versão 2 ou aceitar os requisitos da 3. Preferi atualizar. No meu ambiente, a aplicação web, o *worker*, o ClickHouse e o Redis passaram a rodar no mesmo *job*. O Redis cuida das filas e do cache. O PostgreSQL e o Garage, que uso para armazenar os objetos, continuaram fora do *job*.

Tive que configurar novos volumes, credenciais, verificações de saúde e regras de persistência, além de seguir a ordem das etapas da migração.

## PostgreSQL primeiro

No meu homelab, as cargas são pequenas. Já faço backup do PostgreSQL, acompanho o funcionamento do banco e sei por onde começar a investigar uma falha. Criar mais uma base ali costuma me dar pouco trabalho.

Também sei o que acontece se essa instância parar ou ficar sobrecarregada. Mesmo com bancos e usuários separados, várias aplicações podem parar juntas. Até uma manutenção programada pode afetar todas elas.

Por isso, além de conferir se consigo representar os dados e fazer as consultas, procuro saber como vou recuperar a aplicação depois de uma falha. Acompanho o volume de dados, a concorrência e a latência. Se a carga crescer a ponto de comprometer outra aplicação, tenho um bom motivo para rever a escolha.

`Postgres-only` é um nome mais divertido. `Postgres-first` descreve melhor o que faço.

No caso do Miniflux, eu teria que explicar por que precisava de um segundo banco para guardar dois textos. No do Langfuse, teria que explicar por que valia a pena ficar na versão 2 só para não instalar o ClickHouse.
