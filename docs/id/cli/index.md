---
title: Panduan CLI CoreBlow
description: Ringkasan lengkap antarmuka baris perintah coreblow, flag global, kontrak --json, dan pengelompokan perintah utama.
read_when:
  - Mencari referensi perintah CLI coreblow atau flag global
  - Menjalankan mode headless -p atau output --json untuk skrip
---

# Panduan CLI CoreBlow

Entrypoint utama CLI adalah `coreblow`. Menjalankan `coreblow` tanpa argumen di terminal interaktif akan membuka Setup Wizard (bila belum terkonfigurasi) atau langsung meluncurkan Ink TUI terpadu.

## Perintah Harian Paling Sering Dipakai

```bash
# Luncurkan TUI interaktif
coreblow

# Jalankan Setup Wizard (pilih provider, live /models sync, reasoning effort)
coreblow setup

# Ganti model atau provider secara interaktif
coreblow model

# Tampilkan ringkasan sistem, versi, provider, dan status Gateway
coreblow --fetch

# Mode headless untuk skrip / CI (mendukung pipe stdin)
git diff | coreblow -p "Review perubahan ini" --output-format json

# Diagnosa kesehatan konfigurasi & lingkungan
coreblow doctor
```

## Flag Global

| Flag | Fungsi |
| --- | --- |
| `-p, --print <prompt>` | Cetak jawaban ke `stdout` lalu keluar (mode headless; mendukung `--output-format text\|json\|stream-json`). |
| `-c, --continue` | Lanjutkan sesi terakhir pada workspace saat ini. |
| `-r, --resume [id]` | Lanjutkan sesi berdasarkan ID atau buka pemilih sesi interaktif. |
| `--fetch` | Tampilkan kartu informasi runtime CoreBlow (OS, versi, model aktif, Gateway). |
| `--dev` | Isolasi state di `~/.coreblow-dev` dan port Gateway `19001`. |
| `--profile <nama>` | Isolasi state dan konfigurasi di `~/.coreblow-<nama>`. |
| `--log-level <level>` | Atur level log (`silent\|fatal\|error\|warn\|info\|debug\|trace`). |
| `-V, --version` | Tampilkan versi CoreBlow yang terpasang. |

## Kelompok Perintah Utama

| Area | Perintah Utama |
| --- | --- |
| **Penyiapan & Konfigurasi** | [`setup`](/cli/setup), [`onboard`](/cli/onboard), [`auth`](/cli/auth), [`config`](/cli/config), [`configure`](/cli/configure), [`update`](/cli/update), [`uninstall`](/cli/uninstall) |
| **Chat, TUI & Model** | [`tui`](/cli/tui), [`chat`](/cli/chat), [`desktop`](/cli/desktop), [`model`](/cli/model), [`models`](/cli/models), [`agent`](/cli/agent), [`sessions`](/cli/sessions), [`memory`](/cli/memory) |
| **Gateway & Operasi** | [`gateway`](/cli/gateway), [`daemon`](/cli/daemon), [`dashboard`](/cli/dashboard), [`status`](/cli/status), [`health`](/cli/health), [`logs`](/cli/logs), [`backup`](/cli/backup) |
| **Agen, Otomasi & Alat** | [`agents`](/cli/agents), [`skills`](/cli/skills), [`plugins`](/cli/plugins), [`mcp`](/cli/mcp), [`cron`](/cli/cron), [`hooks`](/cli/hooks), [`sandbox`](/cli/sandbox), [`browser`](/cli/browser) |
| **Saluran & Pesan** | [`channels`](/cli/channels), [`message`](/cli/message), [`pairing`](/cli/pairing), [`qr`](/cli/qr), [`directory`](/cli/directory) |
| **Keamanan & Diagnostik** | [`doctor`](/cli/doctor), [`security`](/cli/security), [`approvals`](/cli/approvals), [`secrets`](/cli/secrets) |

> [!TIP]
> Gunakan tab sidebar **CLI** di sebelah kiri untuk membuka dokumentasi detail tiap perintah (sudah dikelompokkan berdasarkan area fungsional).
