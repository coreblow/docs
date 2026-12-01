---
title: Image Generation & Media Understanding Tools
description: Native image_generate, image_inspect, diagram_render, and bundled image/video/media-understanding extensions in CoreBlow.
---

# Image Generation & Media Understanding Tools

CoreBlow integrates image synthesis, visual UI/screenshot inspection, and diagram rendering natively across `COREBLOW_OPENAI_TOOLS` and bundled extensions (`image-generation-core`, `media-understanding-core`, `comfy`, `fal`, `video-generation-core`).

## Built-In Visual & Diagramming Tools

| Tool | Responsibility |
| :--- | :--- |
| `image_inspect` (`media-understanding-core`) | Inspect images, screenshots, UI captures, and diagrams via multimodal models |
| `image_generate` (`image-generation-core`) | Generate assets via configured OpenAI, ComfyUI (`extensions/comfy`), fal (`extensions/fal`), or xAI/Google image adapters |
| `diagram_render` | Render structured technical diagrams cleanly |

## Web Control UI & HTTP Image Limits

- **Web Chat UI (`chat` tab)**: Supports clipboard paste and drag-and-drop uploads (`image/png`, `image/jpeg`, `image/webp`, `image/gif`, max `5 MB` per file).
- **OpenAI HTTP (`/v1/chat/completions`, `/v1/responses`)**: Supports up to `8` image parts per request (`20 MB` total decoded image bytes).

## Related Documentation

- [Vision & Multimodal Providers](/providers/vision-providers)
- [Text-to-Speech & Audio Tools](/tools/text-to-speech)
- [Tools Overview](/tools/overview-tools)
