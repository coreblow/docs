---
title: Saluran Pesan (Messaging Channels)
description: Hubungkan agen CoreBlow ke Telegram, Discord, Slack, WhatsApp, Signal, Matrix, Microsoft Teams, dan saluran lainnya melalui satu Gateway.
read_when:
  - Menghubungkan bot Telegram, Discord, Slack, atau WhatsApp ke CoreBlow
  - Mengatur pairing, allowlist, dan isolasi keamanan Trust Zone saluran publik
---

# Saluran Pesan (Messaging Channels)

CoreBlow Gateway bertindak sebagai jembatan terpadu untuk menghubungkan agen AI Anda ke berbagai aplikasi chat sekaligus menjaga isolasi sesi, allowlist, dan pairing yang aman.

## Saluran Populer

| Saluran | Dokumentasi | Metode Koneksi |
| --- | --- | --- |
| **Telegram** | [Panduan Telegram](/integrations/channels/telegram) | Bot Token via BotFather (`botToken`) |
| **Discord** | [Panduan Discord](/integrations/channels/discord) | Discord Bot Token (`token`) |
| **Slack** | [Panduan Slack](/integrations/channels/slack) | Socket Mode / Bot Token (`botToken`) |
| **WhatsApp** | [Panduan WhatsApp](/integrations/channels/whatsapp) | Pairing QR code lokal |
| **Matrix** | [Panduan Matrix](/integrations/channels/matrix) | Homeserver & Access Token |
| **Microsoft Teams** | [Panduan MS Teams](/integrations/channels/msteams) | Azure Bot App ID & Secret |
| **Signal** | [Panduan Signal](/integrations/channels/signal) | Signal CLI account bridge |

## Perintah Pengelolaan Saluran

```bash
# Lihat daftar saluran yang aktif & status koneksinya
coreblow channels list

# Pasangkan perangkat atau akun saluran baru
coreblow pairing list

# Kirim pesan uji coba lewat CLI
coreblow message --help
```

> [!WARNING]
> Untuk saluran yang dapat diakses publik atau grup eksternal, aktifkan preset keamanan **STRICT** atau **CODING SAFE** dan batasi daftar pengirim menggunakan [Keamanan & Pairing Saluran](/integrations/channels/security-and-pairing).
