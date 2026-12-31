# Whisper.cpp en local, una API de transcripción sin la nube

Published: 2026-05-22
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_es
Content type: article
Canonical: https://www.gpupo.com/es/tecnologia/whisper-cpp-en-local-una-api-de-transcripcion-sin-la-nube/
Language: es-ES
Portuguese original: https://www.gpupo.com/artigos/whisper-cpp-api-local-transcricao-compativel/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-28
Source updated: 2026-12-16
Tags: AI, Susurrar, Discurso a texto, Homelab, Infraestructura

---

Quería usar la transcripción de voz en mi flujo diario sin convertir cada audio en una llamada a un servicio externo. El requisito, sin embargo, no era solo ejecutar un modelo localmente. El cliente ya estaba trabajando con un contrato de API de transcripción. Cambiar el motor de inferencia no debería requerir cambiar la interfaz, reescribir integraciones o enseñar un nuevo flujo a aquellos que ya graban audio.

<figure class="editorial-photo">
  <img src="/assets/images/whisper-cpp-api-local-transcricao-compativel/microphone.webp" alt="Un micrófono plateado con una rejilla horizontal se sienta en un soporte." width="943" height="1150" loading="lazy" decoding="async">
  <figcaption>Un micrófono Shure 55S. Holger.Ellgaard / <a href="https://commons.wikimedia.org/wiki/File:Shure_mikrofon_55S.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Copia WebP sin recortar.</figcaption>
</figure>

