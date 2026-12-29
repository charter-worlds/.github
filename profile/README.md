# Charter Worlds

**Local-first 3DGS & Living Worlds studio — bake commercial-safe Apache-2.0 rooms locally or on Colab, author interactive worlds, publish a sub-27 KiB standalone Web Player, and export frozen `cw_schema_version: "1.0"` packs for Godot 4, Unity 6, Unreal Engine 5, and glTF / Blender 5.3.**

Charter Worlds is an open-source authoring studio and runtime for building walkable 3D Gaussian Splatting (3DGS) rooms, towns, and Living Worlds. Author scenes at 60 FPS in a `$0.00` local-first WCAG 2.1 AA studio, verify reachability and SPDX commercial provenance headlessly, publish directly to the web or itch.io, or export co-registered packs straight into major game engines.

## Explore

- **Live Demo:** [https://charter-worlds.github.io/charter-worlds/demo/](https://charter-worlds.github.io/charter-worlds/demo/) — Play *The Chapel Threshold* dual-360° 3DGS Living Showcase in WebGL2
- **Landing Page:** [https://charter-worlds.github.io/charter-worlds/](https://charter-worlds.github.io/charter-worlds/) — Overview, showcase, and quick-start guide
- **Starlight Handbook:** [https://charter-worlds.github.io/charter-worlds/handbook/](https://charter-worlds.github.io/charter-worlds/handbook/) — Studio & Play Mode, local/Colab baking, multi-engine export guides, CLI reference, and security trust matrix
- **npm Package:** [https://www.npmjs.com/package/charter-worlds](https://www.npmjs.com/package/charter-worlds) — Public `v1.0.0` release with Sigstore provenance (`npx charter-worlds init ./my-world --demo --living`)

## What Ships in v1.0.0

| Capability | Details |
| --- | --- |
| **Local & Colab Apache-2.0 3DGS Baking** | Bake commercial-safe 3DGS rooms from handheld video or photos locally (`facebook/map-anything-apache`, optional BSD-3 `pycolmap` global bundle adjustment, `Brush v0.3.0`, single-room or `--batch`) or on Google Colab (`bake --colab` via `@mcptoolshop/colab-compute`), or stream-import real-world `.spz` / `.ply` scans up to `256 MiB` with automatic `~14x` SH0 `.spz` v3 compaction and capture-aware `WalkGrid` collision. |
| **Living Worlds Authoring** | Level and grade rooms in a `$0.00` local-first WCAG 2.1 AA studio (`127.0.0.1:4310`), populate scenes with floor-snapped 1/4/8-dir 3D standees and multi-state `prop-strip` props (`import-sprite`), turn-based combat encounters, peaceful parley, 5-slot equipment loadouts, NPC disposition & witness memory, merchant bartering, multi-stage quests, `-18 LUFS` offline-baked Kokoro voices (`bake-voices`), 4-tier sandboxed saves, and 5-pass reachability + SPDX auditing (`charter-worlds audit`). |
| **Sub-27 KiB Standalone Web Player** | Zero-React HiDPI WebGL2 player (`26.39 KiB` gz9 core; strictly lazy standee and browser-pure RPG chunks) with `WalkGrid` wall + solid-NPC/prop containment, visited-room Town Map Fast-Travel, Standard Gamepad and mobile touch controls, WebAudio Foley ducking & stingers, WCAG 2.1 AA captions, and one-command export to GitHub Pages or itch.io `.zip`. |
| **Frozen `cw_schema_version: "1.0"` Engine Exports** | Export SH0-honest normalized splats (`.spz` v3, COLMAP `.ply`, or ratified `KHR_gaussian_splatting` `.splat.glb` verified in native Blender 5.3.0), co-registered `room.collision.glb`, `world.cw.json`, sprites, voices, and zero-plugin-dependency runtime triggers for **Godot 4**, **Unity 6**, **Unreal Engine 5 (UE5)**, and **glTF 2.0**. |

### Optional GPU Worker Add-On

For teams running live neural world-model experiments alongside baked 3DGS rooms, `charter-worlds` also includes an optional loopback WebSocket GPU worker (`ws://127.0.0.1:8090`) for local CUDA GPUs or Colab SSH tunnels (`Python >= 3.11`), inspectable from Studio via the topbar **Worker Probe** (`GET /api/worker/probe`). No GPU worker or cloud key is required to bake, author, play, or export worlds.

## Repositories

| Repository | What it is | Status |
| --- | --- | --- |
| [`charter-worlds`](https://github.com/charter-worlds/charter-worlds) | Local-first 3DGS & Living Worlds authoring studio, standalone Web Player, and Godot 4 / Unity 6 / UE5 / glTF exporter | Public — `v1.0.0` (MIT) |
| [`hesperia`](https://github.com/charter-worlds/hesperia) | Hesperia — upcoming sci-fi frontier setting | Private, upcoming setting |
| [`tallow-fen`](https://github.com/charter-worlds/tallow-fen) | Tallow Fen — upcoming dark atmospheric setting | Private, upcoming setting |

## License & Status

- **Studio, Player & Tooling Code:** MIT (`Copyright (c) 2026 MCP Tool Shop`).
- **Baking Pipeline & Showcase Assets:** Commercial-safe Apache-2.0 / MIT toolchain with `--commercial-only` SPDX license gates across bundles, Web Players, sprites, voices, and engine exports.
- **Security & Attestations:** [OpenSSF Best Practices `#17933`](https://www.bestpractices.dev/projects/17933), OSPS Baseline L1/L2, reproducible builds, Node 24 OIDC Trusted Publishing & Sigstore provenance, CycloneDX SBOM, and [GitHub Private Vulnerability Reporting](https://github.com/charter-worlds/charter-worlds/security/advisories/new).
- **Release Status:** `charter-worlds` `v1.0.0` is publicly available on GitHub and npm.
