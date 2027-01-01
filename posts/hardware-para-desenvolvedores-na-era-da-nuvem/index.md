# O que desenvolvedores perdem quando o hardware desaparece atrás da nuvem

Published: 2024-04-30
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/hardware-para-desenvolvedores-na-era-da-nuvem/
Tags: Infraestrutura, Nuvem, Hardware, Arquitetura

---

Quando comecei a usar Linux, para fazer uma máquina rodar bem eu precisava conhecer a memória, os discos, os controladores e os limites daquele equipamento.

Hoje, um comando ou uma chamada de API põe um servidor de pé. Gosto da facilidade com que posso testar uma ideia. O que me preocupa é a quantidade de decisões que a interface esconde.

## A nuvem ainda é hardware

Uma nuvem não elimina a infraestrutura física. Ela centraliza recursos e oferece abstrações sobre servidores, rede, armazenamento e virtualização. O usuário troca o trabalho de operar cada componente pela responsabilidade de escolher um serviço, pagar por ele e entender seus limites.

<figure class="editorial-photo">
  <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">
    <img src="/assets/images/referencias-wikipedia/data-center.jpg" alt="Servidores e um técnico no data center do observatório Gemini Sul, vistos com lente olho de peixe através de uma grade." width="1100" height="1100" loading="lazy" decoding="async">
  </a>
  <figcaption>Data center do observatório Gemini Sul, no Chile, fotografado com lente olho de peixe. Um exemplo da infraestrutura física por trás de serviços computacionais; não é o homelab do autor. Autoria: International Gemini Observatory/NOIRLab/NSF/AURA/Manuel Paredes. <a href="https://commons.wikimedia.org/wiki/File:Data_Center_Fish_Eye_View_(noirlab-racks-155).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>. Cópia otimizada.</figcaption>
</figure>

Se falta memória para uma aplicação, o console da nuvem pode me oferecer uma máquina maior. Antes de aceitar a oferta, eu ainda preciso entender se o limite está na memória, na largura de banda ou na latência de I/O. Também entram na conta o preço da memória, a disputa por recursos e as falhas de hardware.

Ignorar esses fatores costuma ser confortável até a primeira fatura inesperada ou a primeira interrupção causada por um recurso compartilhado.

## Perguntas antes de escolher a plataforma

Antes de colocar um sistema na nuvem, eu tentaria responder:

- a carga é estável ou tem picos imprevisíveis;
- o gargalo está em CPU, memória, rede ou armazenamento;
- quanto custa transferir os dados para fora da plataforma;
- qual latência a aplicação suporta;
- o que acontece se uma zona ou um provedor ficar indisponível;
- como os dados e a aplicação serão retirados do serviço;
- a equipe tem conhecimento para operar a alternativa escolhida.

Dependendo da carga, eu também consideraria um servidor dedicado, colocation, um laboratório local ou uma combinação dessas opções com a nuvem.

## Voltar ao fundamento

Dá para aprender bastante sobre memória, disco e rede com um teste numa máquina antiga. Nem todo desenvolvedor precisa montar um servidor, mas vale entender o que se ganha e o que se perde ao escolher um serviço.

Conhecer a camada física ajuda a interpretar métricas da camada de aplicação. Também ajuda a questionar uma escolha aparentemente conveniente quando o custo, a latência ou a capacidade de recuperação não combinam com o projeto.

A nuvem facilita o acesso ao hardware. Decidir se aquela máquina resolve o problema ainda é trabalho nosso.
