---
title: Konfigurasi CoreBlow
description: Struktur ~/.coreblow/coreblow.json, penyimpanan kredensial 0600 di .env, preset keamanan, model default, dan tingkat reasoning.
read_when:
  - Mengedit ~/.coreblow/coreblow.json secara langsung
  - Memeriksa lokasi file konfigurasi, model default, atau thinkingDefault
---

# Konfigurasi CoreBlow

Seluruh pengaturan inti CoreBlow disimpan secara terstruktur di `~/.coreblow/coreblow.json`, sedangkan rahasia/API key disimpan terpisah di `~/.coreblow/.env` (izin file `0600`) dan `auth-profiles.json`.

## Lokasi File Utama

| File | Fungsi |
| --- | --- |
| `~/.coreblow/coreblow.json` | Konfigurasi utama Gateway, model default, provider kustom, saluran, dan kebijakan eksekusi. |
| `~/.coreblow/.env` | Variabel lingkungan rahasia (`ANTHROPIC_API_KEY`, `XIAOMI_API_KEY`, dll.) dengan izin `0600`. |
| `~/.coreblow/sessions/` | Riwayat sesi percakapan dan memori SQLite WAL. |

## Contoh Ringkas `coreblow.json`

```json
{
  "gateway": {
    "mode": "local"
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "xiaomi/mimo-v2-flash"
      },
      "thinkingDefault": "medium"
    }
  },
  "tools": {
    "exec": {
      "security": "allowlist",
      "ask": "on-miss"
    }
  }
}
```

## Validasi & Kelola dari CLI

```bash
# Cek lokasi dan validitas file konfigurasi
coreblow config file
coreblow config validate --json

# Baca atau ubah nilai tertentu secara aman
coreblow config get agents.defaults.thinkingDefault
coreblow config set agents.defaults.thinkingDefault high
```

> [!TIP]
> Gunakan `coreblow setup` atau `coreblow doctor` untuk memperbarui dan memvalidasi konfigurasi tanpa risiko salah sintaks JSON.
