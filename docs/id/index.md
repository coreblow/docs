---
title: Dokumentasi CoreBlow
description: Panduan instalasi, referensi CLI, 43+ provider AI, saluran pesan, dan operasional Gateway local-first untuk CoreBlow.
read_when:
  - Memulai penggunaan CoreBlow dari awal dalam Bahasa Indonesia
  - Mencari panduan instalasi, Setup Wizard, CLI, atau integrasi saluran
---

# Dokumentasi CoreBlow

**CoreBlow** adalah Agent-OS local-first dan AI Gateway multi-saluran yang berjalan penuh di perangkat atau server Anda (`Node.js >= 22.12.0`).

- **Satu Gateway, Semua Permukaan:** Kelola Ink TUI, CLI, Web Control UI, CoreBlow Studio Desktop, dan saluran pesan (Telegram, Discord, Slack, WhatsApp, Matrix, MS Teams) dari satu state lokal di `~/.coreblow`.
- **43+ Provider AI & Model Lokal:** Auto-sync live `/models` dari Anthropic, OpenAI, Google Gemini, Xiaomi MiMo, OpenRouter, DeepSeek, Groq, Ollama, vLLM, hingga endpoint OpenAI-compatible kustom.
- **Keamanan Berlapis:** OS Sandbox (`sandbox-exec` / `bwrap`), persetujuan eksekusi pintar, dan penyimpanan kredensial `0600`.

## Langkah Berikutnya

- [Panduan Mulai Cepat](/getting-started/quickstart) — Instalasi hingga chat pertama dalam 5 menit.
- [Ringkasan Instalasi](/getting-started) — macOS, Linux, Windows, Homebrew, Nix, Docker, dan Desktop.
- [Panduan CLI](/cli) — Referensi perintah `coreblow` dan slash command TUI.
- [Provider Model](/integrations/providers) — Konfigurasi API key, Token Plan, dan Ollama lokal.
- [Saluran Pesan](/integrations/channels) — Hubungkan Telegram, Discord, Slack, dan WhatsApp.
