# Quanto custa manter o Pentaho em produção?

Published: 2015-08-07
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/artigos/sobre-o-uso-da-suite-pentaho-nas-organizacoes-como-solucao-de-bi/
Tags: Dados, BI

---

Se dezenas de fluxos usam a mesma conexão com o banco de dados e a senha muda, em quantos lugares vou precisar trocá-la?

Em 2015, quando escrevi a primeira versão deste artigo, dei muito peso à possibilidade de usar o Pentaho sem pagar uma licença comercial. Misturei a suíte, os projetos de código aberto e o que o fornecedor oferecia em contrato. Faltou explicar quem ia manter tudo aquilo funcionando.

A senha é um bom exemplo. A [documentação de conexões](https://docs.pentaho.com/install/pentaho-configuration) descreve como configurar uma conexão JDBC e como usar JNDI para centralizar a configuração no servidor de aplicações. A resposta à minha pergunta depende de onde cada fluxo busca as credenciais.

## Que parte do trabalho cabe ao Pentaho?

Eu começaria acompanhando os dados da origem até o relatório. Num projeto típico, a equipe precisa

1. extrair dados de bancos de dados, arquivos ou APIs,
2. validar e transformar os dados,
3. gravar o resultado na base analítica,
4. definir quem pode consultar cada conjunto de dados,
5. publicar os relatórios ou os dados para consulta,
6. acompanhar as execuções e detectar atrasos e falhas,
7. corrigir o fluxo mantendo o histórico das alterações.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">
    <img src="/assets/images/referencias-wikipedia/etl-processo.svg" alt="Diagrama de ETL em três etapas: sistemas de origem, transformação dos dados e sistema de destino, unidos por setas." width="744" height="337" loading="lazy" decoding="async">
  </a>
  <figcaption>Extração, transformação e carga. Diagrama de JakobVoss baseado no trabalho de Clemens Kynast. Rótulos traduzidos para o português e alinhamento ajustado, sem alterar o fluxo. <a href="https://commons.wikimedia.org/wiki/File:Etl-prozess.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a>. Cópia otimizada.</figcaption>
</figure>

O Pentaho Data Integration (PDI, também chamado de Kettle) pode cuidar da extração, transformação e carga. Se o projeto incluir análise multidimensional, entra em cena o Mondrian, o mecanismo OLAP que o Analyzer e o Report Designer usam para esses modelos, segundo a [documentação do Pentaho 11](https://docs.pentaho.com/install).

No [repositório do PDI](https://github.com/pentaho/pentaho-kettle) há código e instruções para gerar o pacote do cliente Community Edition. Até onde isso me leva? Consigo montar o cliente. Ainda preciso verificar o que a distribuição comercial inclui e quais funções dependem do servidor.

Para comparar Community e Enterprise, eu anotaria a versão de cada componente, a origem do pacote, a licença de cada plugin e componente, quem fornece correções e qual configuração a equipe conseguiu testar.

## Onde a equipe vai gastar tempo e dinheiro?

| Etapa | O que entra na conta |
| --- | --- |
| Aquisição | Licenças, assinaturas, plugins e ambientes de teste e desenvolvimento |
| Implantação | Arquitetura, migração, conectores, segurança e automação |
| Operação | Infraestrutura, monitoramento, suporte e recuperação |
| Mudanças | Atualizações, testes de compatibilidade, treinamento e eventual substituição |

Eu também retiraria do orçamento a premissa de que a cobrança é “por processador”. O [guia de inicialização do cliente PDI](https://docs.pentaho.com/pdia-data-integration/start-the-pdi-client) orienta a instalação de um servidor de licenças. Para saber quanto pagar e como o fornecedor calcula o preço, preciso da proposta para a versão que pretendo usar.

A prioridade muda conforme quem vai usar a plataforma.

- **Equipe de integração.** Se a equipe puder manter o ambiente de execução, eu testaria os conectores do PDI Community, o monitoramento e a recuperação de cargas.
- **Analistas de negócio.** Eu pediria aos analistas que criassem uma análise no servidor e tentassem compartilhá-la com um grupo autorizado. Conferiria também os prazos de suporte no contrato.
- **Projeto novo.** Sem dependências anteriores, eu compararia o trabalho de atualizar a suíte com o de integrar e manter ferramentas especializadas.

## O teste que eu faria antes de decidir

1. Escolher uma fonte real e uma regra de transformação que faça diferença no relatório.
2. Definir o volume, a frequência da carga e o tempo máximo de recuperação.
3. Levar o fluxo de desenvolvimento até produção, passando por homologação.
4. Simular uma queda de conexão e enviar um registro inválido em ambiente de teste.
5. Trocar uma senha e atualizar uma dependência.
6. Restaurar o ambiente e o repositório a partir do backup.
7. Somar as horas de implantação e de operação separadamente.

Os conectores funcionaram com as versões dos bancos de dados em produção? Os logs mostraram em que etapa e com qual registro a carga falhou? Deu para retomar a execução sem duplicar dados? Quem ficou sem permissão conseguiu ver algum dado sensível?

Por fim, eu voltaria à senha. Ela ficou fora dos arquivos de transformação? Quantos fluxos a equipe precisou editar para trocá-la? Com esse número, as horas gastas e o tempo de recuperação, já consigo explicar o que vamos instalar, quem vai cuidar de cada parte e quanto custa pôr o serviço de pé de novo.
