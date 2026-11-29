# Style guide

How f-lab modules are written. [module-authoring.md](module-authoring.md) covers *mechanics* (files, figures, checks). This guide covers *voice, rigour and structure*, first for all disciplines and then for each domain. The reference modules are in `content/math/complex-analysis/`. When this guide and those modules disagree, the guide wins, so fix the module.

The reader is a serious student or researcher. They want the idea that makes the subject click, then a proof or derivation they can check. Write for that reader in English, at university or research level.

## 1. Voice

- **Open with the idea, not a summary.** The first paragraph says what changes in the reader's understanding, in bold, and then what the module does. Compare: *"…multiplication by a complex number is a similarity of the plane"* (good) with *"In this module we will study complex numbers"* (bad).
- **Precise, plain, short.** Define every symbol before it is used. Make quantifiers explicit ("for all sufficiently small $r>0$"). Prefer the active voice. No filler ("it is important to note that", "clearly", "simply") and no hype.
- **One bolded idea per section** at most. Use italics for contrasting a single word (*linear* vs. *rotation-scaling*).
- **Be honest about scope.** Say what is proved, what is stated without proof (and where to find the proof), and what is deferred to which module: "proved in the Laurent-series module", "we use this without proof; see [verified reference]".
- **Name the topology, physics or mechanism behind a phenomenon.** If a surprise recurs ("topology appears here for the second time"), say so. These threads are what make a sequence of modules feel like one subject.

## 2. The arc of a module

Every module follows this arc, though sections may merge. Subject overview modules are the one exception (no proofs, optional exercises); see [module-authoring.md](module-authoring.md) §1.

1. **Intuition**: the picture to keep in mind, often in an `::: intuition` box or as the opening of a section.
2. **Figure**: the reader *sees* the phenomenon before reading the formal statement.
3. **Formal statement**: definition, theorem, law or model, with exact hypotheses.
4. **Proof or derivation**, in full where it fits. Otherwise give the idea and a reference.
5. **Limits**: counterexamples for each hypothesis that cannot be dropped (mathematics), or the regime of validity and where the model fails (sciences).
6. **Connections**: one or two `::: remark` boxes linking to research-level material, labelled as such (for example the Beltrami coefficient → quasiconformal maps → Teichmüller theory).
7. **Exercises** with solutions.

Patterns from the reference modules that should be reused:

- **Foreshadowing.** An `::: intuition` box notices a phenomenon whose theory comes later, for example monodromy while dragging $w$ around $0$ in the roots figure.
- **"Things to try" lists** after a laboratory figure. Each item is one action plus the precise observation it confirms.
- **Numerical aside.** When a figure computes something, a short section explains why the computation can be trusted, with an error bound and a citation, and how the reader can see it fail.
- **Explicit-class propositions.** State the theorem for a class where everything is computable, so the figure can verify it exactly. The contour-integral lab, for instance, uses rational terms plus an entire part.

## 3. Rigour by kind of claim

| Claim | How it is supported | Box |
| --- | --- | --- |
| Mathematical statement | proof (or precise reference plus the idea) | `theorem`, `proposition`, `lemma`, `corollary` + `proof` |
| Fundamental physical law | experimental evidence, and a statement of its domain | `law` or `principle` + `experiment` |
| Model / approximation | explicit assumptions, derivation, regime of validity | `model` + `assumption` + `derivation` + `check` |
| Quantitative fact (a constant, a size, a rate) | a source and an order of magnitude | inline citation, or an `estimate` |
| Numerical result shown in a figure | a test in `model.test.ts` against an exact or independent value | prose + "numerical aside" |
| Empirical generalisation (biology, materials) | primary literature or reviews, and the known exceptions | `experiment` + `remark` |

**Never** present a model as a law, a correlation as a mechanism, or a numerical observation as a theorem.

## 4. Box reference

| Box | Numbered | Use for |
| --- | --- | --- |
| `definition` | yes | introducing a term precisely |
| `theorem`, `proposition`, `lemma`, `corollary` | yes | proved mathematical statements, by importance |
| `proof` | no | proofs (ends with ∎) |
| `law`, `principle` | yes | fundamental empirical laws and principles (Newton, Maxwell, the second law, Pauli, conservation of mass) |
| `model` | yes | an idealised description with stated assumptions (ideal gas, Hodgkin–Huxley, Euler–Bernoulli beam) |
| `assumption` | yes | one named, referenceable hypothesis of a model ("A2: small oscillations") |
| `derivation` | no | the physical counterpart of a proof: every step is mathematical or cites a law or assumption |
| `experiment` | yes | observational evidence: setup, observation, quantitative result, source |
| `check` | no | dimensional analysis, limiting cases, symmetry or conservation checks of a result |
| `estimate` | no | order-of-magnitude reasoning with explicit rounded inputs |
| `example` | yes | a worked instance |
| `exercise` + `solution` | yes / no | exercises (the solution is collapsible) |
| `remark` | no | asides, research connections, conventions |
| `intuition` | no | the mental picture; foreshadowing |

The syntax is `::: kind Optional name`, closed by `:::`. Every numbered box shares one counter per page.

## 5. Figures

- **One figure, one statement.** The caption says what to do and what to observe. The text points to the figure at the moment the statement is made.
- **The default state already shows the phenomenon**: zeros and poles in view, a pole inside the contour, a non-trivial angle.
- **Include presets for the counter-case**, such as a non-holomorphic function, a regime where the model breaks down, or a parameter at which a bifurcation occurs.
- **Readouts tie to equations.** Their labels are the same TeX symbols used in the text, and a readout that verifies a claim turns green or red.
- **Simulations must respect the invariants the text claims**, such as energy, mass, probability or detailed balance. These are checked in `model.test.ts`, with the integrator and tolerance stated in the caption or the numerical aside.

