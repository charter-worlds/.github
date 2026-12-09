# Charter Worlds

**Design rooms and towns you can walk through — built open-source world-model first, ready for real-time AI RPGs.**

Charter Worlds is an open-source authoring studio and runtime for building walkable first-person rooms, streets, buildings, and towns. Instead of fighting generative world models to fake 4K photorealism, Charter Worlds leans into stylized art direction (oil impasto, ink & woodcut, storybook gouache, weathered fresco, charcoal noir) paired with crisp deterministic HUD plaques and local physical Foley audio — so open-weight models feel intentional today and scale effortlessly toward free real-time execution tomorrow.

## How It Works

| Layer | Role |
| --- | --- |
| **Room & Town Studio** | Local-first 2D schematic town graph, room/district/building/exit/rule inspector, live prompt linter, `<= 44 KB` 16:9 room anchors, and non-destructive `world-forge` import. |
| **Open-Source World Models First** | Unified binary WebSocket stage (`0x01` JPEG + `0x02` PCM + JSON controls) built for Apache-2.0 open-weight models (`Zing-0.5`, `ABot-World-0.5 Iris-5B`) over Colab SSH tunnels or local GPUs, plus `bakedSplat` (`.spz` / `.ply`) support for 60–120 FPS 3D Gaussian Splat rooms. |
| **Premium Cloud Option** | Optional opt-in `genie-4` (Gemini Interactions API `v1beta`) backend behind the exact same stage relay with `Live Burst + Still-Frame Freeze ($0/s)`, hard spend caps, and WS crash rescue. |
| **Real-Time RPG Seam** | Clean two-file split (`content-pack.json` + `stage.neural.json`) aligned 1:1 with `@ai-rpg-engine/sidecar` (`RoomNode.id === Zone.id`) so authored spaces graduate directly into deterministic playable RPGs. |

## Repositories

| Repository | What it is | Status |
| --- | --- | --- |
| [`charter-worlds`](https://github.com/charter-worlds/charter-worlds) | Walkable neural room & town authoring studio, unified binary WS stage relay, and Colab open-source eval harness | Private, active build |
| [`hesperia`](https://github.com/charter-worlds/hesperia) | Hesperia — sci-fi frontier setting | Private, in progress |
| [`tallow-fen`](https://github.com/charter-worlds/tallow-fen) | Tallow Fen — dark atmospheric setting | Private, in progress |

## License & Status

- **Studio & Tooling Code:** MIT.
- **Open-Weight Target Backends:** Apache-2.0 (`Zing-0.5`, `ABot-World-0.5 Iris-5B`); non-commercial weights are benchmark-only and never required to ship commercial games.
- **Pre-Release Notice:** This organization is private while Charter Worlds is under active development.
