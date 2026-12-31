# Por qué Samba volvió sin reaparecer en Windows 11

Published: 2026-08-18
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/por-que-samba-volvio-sin-reaparecer-en-windows-11/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/samba-funciona-mas-desaparece-windows-explorer/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Samba, Windows 11, Ansible, Homelab, Diagnóstico, WS-Discovery

---

Seis atajos de Windows apuntaban a acciones que parecían haber desaparecido:

<figure class="editorial-photo">
  <img src="/assets/images/samba-funciona-mas-desaparece-windows-explorer/ethernet-switch.webp" alt="Dos filas de puertos de red abarcan el panel frontal de un dispositivo." width="868" height="178" loading="lazy" decoding="async">
  <figcaption>Un conmutador Ethernet. Geek2003 / <a href="https://commons.wikimedia.org/wiki/File:2550T-PWR-Front.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

```text
\\192.168.0.140\common-shared
\\192.168.0.140\inbox-empresa
\\192.168.0.140\inbox-geral
\\192.168.0.140\inbox-pessoal
\\192.168.0.140\public-shared
\\192.168.0.140\work-shared
```

Los puertos SMB respondieron, pero Explorer no mostró los directorios. Después de que el acceso directo regresara, surgió una segunda extrañeza: el servidor aún faltaba en el servidor. **Red** en Windows 11.

Los dos síntomas parecían ser parte de la misma falla. El diagnóstico mostró dos causas independientes:

- un permiso Unix en el directorio padre bloqueó uno de los accesos invitados;
- Samba no publicó el servidor a través del mecanismo utilizado por el Explorador moderno.

La diferencia es importante porque cada capa requiere su propia prueba. Un puerto abierto 445 no demuestra que la acción acepta una cierta identidad. Una acción accesible a través de la ruta UNC tampoco demuestra que el servidor se descubra en el servidor. **Red** pantalla.

## Lo que necesitaba distinguir

El servidor era un LXC con Debian 13 en Proxmox, disponible en `192.168.0.140`. Samba, administrado por Ansible, ofrecía seis áreas:

| Compartir | Política |
|---|---|
| `inbox-geral` | privado, leyendo y escribiendo por `gpupo` |
| `inbox-empresa` | privado, leyendo y escribiendo por `gpupo` |
| `inbox-pessoal` | privado, leyendo y escribiendo por `gpupo` |
| `work-shared` | escrito por `gpupo` y el grupo `sambashare` |
| `common-shared` | lectura y escritura autenticada |
| `public-shared` | leer y escribir invitado |

El cliente utilizado en el diagnóstico fue `node6`, un Windows 11 en `192.168.0.56`.

Antes de cambiar la configuración, hice tres preguntas:

```text
TCP 445 responde?
        ↓
o share aceita a identidade usada?
        ↓
o servidor é descoberto pelo Explorer?
```

Esta secuencia terminó siendo más útil que tratar “Samba no funciona” como un solo estado.

## El puerto respondió, pero el acceso de los invitados falló

Comencé con el servidor, sin reiniciar los servicios:

```bash
systemctl is-active smbd nmbd
testparm -s
ss -lntp | grep -E ':139|:445'
smbstatus --shares
```

El resultado debilitó la hipótesis de fracaso general:

- `smbd` y `nmbd` estaban activos;
- `testparm` cargó la configuración sin errores;
- las seis acciones aparecieron en la configuración efectiva;
- había una conexión abierta en `common-shared`.

El anfitrión había comenzado poco antes, lo que explicaba parte de la falta de disponibilidad vista minutos antes. Sin embargo, no explicaba por qué el acceso de los invitados a `common-shared` todavía recibía `STATUS_ACCESS_DENIED`.

Probé las seis rutas a través del protocolo SMB con la credencial guardada fuera del repositorio. Todos trabajaron de forma auténtica. Como invitado, el resultado fue diferente:

```text
public-shared: OK
common-shared: STATUS_ACCESS_DENIED
inbox-geral:   STATUS_ACCESS_DENIED (esperado)
```

Si `public-shared` aceptaba invitados, una explicación genérica como “Windows bloquea el acceso anónimo” no cubría lo que yo observaba. La diferencia estaba en las rutas o la identidad efectiva utilizada por cada acción.

