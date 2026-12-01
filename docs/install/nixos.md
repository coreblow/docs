---
title: NixOS Installation
description: Run or install CoreBlow declaratively using the official coreblow/nix-coreblow Nix Flake
---

# NixOS Installation

CoreBlow maintains an official Nix Flake repository at [`coreblow/nix-coreblow`](https://github.com/coreblow/nix-coreblow) (`flake.nix`), targeting `x86_64-linux`, `aarch64-linux`, `x86_64-darwin`, and `aarch64-darwin` on `Node.js 22`.

## Quick Run (Without Global Install)

```bash
nix run github:coreblow/nix-coreblow -- --version
nix run github:coreblow/nix-coreblow -- onboard
```

## Declarative NixOS / Home Manager Flake Input

Add `nix-coreblow` to your `flake.nix` inputs and include `inputs.nix-coreblow.packages.${pkgs.system}.default`:

```nix
{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    nix-coreblow.url = "github:coreblow/nix-coreblow";
  };

  outputs = { self, nixpkgs, nix-coreblow, ... }: {
    # Add nix-coreblow.packages.${system}.default to environment.systemPackages
    # or home.packages
  };
}
```

Enter a pinned development shell directly with:

```bash
nix develop github:coreblow/nix-coreblow
```

## Related Pages

- [Ecosystem & Satellite Fleet](/ecosystem-fleet) — Canonical distribution satellites (`nix-coreblow`, `homebrew-tap`)
- [Linux Installation](/install/linux) — Standard Linux setup options