Es por eso que configuré un servicio local con [whisper.cpp](https://github.com/ggml-org/whisper.cpp) que responde a `/audio/transcriptions`.

El resultado es una simple separación:

```text
Cliente de voz
    → API local de transcrição
        → conversão do áudio quando necessária
            → modelo Whisper executado localmente
```

El cliente envía el audio. El servicio normaliza el formato cuando es necesario y devuelve la transcripción. Para el cliente, el contrato sigue siendo el mismo; detrás de él, puedo cambiar el modelo, ajustar el número de hilos o mover el servicio de la máquina sin cambiar la integración.

Esta elección tenía sentido para uso personal e interno, con un volumen predecible y un servidor que ya estaba disponible.

## El problema no fue instalar Whisper

El problema operativo aparece más tarde: el audio grabado por los navegadores y los clientes de voz rara vez llega en el formato más conveniente para la inferencia.

Una prueba local suele comenzar con un WAV conocido. En producción, el servicio puede recibir WEBM con Opus, MP3, M4A o archivos con metadatos extraños. Si el proceso de transcripción solo acepta un formato, la integración funciona en la prueba y falla cuando alguien graba una nota de voz real.

Necesitaba cumplir cuatro condiciones:

* mantener el audio dentro de la red local;
* aceptar los formatos que el cliente ya produce;
* no dependa de GPU, Ollama o una cuenta de API;
* preservar el punto final que el cliente esperaba.

[whisper.cpp](https://github.com/ggml-org/whisper.cpp) aborda bien el último punto porque incluye un servidor HTTP. Con `--inference-path /audio/transcriptions`, puede exponer una ruta compatible con la interfaz de transcripción con la que muchas aplicaciones ya están familiarizadas.

## La compatibilidad es más valiosa de lo que parece

Una API estable crea un límite entre el producto y la infraestructura de IA.

En el cliente, el envío se ve así:

```bash
curl -X POST http://stt.interno:8080/audio/transcriptions \
  -F file="@nota-de-voz.webm" \
  -F language="pt" \
  -F response_format="json"
```

No importa si en el servidor la implementación utiliza un binario C++, una GPU, un servicio en la nube o una versión más pequeña del modelo, el cliente solo necesita conocer el formato de entrada y la respuesta esperada.

Esta separación es útil en tres situaciones:

* cuando el equipo quiere empezar localmente y mantener la opción abierta para usar otro backend más tarde;
* cuando el mismo cliente necesita trabajar en entornos con diferentes políticas de datos;
* Cuando la parte más costosa o experimental de la infraestructura cambia más rápido que la aplicación.

En mi caso, también redujo la fricción por usar OpenWhispr. En lugar de adaptar la aplicación a una herramienta de inferencia específica, adapté el servicio local al contrato del que la aplicación ya estaba hablando.

## El detalle que suele romper la primera versión: los formatos de audio

`whisper.cpp` puede usar FFmpeg para convertir audio entrante antes de la transcripción. Esto no es una optimización opcional cuando el cliente envía WEBM/Opus: es la diferencia entre aceptar una escritura desde el navegador y devolver un error de decodificación.

Al compilar, habilité el soporte de FFmpeg:

```bash
sudo apt update
sudo apt install -y \
  git build-essential cmake ffmpeg \
  libavcodec-dev libavformat-dev libavutil-dev libswresample-dev pkg-config

git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build -DWHISPER_FFMPEG=ON
cmake --build build -j
```

Antes de seguir adelante, comprobaría que la configuración realmente encontrara FFmpeg:

```bash
rg 'WHISPER_FFMPEG' build/CMakeCache.txt
```

El resultado esperado es la opción habilitada. Compilar sin esta característica y activar `--convert` más tarde solo cambia el problema a la primera solicitud real.

También vale la pena señalar que las opciones del servidor evolucionan entre versiones. Trataría la `--help` binaria instalada como la referencia final para los parámetros disponibles, especialmente antes de automatizar la unidad systemd.

## Elegir el modelo significa elegir un presupuesto de latencia y memoria

Para este servicio, utilicé `ggml-large-v3-turbo-q8_0.bin`. El repositorio de modelos convertido para `whisper.cpp` lo pone a disposición en alrededor de 834 MiB, mientras que la variante no cuantificada ocupa aproximadamente 1.5 GiB. [La lista de modelos oficial](https://huggingface.co/ggerganov/whisper.cpp) muestra tamaños y hashes para verificar el archivo descargado.

```bash
mkdir -p models
curl -L \
  -o models/ggml-large-v3-turbo-q8_0.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q8_0.bin

echo "01bf15bedffe9f39d65c1b6ff9b687ea91f59e0e  models/ggml-large-v3-turbo-q8_0.bin" \
  | sha1sum --check
```

No elegí este archivo porque fuera “el mejor modelo”, porque, para el audio que estaba transcribiendo y la CPU disponible, ofrecía suficiente calidad sin requerir una GPU dedicada.

Este equilibrio debe medirse en el entorno real. Comenzaría respondiendo estas preguntas:

* ¿Cuánto tiempo llega el audio por solicitud?
* ¿Espera el usuario una respuesta interactiva o puede esperar en una cola?
* ¿Cuántas transcripciones pueden ocurrir al mismo tiempo?
* ¿Hay suficiente memoria para el modelo y la conversión temporal de archivos?
* ¿La ganancia de calidad justifica el aumento de la latencia?

Un modelo más grande puede mejorar casos difíciles. Pero, si una máquina CPU comienza a acumular audios, la experiencia empeora incluso si la transcripción individual es mejor. Para uso concurrente, evaluaría la cola, el límite de tamaño de carga, una segunda instancia o la aceleración de la GPU antes de simplemente aumentar el número de hilos.

## Un pequeño servidor, con responsabilidades explícitas

El comando de prueba estaba cerca de esto:

```bash
./build/bin/whisper-server \
  -m ./models/ggml-large-v3-turbo-q8_0.bin \
  --host 127.0.0.1 \
  --port 8080 \
  --convert \
  -ng \
  -l pt \
  --inference-path /audio/transcriptions \
  -t 4
```

Hay algunas decisiones construidas aquí.

`--convert` delega el procesamiento de formatos que llegan del cliente a FFmpeg. `-ng` desactiva la GPU, consistente con la decisión de ejecutar el servicio en la CPU. `-t 4` limita el trabajo a cuatro hilos; ajustaría este número mirando la competencia de CPU, memoria y host, no por el número máximo de núcleos.

La dirección también merece atención. Para un servicio publicado por un proxy inverso en el mismo host, prefiero `127.0.0.1`. Por lo tanto, la API no está directamente expuesta en la red. Cuando el cliente necesita acceder desde otra máquina, la alternativa no debería ser simplemente cambiar a `0.0.0.0`: es necesario definir firewall, autenticación y el punto de entrada apropiado.

## Transforme el comando en servicio

Después de que la prueba manual funcione, el siguiente paso es dejar que el proceso se reinicie y regrese después de un reinicio. Para un solo servicio en un host pequeño, systemd es suficiente.

Crearía un usuario de servicio sin inicio de sesión y mantendría archivos binarios, templates y temporales en sus propios directorios. El siguiente ejemplo usa rutas genéricas precisamente para evitar que el servicio dependa del directorio principal de alguien.

```ini
# /etc/systemd/system/whisper-server.service
[Unit]
Description=whisper.cpp local transcription API
After=network.target

[Service]
Type=simple
User=stt
Group=stt
WorkingDirectory=/opt/whisper.cpp
ExecStart=/opt/whisper.cpp/build/bin/whisper-server \
  -m /var/lib/whisper/models/ggml-large-v3-turbo-q8_0.bin \
  --host 127.0.0.1 \
  --port 8080 \
  --convert \
  -ng \
  -l pt \
  --inference-path /audio/transcriptions \
  -t 4
Restart=on-failure
RestartSec=5
Environment=OMP_NUM_THREADS=4

[Install]
WantedBy=multi-user.target
```

Siguiente:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now whisper-server
sudo systemctl status whisper-server
```

Lo importante es no copiar la unidad literalmente. Está haciendo explícito el comportamiento de usuario, directorio de trabajo, modelo cargado, puerto y reinicio. Cuando alguno de ellos está implícito, el servicio generalmente funciona hasta el próximo mantenimiento.

## La prueba que valida la integración

No consideraría que el servicio está listo solo porque el puerto responda. La prueba debe enviar un archivo en el mismo formato que el cliente usa y verificar el formato de respuesta que espera.

```bash
curl --fail-with-body -X POST http://127.0.0.1:8080/audio/transcriptions \
  -F file="@nota-de-voz.webm" \
  -F language="pt" \
  -F response_format="json"
```

Validaría al menos cuatro cosas:

* el servidor acepta WEBM/Opus, además de un WAV de laboratorio;
* la respuesta contiene el campo que el cliente lee;
* una grabación en portugués no está pegada al entorno inglés;
* Los fallos de conversión aparecen en los registros con suficiente información para el diagnóstico.

Si el registro dice que no fue capaz de decodificar el audio, primero revisaría la compilación con FFmpeg y la disponibilidad del binario `ffmpeg` para el usuario del servicio. Este fue el punto de integración más sensible en la configuración.

## La privacidad local no elimina la responsabilidad operativa

Mantener la inferencia local evita enviar el audio a un proveedor externo, pero no hace que el servicio sea seguro automáticamente.

Todavía hay archivos temporales, registros, copias de seguridad, permisos de directorio y un puerto HTTP para administrar. Si el audio contiene información confidencial, decidiría conscientemente:

* cuánto tiempo pueden existir los archivos temporales;
* quien puede llamar al endpoint;
* si el proxy necesita autenticar al cliente;
* qué datos pueden aparecer en los registros;
* cómo se actualizarán y verificarán los modelos y binarios.

En un entorno compartido, evitaría exponer la ruta sin autenticación solo porque está dentro de la red privada. La red privada reduce la superficie; no reemplaza una política de acceso.

## ¿Cuándo elegiría otra arquitectura?

Este enfoque es adecuado para una instancia pequeña, uso interno y carga que se ajusta al host. Comienza a perder su ventaja cuando cambia el requisito.

Buscaría otra solución cuando fuera necesario:

* Procesar muchos audios simultáneos con latencia predecible.
* utilizar la GPU para reducir el tiempo de transcripción;
* escalar horizontalmente y distribuir colas;
* mantener una alta disponibilidad entre las máquinas;
* ofrecer el servicio como un producto público con control de consumo;
* aplicar la diarización, el postprocesamiento o la retención de artefactos más complejos.

En estas situaciones, el punto final soportado sigue siendo útil. La implementación detrás de él puede migrar a una cola, un grupo de trabajadores u otro backend sin obligar a los clientes a volver a aprender el contrato.

## Conclusión

La principal ventaja de esta configuración no era solo transcribir audio sin una API externa, sino mantener la transcripción como una capacidad local con una interfaz estable.

Para un escenario de volumen bajo a medio, comenzaría con una sola instancia de `whisper.cpp`, conversión a través de FFmpeg y una ruta que admita `/audio/transcriptions`. Mediría la calidad, el tiempo de respuesta y el uso de la CPU con audio real. Solo entonces decidiría si vale la pena invertir en GPU, cola o múltiples trabajadores.

El cliente continúa hablando con una API de transcripción. La infraestructura detrás de ella puede evolucionar al ritmo que el entorno permite.
