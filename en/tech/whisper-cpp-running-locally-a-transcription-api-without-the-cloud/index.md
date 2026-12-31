# Whisper.cpp running locally: a transcription API without the cloud

Published: 2026-05-22
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tech_en
Content type: article
Canonical: https://www.gpupo.com/en/tech/whisper-cpp-running-locally-a-transcription-api-without-the-cloud/
Language: en
Portuguese original: https://www.gpupo.com/artigos/whisper-cpp-api-local-transcricao-compativel/
Translation: machine-assisted; the Portuguese original is the reference. Code and text in illustrations retain their original language.
Translated on: 2026-12-13
Source updated: 2026-10-21
Tags: AI, Whisper, Speech-to-Text, Homelab, Infrastructure

---

I wanted to use voice transcription in my daily flow without turning each audio into a call to an external service. The requirement, however, was not just to run a model locally. The client was already working with a transcription API contract. Changing the inference engine shouldn't require changing the interface, rewriting integrations or teaching a new flow to those who already record audio.

<figure class="editorial-photo">
  <img src="/assets/images/whisper-cpp-api-local-transcricao-compativel/microphone.webp" alt="A silver microphone with a horizontal grille sits on a stand." width="943" height="1150" loading="lazy" decoding="async">
  <figcaption>A Shure 55S microphone. Holger.Ellgaard / <a href="https://commons.wikimedia.org/wiki/File:Shure_mikrofon_55S.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Uncropped WebP copy.</figcaption>
</figure>

That's why I set up a local service with [whisper.cpp](https://github.com/ggml-org/whisper.cpp) that responds to `/audio/transcriptions`.

The result is a simple separation:

```text
Cliente de voz
    → API local de transcrição
        → conversão do áudio quando necessária
            → modelo Whisper executado localmente
```

The client sends the audio. The service normalizes the format when necessary and returns the transcription. For the customer, the contract remains the same; behind it, I can change the model, adjust the number of threads, or move the machine service without changing the integration.

This choice made sense for personal, internal use, with predictable volume and a server that was already available.

## The problem was not installing Whisper

Running Whisper locally is relatively straightforward. The operational problem appears later: audio recorded by browsers and voice clients rarely arrives in the most convenient format for inference.

A local test usually starts with a known WAV. In production, the service can receive WEBM with Opus, MP3, M4A or files with strange metadata. If the transcription process only accepts one format, the integration works in testing and fails when someone records an actual voice note.

I needed to meet four conditions:

* keep audio within the local network;
* accept the formats that the client already produces;
* do not depend on GPU, Ollama or an API account;
* preserve the endpoint the customer expected.

