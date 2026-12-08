---
title: Panduan Mulai Cepat
description: Mulai dari instalasi hingga Gateway aktif, model terautentikasi dengan live /models sync, reasoning effort, dan sesi chat pertama dalam 5 menit.
read_when:
  - Menyiapkan CoreBlow segera setelah instalasi
  - Menjalankan coreblow setup untuk menghubungkan API key atau Ollama
  - Memulai sesi TUI, CLI, Control UI, atau Desktop pertama
---

# Panduan Mulai Cepat

Ikuti langkah singkat ini untuk memasang **CoreBlow**, menghubungkan provider AI atau model lokal, menyinkronkan model secara live, dan memulai percakapan pertama Anda.

## Langkah 1: Instal CoreBlow CLI

Pilih metode instalasi sesuai sistem operasi Anda:

:::tabs
@tab macOS / Linux
```bash
curl -fsSL https://coreblow.com/install.sh | sh
```
@tab Windows PowerShell
```powershell
irm https://coreblow.com/install.ps1 | iex
```
@tab npm / pnpm
```bash
npm install -g coreblow
coreblow --version
```
:::

> [!NOTE]
> Installer otomatis memeriksa `Node.js >= 22.12.0` dan langsung menawarkan peluncuran `coreblow setup` di akhir instalasi.

## Langkah 2: Jalankan Setup Wizard (`coreblow setup`)

Jalankan `coreblow setup` (atau ketik `coreblow` langsung pada instalasi baru):

```bash
coreblow setup
```

Setup Wizard memandu Anda melalui 4 langkah cepat:

1. **Pilih Jalur Konfigurasi:** Gunakan API key sendiri (43+ provider), model lokal/endpoint kustom (Ollama / OpenAI-compatible URL), *Full setup*, atau *Blank Slate*.
2. **Masukkan Kredensial & Auto-Sync Live `/models`:** API key disimpan aman dengan izin `0600` di `~/.coreblow/.env`, lalu CoreBlow otomatis memanggil endpoint `/models` provider untuk menampilkan daftar model aktif secara real-time.
3. **Atur Tingkat Reasoning (`Select reasoning effort`):** Pilih `minimal`, `low`, `medium` (direkomendasikan), `high`, `xhigh`, `adaptive`, atau nonaktifkan (`off`) — tersimpan ke `agents.defaults.thinkingDefault`.
4. **Ringkasan Siap Pakai:** Setelah selesai, CoreBlow langsung menampilkan ringkasan model aktif, tingkat reasoning, dan daftar perintah lanjutan.

## Langkah 3: Verifikasi Koneksi & Kesehatan Sistem

```bash
coreblow doctor
coreblow status
coreblow health --json
```

## Langkah 4: Mulai Chat di Berbagai Permukaan

Semua permukaan CoreBlow berbagi state `~/.coreblow`, memori Cory, dan sesi yang sama:

```bash
# 1. Buka terminal interaktif Ink TUI
coreblow

# 2. Jalankan satu perintah headless (cocok untuk otomasi & pipe)
coreblow -p "Ringkas perubahan git terakhir di repo ini"

# 3. Buka Web Control UI di browser
coreblow dashboard

# 4. Lanjutkan sesi terminal di CoreBlow Studio Desktop
coreblow desktop --session latest
```

> [!TIP]
> Gunakan `/model` kapan saja di dalam TUI atau jalankan `coreblow model` untuk mengganti provider, model, atau tingkat reasoning tanpa mengulang setup dari awal.

## Langkah Selanjutnya

- [Panduan CLI & 36 Slash Command](/cli)
- [Konfigurasi Provider AI (43+)](/integrations/providers)
- [Hubungkan Saluran Pesan (Telegram, Discord, Slack, WhatsApp)](/integrations/channels)
