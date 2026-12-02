---
title: "Image Generation, Vision & Text-to-Speech Tools"
description: "Native image_generate, image_inspect, audio_transcribe, and tts_speak speech synthesis (Apple Silicon MLX, ElevenLabs, OpenAI, Azure, Deepgram)."
read_when:
  - Generating visuals, inspecting images, or synthesizing voice audio
  - Configuring /tts directives and Apple Silicon MLX performance guards
---

# Image Generation, Vision & Text-to-Speech Tools

Native image_generate, image_inspect, audio_transcribe, and tts_speak speech synthesis (Apple Silicon MLX, ElevenLabs, OpenAI, Azure, Deepgram).

## Image Generation & Media Understanding Tools

CoreBlow integrates image synthesis, visual UI/screenshot inspection, and diagram rendering natively across `COREBLOW_OPENAI_TOOLS` and bundled extensions (`image-generation-core`, `media-understanding-core`, `comfy`, `fal`, `video-generation-core`).

### Built-In Visual & Diagramming Tools

| Tool | Responsibility |
| :--- | :--- |
| `image_inspect` (`media-understanding-core`) | Inspect images, screenshots, UI captures, and diagrams via multimodal models |
| `image_generate` (`image-generation-core`) | Generate assets via configured OpenAI, ComfyUI (`extensions/comfy`), fal (`extensions/fal`), or xAI/Google image adapters |
| `diagram_render` | Render structured technical diagrams cleanly |

### Web Control UI & HTTP Image Limits

- **Web Chat UI (`chat` tab)**: Supports clipboard paste and drag-and-drop uploads (`image/png`, `image/jpeg`, `image/webp`, `image/gif`, max `5 MB` per file).
- **OpenAI HTTP (`/v1/chat/completions`, `/v1/responses`)**: Supports up to `8` image parts per request (`20 MB` total decoded image bytes).

## Text-to-Speech & Audio Tools

CoreBlow exposes voice synthesis and speech transcription directly to agent turns through `tts_speak` and `audio_transcribe` (`COREBLOW_OPENAI_TOOLS`), backed by `src/tts/` and bundled speech/transcription extensions.

### Native Speech & Audio Tools

- **`tts_speak`**: Synthesizes spoken audio via configured speech engines (`tts-local-cli` Apple Silicon MLX, OpenAI speech, `elevenlabs`, `azure-speech`, `gradium`, `inworld`, `senseaudio`) or interactive `/tts` voice directives.
- **`audio_transcribe`**: Transcribes inbound voice notes and audio recordings (`deepgram`, `openai`, `google`, `groq` via `media-understanding-core`).

### Local Apple Silicon MLX Performance Guard (`MlxTtsBenchmarkGuard`)

When running local Apple Silicon MLX voice synthesis (`extensions/tts-local-cli`), `MlxTtsBenchmarkGuard` enforces `maxTargetRtf = 0.40` across a rolling `30`-sample window — falling back seamlessly to `cloud-fallback` or `system-say` if thermal throttling or `3` consecutive slow synthesis samples occur.

## Text-to-Speech (TTS) & Local MLX Voice

CoreBlow's voice synthesis subsystem (`src/tts/`) supports cloud speech engines (`openai`, `elevenlabs`, `azure-speech`, `inworld`, `gradium`, `senseaudio`) alongside ultra-low-latency local **Apple Silicon MLX** synthesis (`extensions/tts-local-cli` / `MlxTtsBenchmarkGuard`).

### Automatic Synthesis Modes & Directives (`tts-auto-mode.ts`)

Control when CoreBlow synthesizes spoken audio replies:

- **`off` / `inbound` / `tagged` / `always`**: Configure `messages.tts.auto` in `coreblow.json` or toggle interactively via the `/tts` slash command.
- **Directives (`directives.ts`)**: Control per-message voice, speed, or pitch cleanly without changing global defaults.

### Apple Silicon MLX & `MlxTtsBenchmarkGuard` Telemetry

On Apple Silicon hosts, `MlxTtsBenchmarkGuard` (`src/tts/mlx-tts-benchmark-guard.ts`) continuously monitors synthesis Real-Time Factor (`rtf = synthesisTimeMs / audioDurationMs`):

- **Certified target**: Enforces `maxTargetRtf = 0.40` across a `30`-sample sliding window (`RTF <= 0.4`).
- **Thermal & latency failover**: If `3` consecutive samples breach `0.40` (`consecutiveSlowThreshold = 3`) or `thermalThrottled` activates, `MlxTtsBenchmarkGuard` marks status `"degraded"` and fails over cleanly to `cloud-fallback` or `system-say`.

## Related Documentation

- [Embeddings, Audio & Vision Providers](/integrations/providers/multimodal-and-embeddings)
