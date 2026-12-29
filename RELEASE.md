# Quantum Ruler 0.2.0

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Read the illustrated brief](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/quantum-ruler.pdf) · [Browse the download files](https://github.com/nazeeh111/quantum-ruler/tree/gh-pages/v0.2.0)

## What changed

* **[Diamond](https://nazeeh111.github.io/quantum-ruler/#diamond).** Match a seven-qubit preparation to 108 measured carbon-pair frequencies. Under stated limits the five carbon sites require three dimensions. A complete search shows what happens when each reading is dropped in turn. In the wider rounding case, only dropping the 9–12 entry permits a plane. [Test an independent repeat](https://nazeeh111.github.io/quantum-ruler/#repeat) or [inspect the joint assumptions](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/network.md).
* **[DIMPY](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/limits.md).** An explicit Gibbs state with separable legs satisfies both selected peak constraints. It predicts additional signal. The full independent-chain question stays open. The 167-rung statement remains conditional on the fitted equilibrium ladder.
* **[Measurement limits](https://nazeeh111.github.io/quantum-ruler/#swaps).** Two constructed eight-spin Hamiltonians have identical spin spectra and different exact thresholds for entanglement between legs. A fourth-order measurement distinguishes them. [Proof and field conditions](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/rungs.md)
* **[Sr₂CuO₃](https://nazeeh111.github.io/quantum-ruler/#sr2cuo3).** A normalized spin signal can constrain the size of entangled groups even when some orbital sites carry no spin. Explore the directional and missing-intensity assumptions at two temperatures.
* **[Spatial probe search](https://nazeeh111.github.io/quantum-ruler/#probe).** Test positions, span, consecutive runs and specified anchors against finite-window weights. The worked controls include a state with separable pairs and a thermal ring with missing signal.
* **Verifier correction.** Version 0.1.0 could accept JSON null in place of a count, parity or alternating-grid report by starting a new analysis. This release rejects it before any search. The original eight scientific reports pass the corrected verifier. The old downloads are preserved.

## Download and verify

Each link points to a versioned file in this project's public download branch. Save the offline HTML before opening it. To verify all four artifacts, save the five files in one folder and run `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS` there.

* [Quantum-Ruler.html](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.2.0/Quantum-Ruler.html) contains eight material studies, five measurement calculators and four guide and demonstration views. It runs offline.
* [quantum-ruler.pdf](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.2.0/quantum-ruler.pdf) explains the results and proposed measurements in 20 illustrated pages.
* [quantum-ruler-0.2.0.zip](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.2.0/quantum-ruler-0.2.0.zip) contains the versioned source, proofs, tests and replay. The two upstream copper nitrate files are fetched separately. Use this named archive for the checksum comparison.
* [quantum_ruler-0.2.0-py3-none-any.whl](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.2.0/quantum_ruler-0.2.0-py3-none-any.whl) installs the command line on Python 3.10 or later with NumPy.
* [SHA256SUMS](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.2.0/SHA256SUMS) contains the four digests.

This release presents open derivations, reanalyses of published measurements and proposed experiments. It has not undergone external peer review. No new event-level measurement or experimental confidence region is claimed. The geometry and overlap assumptions must hold simultaneously for the combined diamond conclusion.

[Reproduce the results](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/reproduce.md) · [Experimental sources](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/evidence.md) · [Checks and limitations](https://github.com/nazeeh111/quantum-ruler/blob/v0.2.0/docs/checks.md)
