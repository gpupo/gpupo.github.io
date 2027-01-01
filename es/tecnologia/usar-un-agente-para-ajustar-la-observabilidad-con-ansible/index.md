# Usar un agente para ajustar la observabilidad con Ansible

Published: 2026-05-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/usar-un-agente-para-ajustar-la-observabilidad-con-ansible/
Language: es-ES
Portuguese original: https://www.gpupo.com/posts/observabilidade-com-agente-e-ansible/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: Observabilidad, AI, Ansible, Grafana, Operaciones

---

Cada ajuste de los registros me obligaba a cambiar la configuración, desplegarla, conectarme al equipo y comprobar el resultado. Encontré una forma más rápida. Di al agente de IA acceso a Ansible y al proyecto para que ajustara los registros mientras yo seguía la salida por SSH.

<figure class="editorial-photo">
  <img src="/assets/images/observabilidade-com-agente-e-ansible/control-room.webp" alt="Una fotografía en blanco y negro de los operadores que monitorean los instrumentos en un panel curvo." width="1280" height="789" loading="lazy" decoding="async">
  <figcaption>La sala de control de la central eléctrica de Lucens en 1968. Josef Schmid / <a href="https://commons.wikimedia.org/wiki/File:Control_room_-_Lucens_reactor_-_1968_-_L17-0251-0105.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El agente podía modificar la configuración de Alloy y de las aplicaciones, además de los paneles de Grafana. Lo que me ahorraba tiempo era poder contrastar enseguida una hipótesis con los datos del entorno. Para eso no hacía falta darle carta blanca.

## El bucle de retroalimentación

Organizaría el trabajo así:

1. describir el síntoma y la señal que necesito observar;
2. pedir al agente un pequeño cambio;
3. ejecutar el playbook en un entorno controlado;
4. monitorear registros y métricas a través de SSH;
5. comparar el resultado con la hipótesis;
6. mantener o revertir el cambio.

Ansible es importante porque convierte el cambio en algo repetible. El agente puede proponer el cambio, pero la aplicación debe realizarse utilizando una definición versionada, con diff y la posibilidad de reversión.

## Límites que mantendría

Darle a un agente acceso operativo sin restricciones es una forma rápida de crear un incidente. Comenzaría con permisos de lectura y recopilación. Para cambios requeriría:

- un entorno de pruebas o un destino elegido expresamente;
- credenciales con los privilegios mínimos necesarios;
- revisar el diff antes de la ejecución;
- validación de sintaxis y pruebas del playbook;
- registro de acciones;
- confirmación humana de cambios de red, datos o disponibilidad.

También separaría al agente que investiga del agente u operador que aplica el cambio, lo que reduce la posibilidad de que una mala interpretación se convierta en un cambio permanente.

## ¿Qué se gana con esto?

El ahorro de tiempo aparece en las tareas repetitivas de diagnóstico: ajustar una consulta, agregar un campo, corregir una etiqueta o mejorar un panel de control. El agente puede realizar varias iteraciones mientras el operador observa el efecto.

Sigue siendo necesario saber qué señal representa el comportamiento del sistema, distinguir la ausencia de datos de la ausencia de un problema y evitar cuadros de mando que simplemente acumulan gráficos.

Usaría el agente para explorar soluciones, Ansible para repetir los cambios y los datos de observabilidad para comprobar el resultado. Una persona decide si se mantiene el cambio.
