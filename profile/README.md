# Charter Worlds

**Local-first 3DGS & Living Worlds studio — bake commercial-safe Apache-2.0 rooms locally or on Colab, author walkable RPG worlds, publish a sub-27 KiB Web Player, and export Godot 4, Unity 6, UE5 & glTF packs.**

Charter Worlds (`v1.0.0`, MIT) is an open-source authoring studio and runtime for building walkable first-person 3D Gaussian Splatting (3DGS) rooms, streets, buildings, and Living Worlds. Bake Apache-2.0 rooms from video or photos locally or on Google Colab, populate scenes with floor-snapped 3D character standees, multi-state props, turn-based combat, peaceful parley, 5-slot equipment, NPC cognition/memory, multi-stage quests, 4-tier sandboxed saves, and `-18 LUFS` offline-baked Kokoro voices — then publish a standalone HiDPI Web Player or export frozen `cw_schema_version: "1.0"` packs for major game engines.

- **[Try the Live 3DGS Showcase (The Chapel Threshold)](https://charter-worlds.github.io/charter-worlds/demo/)**
- **[Read the Starlight Handbook](https://charter-worlds.github.io/charter-worlds/handbook/)**
- **[Install from npm (`charter-worlds`)](https://www.npmjs.com/package/charter-worlds)**

## Core Architecture (`v1.0.0`)

| Layer | Role |
| --- | --- |
| **3DGS Baking & Streaming Ingest** | Local & Google Colab Apache-2.0 baking (`facebook/map-anything-apache`, optional BSD-3 `pycolmap` global bundle adjustment, `Brush v0.3.0`, single-room or `--batch`), plus `256 MiB` progressive-slab `.ply` streaming compaction into canonical `.spz` v3 and capture-aware `WalkGrid` collision. |
| **Local-First Living Worlds Studio** | `$0.00` loopback-only WCAG 2.1 AA authoring studio (`127.0.0.1:4310`) with floor-snapped 1/4/8-dir 3D standees, multi-state `prop-strip` props, turn-based encounters, peaceful parley, 5-slot equipment, NPC disposition/memory, quests, `-18 LUFS` voice baking (`bake-voices`), and 5-pass polynomial reachability auditing (`charter-worlds audit`). |
| **Standalone HiDPI Web Player** | Zero-React `26.39 KiB` (gz9) WebGL2 Player with strictly lazy standee and browser-pure RPG chunks, 4-tier sandboxed saves, Town Map fast-travel, Standard Gamepad controls, WebAudio Foley & ducking, and one-command GitHub Pages / itch.io `.zip` export. |
| **Multi-Engine Exports (`cw_schema_version: "1.0"`)** | Frozen co-registered splats, `room.collision.glb`, `world.cw.json`, sprites, voices, and zero-plugin trigger scripts for **Godot 4**, **Unity 6**, **Unreal Engine 5**, and **glTF 2.0** (`KHR_gaussian_splatting`, verified natively in Blender 5.3.0). |

## Repositories

| Repository | What it is | Status |
| --- | --- | --- |
| [`charter-worlds`](https://github.com/charter-worlds/charter-worlds) | Local-first 3DGS & Living Worlds studio, CLI baker, standalone Web Player, and Godot 4 / Unity 6 / UE5 / glTF exporter | Public · `v1.0.0` (MIT) |
| [`hesperia`](https://github.com/charter-worlds/hesperia) | Hesperia — sci-fi frontier setting | Setting workspace · In progress |
| [`tallow-fen`](https://github.com/charter-worlds/tallow-fen) | Tallow Fen — dark atmospheric setting | Setting workspace · In progress |

## License, Security & Trust

- **License:** MIT across studio, CLI, Web Player, and engine exporters (`13` strictly permissive runtime dependencies, offline CycloneDX SBOM, zero telemetry).
- **Commercial-Safe Baking & SPDX Gates:** `--commercial-only` / `--strip-nc` SPDX enforcement across bundles, Web Players, sprites, voices, and engine packs.
- **Security & Attestations:** OpenSSF Best Practices `#17933`, OSPS Baseline L1/L2, reproducible builds, Node 24 OIDC provenance, and [GitHub Private Vulnerability Reporting](https://github.com/charter-worlds/charter-worlds/security/advisories/new).
