---
title: Audio & Speech Providers
description: Cloud and local TTS/STT providers in CoreBlow — OpenAI speech, ElevenLabs, Azure Speech, Deepgram, SenseAudio, and Apple Silicon MLX TTS.
---

# Audio & Speech Providers

CoreBlow separates speech synthesis (`src/tts/`) and audio transcription cleanly through modular speech providers (`extensions/*`) so voice channels, macOS companion apps, and CLI voice wake work across both cloud and offline runtimes.

## Supported Speech & Audio Extensions

- **Text-to-Speech (TTS)**:
  - **Local Apple Silicon MLX (`extensions/tts-local-cli` / `MlxTtsBenchmarkGuard`)**: Monitors `RTF <= 0.40` across sliding `30`-sample windows and fails over to cloud/system `say` on thermal throttling or `3` consecutive slow samples.
  - **Cloud Speech Engines**: `openai-compatible-speech-provider` (`openai`), `extensions/elevenlabs`, `extensions/azure-speech`, `extensions/gradium`, `extensions/inworld`, and `extensions/senseaudio`.
- **Speech-to-Text (STT / Media Understanding)**: `extensions/deepgram`, `extensions/openai`, `extensions/google`, and `extensions/groq` audio transcription bridges.

## Related Documentation

- [Text-to-Speech (TTS) & Local MLX Voice](/tts)
- [Channel API](/api/channel-api)
- [Model Providers Overview](/providers/index)
