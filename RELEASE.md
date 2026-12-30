# Quantum Ruler 0.5.0

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Read the illustrated brief](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/quantum-ruler.pdf) · [Browse the download files](https://github.com/nazeeh111/quantum-ruler/tree/gh-pages/v0.5.0)

## Which pairs in a square must be stronger?

* **[The germanium square](https://nazeeh111.github.io/quantum-ruler/#germanium)**. Two joint readouts bound the entanglement of every side and both unmeasured diagonals. For one common input and a total error of at most 0.03 per published mean, each side has concurrence at least 0.26 and neither diagonal can exceed 0.21401. [One state attains all six worst cases](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/order.md).
* **[A separate question about four spins](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/valence.md)**. Joint probability floors of 0.76 and 0.64 require at least 60% genuine four-site weight in every pure ensemble. At least 8.76% requires both matching cuts to have full Schmidt rank and the diagonal cut to have rank at least three. Two different split preparations can mimic the published means. A bound on the difference between settings changes what we can infer.
* **[A proposed reversal](https://nazeeh111.github.io/quantum-ruler/#shots)**. A separate later diagonal measurement could reverse the ranking of every side versus every diagonal. The [three-batch design](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/shots.md) minimizes the trial count for the stated sufficient inequalities, giving 20,418 trials at 1% false-claim risk and 5% miss risk under the design assumptions. Calibration runs are extra.
* **[Pairs around a ring](https://nazeeh111.github.io/quantum-ruler/#cycle)**. For any even single cycle and any common finite site dimension, the [two-covering theorem](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/cover.md) gives the sharp minimum weight that must join all sites. The software checks a lower-bound witness against an explicit attaining construction or bracket. The longer rings are designs.

The germanium application uses the [printed means of Wang et al.](https://arxiv.org/html/2208.11505), with an explicit assignment caveat for the vertical indices. The required simultaneous error limits and common-input transfer are hypotheses. No raw germanium shots were analyzed and the proposed diagonal test has not been run. The direct DIMPY leg test remains open. Its [167-rung conclusion](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/geometry.md) requires a fitted equilibrium model. This edition also names the two unresolved example files explicitly on the last page of the brief.


## Download and verify

Each link points to a versioned file in this project's public download branch. Save the offline HTML before opening it. To verify all four artifacts, save the five files in one folder and run `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS` there.

* [Quantum-Ruler.html](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.5.0/Quantum-Ruler.html) includes 31 views covering nine materials, twelve measurement calculators and the guide and controls. It runs offline.
* [quantum-ruler.pdf](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.5.0/quantum-ruler.pdf) explains the results and proposed measurements in 36 illustrated pages.
* [quantum-ruler-0.5.0.zip](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.5.0/quantum-ruler-0.5.0.zip) contains the versioned source, proofs, tests and replay. The detector file and two upstream copper nitrate tables are fetched separately. Use this named archive for the checksum comparison.
* [quantum_ruler-0.5.0-py3-none-any.whl](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.5.0/quantum_ruler-0.5.0-py3-none-any.whl) installs the command line on Python 3.10 or later with NumPy.
* [SHA256SUMS](https://raw.githubusercontent.com/nazeeh111/quantum-ruler/gh-pages/v0.5.0/SHA256SUMS) contains the four digests.

This release presents open derivations, reanalyses of published measurements and proposed experiments. It has not undergone external peer review. The retrospective count analysis has no post-selection confidence guarantee. The geometry and overlap assumptions must hold simultaneously for the combined diamond conclusion.

[Reproduce the results](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/reproduce.md) · [Experimental sources](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/evidence.md) · [Checks and limitations](https://github.com/nazeeh111/quantum-ruler/blob/v0.5.0/docs/checks.md)
