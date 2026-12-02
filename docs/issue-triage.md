---
title: Issue Triage Guide
description: Bug report templates, redacted diagnostics, label taxonomy, and severity triage in coreblow/coreblow
---

# Issue Triage Guide

Clear, reproducible issue reports let maintainers diagnose regressions rapidly without exposing private credentials or configuration values.

## Before Opening an Issue

1. Check [Common Errors](/getting-started/troubleshooting), [FAQ](/getting-started/faq), and existing [GitHub Issues](https://github.com/coreblow/coreblow/issues) / [Discussions](https://github.com/coreblow/coreblow/discussions).
2. Run `coreblow doctor` cleanly on the latest stable release (`coreblow --version`).

## Required Information (`.github/ISSUE_TEMPLATE/`)

- **CoreBlow Version & Install Mode:** `coreblow --version`, OS/architecture, and npm / Docker / Desktop / Homebrew / Nix method
- **Minimal Reproducible Steps:** Exact CLI invocation or config snippet using fake placeholders (`+15550001234`, `token: "<redacted>"`)
- **Redacted Diagnostics:** Relevant snippets from `coreblow doctor --json` or `coreblow channels status --probe --json`

## Automatic PR/Issue Labeling

Repository workflows apply channel, extension, and app labels automatically via `.github/labeler.yml`; whenever new channels or extensions are added to CoreBlow, matching labels are registered in `.github/labeler.yml`.

## Related Pages

- [Troubleshooting Hub](/getting-started/troubleshooting) — First-line diagnostic commands
- [Error Tracking & Support Bundles](/guides/observability/logging-and-errors) — Safe secret redaction before sharing logs