## El permiso problemático fue un nivel más alto

La configuración de `common-shared` parecía consistente con la política:

```ini
[common-shared]
   path = /data/common-shared
   browseable = yes
   read only = yes
   guest ok = yes
   write list = gpupo
```

El propio directorio tampoco indicaba bloqueo:

```text
drwxr-xr-x gpupo:gpupo /data/common-shared
```

El detalle apareció cuando inspeccioné todos los componentes de la ruta:

```bash
namei -l /data/common-shared
```

```text
drwxr-xr-x root:root   /
drwx------ gpupo:gpupo data
drwxr-xr-x gpupo:gpupo common-shared
```

El directorio `/data` estaba en `0700`. Cuando Samba asignó un usuario desconocido a la cuenta de invitado `nobody`, esa cuenta no pudo atravesar el directorio padre. El registro registró la misma identidad y el mismo error:

```text
vfs_ChDir(/data/common-shared) failed: Permission denied
Current token: uid=65534, gid=65534
```

Este comportamiento corresponde a la resolución de rutas en Linux: cada componente intermedio necesita conceder permiso de búsqueda, representado por el bit de ejecución en directorios. Sin él, la resolución termina con `EACCES`, aunque el directorio final tenga más permisos abiertos. La distinción entre lectura y búsqueda se describe en [ `path_resolution(7)`](https://man7.org/linux/man-pages/man7/path_resolution.7.html).

`public-shared` ocultó el problema porque su configuración usaba `force user = gpupo`. La operación terminó llevándose a cabo con una identidad que podría pasar por `/data`. Las dos acciones aceptaron invitados en Samba, pero llegaron al sistema de archivos con identidades diferentes.

## `0711` abrió el travesaño, no el listado

Mi solución era cambiar solo la raíz `/data` a `0711`:

```yaml
- name: Garantir raiz de dados atravessavel pelos acessos guest
  ansible.builtin.file:
    path: /data
    state: directory
    owner: gpupo
    group: gpupo
    mode: "0711"
```

El bit de ejecución permite recorrer el directorio cuando se conoce el nombre del siguiente componente. Como la cuenta de invitado no se leyó en la raíz, todavía no puede enumerar el contenido de `/data`.

Permisos específicos permanecen en los directorios finales:

```text
/data                       0711
/data/inbox-geral           0700
/data/inbox-empresa         0700
/data/inbox-pessoal         0700
/data/work-shared           2770
/data/common-shared         0755
/data/public-shared         0777
```

Esto no hace de `0711` una recomendación universal para todas las acciones raíz. La decisión tuvo sentido aquí porque los nombres publicados por Samba son conocidos, los directorios privados permanecen cerrados y la política de cada acción sigue siendo explícita. Las ACL, identidades forzadas u otra organización de ruta pueden requerir un límite diferente.

## El libro de jugadas necesitaba probar más que la configuración

Durante el diagnóstico encontré un defecto en el proceso de automatización en sí. El libro de jugadas intentó usar `smbclient`, pero no instaló el paquete. La validación también ocurrió antes de que se publicara la configuración y antes de que se garantizara que los servicios estuvieran activos.

Reordené el flujo a:

1. Instalar `samba`, `samba-common`, `smbclient` y luego `wsdd2`;
2. crear usuarios, grupos y directorios;
3. validar la plantilla antes de sustituir `smb.conf`;
4. garantizar servicios activos;
5. aplicar manipuladores colgantes;
6. enumerar las seis acciones con autenticación;
7. lista `common-shared` y `public-shared` como invitado.

La plantilla ahora utiliza la validación ofrecida por el módulo [ `ansible.builtin.template`](https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/template_module.html):

```yaml
- name: Deploy Samba smb.conf configuration
  ansible.builtin.template:
    src: "/../templates/services/samba.conf.j2"
    dest: /etc/samba/smb.conf
    owner: root
    group: root
    mode: "0644"
    validate: testparm -s %s
  notify: Restart Samba services
```


Después de la corrección, una segunda ejecución terminó así:

```text
samba-server: ok=15 changed=0 failed=0
```

En este punto, tenía pruebas para la segunda pregunta: las acciones aceptaban las identidades esperadas. Todavía no había respondido por qué el servidor no aparecía en **Red**.

## El acceso y descubrimiento de UNC son diferentes capacidades

En `node6` el camino directo funcionó:

```powershell
Test-Path '\\192.168.0.140\common-shared'
```

```text
True
```

Aun así, el servidor no apareció en **Explorador de archivos → Red**.

[Documentación de Microsoft](https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/smbv1-not-installed-by-default-in-windows) explica la separación histórica: el antiguo servicio de navegador de ordenadores dependía de SMB1 y, sin él, Explorer ya no enumera los equipos que utilizan el método heredado de navegación a través de datagramas NetBIOS. Windows 11 no instala cliente o servidor SMB1 de forma predeterminada, y Microsoft recomienda no reinstalar el protocolo debido a sus problemas de seguridad.

[Samba FAQ](https://wiki.samba.org/index.php/FAQ#Why_does_Windows_Network_Neighborhood_not_show_Samba_server(s)?) describe la consecuencia práctica: con SMB2 o SMB3, el recurso todavía se puede abrir directamente por nombre o IP, mientras que el descubrimiento de red utiliza WSD y LLMNR. Era exactamente la división observada en `node6`.

Mi configuración se mantiene `min protocol = SMB2`. Reactivar SMB1 para recuperar el **Red** pantalla habría cambiado el protocolo de uso compartido para solucionar un problema de publicación.

## El servidor comenzó a responder a través de WS-Discovery

En Debian 13 usado en LXC, `apt-cache` no presentó un candidato para `wsdd`, pero ofreció `wsdd2` en la versión `1.8.7+dfsg-1.2`. [`wsdd2` empaquetado por Debian](https://packages.debian.org/stable/wsdd2) se describe como un demonio WSD que anuncia acciones y responde a Sondas de clientes de Windows. El paquete también implementa resolución de multidifusión sobre LLMNR.

Agregué el paquete y el servicio al libro de jugadas de Samba:

```yaml
- name: Install Samba packages
  ansible.builtin.apt:
    name:
      - samba
      - samba-common
      - smbclient
      - wsdd2
    state: present

- name: Ensure Samba services are enabled and started
  ansible.builtin.service:
    name: ""
    state: started
    enabled: true
  loop:
    - smbd
    - nmbd
    - wsdd2
```

Después de la implementación, observé el demonio en UDP y TCP 3702, utilizado en el descubrimiento e intercambio de metadatos, y en UDP y TCP 5355 para LLMNR. El nombre anunciado era `SAMBA-SERVER`, en el grupo de trabajo `WORKGROUP`.

`nmbd` se mantuvo activo para la compatibilidad y los nombres NetBIOS. El resultado de la prueba, sin embargo, no dependía de la reactivación de la navegación heredada.

## También normalizo el lado de Windows

En el cliente encontré este estado:

```text
Rede "Cogumelo": Public
fdPHost:             Running / Manual
FDResPub:            Stopped / Manual
```

Como se trataba de una red doméstica confiable, creé un libro de jugadas dedicado a `node6` que:

- cambia solo los perfiles de red activos a `Private`;
- mantiene `fdPHost` y `FDResPub` automáticos y activos;
- sólo permite las reglas privadas de la **Descubrimiento de red** grupo nativo;
- confirma que `common-shared` sigue siendo accesible.

Los servicios se declararon de la siguiente manera:

```yaml
- name: Garantir servicos de descoberta ativos
  ansible.windows.win_service:
    name: ""
    start_mode: auto
    state: started
  loop:
    - fdPHost
    - FDResPub
```

Las reglas fueron seleccionadas por grupo y perfil, sin abrir puertas al perfil público:

```powershell
Get-NetFirewallRule -DisplayGroup 'Network Discovery' |
  Where-Object {
    $_.Profile.ToString() -match 'Private' -and
    $_.Enabled -ne 'True'
  } |
  Enable-NetFirewallRule
```

La guía de Microsoft para diagnosticar aplicaciones WSD incluye la comprobación de la **Descubrimiento de red** excepción de firewall y los puertos de descubrimiento e intercambio de metadatos. Este es el límite que utilicé para las reglas, según el [configuración del adaptador y del cortafuegos](https://learn.microsoft.com/en-us/windows/win32/wsdapi/inspecting-adapter-and-firewall-settings) documentación.

La segunda ejecución del libro de jugadas de Windows también fue limpia:

```text
node6: ok=4 changed=0 failed=0
```

No aislé cada cambio de cliente en experimentos separados. Por lo tanto, el resultado no demuestra que cambiar el perfil, iniciar los dos servicios y habilitar las reglas fuera individualmente necesario para que este servidor apareciera. Lo que validé fue el estado final deseado y el tráfico WSD completo en ese estado.

## La interfaz del Explorer no era mi prueba principal

Una sesión SSH en Windows no replica perfectamente el espacio de nombres, la caché y el ciclo de actualización de la sesión gráfica del Explorador. **Red** como única evidencia, he validado los pasos del protocolo:

1. `node6` envió una sonda de multidifusión a `239.255.255.250:3702`;
2. `wsdd2` recibió la sonda;
3. `node6` recibido `ProbeMatches` desde `192.168.0.140`;
4. `SAMBA-SERVER` resuelto a `192.168.0.140` por LLMNR;
5. el cliente alcanzó el TCP 3702 para obtener los metadatos WSD;
6. `\\SAMBA-SERVER\common-shared` abrió y enumeró el contenido.

El flujo es compatible con la especificación publicada por Microsoft: el cliente envía una sonda multidifusión y el servicio descubierto devuelve una coincidencia de sonda. La secuencia se describe en el escenario [dynamic discovery by WS-Discovery](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-netod/a0315263-20cf-4401-95f0-1a16c942e245).

El resumen de la prueba se veía así:

```text
wsd-server=192.168.0.140
probe-match=True
resolved-address=192.168.0.140
tcp445=True
wsd-tcp3702=True
share-by-name=True
```

Esta prueba demuestra más que una captura de la interfaz: el servidor respondió al protocolo, el nombre resuelto, los puertos necesarios estaban accesibles y el recurso compartido se abrió con el nombre anunciado.

## Dos caminos falsos también fueron parte del diagnóstico

Mi primer manual Probe fue rechazado por `wsdd2` como `Unsupported query`. El XML era semánticamente equivalente a lo que esperaba y otros dispositivos respondieron, pero yo había usado alias de espacio de nombres como `a:` y `d:`. El analizador `wsdd2` esperaba los prefijos convencionales `wsa:` y `wsd:`. Cuando repetí el sobre con estos prefijos, Samba respondió inmediatamente con `ProbeMatches`.

No generalizo este resultado a XML o a cada implementación de WS-Discovery. Se observó una incompatibilidad en este analizador, en esta versión, durante una prueba manual.

También investigué el puente Proxmox y el firewall porque un oyente auxiliar no parecía recibir multidifusión. La depuración de `wsdd2` en sí demostró que la sonda `node6` llegó normalmente. Descarté la posibilidad de bloquear la virtualización sin cambiar el firewall.

## El país que puedo sostener

Al final del mantenimiento:

- las seis acciones trabajaron con la autenticación;
- `common-shared` y `public-shared` trabajaron como invitados.
- `SAMBA-SERVER` respondió a las sondas WS-Discovery;
- `node6` resolvió el nombre y abrió el recurso compartido sin usar la IP;
- Windows tenía un perfil privado, con los servicios y las reglas de descubrimiento declaradas por el libro de jugadas;
- ambos libros de jugadas repetidos con `changed=0`;
- la configuración operativa se registró en el homelab Wiki.

En este entorno, Samba de trabajo necesitaba ser dividido en disponibilidad, autorización y descubrimiento. Para un caso similar, comenzaría con los mismos límites: probaría TCP 445, luego cada uno compartiría con la identidad relevante, y solo entonces la sonda WSD. Esta orden reduce la posibilidad de cambiar el firewall o reactivar un protocolo heredado para corregir un permiso que estaba en `/data`.

*Entorno validado el 18 de agosto de 2026: Debian 13 en LXC/Proxmox, Samba 4.22.10, wsdd2 1.8.7, Windows 11 y Ansible Core 2.21.1.*
