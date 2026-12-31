# Como imprimo frente e verso na HP LaserJet P1102w com Ubuntu

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/frente-e-verso-manual-hp-laserjet-p1102w-ubuntu/
Tags: Ubuntu, Linux, Impressão, PDF, Automação

---

A [HP LaserJet P1102w que uso](/posts/nao-arrumo-mais-impressora-agora-delego-para-o-agente/) só imprime de um lado por vez. Se eu mandar imprimir primeiro as páginas 1 e 3 de um PDF, qual página deve sair depois que eu recolocar a pilha na bandeja?

**A 4.** A folha com a página 3 volta primeiro para a impressora. A página 2 vem depois, no verso da 1. Se o PDF tiver cinco páginas, sobra a 5, que imprimo numa folha à parte.

No meu Ubuntu, a fila de impressão não oferecia essa opção. Escrevi um script e o adicionei ao menu **Abrir com**. Dei a ele o nome de **Frente e verso manual (HP1102)**.

<figure class="editorial-photo">
  <img src="/assets/images/frente-e-verso-manual-hp-laserjet-p1102w.webp" alt="Ilustração de uma impressora HP LaserJet P1102w preta com papel na bandeja de entrada e uma folha na saída" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A HP LaserJet P1102w. Entre uma passada e outra, eu recoloco a pilha inteira na bandeja.</figcaption>
</figure>

Abro o PDF com essa opção e espero a impressora terminar as frentes. Quando o script faz a pausa, retiro o papel em branco da bandeja e recoloco as folhas impressas **sem mudar a ordem, com o lado impresso para baixo e a borda superior entrando primeiro**. Só então confirmo na janela do `zenity` que pode imprimir os versos.

O script divide o PDF em páginas. Este trecho monta as duas listas do exemplo. Se o total for ímpar, `pair_pages` deixa a última página de fora das duas listas.

```bash
pair_pages=$(( pages - pages % 2 ))

fronts=()
for (( i=1; i<=pair_pages; i+=2 )); do
  fronts+=("$tmpdir/p-$i.pdf")
done

backs=()
for (( i=pair_pages; i>=2; i-=2 )); do
  backs+=("$tmpdir/p-$i.pdf")
done
```

O restante do script envia cada lista para a fila com `lp` e cuida da página que sobrou. Eu ainda preciso virar o papel. Pelo menos agora posso esquecer a sequência 1, 3, 4, 2.
