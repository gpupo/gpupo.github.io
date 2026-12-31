# Cómo publicar parte de mi archivo de Obsidian sin exponer contenido privado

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

Obsidian trabaja directamente con archivos Markdown, lo que facilita la edición, el procesamiento y la publicación de notas, pero también hace que sea peligroso tratar la bóveda entera como contenido público.

<figure class="editorial-photo">
  <img src="/assets/images/publicar-parte-do-vault-obsidian/safe-deposit-box.webp" alt="Filas de compartimentos de metal numerados, cada uno con su propio candado." width="1280" height="960" loading="lazy" decoding="async">
  <figcaption>Cajas de seguridad. Aunque / <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg">Wikimedia Commons</a>, <a href="https://commons.wikimedia.org/wiki/File:Safeaccounts.jpg#Licensing">dominio público</a>. Copia WebP sin recortar.</figcaption>
</figure>

Quería mantener Vault privada como la fuente principal, mientras que todavía compartir un subconjunto de notas. La solución era separar la decisión de publicación del almacenamiento: la nota permanece en la bóveda privada, y un script copia sólo los archivos explícitamente marcados a un repositorio público.

## La fuente de la verdad permanece privada

El flujo se puede resumir así:

1. Private Vault contiene todas las notas.
2. Una nota recibe metadatos que autorizan la publicación.
3. Un script atraviesa el directorio elegido.
4. Solo las notas autorizadas se copian en otro directorio.
5. El directorio público se versiona y publica por separado.

Una posible materia frontal sería:

```yaml
---
public: true
publish: true
---
```

Los nombres de los campos no son importantes, lo importante es que los criterios sean explícitos, fáciles de revisar y que el guion los aplique de forma predecible.

## El espejo filtrado

Un script inicial puede ser pequeño:

```bash
find "$VAULT/notes" -name '*.md' -print0 |
while IFS= read -r -d '' note; do
  if rg -q '^public: true$' "$note" && rg -q '^publish: true$' "$note"; then
    cp "$note" "$PUBLIC_VAULT/notes/"
  fi
done
```

En un flujo real, agregaría eliminar archivos que ya no son públicos, preservar subdirectorios, copiar archivos adjuntos autorizados y un paso de validación antes de cometer.

El repositorio público debe ser tratado como un resultado derivado, no debe convertirse en un segundo lugar para editar la nota, porque esto crearía dos fuentes de verdad y desacuerdos difíciles de resolver.

## Qué revisar antes de copiar

El filtro de materia frontal no protege contra todo. También verificaría:

- enlaces a notas privadas;
- archivos adjuntos e imágenes con información sensible;
- nombres de personas, anfitriones y caminos locales;
- Historial de Git;
- metadatos que revelan más contexto que el cuerpo de la nota.
- referencias que solo tienen sentido dentro de la Bóveda original.

Después de copiar, vale la pena realizar una búsqueda de patrones que no deban abandonar el entorno privado y revisar la diferencia antes de publicar.

Este modelo funciona porque combina la autorización explícita con herramientas simples. Markdown mantiene la portabilidad, Bash automatiza la selección y Git proporciona el historial. El resultado es la publicación selectiva sin convertir la bóveda privada en una colección de carpetas que deben mantenerse manualmente.
