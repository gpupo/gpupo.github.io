# Ya no arreglo impresoras. Ahora delego el trabajo a un agente

Published: 2026-09-23
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/ya-no-arreglo-impresoras-ahora-delego-el-trabajo-a-un-agente/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/nao-arrumo-mais-impressora-agora-delego-para-o-agente/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-10-21
Tags: Agentes de IA, Linux, Automatización, CUPS, HPLIP, Supervisión humana

---

Mi HP LaserJet Professional P1102w fue instalado en Linux, apareció en la red y aceptó documentos en la cola. Simplemente no imprimió.

La interfaz decía que el equipo necesitaba un controlador propietario, era el tipo de problema que normalmente me hacía buscar tutoriales, comparar versiones, probar comandos e interrumpir lo que estaba haciendo varias veces.

Esta vez, empecé con la intención:

> Tengo una HP LaserJet 1102w instalada, pero dice que requiere un controlador
> probar a enviar una página de prueba.

El agente investigó la cola, reprodujo el error, encontró la incompatibilidad, instaló el componente necesario después de mi autorización y presentó un nuevo trabajo. Seguí siendo responsable de las decisiones que no deberían automatizarse: otorgar privilegios administrativos, aceptar una licencia y confirmar físicamente el resultado.

Esta división era más interesante que la impresora. No entregué una secuencia de comandos al agente. Entregué un resultado verificable y rastreé los puntos donde necesitaba parar.

## Una sentencia se convirtió en un procedimiento

