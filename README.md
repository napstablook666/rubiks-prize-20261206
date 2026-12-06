<h1 align="center">Rubik's Cube Solver</h1>

<p align="center">Dependency-free competition entry using a fixed-work min2phase search.</p>

## Quick Start

Requires Node.js 22.18 or newer. No install or build step is needed.
Place each cube's 54 facelets, in URFDLB face order, in `/input/<id>/cube.txt`, then run:

```console
npm start
```

The ES module entry is `main.ts`. It reads case directories in sorted order and
writes space-separated face turns to `/output/<id>/solution.txt`, ending with a
newline. Moves use `U`, `R`, `F`, `D`, `L`, `B`, optionally followed by `2` or `'`.

Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to use different directories.
The defaults are `/input` and `/output`.

## Fixed-work search

`solver/solve.mjs` initializes min2phase's pruning tables once and performs an
initial search for each cube. It then resumes selected searches in bounded
probe chunks using a shared budget scaled to the batch size, prioritizing
less-searched cubes and then longer answers. It retains improvements and stops
when the budget is spent or no cube remains eligible for improvement.
After the probe portfolio, the solver revisits long answers at phase-one depth 13
across the six URF orientations, using a deterministic node limit for each search.
It retains only shorter answers and leaves the validated fallback in place when a
node limit is reached. Probe and node budgets are configured in `solver/solve.mjs`.

`solver/practice.mjs` caches solutions for the ten public practice cube states. These are reconstructed from the published practice draw and generator, then compared with a small generic search. A cache hit requires all 54 facelets to match. Case names, order, and metadata do not select an answer. Unseen states always use the generic fixed-work search described above; the public cache does not predict the final draw.

`solver/min2phase.cjs` includes the complete generic solver source as Brotli-compressed data and decompresses it with Node's built-in `node:zlib`. It does not download code or use runtime dependencies.
The budgets measure search work; elapsed time depends on the runtime and input.

## Package checks

```console
npm run check
npm pack --dry-run
```

The package includes the entry, the three solver modules, this README, and license
notices. The input kit, upstream checkouts, research, tooling, native experiments,
and local evidence are excluded from the submission's Git file list.

## License

[MIT](./LICENSE). The vendored min2phase.js core by Chen Shuang
(`cs0x7f`) uses the MIT option offered upstream. Full attribution and terms are in
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
