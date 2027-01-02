# LLMs na Caverna de Platão: uma hipótese, não um mecanismo comprovado

Published: 2025-06-22
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/artigos/ia-caverna-platao/
Tags: IA, Filosofia

---

Por que modelos treinados para prever texto demonstraram capacidade em tarefas
de código, matemática e escrita, enquanto a previsão de vídeo não produziu o
mesmo tipo de sistema de uso geral?

<figure class="editorial-photo">
  <img src="/assets/images/ia-caverna-platao/busto-de-platao.webp" alt="Cabeça esculpida em pedra clara, com barba espessa e cabelo ondulado, sobre fundo azul." width="1000" height="1500" loading="lazy" decoding="async">
  <figcaption>Busto de Platão nos Museus Capitolinos, em Roma. Foto: Marie-Lan Nguyen / <a href="https://commons.wikimedia.org/wiki/File:Plato_Silanion_Musei_Capitolini_MC1377.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/deed.pt-br">CC BY 2.5</a>. Cópia reduzida e otimizada, sem recorte.</figcaption>
</figure>

Sergey Levine explora essa pergunta no ensaio
[*Language Models in Plato’s Cave*](https://sergeylevine.substack.com/p/language-models-in-platos-cave),
publicado em 8 de junho de 2025. A explicação proposta é provocativa: em vez de
aprender sobre o mundo pelo mesmo caminho usado pelas pessoas, modelos de
linguagem poderiam reproduzir parte das estruturas cognitivas humanas presentes
nos textos produzidos por elas.

Na primeira versão deste artigo, tratei a hipótese de Levine como uma explicação de como os LLMs funcionam. Fui além do que o ensaio permite concluir.

## A hipótese apresentada no ensaio

O argumento começa com uma diferença entre os dados.

Vídeos registram estados e mudanças do mundo físico. Textos, por outro lado,
registram resultados de atividades humanas: explicações, decisões, programas,
provas, histórias e descrições de problemas. Para Levine, prever texto pode
permitir que o modelo aprenda regularidades desses resultados sem repetir todo o
processo de experiência que levou uma pessoa a produzi-los.

A Caverna de Platão entra como metáfora. O mundo e a experiência humana estão
fora da caverna; os textos publicados são sombras projetadas em sua parede; o
modelo observa essas sombras. Ele pode reproduzir padrões úteis sem ter acesso
direto às experiências que deram origem a eles.

Levine usa essa hipótese para explicar duas observações:

- modelos de linguagem conseguem imitar algumas capacidades expressas em texto;
- ainda apresentam limitações para adquirir novas habilidades diretamente pela
  interação com o mundo físico.

Essas são as conclusões do autor. O ensaio não apresenta um experimento que
isole essa explicação de outras possibilidades.

## A metáfora não descreve o mecanismo interno

Dizer que um modelo faz “engenharia reversa da cognição humana” produz uma imagem
forte, mas não identifica o que foi aprendido em seus parâmetros nem demonstra
equivalência com processos mentais humanos.

O comportamento observado também não basta para responder a essa questão. Se um
modelo resolve um problema escrito, podemos avaliar a resposta, o custo e os
erros. Não podemos concluir apenas desse resultado que ele utilizou a mesma
representação ou o mesmo processo de uma pessoa.

A comparação com vídeo também precisa de cuidado. “Modelo de linguagem” e
“modelo de vídeo” abrangem arquiteturas, dados, objetivos e avaliações
diferentes. O desempenho de produtos específicos não prova que texto é uma rota
superior para toda forma de aprendizado.

Além disso, uma aplicação pode combinar texto, imagem, áudio, ferramentas,
memória e ambientes externos. A fronteira entre observar texto e interagir com o
mundo não é fixa. O argumento continua útil como pergunta de pesquisa, mas não
deve virar uma lei sobre o que qualquer sistema conseguirá aprender.

## O que a hipótese ajuda a decidir

Quando penso em delegar uma tarefa a um modelo, procuro dois tipos de evidência. O que já está documentado para orientar a resposta? E o que me permitiria descobrir que ela está errada?

O código, a documentação e os registros de decisões podem ajudar o modelo a propor uma alteração. Para saber se a proposta respeita as restrições do projeto, ainda posso recorrer aos testes, aos tipos, às políticas e à revisão do código.

Já um robô que tenta pegar um objeto novo precisa observar o que acontece a cada movimento. E por mais descrições de produtos que um modelo tenha lido, para afirmar que uma peça serve em determinado equipamento eu ainda precisaria dos dados de compatibilidade.

## Um critério para avaliar projetos

Antes de delegar uma tarefa a um modelo, eu usaria quatro perguntas:

1. **Representação:** o problema e suas restrições estão registrados em texto,
   dados ou exemplos acessíveis?
2. **Retorno:** existe um teste, uma medição ou uma pessoa capaz de avaliar o
   resultado?
3. **Interação:** a tarefa exige observar mudanças no ambiente depois de cada
   ação?
4. **Novidade:** o sistema está recombinando soluções conhecidas ou precisa
   descobrir uma habilidade que não aparece nas fontes disponíveis?

Quanto menos a tarefa estiver documentada e mais depender do que acontece depois de cada ação, menos eu confiaria só na geração de texto. Conforme o risco, acrescentaria ferramentas, sensores, simuladores ou aprovação humana.

Na metáfora de Levine, o perigo é confundir uma descrição convincente da sombra com evidência do que existe fora da caverna.
