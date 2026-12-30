# Quantum Ruler 0.4.1

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Read the illustrated brief](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/quantum-ruler.pdf) · [Browse the download files](https://github.com/nazeeh111/quantum-ruler/tree/gh-pages/v0.4.1)

## Correction to the 0.4.0 offline atlas

The unique two-contact choice in the nitrogen view is **6 and 9**, in imaging labels. One paragraph in the archived 0.4.0 HTML displayed 1 and 2. The live atlas and this release correct that label and check the displayed names against the result of the ten-pair search. All numerical reports, measurement inputs and proofs are unchanged. [Details](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/checks.md#correction-after-040).

## What the measurements resolve

* **[Six nuclei in a diamond](https://nazeeh111.github.io/quantum-ruler/#nuclei).** The wider error model admits 176 six-site placements from 113 measured couplings. Every one needs a slab at least 0.35445 nm thick. Combined with separate register overlap assumptions this constrains the genuinely entangled part of a seven-qubit preparation. A 110-pair test excludes a plane for the five carbons even with one arbitrary bad pair. [Read the proof](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/isotope.md).
* **[A test that could fail](https://nazeeh111.github.io/quantum-ruler/#nitrogen).** Withhold the nitrogen–9 reading. The other data exclude every ideal coupling from 1 through 3.60 Hz under the stated model. The printed center is 3.24 Hz. This puts a sharp lower limit on the extra allowance needed. Other proposed repeat outcomes can narrow 176 tuples to one.
* **[A known field pattern](https://nazeeh111.github.io/quantum-ruler/#gradient).** A five-qubit state with overlap at least 0.782 at exposure has an ideal sign-guessing advantage of over 1.22 percentage points against arbitrary independent probes at the proposed separation. [See the conditional forecast](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/gradient.md).
* **[A hidden field pattern](https://nazeeh111.github.io/quantum-ruler/#blind).** Reveal the pairing only after one exposure. The ideal ceiling on mixtures split across the four sites is 76.7500% rounded up, even with arbitrary joint measurement. A Dicke state can reach about 78.0242% with adaptive local measurements. The [positive and negative controls](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/blind.md) include a classical label that can conceal a separable reduced state.

The new sign scores and repeat intervals are prospective designs. No physical challenge has been run. The eight-material atlas retains the earlier register, detector and quantum magnet studies. The direct DIMPY test remains open. Its [167-rung conclusion](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/geometry.md) requires a fitted equilibrium model.

## Download and verify

Each link points to a versioned file in this project's public download branch. Save the offline HTML before opening it. To verify all four artifacts, save the five files in one folder and run `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS` there.

* [Quantum-Ruler.html](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.4.1/Quantum-Ruler.html) includes 26 views covering eight materials, nine measurement calculators and the guide and controls. It runs offline.
* [quantum-ruler.pdf](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.4.1/quantum-ruler.pdf) explains the results and proposed measurements in 31 illustrated pages.
* [quantum-ruler-0.4.1.zip](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.4.1/quantum-ruler-0.4.1.zip) contains the versioned source, proofs, tests and replay. The detector file and two upstream copper nitrate tables are fetched separately. Use this named archive for the checksum comparison.
* [quantum_ruler-0.4.1-py3-none-any.whl](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.4.1/quantum_ruler-0.4.1-py3-none-any.whl) installs the command line on Python 3.10 or later with NumPy.
* [SHA256SUMS](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.4.1/SHA256SUMS) contains the four digests.

This release presents open derivations, reanalyses of published measurements and proposed experiments. It has not undergone external peer review. The retrospective count analysis has no post-selection confidence guarantee. The geometry and overlap assumptions must hold simultaneously for the combined diamond conclusion.

[Reproduce the results](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/reproduce.md) · [Experimental sources](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/evidence.md) · [Checks and limitations](https://github.com/nazeeh111/quantum-ruler/blob/v0.4.1/docs/checks.md)
