# Velocidade costuma ser visível; maturidade, nem sempre

Published: 2026-01-16
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/velocidade-e-maturidade-na-engenharia/
Tags: Engenharia de Software, Maturidade, Débito Técnico, Liderança

---

Velocidade é fácil de perceber. Uma funcionalidade foi entregue, um deploy aconteceu e a tarefa saiu da lista. Maturidade é menos visível porque aparece nas decisões que evitam que a próxima mudança fique mais cara.

<figure class="editorial-photo">
  <img src="/assets/images/velocidade-e-maturidade-na-engenharia/speedometer.webp" alt="Painel iluminado de um automóvel com velocímetro circular ao centro." width="1280" height="720" loading="lazy" decoding="async">
  <figcaption>Velocímetro de um Toyota Corolla. Kskhh / <a href="https://commons.wikimedia.org/wiki/File:Toyota_Corolla_2016_speedometer.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

É possível acelerar ignorando testes, adiando refatorações, aceitando acoplamentos e tratando exceções como regra. Em alguns contextos, isso funciona por um período. O problema aparece quando a equipe transforma a exceção em método.

## A pergunta muda

Quando alguém pergunta se dá para entregar até sexta, eu acrescentaria outra pergunta. Se entregarmos na sexta, o que vai dar mais trabalho na semana que vem, no próximo mês ou no próximo ciclo?

Algumas mudanças podem ser rápidas porque são reversíveis, bem isoladas e fáceis de validar. Outras merecem mais tempo porque alteram dados, contratos, segurança ou partes centrais da arquitetura.

## Sinais de velocidade frágil

Eu observaria quando:

- uma alteração pequena exige coordenação entre muitas pessoas;
- o time teme fazer deploy porque não sabe o que pode quebrar;
- a estabilização consome mais tempo que a implementação;
- testes são removidos para cumprir uma data;
- o conhecimento de uma parte crítica fica concentrado em uma pessoa;
- cada urgência vira uma exceção permanente.

Esses sinais não provam que a equipe é lenta. Eles mostram que o sistema está cobrando juros pelas decisões anteriores.

## Escolher onde acelerar

Maturidade não é fazer tudo devagar. É conhecer os limites da arquitetura, explicitar riscos e escolher onde a velocidade produz benefício sem criar uma conta desproporcional para o futuro.

Quando regressões, retrabalho ou filas de validação limitam o fluxo, uma análise de [quando a qualidade melhora a velocidade de entrega](https://www.bpstrat.com.br/post/a-qualidade-como-acelerador/) ajuda a escolher a intervenção a partir do gargalo observado.

Antes de começar, eu perguntaria quem depende da mudança, qual seria o impacto de um erro, como testar e como voltar atrás. Se a entrega de sexta altera dados, por exemplo, voltar à versão anterior do código basta para desfazer a mudança?