[whisper.cpp](https://github.com/ggml-org/whisper.cpp) addresses the last point well because it includes an HTTP server. With `--inference-path /audio/transcriptions`, it can expose a route compatible with the transcription interface that many applications are already familiar with.

## Compatibility is more valuable than it seems

A stable API creates a boundary between the product and the AI infrastructure.

On the client, shipping looks like this:

```bash
curl -X POST http://stt.interno:8080/audio/transcriptions \
  -F file="@nota-de-voz.webm" \
  -F language="pt" \
  -F response_format="json"
```

It doesn't matter whether, on the server, the implementation uses a C++ binary, a GPU, a cloud service, or a smaller version of the model. The client only needs to know the input format and the expected response.

This separation is useful in three situations:

* when the team wants to start locally and keep the option open to use another backend later;
* when the same client needs to work in environments with different data policies;
* when the expensive or most experimental part of the infrastructure changes faster than the application.

In my case, it also reduced the friction for using OpenWhispr. Instead of adapting the application to a specific inference tool, I adapted the local service to the contract that the application was already talking about.

## The detail that usually breaks the first version: audio formats

`whisper.cpp` can use FFmpeg to convert incoming audio before transcription. This is not an optional optimization when the client sends WEBM/Opus: it is the difference between accepting a write from the browser and returning a decoding error.

When compiling, I enabled FFmpeg support:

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

Before moving on, I would check that the configuration actually found FFmpeg:

```bash
rg 'WHISPER_FFMPEG' build/CMakeCache.txt
```

The expected result is the option enabled. Compiling without this feature and activating `--convert` later only shifts the problem to the first real request.

It's also worth noting that server options evolve between versions. I would treat the installed binary's `--help` as the final reference for available parameters, especially before automating the systemd unit.

## Choosing the model means choosing a latency and memory budget

For this service, I used `ggml-large-v3-turbo-q8_0.bin`. The converted model repository for `whisper.cpp` makes it available at around 834 MiB, while the non-quantized variant occupies approximately 1.5 GiB. [The official model list](https://huggingface.co/ggerganov/whisper.cpp) shows sizes and hashes to check the downloaded file.

```bash
mkdir -p models
curl -L \
  -o models/ggml-large-v3-turbo-q8_0.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q8_0.bin

echo "01bf15bedffe9f39d65c1b6ff9b687ea91f59e0e  models/ggml-large-v3-turbo-q8_0.bin" \
  | sha1sum --check
```

I didn’t choose this file because it would be “the best model”. I chose it because, for the audio I was transcribing and the CPU available, it offered enough quality without requiring a dedicated GPU.

This balance needs to be measured in the real environment. I would start by answering these questions:

* How long does audio arrive per request?
* Does the user expect an interactive response or can they wait in a queue?
* How many transcriptions can happen at the same time?
* Is there enough memory for the model and temporary file conversion?
* Does the quality gain justify increasing latency?

A larger model can improve difficult cases. But, if a CPU machine starts to accumulate audios, the experience gets worse even if the individual transcription is better. For concurrent use, I would evaluate queue, upload size limit, a second instance, or GPU acceleration before simply increasing the number of threads.

## A small server, with explicit responsibilities

The test command was close to this:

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

There are some decisions built in here.

`--convert` delegates the processing of formats that arrive from the client to FFmpeg. `-ng` disables the GPU, consistent with the decision to run the service on the CPU. `-t 4` limits work to four threads; I would adjust this number by looking at CPU, memory and host competition, not by the maximum number of cores.

The address also deserves attention. For a service published by a reverse proxy on the same host, I prefer `127.0.0.1`. Thus, the API is not directly exposed on the network. When the client needs to access it from another machine, the alternative should not be to just switch to `0.0.0.0`: it is necessary to define firewall, authentication and the appropriate entry point.

## Transform command into service

After the manual test works, the next step is to let the process restart itself and come back after a reboot. For a single service on a small host, systemd is sufficient.

I would create a non-login service user and keep binary, template and temp files in their own directories. The example below uses generic paths precisely to prevent the service from depending on someone's home directory.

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

Next:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now whisper-server
sudo systemctl status whisper-server
```

The important point is not to copy the drive literally. It's making the user, working directory, loaded model, port, and restart behavior explicit. When any of them are implicit, the service usually works until the next maintenance.

## The test that validates the integration

I wouldn't consider the service ready just because the port responds. The test needs to send a file in the same format the client uses and check the response format it expects.

```bash
curl --fail-with-body -X POST http://127.0.0.1:8080/audio/transcriptions \
  -F file="@nota-de-voz.webm" \
  -F language="pt" \
  -F response_format="json"
```

I would validate at least four things:

* the server accepts WEBM/Opus, in addition to a laboratory WAV;
* the response contains the field that the client reads;
* a recording in Portuguese is not stuck to the English setting;
* conversion failures appear in the logs with enough information for diagnosis.

If the log says it was unable to decode the audio, I would first review the compilation with FFmpeg and the availability of the `ffmpeg` binary to the service user. This was the most sensitive integration point in the configuration.

## Local privacy does not eliminate operational responsibility

Keeping inference local avoids sending the audio to an external provider, but it doesn't automatically make the service secure.

There are still temporary files, logs, backups, directory permissions, and an HTTP port to manage. If the audio contains sensitive information, I would consciously decide:

* how long temporary files can exist;
* who can call the endpoint;
* whether the proxy needs to authenticate the client;
* what data may appear in the logs;
* how models and binaries will be updated and verified.

In a shared environment, I would avoid exposing the route without authentication just because it is within the private network. Private network reduces the surface; does not replace an access policy.

## When would I choose another architecture

This approach is suitable for a small instance, internal use, and load that fits on the host. It starts to lose its advantage when the requirement changes.

I would look for another solution when necessary:

* process many simultaneous audios with predictable latency;
* use GPU to reduce transcription time;
* scale horizontally and distribute queues;
* maintain high availability between machines;
* offer the service as a public product with consumption control;
* apply diarization, post-processing or more complex artifact retention.

In these situations, the supported endpoint remains useful. The implementation behind it can migrate to a queue, a worker pool, or another backend without forcing clients to relearn the contract.

## Conclusion

The main gain of this setup was not just transcribing audio without an external API. It was maintaining transcription as a local capability with a stable interface.

For a low to medium volume scenario, I would start with a single instance of `whisper.cpp`, conversion via FFmpeg, and a route that supports `/audio/transcriptions`. It would measure quality, response time and CPU usage with real audio. Only then would you decide whether it is worth investing in GPU, queue or multiple workers.

The client continues speaking to a transcription API. The infrastructure behind it can evolve at the pace the environment allows.
