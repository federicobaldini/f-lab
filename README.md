# f-lab

Rigorous, visual and interactive explanations of mathematics, physics, chemistry, biology and engineering, ordered by their prerequisites.

```bash
nvm use            # Node ≥ 22.12 (see .nvmrc)
npm install
npm run dev        # builds the Rust/WASM crates on first run (needs cargo + wasm-pack)
npm run check      # types, tests (TS + Rust), production build
```

- Content lives in `content/<domain>/<subject>/<topic>/`. See [docs/module-authoring.md](docs/module-authoring.md).
- Architecture: [docs/architecture.md](docs/architecture.md).
- Working with Claude: [CLAUDE.md](CLAUDE.md); `/new-module <id>` implements a module.

Requirements for the WASM part: Rust with the `wasm32-unknown-unknown` target and `wasm-pack`.
