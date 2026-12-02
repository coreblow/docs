---
title: "Embeddings, Audio & Vision Providers"
description: "Configure embedding backends (local, Ollama, OpenAI, Hugging Face), speech TTS/STT providers, and multimodal vision models."
read_when:
  - Choosing embedding backends for Cory memory and RAG
  - Configuring vision image inputs, TTS synthesis, and audio transcription
---

# Embeddings, Audio & Vision Providers

Configure embedding backends (local, Ollama, OpenAI, Hugging Face), speech TTS/STT providers, and multimodal vision models.

## Embedding Providers

CoreBlow generates dense `Float32Array` embeddings across both `CorySearchIndex` (`src/memory/embeddings.ts`) and `RAGPipeline` (`src/rag/rag-pipeline.ts`), pairing vector search cleanly with SQLite `FTS5` lexical matching.

### Supported Embedding Backends (`embeddingBackend`)

| Backend | Network Required | Recommended Setup |
| :--- | :--- | :--- |
| `local` | None | Deterministic zero-config offline vector mode |
| `ollama` | Localhost (`11434`) | Local semantic weights (`nomic-embed-text`, `bge-m3`) |
| `openai` | HTTPS (`OPENAI_API_KEY`) | Cloud `/v1/embeddings` endpoint |

Gateway clients can also invoke `POST /v1/embeddings` directly through OpenAI-compatible HTTP routing (`src/gateway/server-http.ts`).

### Fault Isolation & Re-Indexing

`src/memory/embedding-circuit-breaker.ts` isolates slow or unreachable embedding providers cleanly so conversational turns degrade smoothly to pure SQLite `FTS5` / BM25 recall instead of blocking. Run `coreblow memory index --force` after changing active embedding models or dimensions.

## Audio & Speech Providers

CoreBlow separates speech synthesis (`src/tts/`) and audio transcription cleanly through modular speech providers (`extensions/*`) so voice channels, macOS companion apps, and CLI voice wake work across both cloud and offline runtimes.

### Supported Speech & Audio Extensions

- **Text-to-Speech (TTS)**:
  - **Local Apple Silicon MLX (`extensions/tts-local-cli` / `MlxTtsBenchmarkGuard`)**: Monitors `RTF <= 0.40` across sliding `30`-sample windows and fails over to cloud/system `say` on thermal throttling or `3` consecutive slow samples.
  - **Cloud Speech Engines**: `openai-compatible-speech-provider` (`openai`), `extensions/elevenlabs`, `extensions/azure-speech`, `extensions/gradium`, `extensions/inworld`, and `extensions/senseaudio`.
- **Speech-to-Text (STT / Media Understanding)**: `extensions/deepgram`, `extensions/openai`, `extensions/google`, and `extensions/groq` audio transcription bridges.

## Vision & Multimodal Providers

CoreBlow supports multimodal image understanding across cloud vision models (`anthropic`, `openai`, `google`, `qwen`, `minimax`, `xai`) and local multimodal Ollama weights via unified `vision` tier routing.

### Input Capabilities & Payload Caps

- **Web Control UI (`chat` tab)**: Supports drag-and-drop and clipboard image paste (`image/png`, `image/jpeg`, `image/webp`, `image/gif`) up to `5 MB` per upload when the selected model declares `input: ["text", "image"]`.
- **OpenAI HTTP (`/v1/chat/completions`, `/v1/responses`)**: Enforces up to `8` image parts per request (`DEFAULT_OPENAI_MAX_IMAGE_PARTS`) within `20 MB` total decoded image bytes (`DEFAULT_OPENAI_MAX_TOTAL_IMAGE_BYTES`).

### Routing Multimodal Turns (`vision` Tier)

Configure multimodal primaries or tier routes cleanly in `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["google/gemini-2.5-flash", "openai/gpt-4o"]
      }
    }
  }
}
```

Inspect multimodal capability flags per discovered model anytime inside the Control UI **Models** tab.

## Related Documentation

- [Memory & RAG Architecture](/user-guide/memory-and-rag)
- [Media & Speech Tools](/user-guide/tools/media-and-speech)
