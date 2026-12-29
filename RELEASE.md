# Quantum Ruler 0.3.0

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Read the illustrated brief](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/quantum-ruler.pdf) · [Browse the download files](https://github.com/nazeeh111/quantum-ruler/tree/gh-pages/v0.3.0)

## New results and tests

* **[An archived photon record](https://nazeeh111.github.io/quantum-ruler/#echo).** Reconstruct 174,549 photons in a room-temperature diamond experiment. A separable mixture and a maximally entangled pair predict identical ideal single-axis signals. Both fit the count bands. [Check the data and the ambiguity](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/echo.md).
* **[Which spins must be together?](https://nazeeh111.github.io/quantum-ruler/#tags)** A proposed five-setting measurement addresses a named nucleus. A randomized extension can test many tagged sites in one entangled factor. The [derivation and counterexample](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/tags.md) spell out leakage and pulse errors.
* **[Two dimers](https://nazeeh111.github.io/quantum-ruler/#bridges).** Three conditional copper nitrate models predict genuine four-spin entanglement at 0.30 K and separability across dimers at 7 K. The measured bond fits alone leave the question open. A separate magnetic work test finds a conflict with the narrow profile under stated transfer hypotheses. [See both tests](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/bridges.md).
* **[A sharp two-correlation test](https://nazeeh111.github.io/quantum-ruler/#quartet).** Compute the minimum genuine four-spin weight and check physical feasibility. The proof gives states attaining the bound in the low-triplet region.
* **[DIMPY field sweeps](https://nazeeh111.github.io/quantum-ruler/#sweep).** Test different magnetic fields from one trace, with a separate treatment of time order, heat and imperfect calibration. The available summaries do not settle the independent-leg question. The 167-rung result remains conditional on the equilibrium ladder.

## Download and verify

Each link points to a versioned file in this project's public download branch. Save the offline HTML before opening it. To verify all four artifacts, save the five files in one folder and run `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS` there.

* [Quantum-Ruler.html](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.3.0/Quantum-Ruler.html) includes 22 views covering eight materials, seven measurement calculators and the guide and controls. It runs offline.
* [quantum-ruler.pdf](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.3.0/quantum-ruler.pdf) explains the results and proposed measurements in 27 illustrated pages.
* [quantum-ruler-0.3.0.zip](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.3.0/quantum-ruler-0.3.0.zip) contains the versioned source, proofs, tests and replay. The detector file and two upstream copper nitrate tables are fetched separately. Use this named archive for the checksum comparison.
* [quantum_ruler-0.3.0-py3-none-any.whl](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.3.0/quantum_ruler-0.3.0-py3-none-any.whl) installs the command line on Python 3.10 or later with NumPy.
* [SHA256SUMS](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.3.0/SHA256SUMS) contains the four digests.

This release presents open derivations, reanalyses of published measurements and proposed experiments. It has not undergone external peer review. The retrospective count analysis has no post-selection confidence guarantee. The geometry and overlap assumptions must hold simultaneously for the combined diamond conclusion.

[Reproduce the results](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/reproduce.md) · [Experimental sources](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/evidence.md) · [Checks and limitations](https://github.com/nazeeh111/quantum-ruler/blob/v0.3.0/docs/checks.md)
