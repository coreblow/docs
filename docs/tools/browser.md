---
title: Browser Automation & Credential Vault Tools
description: Browser automation (extensions/browser, BrowserTool, browser_action), DOM snapshots, and zero-exposure vault:// credential autofill in CoreBlow.
---

# Browser Automation & Credential Vault Tools

CoreBlow's browser subsystem (`extensions/browser`, `BrowserTool`, and `browser_action`) provides deterministic browser navigation, visual inspection, screenshot capture, and encrypted credential autofill for authenticated web workflows.

## Browser Lifecycle & Companion Node Proxy

- **Gateway browser runtime (`browser-runtime` microkernel service)**: Launches and cleans up managed browser contexts automatically when sessions end (`cleanupBrowserSessionsForLifecycleEnd`).
- **Node host browser proxy (`NODE_BROWSER_PROXY_COMMAND`)**: Routes browser calls seamlessly to paired macOS/desktop companion nodes when headless servers lack local GUI displays.

## Zero-Exposure Credential Vault Integration (`vault.enc`)

For authenticated logins or two-factor (`otpauth://totp/...`) flows, `BrowserTool` integrates exclusively with CoreBlow's **Browser-Only Encrypted Credential Vault** (`src/security/credential-vault.ts`, `vault.enc` mode `0600`):

- Performs dual exact-origin DOM verification (`normalizeVaultOrigin`) before filling secrets — wildcard origins (`*`) are rejected.
- `vault://` placeholders resolve directly inside the browser autofill layer and are never exposed in LLM prompt history, shell environments, or Gateway logs.

## Related Documentation

- [Secrets & Browser-Only Credential Vault](/guides/security/secrets-and-encryption)
- [Browser CLI Command](/cli/browser)
- [Tools Overview](/tools/overview-tools)
