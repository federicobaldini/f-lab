# pdfTeX for the browser

Third-party files that let the *Book* page typeset a PDF without a server. They are **not** covered by the MIT licence of f-lab.

| File | What it is |
| --- | --- |
| `pdflatex.js`, `pdflatex.wasm` | pdfTeX 1.40.29 (TeX Live 2026), compiled to WebAssembly with Emscripten |
| `texmf.pack` | the LaTeX format, macros and fonts that the book needs, as one compressed file |
| `files.txt` | the list of the files in `texmf.pack` |
| `LICENSE.TL`, `NOTICE` | licence notices that came with the engine |
| `pdflatex.d.ts`, `coverage.tex` | written for f-lab (MIT): the types of the engine, and the document used to choose the files |

## Origin

The engine, the format and most of the macros come from release [`v0.2.3-alpha` of `sokolmarek/texlive-wasm`](https://github.com/sokolmarek/texlive-wasm/releases/tag/v0.2.3-alpha), unmodified. SHA-256 of the archives:

```text
3bd23081c00dfa4770b71887947cfad16dc57cec4758b69ed30bd3cc5bab06dd  pdflatex-emscripten.tar.gz
b4f1236b97eee201ea1a60df4fb6213d188c6bfa8783465ccc84403b3cb54c64  texmf-core-pdflatex.tar.gz
63e16703bd22bcce04266ba4bd28cac02807659f0ad2382e01dcecd684c764f5  texmf.tar.gz
```

Files that those archives lack (mainly the newpx, newtx, TeX Gyre and Source Sans Pro fonts) come from TeX Live 2022.

## Licences and source code

- **Engine**: pdfTeX is distributed under the GNU GPL, version 2 or later; its libraries have their own terms (`LICENSE.TL`). The build scripts and patches are in `engine/` of [the repository above](https://github.com/sokolmarek/texlive-wasm/tree/v0.2.3-alpha/engine), and the sources are those of [TeX Live](https://github.com/TeX-Live/texlive-source), branch `branch2026`, commit `fb61589266`.
- **Macros and fonts**: each package keeps its own licence. According to the TeX Live database most are under the LaTeX Project Public License. The exceptions include txfonts and fontname (GPL), Source Sans Pro and part of newpx (SIL OFL), TeX Gyre (GUST Font License), kpathsea (LGPL 2.1) and enumitem (MIT). `files.txt` gives the original path of every file, and [CTAN](https://ctan.org) has the sources and licence of every package.

## Changing the files

The packed files are the only ones the browser has. When `src/book/preamble.tex` or the content needs a new package or font, the build on the *Book* page fails with a "not found" error, while `npm run book`, which uses the LaTeX on your computer, may still work. To add files:

1. Add their paths to `files.txt`, relative to the `texmf` folder. To find them, compile the preamble followed by `coverage.tex`, or the book itself, with `pdflatex -recorder`, and read the `.fls` file.
2. Extract the two `texmf` archives above and run

   ```bash
   node scripts/pack-tex.mjs <texmf-core>/texmf <texmf>/texmf "$(kpsewhich -var-value TEXMFDIST)"
   ```

   Each file is taken from the first folder that has it. The font map is reduced to the packed fonts.
3. Build the whole library on the *Book* page.
