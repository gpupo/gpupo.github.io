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

La configuración de la observabilidad a menudo requiere un ciclo agotador: cambiar una configuración, publicar, acceder a la máquina, observar el resultado y repetir. Encontré un flujo de trabajo más rápido al dar al agente de IA Ansible y al proyecto, lo que le permite ajustar los registros mientras observé la salida a través de SSH.

<figure class="editorial-photo">
  <img src="/assets/images/observabilidade-com-agente-e-ansible/control-room.webp" alt="Una fotografía en blanco y negro de los operadores que monitorean los instrumentos en un panel curvo." width="1280" height="789" loading="lazy" decoding="async">
  <figcaption>La sala de control de la central eléctrica de Lucens en 1968. Josef Schmid / <a href="https://commons.wikimedia.org/wiki/File:Control_room_-_Lucens_reactor_-_1968_-_L17-0251-0105.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

El agente podía trabajar en la configuración de la aleación, los paneles de Grafana y la configuración de la aplicación. La ventaja era no permitir ningún cambio. Se trataba de reducir el tiempo entre una hipótesis y la evidencia en el entorno.

## El bucle de retroalimentación

Organizaría el trabajo así:

1. describir el síntoma y el signo que necesito observar;
2. pedir al agente un pequeño cambio;
3. ejecutar el libro de jugadas en un objetivo controlado;
4. monitorear registros y métricas a través de SSH;
5. comparar el resultado con la hipótesis;
6. mantener o revertir el cambio.

Ansible es importante porque convierte el cambio en algo repetible. El agente puede proponer el cambio, pero la aplicación debe realizarse utilizando una definición versionada, con diff y la posibilidad de reversión.

## Límites que mantendría

Darle a un agente acceso operativo sin restricciones es una forma rápida de crear un incidente. Comenzaría con permisos de lectura y recopilación. Para cambios requeriría:

- un entorno de prueba u objetivo explícitamente seleccionados;
- credenciales con menos privilegios;
- antes de la ejecución;
- validación de sintaxis y pruebas de libro de jugadas;
- registro de acciones;
- confirmación humana de cambios de red, datos o disponibilidad.

También separaría al agente que investiga del agente u operador que solicita la autorización, lo que reduce la posibilidad de que una mala interpretación se convierta en un cambio permanente.

## ¿Qué se gana con esto?

El ahorro de tiempo aparece en la solución de problemas repetitiva: ajustar una consulta, agregar un campo, corregir una etiqueta o mejorar un panel de control. El agente puede realizar varias iteraciones mientras el operador observa el efecto.

Esto no sustituye el conocimiento de observabilidad, sino que sigue siendo necesario saber qué señal representa el comportamiento del sistema, distinguir la ausencia de datos de la ausencia de un problema y evitar cuadros de mando que simplemente acumulan gráficos.

Un buen flujo de trabajo hace que la operación sea más rápida sin opacarla. Agente para explorar, Posibilidad de iterar, observabilidad para verificar y una persona para decidir cuándo el cambio debe permanecer.
