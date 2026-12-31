# Cómo imprimo a doble cara con una HP LaserJet P1102w en Ubuntu

Published: 2026-10-26
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/impresion-manual-a-doble-cara-en-una-hp-laserjet-p1102w-con-ubuntu/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/frente-e-verso-manual-hp-laserjet-p1102w-ubuntu/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-26
Tags: Ubuntu, Linux, Imprimir, PDF, Automatización

---

Mi [HP LaserJet P1102w](/es/tecnologia/ya-no-arreglo-impresoras-ahora-delego-el-trabajo-a-un-agente/) solo imprime por una cara. Si imprimo las páginas 1 y 3 de un PDF y vuelvo a colocar las hojas en la bandeja, ¿qué página tengo que imprimir a continuación?

**La 4.** La hoja con la página 3 es la primera que vuelve a entrar en la impresora. Después sale la página 2 en el dorso de la 1. Si el PDF tiene cinco páginas, imprimo la 5 en una hoja aparte.

La cola de impresión que tenía configurada en Ubuntu no ofrecía esa opción. Escribí un script y lo añadí al menú **Abrir con**. Lo llamé **Frente e verso manual (HP1102)**, que en portugués significa «impresión manual a doble cara».

<figure class="editorial-photo">
  <img src="/assets/images/frente-e-verso-manual-hp-laserjet-p1102w.webp" alt="Ilustración de una impresora HP LaserJet P1102w negra con papel en la bandeja de entrada y una hoja en la salida" width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Mi HP LaserJet P1102w. Entre una pasada y otra vuelvo a colocar toda la pila en la bandeja.</figcaption>
</figure>

Abro el PDF con esa opción y espero a que termine la primera pasada. Cuando el script hace una pausa, retiro el papel en blanco de la bandeja y vuelvo a colocar las hojas **en el mismo orden, con la cara impresa hacia abajo y el borde superior hacia la impresora para que entre primero**. Entonces confirmo en la ventana de `zenity` que ya puede imprimir la otra cara.

El script divide el PDF en páginas. Este fragmento prepara las dos listas del ejemplo. Si el total es impar, `pair_pages` deja la última página fuera de ambas listas.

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

El resto del script envía cada lista a la cola con `lp` y se encarga de la página que sobra. Sigo teniendo que dar la vuelta al papel, pero ya puedo olvidarme de la secuencia 1, 3, 4, 2.