## 6. Exercises

Write 3–6 exercises in increasing difficulty: a direct computation → reading or predicting a figure → proving or deriving a small result → a connection to another module or to research. Every exercise has a complete, concise solution. Prefer exercises that the figures let the reader check.

## 7. Notation and units

Use the shared macros in `src/viz/tex-macros.ts`. Add a macro there instead of repeating long TeX.

- Sets and operators: `\R \C \Z \N \Q`, `\Re \Im \Arg \Log \Res`, `\d` (upright d), `\dbar`, `\eps`.
- Calculus: `\dv{f}{x}`, `\pdv{f}{x}`; vector calculus: `\grad`, `\divg`, `\curl`, `\lapl`.
- Vectors are bold, `\vb{v}`; unit vectors are `\uv{n}`. State the tensor notation (index or bold sans) at its first use in each module.
- Units: SI throughout, with a thin space between number and unit: `9.81\units{m\,s^{-2}}`. Non-SI units that are customary in a field (Å, eV, kcal/mol, M) are allowed. Give the SI conversion at first use.
- Constants: CODATA values, with as many digits as the argument needs.
- Significant figures reflect the precision of the data. Show uncertainties when the data have them.
- Imaginary unit: $i$. In electrical engineering modules use $j$, and say so at first use.

## 8. Domain-specific rules

### Mathematics

- Full proofs are the default. If a proof is omitted, cite where it is and give the idea in a sentence.
- For each key hypothesis, give a counterexample showing it is needed, or say that sharpness is open or unknown.
- State results at their natural generality (homology rather than convexity), but *prove* them in a version where the figure can show them.
- Where there is a computational side, include it: algorithms, convergence rates, and what the floating-point figure can and cannot show.

### Physics

- **State the model before the mathematics.** List the assumptions (`assumption` boxes: point masses, small angles, non-relativistic, ideal fluid, …) and name the dimensionless numbers that define the regime of validity: Reynolds, Knudsen, $v/c$, $\hbar\omega/k_BT$, …
- **Derive, don't decree.** A `derivation` starts from named laws and assumptions. Symmetries and conservation laws come first: Noether, the Lagrangian or Hamiltonian, then the equations of motion.
- **Check every result** in a `check` box: dimensions, limiting cases ($m\to0$, $T\to\infty$, small-angle limit), symmetries, and the known special cases it must reproduce.
- **Evidence.** Fundamental laws come with at least one `experiment` (setup, measured quantity, agreement, source).
- **Simulations:** use structure-preserving integrators where it matters (symplectic for Hamiltonian systems). Test conservation or bounded drift in `model.test.ts`.

### Chemistry

- **Name the level of theory and the approximations**: classical, semiclassical, quantum; Born–Oppenheimer, mean field, Hückel, ideal solution, transition-state theory. Say what each one neglects.
- **Separate thermodynamics from kinetics** (what is favoured vs. how fast), and equilibrium from steady state.
- **Use real data** (bond lengths, enthalpies, rate constants), cite the source (NIST, IUPAC, CRC, primary papers) and state its conditions (T, P, solvent).
- **Conservation checks.** Mass, charge and atom balance hold in every mechanism and simulation, and are tested in `model.test.ts`.
- Molecular graphics use CPK element colours. This is the one permitted exception to the token-only colour rule, because the colours carry meaning. Give a legend.

### Biology

- **Mechanism vs. correlation.** Say which one is established, and by what kind of evidence: genetic, biochemical, imaging or population data.
- **Level of organisation and organism.** State the scale (molecule → cell → tissue → organism → population) and the model organism. Say when a result generalises and when it does not.
- **Numbers.** Give orders of magnitude for sizes, copy numbers, rates and energies (an `estimate` box, or BioNumbers-style references), because they decide what is plausible.
- **Quantitative models** (kinetics, ODE networks, stochastic gene expression, population genetics) follow the physics rules: assumptions, regime and checks. Treat noise and variability as part of the phenomenon, not as error.
- **Language.** No teleology ("in order to", "wants to") unless it is shorthand for a selection argument that is spelled out. Cite primary literature or authoritative reviews, and mention known exceptions.

### Engineering

- **Chain of reasoning:** physical principle → idealised model (with assumptions) → design equations → numbers → verification. Each step is visible.
- **Trade-offs and constraints** are the point: show them with a figure (parameter sweeps, Pareto fronts, sensitivity analyses).
- **Margins and standards.** State safety factors and their rationale. Cite standards by name and clause only when certain.
- **Validation.** Compare analytic, numerical and (cited) experimental results, and say where each one fails.
- Use field conventions where they are standard (for example phasors with $j$, or sign conventions for stress and loads) and state them at first use.

## 9. Style checklist

In addition to the definition of done in [module-authoring.md](module-authoring.md):

- [ ] The opening paragraph states the key idea in bold, then what the module does.
- [ ] Every symbol is defined before use, and hypotheses and assumptions are explicit.
- [ ] Each claim is supported according to its kind (§3), with the right box (§4).
- [ ] Limits are shown: counterexamples (mathematics) or the regime of validity and failure modes (sciences).
- [ ] At least one `check` (sciences) or one sharpness example (mathematics).
- [ ] Each figure has one statement, a caption with what to do and what to see, and a counter-case preset where it makes sense.
- [ ] Numerical figures have a test, and a numerical aside if accuracy matters.
- [ ] Units, notation and constants follow §7. No invented citations.
- [ ] Exercises increase in difficulty and all have solutions.
