---
title: Android Companion App & Termux CLI
description: Native Kotlin/Compose Android app (ai.coreblow.app), play vs thirdParty distribution flavors, local Gradle build steps, and lightweight Termux CLI workflows.
read_when:
  - Pairing an Android phone or tablet to a remote CoreBlow Gateway
  - Building apps/android locally with Gradle (play vs thirdParty flavors)
  - Running CoreBlow CLI inside Termux on Android
---

# Android Companion App & Termux CLI

Use CoreBlow from Android devices either via the native **CoreBlow Android** companion application (`apps/android/`) or through the lightweight Node.js CLI inside **Termux**.

## Native Android Companion App (`apps/android/`)

`ai.coreblow.app` connects over WebSocket, LAN, or Tailscale to your primary CoreBlow Gateway while sharing core protocol fixtures via `CoreBlowKit` (`shared/CoreBlowKit/`).

### SDK & Stack (`apps/android/app/build.gradle.kts`)

| Property | Value |
| --- | --- |
| **Application ID** | `ai.coreblow.app` (debug suffix `.debug`) |
| **Android SDK Levels** | `minSdk = 26` (Android 8.0+), `compileSdk = 36`, `targetSdk = 36` |
| **UI & Toolchain** | Kotlin, Jetpack Compose, Kotlin Serialization, Java `17` |

### Product Flavors (`distribution`)

| Flavor | `COREBLOW_ENABLE_SMS` | `COREBLOW_ENABLE_CALL_LOG` | Intended Distribution |
| --- | --- | --- | --- |
| `play` | `false` | `false` | Standard build omitting restricted SMS & Call Log permissions |
| `thirdParty` | `true` | `true` | Sideload/enterprise build enabling device SMS and call-log node triggers |

### Local Gradle Build & Tests

```bash
cd apps/android
./gradlew assemblePlayDebug
./gradlew testPlayDebugUnitTest
```

Before pairing any mobile device to an off-LAN Gateway, enable `COREBLOW_GATEWAY_TOKEN` authentication alongside TLS or Tailscale encryption.

## Termux CLI Workflow (Android 8+)

For terminal-first control of a remote Gateway without compiling Android binaries:

```bash
pkg update && pkg upgrade -y
pkg install -y nodejs-lts git openssh
node -v   # Confirm >= v22.12.0
npm install -g coreblow

export COREBLOW_GATEWAY_URL="wss://gateway.example.ts.net"
export COREBLOW_GATEWAY_TOKEN="<token>"
coreblow status
coreblow tui
```

Hosting the heavy Gateway daemon itself on a dedicated workstation, Docker host, or Linux VPS while using Termux or the Android companion as a thin client preserves phone battery and keeps background crons online 24/7.

## Related Documentation

- [Remote Access & Tailscale](/user-guide/gateway/remote-and-tailscale)
- [Paired Nodes & Node Host](/user-guide/nodes)
- [CoreBlow Studio Desktop](/user-guide/desktop-studio)