El agente comenzó observando el estado existente.Usó [`lpstat`](https://openprinting.github.io/cups/doc/man-lpstat.html) para consultar CUPS, enumeró las colas disponibles y confirmó que el servicio estaba activo:

```bash
lpstat -t
lpstat -e
systemctl is-active cups
```

La cola `HP-LaserJet-Professional-P-1102w-2` existía, estaba activa, aceptaba trabajos y era el destino predeterminado. La impresora también fue descubierta en la red por DNS-SD.

Esto eliminó algunas hipótesis, pero no demostró que la cadena de impresión completa funcionara. Una cola configurada no es lo mismo que una página impresa.

El agente realizó la prueba que había solicitado. El comando [`lp`](https://openprinting.github.io/cups/doc/man-lp.html) le permite enviar un archivo a un destino específico y asignar un título al trabajo:

```bash
lp -d HP-LaserJet-Professional-P-1102w-2 \
  -t "Pagina de teste HP LaserJet P1102w" \
  /usr/share/cups/data/testprint
```

CUPS creó el trabajo 4. Entró en la cola y no avanzó.

En lugar de tratar esto como un error genérico de la impresora, el agente correlacionó el estado de la cola, el modelo configurado y los registros de servicio.

```text
printer-make-and-model='HP LaserJet Professional p 1102w,
  hpcups 3.24.4, requires proprietary plugin'
printer-state-reasons=hplip.plugin-error
```

El diario completó el diagnóstico:

```text
unable to open /var/lib/hp/hplip.state: No such file or directory
Plugin version is not matching
m_Job initialization failed with error = 48
```

La conexión al puerto 9100 funcionó, el equipo fue identificado y Ghostscript pudo renderizar el documento. El fallo fue después de esta renderización, cuando la trama pasó a través de `hpcups`.

La prueba cumplió una función importante: transformó “no imprime” en un fallo localizado y reproducible.

## El agente se detuvo donde necesitaba mi decisión

La corrección requería el plugin propietario correspondiente a la versión 3.24.4 de HPLIP. HP mantiene un [catálogo de plugins por versión](https://developers.hp.com/hp-linux-imaging-and-printing/plugins), incluido el archivo y la firma utilizados en este caso.

La instalación de este componente requiere privilegios administrativos y aceptación de los términos de HP. El agente no debe asumir ninguna de estas dos decisiones.

Después de autorizar la corrección, se verificó si había una sesión `sudo` ya disponible sin interacción adicional. No había. Como estaba en una sesión gráfica de Wayland, se abrió el diálogo de autenticación del sistema.

Entré la contraseña en esta ventana, ella no pasó por la conversación, el terminal o el historial de comandos.

Con la actualización autorizada, el agente ejecutó la herramienta oficial `hp-plugin -i`. El instalador descargó el complemento compatible HPLIP 3.24.4, importó la clave digital, verificó la integridad del archivo y presentó los términos de HP. La instalación solo continuó después de mi aceptación.

Al final, el estado local registró:

```ini
[plugin]
installed = 1
eula = 1
version = 3.24.4
```

El agente hizo casi todo el trabajo operativo. Aún así, la contraseña, la licencia y la autorización para un cambio administrativo permanecieron conmigo.

## La corrección no fue suficiente; la prueba tuvo que repetirse

El trabajo 4 se había creado mientras el filtro estaba roto. El solo hecho de reanudarlo no produjo una validación confiable: CUPS conservó el fallo original de ese procesamiento.

El agente solo canceló este trabajo con [ `cancel`](https://openprinting.github.io/cups/doc/man-cancel.html) y envió una nueva página:

```bash
cancel HP-LaserJet-Professional-P-1102w-2-4

lp -d HP-LaserJet-Professional-P-1102w-2 \
  -t "Pagina de teste HP apos plugin" \
  /usr/share/cups/data/testprint
```

El trabajo 5 cubrió diferentes estados de los observados en el primer intento:

```text
now printing
Rendering completed
Waiting for printer to finish
idle
```

En unos siete segundos, dejó la cola pendiente y apareció entre los trabajos completados. La impresora volvió al estado inactivo, sin `hplip.plugin-error` y sin falla de filtro.

<figure class="editorial-photo">
  <img src="/assets/images/hp-laserjet-p1102w-pronta.webp" alt="La pantalla de configuración de Linux muestra HP LaserJet Professional P1102w en estado Listo sin trabajos activos." width="950" height="634" loading="lazy" decoding="async">
  <figcaption>Una HP LaserJet P1102w lista de nuevo y sin trabajos activos después de la instalación del complemento.</figcaption>
</figure>

Esta evidencia tiene un límite. CUPS demostró que procesaba el documento y lo entregaba al equipo. No puede mirar la bandeja. La confirmación final continuó siendo física: verificar si la hoja realmente salió.

## Lo que en realidad delegué

Desde el exterior, parece que he delegado algunos comandos de Linux. El trabajo más útil fue otro: mantener todo el ciclo coherente.

```text
observar
   ↓
reproduzir
   ↓
localizar
   ↓
pedir autorização
   ↓
corrigir
   ↓
validar
```

El agente recopiló el estado y los registros, redujo las hipótesis, rastreó el trabajo, encontró la herramienta compatible y verificó el cambio. Definimos el resultado esperado y confirmamos las decisiones que requerían identidad, consentimiento o contacto con el mundo físico.

Este límite evita dos simplificaciones malas. El primero es transformar al agente en un chatbot que solo me devuelve un tutorial para que lo ejecute. El segundo es darle libertad sin restricciones y esperar que todas las decisiones sean reversibles o inofensivas.

En este caso, la colaboración tuvo claras pausas:

- antes de obtener el privilegio administrativo;
- antes de aceptar una licencia;
- después de que el software había agotado lo que podía probar por sí solo.

Entre estos descansos, había mucho trabajo que no necesitaba consumir mi atención.

## La intención puede ser la interfaz

La frase inicial contenía poca implementación y muchos criterios: había una impresora específica, un error conocido y una prueba que permitiría observar el resultado.

El agente tradujo esta intención en una investigación técnica, consultó al Estado antes de cambiar algo, reprodujo el problema, pidió autorización en el momento adecuado y repitió la prueba después de la corrección.

No externalicé la responsabilidad de la impresora, externalicé la fricción de operar cada paso.

Los problemas de este tipo son buenos candidatos para la delegación porque mezclan diagnósticos, comandos repetitivos, registros y un resultado concreto. El agente puede recorrer este camino energéticamente. Sigo decidiendo qué puede cambiar, proporcionando credenciales solo a través de la interfaz adecuada y verificando lo que solo una persona en la máquina puede verificar.

Esta vez pude dejar los comandos en manos del agente. La página de prueba aún tenía que salir de la impresora y pasar por las mías.
