---
title: NixOS & Nix Flake Installation
description: Run and install CoreBlow declaratively on NixOS, macOS nix-darwin, and Home Manager via github:coreblow/nix-coreblow.
read_when:
  - Installing CoreBlow with Nix Flakes (nix run, nix profile, NixOS, Home Manager)
  - Using nix develop for reproducible CoreBlow development shells
---

# NixOS & Nix Flake Installation

CoreBlow publishes an official Nix Flake at [`coreblow/nix-coreblow`](https://github.com/coreblow/nix-coreblow) (`flake.nix`), synchronized with every monorepo release (`2.6.0`) across `aarch64-darwin`, `aarch64-linux`, `x86_64-darwin`, and `x86_64-linux` on **Node.js 22** (`pkgs.nodejs_22`).

## Ephemeral Run (`nix run`)

Test or run CoreBlow without mutating your system profile:

```bash
nix run github:coreblow/nix-coreblow -- --version
nix run github:coreblow/nix-coreblow -- doctor
nix run github:coreblow/nix-coreblow -- onboard
```

## Declarative System / Home Manager Configuration

Add `nix-coreblow` as a flake input in `/etc/nixos/flake.nix` or your Home Manager configuration:

```nix
{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    nix-coreblow.url = "github:coreblow/nix-coreblow";
  };

  outputs = { self, nixpkgs, nix-coreblow, ... }:
    let
      system = "x86_64-linux";
    in {
      nixosConfigurations.my-host = nixpkgs.lib.nixosSystem {
        inherit system;
        modules = [
          ({ pkgs, ... }: {
            environment.systemPackages = [
              nix-coreblow.packages.${system}.default
            ];
          })
        ];
      };
    };
}
```

## Declarative Nix Guardrails (`nix-mode`)

When CoreBlow detects declarative Nix configuration management (`src/config/nix-mode-write-guard.ts`), runtime config mutations safeguard declarative declarations instead of silently drifting from your flake state. Put mutable runtime secrets inside environment variables (`SecretRef` `source: "env"`) or `/etc/secrets/` (`source: "file"`).

## Development Shell

```bash
nix develop github:coreblow/nix-coreblow
```

## Related Guides

- [Ecosystem & Satellite Fleet](/developer-guide/fleet-and-satellites) — How `nix-coreblow` and `homebrew-tap` stay version-synced
- [Upgrading & Rollbacks](/getting-started/upgrading-and-rollbacks)
