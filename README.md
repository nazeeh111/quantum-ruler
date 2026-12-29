# Quantum Ruler

**Which spins must belong to the same quantum group, even if every unmeasured part of a spectrum works against the conclusion?**

Quantum Ruler is an open research instrument for spin-half magnets. Supply measurement intervals, detector response bounds and a proposed spatial restriction. It can exclude that restriction, leave it open or identify inconsistent inputs. A separate set of calculations predicts what particular equilibrium models require at measured temperatures and fields.

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Download the offline edition](https://github.com/nazeeh111/quantum-ruler/releases/tag/v0.1.0) · [Read the illustrated brief](docs/quantum-ruler.pdf) · [Inspect the evidence](docs/evidence.md) · [Reproduce the results](docs/reproduce.md)

## Can two independent quantum chains explain DIMPY?

Allow arbitrary entanglement inside each chain and arbitrary classical correlations between them.

**The published neutron summaries tested here leave that question open.** The [peak fit](examples/unknown.json) lacks a lower bound on absolute weight. For a relative test the published maps lack the matched response and missing-weight limits. A [specific experiment](docs/experiments.md) could close the gap.

**The equilibrium model makes a strong prediction.** At 70 mK and zero field, throughout the stated two-exchange box, every pure product decomposition must assign positive weight to a factor containing both legs of at least **167 consecutive rungs**. That is 334 spins and a nominal end-to-end span of 124.57 nm. At least 60.29% of 64-rung windows share one factor on average. An illustrative allowance for extra interactions reduces the 167-rung guarantee to 24.

The position and partition can vary between components. This result bounds the spatial support of a global factor. It does not establish entanglement between two specified endpoints or entanglement of the whole reduced rectangle. See [the theorem](docs/geometry.md), [thermal assumptions](docs/thermal.md) and [numerical proof](docs/numerics.md).

## Can entanglement survive when the rest of a magnet is discarded?

In BPCB, keep **just two neighboring rungs**. Both the uniform isotropic model and a second fit with opposite leg twists require genuine four-spin entanglement at 0.35 K across 6–7 T, spanning the reported lower critical field. This excludes mixtures over all seven bipartitions of those four spins. The anisotropic prediction covers every common twist axis. Its margin at 7 T is only about 0.00284 K per spin.

This is a prediction to test. A static measurement can address the same question without assuming either Hamiltonian. [Four-spin observable](docs/plaquettes.md) · [Anisotropy proof](docs/twists.md)

## The atlas

| Material | What is being tested | Evidence in this release |
|---|---|---|
| [DIMPY](docs/geometry.md) | Independent legs, minimum rectangles and [missing first moment](docs/pole.md) | Exchange fits and peak summaries. Direct leg test open |
| [BPCB](docs/plaquettes.md) | Four-spin reduced states and rung concurrence across a field sweep | Conditional models at experimental settings and a separate 17 T extrapolation |
| [KYbSe₂](docs/directions.md) | Whether each group fits inside a small triangular patch | Reported peak at three temperatures with directional sensitivity |
| [KCuF₃](docs/evidence.md) | Group size and diameter from a neutron peak | Corrected reported Fisher density with normalization sensitivity |
| [Copper nitrate](docs/matching.md) | Fraction of entangled dimers and attainable Bell-pair rate | Two replayed data tables and a fit with explicit error assumptions |
| [CFTD](docs/plane.md) | Whether arbitrarily long nonbranching groups suffice | Conditional exchange models at 1.5, 1.9 and 8 K |

The [source ledger](docs/evidence.md) distinguishes measurements, reported summaries, assumed error caps and model calculations. This release makes no claim of a new specimen-level discovery from raw facility data. A falling lower bound alone cannot establish loss of entanglement.

## Run the instrument

Open [atlas/index.html](atlas/index.html) from the source directory in a modern browser or use the single-file download. It includes four local calculators for channel contrast, bond averages, Fisher density and four-spin marginals. They work offline. Source links require an internet connection.

From a checkout with Python 3.10 or later, no installation is needed for the following examples.

```sh
python -m quantum_ruler analyze examples/unknown.json
python -m quantum_ruler verify examples/unknown.json reports/unknown.json
python -m quantum_ruler dimpy --temperature 0.07
python -m quantum_ruler dimpy --temperature 0.07 --dm 0.026 --other 0.0045
python -m quantum_ruler plaquette --upper=-4.85
python -m quantum_ruler fisher --lower 3.20 --response trace --triangle
```

For the full calculation, including field comparisons and numerical reconstructions, install the package with NumPy. From the source directory run

```sh
python -m pip install .
quantum-ruler bpcb --temperature 0.35 --fields 6 6.25 6.5 6.75 7
quantum-ruler twists --field 6.75 --other 0.04
python -m tools.fetch_archive
python -m tools.replay
python -m unittest discover -v
```

To rebuild the finite comparisons, use `python -m tools.verify all` with a C++17 compiler supporting 128-bit integers. The largest job checks 601,080,390 spin configurations by 4,714,154 symmetry classes. [Detailed instructions and expected outputs](docs/reproduce.md).

## Try to fool the detector

The [static positive control](docs/static.md) is a constructed 16-rung state in which **every cross-leg pair marginal is separable**. The neutron-weighted statistic still excludes independent legs. The [interference control](docs/interference.md) is fully separable and can fool a naive geometric leakage correction. The default calculation leaves it unresolved.

```sh
python -m quantum_ruler analyze examples/static.json
python -m quantum_ruler verify examples/static.json reports/static.json
python -m quantum_ruler analyze examples/interference.json
```

For new measurements choose the [spectrum contract](docs/spectroscopy.md), [Poisson count and relative channel examples](docs/experiments.md) or [alternating momentum grids](docs/grids.md). The solver returns rational witnesses that can be checked without rerunning the optimization. Physical identification of the signal and coverage of the uncertainty bounds remain experimental responsibilities.

## Status and reuse

Version 0.1.0 is an AI-assisted research release. The arguments are public for independent scrutiny. They have not undergone external peer review. [Checks and limitations](docs/checks.md) · [How to add a material](CONTRIBUTING.md) · [Citation](CITATION.cff).

The project code and original notes use the [MIT license](LICENSE). Public Sans has its own [font terms](atlas/fonts/LICENSE.md). The two upstream data files are downloaded separately and remain subject to their original terms. Please cite the experimental papers and data providers for any material result.
