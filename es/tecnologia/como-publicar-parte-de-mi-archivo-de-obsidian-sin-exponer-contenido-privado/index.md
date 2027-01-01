# Cómo selecciono las notas de Obsidian que quiero publicar

Published: 2026-03-10
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/como-publicar-parte-de-mi-archivo-de-obsidian-sin-exponer-contenido-privado/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/publicar-parte-do-vault-obsidian/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Obsidian, Markdown, Git, Bash, Automatización

---

Quería compartir algunas notas de Obsidian sin mantener dos versiones de cada texto. Como Obsidian guarda las notas en archivos Markdown, puedo seleccionarlas y copiarlas con un script.

<figure class="editorial-photo">
  <img src="/assets/images/publicar-parte-do-vault-obsidian/safe-deposit-box.webp" alt="Filas de compartimentos de metal numerados, cada uno con su propia cerradura." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Cajas de seguridad. Although / <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Sigo editando todo en mi bóveda privada. Marco con dos propiedades las notas que quiero publicar. El script hace una primera selección y reviso las copias antes de enviarlas al repositorio público.

## La fuente de la verdad permanece privada

El flujo se puede resumir así:

1. Mi bóveda privada contiene todas las notas.
2. Una nota recibe metadatos que autorizan la publicación.
3. Un script recorre el directorio elegido.
4. El script copia los archivos seleccionados a un directorio local para su revisión.
5. El directorio público se versiona y publica por separado.

Por ejemplo, podría usar estos campos en el front matter.

```yaml
---
public: true
publish: true
---
```

En este ejemplo, solo autorizo la publicación si ambas propiedades tienen el valor verdadero en el front matter.

## El espejo filtrado

**Usa el ejemplo solo para preseleccionar archivos en una carpeta local vacía.** `rg` busca ambas líneas en todo el archivo. También copiará una nota privada que cite el ejemplo anterior en el cuerpo, aunque tenga `public: false` en el front matter. No publiques la carpeta de forma automática.

```bash
find "$VAULT/notes" -name '*.md' -print0 |
while IFS= read -r -d '' note; do
  if rg -q '^public: true$' "$note" && rg -q '^publish: true$' "$note"; then
    cp "$note" "$PUBLIC_VAULT/notes/"
  fi
done
```

Antes de automatizar la publicación, usaría un lector de YAML para comprobar solo el front matter. Conservaría las subcarpetas para evitar que dos notas con el mismo nombre se sobrescriban, copiaría solo los adjuntos autorizados y retiraría de la salida las notas que ya no sean públicas.

Si editara las copias del repositorio público, acabaría con dos versiones que tendría que conciliar.

## Qué revisar antes de copiar

Incluso después de comprobar la autorización, revisaría qué se publica con la nota.

- enlaces a notas privadas;
- archivos adjuntos e imágenes con información sensible;
- nombres de personas, equipos y rutas locales;
- historial de Git;
- metadatos que revelan más contexto que el cuerpo de la nota.
- referencias que solo tienen sentido dentro de la bóveda original.

Después de copiar, vale la pena realizar una búsqueda de patrones que no deban abandonar el entorno privado y revisar la diferencia antes de publicar.

Si encuentro algo que corregir, vuelvo al original en mi bóveda privada y genero otra copia.
