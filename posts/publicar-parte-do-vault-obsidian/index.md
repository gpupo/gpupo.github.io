# Como separo as notas do Obsidian que quero publicar

Published: 2026-03-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/publicar-parte-do-vault-obsidian/
Tags: Obsidian, Markdown, Git, Bash, Automação

---

Queria compartilhar algumas notas do Obsidian sem manter duas versões de cada texto. Como o Obsidian trabalha com arquivos Markdown, dá para selecionar e copiar as notas com um script.

<figure class="editorial-photo">
  <img src="/assets/images/publicar-parte-do-vault-obsidian/safe-deposit-box.webp" alt="Fileiras de pequenos cofres numerados com fechaduras individuais." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Cofres de guarda de valores. Although / <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg#Licensing">domínio público</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

Continuo editando tudo no vault privado. As notas que quero publicar recebem duas marcações. O script faz uma primeira seleção e a cópia destinada ao repositório público passa por revisão.

## A fonte de verdade continua privada

O fluxo pode ser resumido assim:

1. O Vault privado contém todas as notas.
2. Uma nota recebe metadados que autorizam a publicação.
3. Um script percorre o diretório escolhido.
4. Os arquivos selecionados vão para um diretório local de revisão.
5. O diretório público é versionado e publicado separadamente.

Por exemplo, eu poderia usar estes campos no front matter.

```yaml
---
public: true
publish: true
---
```

Nesse exemplo, só autorizo a publicação quando as duas propriedades estão no front matter e têm valor verdadeiro.

## O espelho filtrado

**Use o exemplo apenas para triagem em uma pasta local vazia.** O `rg` procura as duas linhas no arquivo inteiro. Uma nota privada que mostre o exemplo acima no corpo também será copiada, mesmo com `public: false` no front matter. Não publique a pasta automaticamente.

```bash
find "$VAULT/notes" -name '*.md' -print0 |
while IFS= read -r -d '' note; do
  if rg -q '^public: true$' "$note" && rg -q '^publish: true$' "$note"; then
    cp "$note" "$PUBLIC_VAULT/notes/"
  fi
done
```

Antes de automatizar a publicação, eu usaria um leitor de YAML para verificar apenas o front matter. Também preservaria as subpastas para evitar que notas com o mesmo nome se sobrescrevam, copiaria só anexos autorizados e retiraria da saída os arquivos que deixaram de ser públicos.

O repositório público precisa ser tratado como uma saída derivada. Ele não deve virar um segundo lugar para editar a nota, porque isso criaria duas fontes de verdade e divergências difíceis de resolver.

## O que revisar antes de copiar

Mesmo com a autorização conferida, eu revisaria o conteúdo da nota e o que vai junto com ela.

- links para notas privadas;
- anexos e imagens com informação sensível;
- nomes de pessoas, hosts e caminhos locais;
- histórico do Git;
- metadados que revelam mais contexto do que o corpo da nota;
- referências que só fazem sentido dentro do Vault original.

Depois da cópia, vale executar uma busca por padrões que não deveriam sair do ambiente privado e revisar o diff antes de publicar.

Se encontrar algo para corrigir, volto ao original no vault privado e gero outra cópia.
