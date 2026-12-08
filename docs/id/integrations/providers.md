---
title: Provider Model AI (43+ Provider)
description: Hubungkan 43+ provider LLM cloud, Xiaomi MiMo (standard & Token Plan), Ollama lokal, vLLM, dan endpoint OpenAI-compatible kustom di CoreBlow.
read_when:
  - Menghubungkan API key Anthropic, OpenAI, Google Gemini, Xiaomi MiMo, DeepSeek, atau OpenRouter
  - Menjalankan model lokal melalui Ollama, LM Studio, vLLM, atau SGLang
  - Mengonfigurasi endpoint OpenAI-compatible kustom
---

# Provider Model AI (43+ Provider)

CoreBlow menyatukan katalog **43+ provider AI** ditambah **Ollama** dan **Custom OpenAI-Compatible Endpoint** di seluruh permukaan (CLI `coreblow auth`, TUI `coreblow setup` / `/model`, Gateway `/api/corehub/auth/*`, dan CoreBlow Studio Desktop).

## Konfigurasi Cepat via Setup Wizard

```bash
coreblow setup
```

Begitu Anda memasukkan API key, CoreBlow otomatis:
1. Menyimpan kredensial secara atomik dengan izin `0600` di `~/.coreblow/.env` dan profil autentikasi kanonis.
2. Melakukan **live `/models` sync** langsung ke API provider (OpenAI-compatible `/models`, Anthropic `/v1/models`, Google Gemini `/v1beta/models`) sehingga daftar model terbaru langsung muncul tanpa mengetik manual.
3. Untuk **Xiaomi MiMo**, mendukung kunci pay-as-you-go (`sk-...` via `api.xiaomimimo.com/v1`) sekaligus auto-detect cluster **Token Plan** (`tp-...` / `ttp-...` via `token-plan-sgp`, `token-plan-ams`, atau `token-plan-cn`).

## Kategori Provider yang Didukung

| Kategori | Contoh Provider |
| --- | --- |
| **Cloud Frontier** | Anthropic, OpenAI, Google AI (Gemini), xAI (Grok), Mistral AI |
| **Router & Akselerator** | OpenRouter, Groq, Fireworks AI, Together AI, Cerebras, DeepInfra, Perplexity, Vercel AI Gateway |
| **Model Asia & Global** | Xiaomi MiMo, DeepSeek, Moonshot (Kimi), Qwen (DashScope), Z.AI (GLM), MiniMax, Tencent Hunyuan, StepFun, Volcengine, BytePlus, Qianfan |
| **Enterprise Cloud** | Amazon Bedrock, Anthropic Vertex, Microsoft Foundry, Cloudflare AI Gateway, GitHub Copilot, NVIDIA NIM, Hugging Face |
| **Lokal & Kustom** | Ollama, LM Studio, vLLM, SGLang, LiteLLM, serta Custom OpenAI-Compatible Endpoint (Base URL + optional API Key) |

## Kelola Kredensial dari CLI

```bash
# Lihat status semua provider terkonfigurasi
coreblow auth list

# Tambah atau ganti API key secara interaktif
coreblow auth add

# Pilih atau ganti model default aktif
coreblow model
```

> [!NOTE]
> Jika Anda menggunakan model lokal **Ollama** (`http://localhost:11434`), tidak diperlukan API key. Pastikan daemon Ollama aktif lalu pilih `Local models — Ollama` di `coreblow setup`.
