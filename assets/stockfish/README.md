# Stockfish 19 Lite single-threaded

The unmodified engine is Stockfish.js v19.0.2 by Nathan Rugg / Chess.com,
using Stockfish and its Lite neural network by Chris Bao.

- Engine JS + WASM: copied unchanged from the official stockfish npm 19.0.2 package / v19.0.2 release.
- License: [GNU GPL v3](../../licenses/STOCKFISH-GPL-3.0.txt).
- Corresponding source: [local source archive](stockfish-js-19.0.2-source.tar.gz).
- Identical upstream source and build instructions: https://github.com/nmrugg/stockfish.js/tree/v19.0.2
- Official release: https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2
- Lite neural network: https://tests.stockfishchess.org/nns?network_name=nn-61e7af4bb97d

To rebuild, extract the source archive, install Emscripten 6.0.9 as described
in the included README, and use `node build.js --single-threaded --lite` (see
`node build.js --help` for exact version-specific flags). The build scripts
retrieve the named neural network if it is not already present. All source,
license notices, and build scripts in the archive are preserved.

The page communicates with the unmodified engine via UCI messages in an
isolated Worker. It never silently falls back to the previous weak AI.

Game settings (Skill Level / think time):

| UI | Skill Level | Move time |
| --- | ---: | ---: |
| 입문 | 0 | 250 ms |
| 쉬움 | 3 | 600 ms |
| 보통 | 10 | 1200 ms |
| 어려움 | 20 | 2200 ms |

These are engine settings, not measured human Elo ratings. Move time excludes
initial download/compilation. Actual depth varies with the position and device.
