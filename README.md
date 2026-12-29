# Quantum Ruler

**Which spins must share entanglement, and how far apart must they be?**

Quantum Ruler tests whether measurements can be explained by any mixture of smaller quantum groups. Each group can be arbitrarily entangled. Both the partition and the internal states can change between members of the mixture. Classical correlations are unlimited.

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Get the offline instrument](https://github.com/nazeeh111/quantum-ruler/releases/tag/v0.2.0) · [Read the illustrated brief](docs/quantum-ruler.pdf) · [Check the evidence](docs/evidence.md) · [Reproduce the results](docs/reproduce.md)

## Can the five carbons in one preparation lie in a plane?

In diamond, [Bradley et al.](https://arxiv.org/pdf/1905.02094) demonstrated genuine entanglement of seven qubits. Five are carbon nuclei. We match the spin labels to [a second experiment](https://arxiv.org/pdf/1905.02095) and search every placement allowed by 108 measured dipolar frequencies. No fitted position enters that search.

**Under the main error limits, the five carbon sites must span at least 1.6975 nm. Even the thinnest slab containing them must be at least 0.2809 nm thick.** The two minima are computed separately. With extra rounding allowance they fall to 1.5611 and 0.0609 nm. A separate overlap calculation gives a 13.8% lower bound on the weight of genuinely seven-qubit entangled vectors in every pure-state ensemble under the example fidelity limits.

The inference uses a diamond lattice, a point-dipole model and simultaneous error bounds on positions, state preparation and measurement. It concerns a prepared register in a solid. It does not establish that the five carbons by themselves remain entangled after the other two qubits are discarded. The error budgets are sensitivity assumptions, with no assigned confidence level.

**A repeatable prediction.** Remove any one reading under the main limits and coplanarity remains impossible. Under the wider limits only the deletion of pair 9–12 permits a plane. Every surviving plane predicts a dipolar magnitude below 0.82437674 Hz for this pair. The published mean is 2.52(6) Hz. An independent repeat with controlled systematics can test that gap.

[Rotate an allowed placement](https://nazeeh111.github.io/quantum-ruler/#diamond) · [Test a repeat](https://nazeeh111.github.io/quantum-ruler/#repeat) · [Study the geometry proof](docs/network.md) · [Inspect the state test](docs/register.md) · [See the actual placements](quantum_ruler/data/embedding.json)

## Can individual quantum chains explain DIMPY?

**Yes for the two selected uncalibrated peak constraints.** A rotationally invariant four-spin thermal state with separable legs satisfies them and predicts an additional weak line near 0.301 meV. Its other predictions have not been matched to the whole experiment. The available channel maps leave the full independent-leg question open. [Construct the alternative](docs/limits.md) or [test a proposed measurement](https://nazeeh111.github.io/quantum-ruler/#scans).

**The equilibrium model makes a stronger prediction.** At 70 mK and zero field, throughout the stated two-exchange box, every pure product decomposition assigns positive weight to a factor containing both legs of **167 consecutive rungs**. That is 334 spins and a nominal end-to-end span of 124.57 nm. At least 60.29% of 64-rung windows share one factor on average. An illustrative allowance for additional interactions reduces the 167-rung guarantee to 24.

The position can vary. This is a lower bound on the spatial support of a global factor. It does not establish entanglement between specified endpoints or entanglement of a reduced rectangle. [Shape theorem](docs/geometry.md) · [Thermal assumptions](docs/thermal.md) · [Numerical proof](docs/numerics.md)

**The experiment to do next.** Match the odd and even probes, bound interference and include elastic weight in the even budget. At 70 mK with a 0.25 meV true odd energy floor and unseen even weight capped at 20% of seen even weight, a corrected lower ratio strictly above 1.20001 excludes arbitrary independent legs. At 1.50 K a sufficient ratio is 2.14821, again with strict inequality. [Measurement plan](docs/experiments.md)

## When can even perfect spectra fail?

Two [eight-spin Hamiltonians](docs/rungs.md) have identical spin spectra in every polarization at every temperature and in every field shared within each rung. Even three-spin time correlations agree. Yet in zero field one becomes entangled across the legs at a higher temperature than the other. A product of four spin outcomes can distinguish the models.

[Move through the two thresholds](https://nazeeh111.github.io/quantum-ruler/#swaps) · [Inspect the spin matrices](tests/test_rungs.py) · [Explore other counterexamples](docs/limits.md)

A complementary [probe search](docs/probes.md) chooses weights to detect a specified spatial pattern. A separate exact checker verifies the result. In a constructed state with every pair separable, uniform magnitudes fall short and the optimized probe forces a three-site intersection spanning at least four lattice steps. [Compare the probes](https://nazeeh111.github.io/quantum-ruler/#probe)

## The atlas

| Material | Question | Evidence in this release |
|---|---|---|
| [DIMPY](docs/geometry.md) | Independent legs, minimum rectangles and [missing first moment](docs/pole.md) | Exchange fits and peak summaries. Full direct leg test open |
| [Diamond](docs/network.md) | Does one prepared group occupy three dimensions? | Measured qubit overlaps and 108 printed carbon pair frequencies, with explicit joint error assumptions |
| [Sr₂CuO₃](docs/occupancy.md) | How many orbital sites are required when charge fluctuates? | Reported X-ray thresholds at 35 and 220 K, with assumptions about spin response and missing weight |
| [BPCB](docs/plaquettes.md) | Do two neighboring rungs remain genuinely four-spin entangled after discarding the rest? | Two fitted models across 6–7 T at 0.35 K, including [opposite leg twists](docs/twists.md) |
| [KYbSe₂](docs/directions.md) | Can every group fit inside a small triangular patch? | Reported neutron peak at three temperatures with directional sensitivity |
| [KCuF₃](docs/evidence.md) | Group size and diameter from a neutron peak | Corrected reported Fisher density with normalization sensitivity |
| [Copper nitrate](docs/matching.md) | Fraction of entangled dimers and attainable Bell-pair rate | Two replayed data tables and a fit with explicit error assumptions |
| [CFTD](docs/plane.md) | Do arbitrarily long nonbranching groups suffice? | Conditional exchange models at 1.5, 1.9 and 8 K |

A falling lower bound alone cannot establish loss of entanglement. The [source ledger](docs/evidence.md) separates published measurements, assumptions, fitted models and simulations. No facility event data were reduced here.

## Run the instrument

Open [atlas/index.html](atlas/index.html) from a checkout or use the single-file download. Five calculators cover parity channels, bond averages, Fisher density, four-spin marginals and a repeat of a diamond resonance. The atlas runs offline. External sources require a connection.

From a checkout with Python 3.10 or later, these commands need no installation.

```sh
python3 -S -m quantum_ruler verify examples/unknown.json reports/unknown.json
python3 -S -m quantum_ruler twins
python3 -S -m quantum_ruler swaps
python3 -S -m quantum_ruler remeasure --lower 1.7972 --upper 3.2428
python3 -S -m quantum_ruler verify examples/window.json reports/window.json
python3 -S -m quantum_ruler moment --above 6 --response trace --retain .90 --tail .10
python3 -S -m quantum_ruler dimpy --temperature 0.07
```

For the full calculation use a clean environment with NumPy and a C++17 compiler supporting 128-bit integers.

```sh
python -m pip install .
python -m tools.fetch_archive
python -m tools.replay
python -m unittest discover -v
python -m tools.verify all
```

The most expensive spin comparison covers 601,080,390 central-sector states using 4,714,154 symmetry classes. The diamond calculation independently regenerates the placement and deletion records. [Detailed instructions](docs/reproduce.md)

## Bring a measurement

Choose a [spectrum](docs/spectroscopy.md), [count or channel contrast](docs/experiments.md), [grid comparison](docs/grids.md), [orbital intensity ratio](docs/occupancy.md) or [spatial probe](docs/probes.md). Each worked input has a matching report. Store the two together.

```sh
python3 -m quantum_ruler analyze examples/contrast.json > my-report.json
python3 -m quantum_ruler verify examples/contrast.json my-report.json
```

An exclusion rules out a specified class under the stated assumptions. An unresolved result leaves it open. An inconsistent input requires an audit. The verifier checks the certificate without optimizing. It cannot validate a physical calibration. The [interference example](docs/interference.md) shows how a fully separable state can fool a simpler reduction.

## Status and reuse

Version 0.2.0 is an AI-assisted research release for independent scrutiny. Its new derivations and conditional reanalyses have not undergone external peer review. No claim of priority is made. [Checks and limitations](docs/checks.md) · [Contribute a material](CONTRIBUTING.md) · [Citation](CITATION.cff)

Use the verifier in 0.2.0 or later. [A correction to the 0.1.0 verifier](docs/checks.md#correction-after-010) prevents an invalid null report from triggering a new optimization. The original scientific results are unchanged.

Code and original notes use the [MIT license](LICENSE). Public Sans has its own [terms](atlas/fonts/LICENSE.md). Upstream data and research papers remain subject to their original terms. Cite the experimental papers and data providers alongside the software.
