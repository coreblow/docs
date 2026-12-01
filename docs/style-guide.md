---
title: Code & Documentation Style Guide
description: TypeScript ESM conventions, plugin import boundaries, alphabetical UI/doc lists, and documentation linking rules
---

# Code & Documentation Style Guide

Consistent conventions keep `coreblow/coreblow` and `docs.coreblow.com` easy to read, lint, and audit across every contributor and autonomous agent.

## TypeScript & Runtime Style

- **Strict ESM TypeScript:** Avoid `any`; prefer explicit types, `unknown`, or narrow adapters. Never bypass `no-explicit-any` or add `@ts-nocheck` / ad-hoc lint suppressions.
- **Keep Files Concise (`<= 700 LOC`):** Split coherent helpers rather than creating duplicate `"V2"` copies.
- **No Prototype Mutation:** Share behavior via explicit composition or inheritance.
- **Import Boundaries:** Extensions import core surfaces solely through `coreblow/plugin-sdk/<subpath>` and local `./api.ts` / `./runtime-api.ts` barrels.
- **Brand & Locale Consistency:** Use **CoreBlow** in headings/UI copy, `coreblow` in CLI/package/config identifiers, and **American English** spelling across comments, UI strings, and documentation.

## Documentation Style (`coreblow/docs`)

- **Internal Links:** Use root-relative paths without `.md` / `.mdx` extensions inside `docs/**/*.md` (e.g. `[Configuration](/configuration)`), and append section anchors cleanly without em dashes or apostrophes in headings.
- **Alphabetical Pickers & Lists:** Order provider/channel/service lists alphabetically in docs and UI pickers unless explicitly illustrating runtime evaluation precedence.
- **Generic Privacy-Safe Examples:** Use obvious fake placeholders (`user@gateway-host`, `+15550001234`)—never commit real hostnames, local home paths, secrets, or third-party competitor names.

## Related Pages

- [Changelog Guide](/changelog-guide) — `CHANGELOG.md` formatting & placement
- [Review Process](/review-process) — Automated `oxlint` / `oxfmt` checks
