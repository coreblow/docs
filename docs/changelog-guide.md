---
title: Changelog Guide
description: User-facing entry standards and section placement rules for CHANGELOG.md in CoreBlow
---

# Changelog Guide

`CHANGELOG.md` communicates real user-visible changes clearly for every CoreBlow release.

## What Belongs in `CHANGELOG.md`

- **Include:** New user-facing CLI flags, Gateway features, channel capabilities, Desktop/Android updates, bug fixes, security hardening, and breaking configuration changes.
- **Exclude:** Internal-only meta notes (version bump alignment chores, appcast reminders, release process mechanics, or internal CI refactors that do not change user behavior).

## Placement Rules

- Find the active unreleased or target version block at the top of `CHANGELOG.md`.
- **Append new entries to the end** of the matching section (`### Changes` or `### Fixes`)—never insert new bullets at the top of a section.
- Keep wording concise, American English, and 100% CoreBlow-branded.

## Related Pages

- [Release Process](/release-process) — Tagged releases & version location checks (`check-release-sync.mjs`)
- [Documentation Style Guide](/style-guide) — Writing & formatting conventions
