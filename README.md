# Quantum Ruler

**Which spins must share entanglement, and how far apart must they be?**

Quantum Ruler tests whether measurements can be explained by any mixture of smaller quantum groups. Each group can be arbitrarily entangled. Both the partition and the internal states can change between members of the mixture. Classical correlations are unlimited.

[Open the atlas](https://nazeeh111.github.io/quantum-ruler/) · [Get the offline instrument](https://github.com/nazeeh111/quantum-ruler/releases/tag/v0.5.0) · [Read the illustrated brief](docs/quantum-ruler.pdf) · [Check the evidence](docs/evidence.md) · [Reproduce the results](docs/reproduce.md)

## Can two measurements rank six pairs?

The [germanium square](https://nazeeh111.github.io/quantum-ruler/#germanium) has four spin qubits. On one set of copies, test whether **both horizontal pairs** read singlet. On another set, test both vertical pairs. [Wang et al.](https://arxiv.org/html/2208.11505) report mean probabilities 0.78 and 0.66 after a horizontal-start ramp. Neither test directly measures a diagonal.

Under a common-input assumption and a total error of at most 0.03 per mean, **every side pair must be more entangled than either diagonal**. The quantity is concurrence after discarding the two other spins.

| Original pair | Concurrence required |
|---|---:|
| Each horizontal | At least 0.50 |
| Each vertical | At least 0.26 |
| Each diagonal | At most 0.21401 |

The [upper bound](docs/order.md) accounts for arbitrary mixed inputs and independently oriented maximally entangled bond analyzers. A constructed state attains all six worst cases at once. The order holds up to a common debit just below 0.036854. Above the exact boundary the two lower floors alone allow a tie or a reversal.

The [readout analysis](docs/valence.md) treats the assignment of the vertical pair labels, sequential measurement and preparation drift explicitly. The simultaneous error cap is a sensitivity assumption. The printed means also admit two entirely split preparations when the input depends on the measurement. We did not reduce the original germanium shots.

Three related tests are available.

* [Change the pair order](https://nazeeh111.github.io/quantum-ruler/#order). A later diagonal coincidence floor strictly above 0.75 forces the opposite order on that later state. A [proposed run](docs/shots.md) needs 20,418 trials under the stated power prescription. [Try the count test](https://nazeeh111.github.io/quantum-ruler/#shots). No diagonal result is claimed.
* [Compare an output from each preparation](docs/valence.md#one-operational-change-that-needs-no-common-input). Even with different readout ensembles and ±0.05 on each mean, the horizontal-start program would supply at least 0.12 more concurrence than a separate exchange-pulse program after a specified random choice of edge and spin rotation. A [third matching](docs/routing.md) could test which orientations can supply entanglement.
* [Test the whole ring](docs/cover.md). Two complete pairings forming one alternating cycle give a sharp bound on the share of any pure ensemble that must join every site. On four spins, floors of 0.76 and 0.64 require **60% genuine four-spin weight**. The two-setting test also places a lower limit on the weight with high rank across several cuts simultaneously. [Explore 4 to 16 spins](https://nazeeh111.github.io/quantum-ruler/#cycle).

## What the nitrogen reveals in diamond

Take a seven-qubit preparation whose genuine entanglement was demonstrated by [Bradley et al.](https://doi.org/10.1103/PhysRevX.9.031045). Match its nuclei to [Abobeih et al.](https://doi.org/10.1038/s41586-019-1834-7) by measured precession frequencies. Under the wider error assumptions, **every placement allowed by 113 measured couplings puts the six nuclei in a slab at least 0.35445 nm thick, with diameter at least 1.56115 nm.** The search retains 176 possible tuples and a complete 28-nucleus assignment for each. No fitted position enters the search.

Two nitrogen contacts resolve an ambiguity left by the carbon-only calculation. Even if **any one of the 110 pair readings** in this smaller test is arbitrarily wrong, the five carbon sites cannot all lie in a plane. This result requires a calibrated lattice model. The numerical width and diameter above require the full error budget with no arbitrary deletion. The state inference additionally requires trusted identities and joint fidelity bounds.

[Rotate the thinnest placements](https://nazeeh111.github.io/quantum-ruler/#nuclei) · [Change the measured intervals](https://nazeeh111.github.io/quantum-ruler/#nitrogen) · [Check the proof](docs/isotope.md) · [Download the witnesses](quantum_ruler/data/isotope_proof.json)

**A way to falsify the geometry.** Remove the nitrogen–9 reading before searching. Five predicted bands lie below 0.987 Hz. The sixth starts above 3.61685 Hz. The published center is 3.24 Hz. A calibrated repeat putting the true ideal coupling wholly inside 1–3.60 Hz would contradict the remaining model. The original readings require over 0.253255 Hz of additive nitrogen allowance beyond the other stated terms.

## What one more measurement could settle

| Start here | What the evidence says | What would change the answer |
|---|---|---|
| [DIMPY](https://nazeeh111.github.io/quantum-ruler/#sweep) | Two peak constraints admit independent chains. The full direct test remains open. | A matched neutron contrast or the first moment of a calibrated magnetic pickup trace |
| [Copper nitrate](https://nazeeh111.github.io/quantum-ruler/#bridges) | Three conditional models predict genuine four-spin entanglement at 0.30 K and separability between dimers at 7 K. The published bond bands admit both a product of singlet dimers and a genuinely entangled average quartet. | Bound two local correlations together and check the polarized energy reference on one specimen |
| [Diamond at room temperature](https://nazeeh111.github.io/quantum-ruler/#echo) | A separable mixture and a maximally entangled pair give the same ideal readout and both fit an archived detector scan. | Add an orthogonal electron axis with a bound on where the phase pulse acts |

**Try to break a claim.** [Change the four-spin correlations](https://nazeeh111.github.io/quantum-ruler/#quartet) or [test a five-setting pulse sequence](https://nazeeh111.github.io/quantum-ruler/#tags). Every worked input and its matching report ship with the source.

## A four-site test with a hidden field pattern

Choose two spins to receive a positive phase and two a negative one. Draw both the pairing and the overall sign after preparing the probe. Announce the pairing only after one pulse. Even an arbitrary joint measurement cannot guess the sign above **76.7500%** on average if the four sites are split into two or more groups in every component. A four-spin Dicke state reaches about **78.0242%** at the proposed phase. The [sharp bounds and local readout](docs/blind.md) allow changing partitions and classical correlations.

These are theoretical scores for a new experiment with a trusted query. The sites C6, N, C1 and C3 give the smallest worst-case phase slope among 15 four-site choices under the wider geometry model. Their slab width is at least 0.24391 nm. A [separate sign test](docs/gradient.md) with the pairing known before preparation uses the five-qubit GHZ overlap reported for a different group. No sign scores have been measured here.

[Test a hypothetical score](https://nazeeh111.github.io/quantum-ruler/#blind) · [Adjust the phase](https://nazeeh111.github.io/quantum-ruler/#gradient) · [Inspect every readout branch](tests/test_blind.py)

## What the carbon-only readings establish

In diamond, [Bradley et al.](https://arxiv.org/pdf/1905.02094) demonstrated genuine entanglement of seven qubits. Five are carbon nuclei. We match the spin labels to [a second experiment](https://arxiv.org/pdf/1905.02095) and search every placement allowed by 108 measured dipolar frequencies. No fitted position enters that search.

**Under the main error limits, the five carbon sites must span at least 1.6975 nm. Even the thinnest slab containing them must be at least 0.2809 nm thick.** The two minima are computed separately. With extra rounding allowance they fall to 1.5611 and 0.0609 nm. A separate overlap calculation gives a 13.8% lower bound on the weight of genuinely seven-qubit entangled vectors in every pure-state ensemble under the example fidelity limits.

The inference uses a diamond lattice, a point-dipole model and simultaneous error bounds on positions, state preparation and measurement. It concerns a prepared register in a solid. It does not establish that the five carbons by themselves remain entangled after the other two qubits are discarded. The error budgets are sensitivity assumptions, with no assigned confidence level.

**A carbon-only prediction.** Remove any one reading under the main limits and coplanarity remains impossible. Under the wider limits only the deletion of pair 9–12 permits a plane. Every surviving plane predicts a dipolar magnitude below 0.82437674 Hz for this pair. The published mean is 2.52(6) Hz. An independent repeat with controlled systematics can test that gap.

[Rotate an allowed placement](https://nazeeh111.github.io/quantum-ruler/#diamond) · [Test a repeat](https://nazeeh111.github.io/quantum-ruler/#repeat) · [Study the geometry proof](docs/network.md) · [Inspect the state test](docs/register.md) · [See the actual placements](quantum_ruler/data/embedding.json)

## Can individual quantum chains explain DIMPY?

**Yes for the two selected uncalibrated peak constraints.** A rotationally invariant four-spin thermal state with separable legs satisfies them and predicts an additional weak line near 0.301 meV. Its other predictions have not been matched to the whole experiment. The available channel maps leave the full independent-leg question open. [Construct the alternative](docs/limits.md) or [test a proposed measurement](https://nazeeh111.github.io/quantum-ruler/#scans).

**The equilibrium model makes a stronger prediction.** At 70 mK and zero field, throughout the stated two-exchange box, every pure product decomposition assigns positive weight to a factor containing both legs of **167 consecutive rungs**. That is 334 spins and a nominal end-to-end span of 124.57 nm. At least 60.29% of 64-rung windows share one factor on average. An illustrative allowance for additional interactions reduces the 167-rung guarantee to 24.

The position can vary. This is a lower bound on the spatial support of a global factor. It does not establish entanglement between specified endpoints or entanglement of a reduced rectangle. [Shape theorem](docs/geometry.md) · [Thermal assumptions](docs/thermal.md) · [Numerical proof](docs/numerics.md)

**The experiment to do next.** Match the odd and even probes, bound interference and include elastic weight in the even budget. At 70 mK with a 0.25 meV true odd energy floor and unseen even weight capped at 20% of seen even weight, a corrected lower ratio strictly above 1.20001 excludes arbitrary independent legs. At 1.50 K a sufficient ratio is 2.14821, again with strict inequality. [Measurement plan](docs/experiments.md)

**A second route through magnetometry.** For a complete isotherm starting at zero polarization, divide the field-weighted pickup by the full pickup. The unknown pickup gain cancels. At 1.5 K a center strictly above 19.3221028 T suffices to rule out independent legs under the stated ideal exchange and resonance calibration bounds. The published pulse conditions do not supply this integral. Dynamic pulses require heat accounting and the chronological sequence of field crossings. [Proof and measurement contract](docs/sweep.md) · [False-positive control](examples/pulse.json)

## Four spins without an entangled pair between dimers

A [sharp local test](docs/quartet.md) gives the least genuine four-spin weight consistent with two spin correlations over a low-triplet range. It includes physicality checks, all seven cuts and explicit attaining states. In the [design example](examples/bridge.json), the minimum is exactly 1609/9750. Under spin rotation symmetry all four cross pairs are separable.

For [copper nitrate](docs/bridges.md), the three models force at least 3.61%, 3.76% and 10.65% genuine weight respectively at 0.30 K in the exchange-weighted mean quartet. At 7 K a separate expansion establishes separability across the cut between any two dimers. Neither result locates the temperature of the change. The network and exchange bounds need experimental validation.

A separate audit of a published 270 mK magnetization integral finds a discrepancy of at least 2.3777 microelectronvolts per spin with the narrow exchange profile, even after removing the paper’s polarized reference. This requires transfer of the magnetic work and Zeeman calibration between specimens. A discrepancy tests the assumptions and cannot supply entanglement evidence.

## What the photon counter can miss

The [room-temperature diamond replay](docs/echo.md) reads 174,549 photons and 2,699,997 line identifiers from the authors’ public detector file. Both candidate states predict the same curve at all phases, even with unlimited precision. This concerns one measurement family. It leaves the preparation and other gate measurements as independent sources of information.

A [phase-filter test](docs/tags.md) can require an electron and several named nuclei to belong to one factor, allowing unobserved spins in the decoder and unknown local rotation angles. The [long-schedule control](examples/long-echo.json) shows how a coherent pulse error can fake an exclusion if the wrong error budget is applied.

## When can even perfect spectra fail?

Two [eight-spin Hamiltonians](docs/rungs.md) have identical spin spectra in every polarization at every temperature and in every field shared within each rung. Even three-spin time correlations agree. Yet in zero field one becomes entangled across the legs at a higher temperature than the other. A product of four spin outcomes can distinguish the models.

[Move through the two thresholds](https://nazeeh111.github.io/quantum-ruler/#swaps) · [Inspect the spin matrices](tests/test_rungs.py) · [Explore other counterexamples](docs/limits.md)

A complementary [probe search](docs/probes.md) chooses weights to detect a specified spatial pattern. A separate exact checker verifies the result. In a constructed state with every pair separable, uniform magnitudes fall short and the optimized probe forces a three-site intersection spanning at least four lattice steps. [Compare the probes](https://nazeeh111.github.io/quantum-ruler/#probe)

## The atlas

| Material | Question | Evidence in this release |
|---|---|---|
| [DIMPY](docs/geometry.md) | Independent legs, minimum rectangles and [missing first moment](docs/pole.md) | Exchange fits and peak summaries. Full direct leg test open |
| [Germanium](docs/valence.md) | Can side tests bound both unmeasured diagonals? | Six reported joint means, independent-frame pair bounds, drift analysis and a proposed reversal |
| [Diamond at room temperature](docs/echo.md) | Can one phase scan distinguish two possible states? | Raw photon counters, two indistinguishable explanations and a [follow-up test](docs/tags.md) |
| [Diamond, cryogenic](docs/network.md) | Does one prepared group occupy three dimensions? | Measured overlaps and [113 nuclear frequencies](docs/isotope.md), with conditional spatial bounds and a proposed [four-site challenge](docs/blind.md) |
| [Sr₂CuO₃](docs/occupancy.md) | How many orbital sites are required when charge fluctuates? | Reported X-ray thresholds at 35 and 220 K, with assumptions about spin response and missing weight |
| [BPCB](docs/plaquettes.md) | Do two neighboring rungs remain genuinely four-spin entangled after discarding the rest? | Two fitted models across 6–7 T at 0.35 K, including [opposite leg twists](docs/twists.md) |
| [KYbSe₂](docs/directions.md) | Can every group fit inside a small triangular patch? | Reported neutron peak at three temperatures with directional sensitivity |
| [KCuF₃](docs/evidence.md) | Group size and diameter from a neutron peak | Corrected reported Fisher density with normalization sensitivity |
| [Copper nitrate](docs/matching.md) | Pair bounds and [four-site change](docs/bridges.md) | Two replayed tables, bond fits, magnetic work estimate and conditional thermal models |
| [CFTD](docs/plane.md) | Do arbitrarily long nonbranching groups suffice? | Conditional exchange models at 1.5, 1.9 and 8 K |

A falling lower bound alone cannot establish loss of entanglement. The [source ledger](docs/evidence.md) separates published measurements, assumptions, fitted models and simulations. No neutron facility event data were reduced here.

## Run the instrument

Open [atlas/index.html](atlas/index.html) from a checkout or use the single-file download. Twelve calculators cover parity channels, bond averages, Fisher density, two four-spin tests, carbon and nitrogen repeats, phase tags, a hidden-pattern sign score, original pair order, joint counts and cycles. The atlas runs offline. External sources require a connection.

From a checkout with Python 3.10 or later, these commands need no installation.

```sh
python3 -S -m quantum_ruler verify examples/unknown.json reports/unknown.json
python3 -S -m quantum_ruler order --horizontal .75 --vertical .63
python3 -S -m quantum_ruler valence --error .02 --distance .10
python3 -S -m quantum_ruler cycle --pairs 4 --first .55 --second .55
python3 -S -m quantum_ruler order-plan
python3 -S -m quantum_ruler verify examples/order-counts.json reports/order-counts.json
python3 -S -m quantum_ruler isotope --profile wide
python3 -S -m quantum_ruler verify examples/resolve.json reports/resolve.json
python3 -S -m quantum_ruler blind --tan-half 3/11
python3 -S -m quantum_ruler verify examples/blind.json reports/blind.json
python3 -S -m quantum_ruler bridges --temperature 0.30
python3 -S -m quantum_ruler work-audit --profile narrow
python3 -S -m quantum_ruler analyze examples/sweep.json
python3 -S -m quantum_ruler verify examples/tags.json reports/tags.json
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

Choose a [spectrum](docs/spectroscopy.md), [count or channel contrast](docs/experiments.md), [grid comparison](docs/grids.md), [orbital intensity ratio](docs/occupancy.md) or [spatial probe](docs/probes.md). For other inputs see [magnetic work](docs/sweep.md), [two-dimer channels](docs/quartet.md), [electron readout](docs/echo.md) and [site-specific phase tags](docs/tags.md). For joint readouts see [pair order](docs/order.md), [count-based decisions](docs/shots.md), [two coverings](docs/cover.md) and [three singlet probabilities](docs/routing.md). Each worked input has a matching report. Store the two together.

```sh
python3 -m quantum_ruler analyze examples/contrast.json > my-report.json
python3 -m quantum_ruler verify examples/contrast.json my-report.json
```

An exclusion rules out a specified class under the stated assumptions. An unresolved result leaves it open. An inconsistent input requires an audit. The verifier checks the certificate without optimizing. It cannot validate a physical calibration. The [interference example](docs/interference.md) shows how a fully separable state can fool a simpler reduction.

## Status and reuse

Version 0.5.0 is an AI-assisted research release for independent scrutiny. Its new derivations and conditional reanalyses have not undergone external peer review. No claim of priority is made. [Checks and limitations](docs/checks.md) · [Contribute a material](CONTRIBUTING.md) · [Citation](CITATION.cff)

Use the 0.4.1 atlas or later for the nitrogen view. [One label in the archived 0.4.0 HTML](docs/checks.md#correction-after-040) named the wrong contacts. The correct pair is 6 and 9. Use the verifier in 0.2.0 or later. [A correction to the 0.1.0 verifier](docs/checks.md#correction-after-010) prevents an invalid null report from triggering a new optimization. The original scientific results are unchanged.

Code and original notes use the [MIT license](LICENSE). Public Sans has its own [terms](atlas/fonts/LICENSE.md). Upstream data and research papers remain subject to their original terms. Cite the experimental papers and data providers alongside the software.
