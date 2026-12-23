# Limites de Contexto e Custos

Published: 2026-04-25
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Canonical: https://www.gpupo.com/notas/2026-04-25-limites-de-contexto-e-custos/

---

Trabalhando com LLMs em produção esse trimestre, algo ficou muito claro: modelos como Opus e Gemini 2.5 Pro têm um "cliff" de preço após ~200K tokens de input, onde o custo pode dobrar. Desenvolvi uma extensão pro meu Pi Coding Agent que alerta quando a sessão cruza esse limiar. Ter visibilidade em tempo real do tamanho do contexto ajuda a decidir quando compactar ou reiniciar a sessão. #LLM #CloudCost

<figure class="editorial-photo">
  <img src="/assets/images/2026-04-25-limites-de-contexto-e-custos/bookshelf.webp" alt="Estantes altas de madeira com livros até o teto e uma escada de acesso." width="764" height="1150" loading="lazy" decoding="async">
  <figcaption>Interior da Biblioteca Mazarine, em Paris. Moonik / <a href="https://commons.wikimedia.org/wiki/File:Interior_of_Biblioth%C3%A8que_Mazarine_003.JPG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>
