---
title: Memulai & Ringkasan Instalasi
description: Instal CoreBlow di macOS, Linux, Windows, Homebrew, Nix, Docker, atau CoreBlow Studio Desktop.
read_when:
  - Menginstal CoreBlow untuk pertama kali
  - Memilih metode instalasi CLI, Desktop, Docker, Homebrew, atau Nix
---

# Memulai & Ringkasan Instalasi

**CoreBlow** adalah Agent-OS otonom local-first dan AI Gateway multi-saluran (`Node.js >= 22.12.0`). Seluruh konfigurasi, kredensial, persetujuan pairing, memori Cory 4-lapis, dan riwayat sesi tersimpan rapi di `~/.coreblow` (`COREBLOW_STATE_DIR`) pada perangkat yang Anda kendalikan sendiri.

## Ringkasan Metode Instalasi

| Target Deployment | Perintah Instalasi | Catatan |
| --- | --- | --- |
| **macOS & Linux (Direkomendasikan)** | `curl -fsSL https://coreblow.com/install.sh \| sh` | Otomatis mengecek Node.js 22+ dan meluncurkan `coreblow setup` |
| **Windows PowerShell** | `irm https://coreblow.com/install.ps1 \| iex` | Bootstrap otomatis Node.js 22 LTS dan CoreBlow CLI |
| **npm / pnpm Global** | `npm install -g coreblow` | Instalasi cepat apabila `Node.js >= 22.12.0` sudah aktif |
| **Homebrew (macOS & Linux)** | `brew install coreblow/tap/coreblow` | Formula resmi di `coreblow/homebrew-tap` |
| **Nix / NixOS** | `nix run github:coreblow/nix-coreblow` | Flake resmi untuk Darwin & Linux (`x86_64` / `aarch64`) |
| **Docker / Container** | `ghcr.io/coreblow/coreblow:2.6.0` | Image produksi multi-stage Debian Bookworm / Slim |
| **CoreBlow Studio Desktop** | [GitHub Releases](https://github.com/coreblow/coreblow/releases) | Aplikasi desktop Electron resmi untuk macOS, Linux, dan Windows |

> [!TIP]
> Pada instalasi bersih, CoreBlow **tidak memaksakan model bawaan**. Anda bebas memilih model lokal (`ollama`, `vllm`) atau memasukkan API key dari 43+ provider cloud lewat `coreblow setup`.

## Instalasi Satu Baris

:::tabs
@tab macOS / Linux
```bash
curl -fsSL https://coreblow.com/install.sh | sh
source ~/.zshrc
coreblow setup
```
@tab Windows PowerShell
```powershell
irm https://coreblow.com/install.ps1 | iex
coreblow setup
```
@tab npm / pnpm
```bash
npm install -g coreblow
coreblow --version
coreblow setup
```
@tab Source Build
```bash
git clone https://github.com/coreblow/coreblow.git
cd coreblow
pnpm install
pnpm build
pnpm coreblow setup
```
:::

## Port Default (`19496` vs. `3000`)

- **Native CLI / Gateway Daemon (`19496`):** `coreblow gateway` mengikat loopback `ws://127.0.0.1:19496` secara default untuk Web Control UI, WebSocket JSON-RPC, dan API HTTP lokal.
- **Docker Compose Stack (`3000`):** Image container menjalankan `coreblow-gateway` pada port `3000` dengan endpoint `/healthz`.

## Langkah Selanjutnya

- [Panduan Mulai Cepat End-to-End](/getting-started/quickstart)
- [Konfigurasi Gateway & Model](/user-guide/configuration)
- [Pemecahan Masalah](/getting-started/troubleshooting) · [FAQ](/getting-started/faq)
