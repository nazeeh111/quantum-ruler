# Quantum Ruler 0.1.0

An open instrument for testing how quantum entanglement must be arranged in spin-half magnets. This first research release includes a six-material atlas, an illustrated research brief, measurement tools, mathematical arguments, controls and executable numerical comparisons.

**Verification correction.** Use the [current verifier](https://github.com/nazeeh111/quantum-ruler) when checking reports. The 0.1.0 CLI can accept a JSON null report for count, parity and alternating-grid inputs because it reruns the computation. All eight published reports contain evidence and pass the corrected verifier with optimization disabled. The archived files are preserved unchanged.

## Start here

[Open the interactive atlas](https://nazeeh111.github.io/quantum-ruler/) · [Browse the five files on GitHub](https://github.com/nazeeh111/quantum-ruler/tree/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0)

The downloads live on the repository’s public documentation branch. The original download link in the tagged README is superseded by the links below. Use Save Link As for the offline HTML if your browser displays the source.

* **[Quantum-Ruler.html](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0/Quantum-Ruler.html)** opens offline. Explore the materials and change the temperature, calibration, field and measurement assumptions.
* **[quantum-ruler.pdf](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0/quantum-ruler.pdf)** explains the main results and the proposed DIMPY experiment in twelve pages.
* **[quantum-ruler-0.1.0.zip](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0/quantum-ruler-0.1.0.zip)** contains source, proofs, examples, tests and the measurement replay. The two upstream data files are fetched separately.
* **[quantum_ruler-0.1.0-py3-none-any.whl](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0/quantum_ruler-0.1.0-py3-none-any.whl)** installs the command line on Python 3.10 or later with NumPy.
* **[SHA256SUMS](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/6768ed07f8db2c2f2ef5ad04886dfe7bb52772f1/v0.1.0/SHA256SUMS)** lists the four file digests.

[Reproduce the release](https://github.com/nazeeh111/quantum-ruler/blob/v0.1.0/docs/reproduce.md) · [Evidence and experimental sources](https://github.com/nazeeh111/quantum-ruler/blob/v0.1.0/docs/evidence.md) · [Checks and limitations](https://github.com/nazeeh111/quantum-ruler/blob/v0.1.0/docs/checks.md)

## Research status

The published DIMPY summaries tested here leave independent quantum chains connected by classical correlations as an open question. The equilibrium model at 70 mK requires a global factor containing at least 167 consecutive complete rungs under the stated assumptions. The BPCB calculations predict genuine entanglement of the four spins on neighboring rungs across 6–7 T at 0.35 K under two fitted models.

Both are conditional predictions. This release includes a replay of processed copper nitrate measurements and sensitivity analyses of published results. It makes no claim of a new direct discovery from facility event data. The work is AI-assisted and has not undergone external peer review.
