---
title: Android Companion App
description: Native Android client (ai.coreblow.app) built with Kotlin, Jetpack Compose, and CoreBlowKit shared assets
---

# Android Companion App

The native **CoreBlow Android** client (`apps/android/`) connects mobile devices cleanly to your running CoreBlow Gateway over WebSocket/Tailscale/LAN while sharing protocol resources with Apple targets via `CoreBlowKit` (`shared/CoreBlowKit/`).

## Build Configuration (`apps/android/app/build.gradle.kts`)

| Property | Value |
| --- | --- |
| **Application ID / Namespace** | `ai.coreblow.app` (debug suffix `.debug`) |
| **SDK Targets** | `minSdk = 26` (Android 8.0+), `compileSdk = 36`, `targetSdk = 36` |
| **UI Stack** | Kotlin + Jetpack Compose + Kotlin Serialization |
| **JVM Target** | Java `17` |

## Distribution Product Flavors

`apps/android/app/build.gradle.kts` defines two `distribution` product flavors:

| Flavor | `COREBLOW_ENABLE_SMS` | `COREBLOW_ENABLE_CALL_LOG` | Purpose |
| --- | --- | --- | --- |
| `play` | `false` | `false` | Compliant distribution build without restricted SMS/Call Log permissions |
| `thirdParty` | `true` | `true` | Full-capability sideload/enterprise build with optional device SMS/call-log triggers |

## Building Locally

```bash
cd apps/android
./gradlew assemblePlayDebug
./gradlew testPlayDebugUnitTest
```

Before pairing a mobile client to a remote Gateway, ensure Gateway authentication (`COREBLOW_GATEWAY_TOKEN`) and TLS or Tailscale transport are enabled so pairing tokens and session traffic remain encrypted in transit.

## Related Pages

- [CoreBlow Studio Desktop](/platforms/desktop) — Electron Desktop companion for macOS, Linux, and Windows
- [Node Host Setup](/cli/nodes) — Pairing mobile & remote device nodes cleanly
