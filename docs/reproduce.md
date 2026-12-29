# Reproduce Quantum Ruler 0.1.0

For the complete experiment use the [source release](https://github.com/nazeeh111/quantum-ruler/releases/tag/v0.1.0). The wheel contains the installed instrument, its material parameters and numerical constants. The source also contains the examples, proof reconstruction, papers, atlas and tests. The standalone HTML needs no Python installation.

## Check one claim without installing anything

With Python 3.10 or later, run these commands at the top of the source directory. The `-S` option disables package initialization. No optimization package or access to the network is needed.

```sh
python3 -S -m quantum_ruler verify examples/unknown.json reports/unknown.json
python3 -S -m quantum_ruler analyze examples/unknown.json
python3 -S -m quantum_ruler analyze examples/interference.json
python3 -S -m quantum_ruler analyze examples/static.json
```

A verified report can say **unresolved**. Verification checks the arithmetic for the supplied intervals, including the solution or bounds offered by the linear program. It cannot validate an experimental calibration. Try changing the signal in one input while retaining the report. The checker should fail. The [measurement contract](spectroscopy.md) defines the variables and units.

| Example and matching report | Origin | Expected decision or implication |
|---|---|---|
| [unknown](../examples/unknown.json) | DIMPY peak summary | Unresolved. No absolute scale floor |
| [copper](../examples/copper.json) | Fitted scalar with an assumed 0.40 total error | At least half of the specified dimers have entangled marginals |
| [contrast](../examples/contrast.json) | Thermal four-spin control | Cross-leg separability excluded despite separable pairs |
| [static](../examples/static.json) | Constructed 16-rung state | A static test also works with separable cross-leg pairs |
| [interference](../examples/interference.json) | Separable tilted pairs | Unresolved when coherent leakage is admitted |
| [relative](../examples/relative.json) | Matched channel design | Excludes independent legs for the proposed intensities |
| [counts](../examples/counts.json) | Planned foreground and background | Common-factor fraction above 7.72% for the displayed counts |
| [comb](../examples/comb.json) | Alternating grid control | Some factor must span at least six steps |

```sh
for path in examples/*.json
do
  python3 -S -m quantum_ruler verify "$path" "reports/${path##*/}" || exit 1
done
```

A nonzero exit signals a malformed input, failed verification or other error. The status of the physical test is a field in the report. For a new input use `python3 -m quantum_ruler analyze input.json > my-report.json` followed by `python3 -m quantum_ruler verify input.json my-report.json`. Keep the original and the report together.

## Repeat the measured-data reduction

Use a clean virtual environment. Running from source with just NumPy installed also works. The reference environment used Python 3.12, NumPy 2.3.5 and Apple Clang. Git is needed to fetch the two processed tables. A C++17 compiler with 128-bit integers is needed for the full tests and the two spin comparison kernels.

```sh
git clone --branch v0.1.0 --depth 1 https://github.com/nazeeh111/quantum-ruler.git
cd quantum-ruler
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
python -m tools.fetch_archive
quantum-ruler archive .cache/copper
python -m tools.replay
python -m unittest discover -v
```

The [fetcher](../tools/fetch_archive.py) reads two files from a pinned Git revision. It never runs the upstream notebook. It checks both SHA-256 values against [the source ledger](../quantum_ruler/data/inputs.json), reuses matching files and preserves a mismatching local file. Offline users with the same bytes can run `python -m tools.replay --archive /path/to/tables`.

The energy scan has 68 bins with 24 negative central intensities. Using the upstream integration convention gives 2.3445047, with 0.0190081 from independent statistical errors and 0.469286 with an illustrative additional 20% scale error in quadrature. Negative bins stay in this floating-point replay. The seven-temperature table uses rational arithmetic for the common-scale sensitivity analysis. See [the evidence ledger](evidence.md) before interpreting either output.

`tools.replay` reconstructs the static control, optimizes and verifies every example, recomputes the experiment design and regenerates [the material table](../reports/atlas.json) **in memory**. It exits with an error if the saved text differs. `--write` replaces those files and is for deliberate updates. `quantum-ruler atlas --archive .cache/copper` prints the material table alone. Without an archive directory it omits the two-table reduction.

## Interrogate the assumptions

```sh
quantum-ruler dimpy --temperature 0.07
quantum-ruler dimpy --temperature 0.07 --dm 0.026 --other 0.0045
quantum-ruler pole
quantum-ruler bpcb --temperature 0.35 --fields 6 6.25 6.5 6.75 7
quantum-ruler twists --field 7
quantum-ruler twists --field 7 --other 0.003
quantum-ruler saturation --temperature 0.35 --field 17
quantum-ruler copper --error 0.40 --cut 1
quantum-ruler cftd --temperature 1.5
quantum-ruler fisher --lower 3.20 --response trace --triangle
```

* The DIMPY bulk calculation gives 167 and 24 consecutive complete rungs in the two cases. `window_fractions` lower-bounds the mean fraction of windows sharing a factor in **every** pure product ensemble. `--columns` changes the system to a finite even periodic ladder. A finite open crystal needs a boundary analysis.
* At 7 T the isotropic BPCB model gives 0.3927934 for the mean rung concurrence lower bound and 0.1597991 for the genuine four-spin weight. In the alternative tensor model the latter lower bound is just over 0.00732, then zero with the 0.003 K per spin debit. Calling this loss of physical entanglement would misinterpret a one-sided test.
* The triangular test assumes a calibrated three-axis average in the specified true momentum box. It forces some factor to contain six or more spins and either cross layers or have in-plane diameter at least three steps. The same statistic clears both ceilings, so a mixture of factors that each evade one of the two conditions is also excluded.

The following are inputs for direct tests, independent of the material-fit commands. Negative numbers in exponential notation can confuse some command-line parsers. Use `--upper=-0.47` with an equals sign.

```sh
quantum-ruler energy ladder --bulk --ratio 20/37 --upper=-0.47
quantum-ruler energy square --upper=-0.62
quantum-ruler plaquette --upper=-4.85
quantum-ruler polarization --lower 0.93 --axial
```

These four inputs are illustrations. See [rectangles](geometry.md), [square nets](plane.md) and [four-site marginals](plaquettes.md) for their normalization.

## Rebuild the numerical comparisons

```sh
python -m tools.verify all
```

This is the expensive independent reconstruction. Use a 64-bit machine with several gigabytes free. Setting `OPENBLAS_NUM_THREADS=1`, `MKL_NUM_THREADS=1` or `VECLIB_MAXIMUM_THREADS=1` as appropriate can prevent oversubscription. Set `CXX` to the compiler executable if `c++` is unavailable. The compiler builds into `build/`. Allow the largest step to run without output. Run only one part by replacing `all` with a name from the table.

| Part | Checks rebuilt from source |
|---|---|
| `simple` | Three integer trial states, boundary penalties, the 14-site staggered comparison and the square-net trial and curve |
| `triangle` | Six caps over triangular patches, including all 329 translated representatives of size at least four below diameter three |
| `twists` | The rotated plaquette bound, 4,096 field and direction vertices, 192 pressure comparisons |
| `periodic` | Four couplings on 16 periodic rungs. Each uses 4,714,154 representatives covering 601,080,390 central-sector configurations |
| `thermal` | All sectors of the finite reference partition functions, including the square-net comparison |

Each part must print its corresponding `PASS` lines and exit successfully. The one-sided comparisons in [certificate.json](../quantum_ruler/data/certificate.json) determine success. The last digits of a proposed vector or a diagnostic may change with the linear algebra library. A failed reconstruction supplies no warrant to loosen a cap. The [numerical proof](numerics.md) explains the integer checks. The exploratory [trial search](../tools/fit_trial.py) is unnecessary for verification.

## Rebuild the reader interfaces

```sh
python -m tools.atlas_data
python -m tools.standalone
python -m pip install '.[paper]'
python -m tools.paper
```

The first command compares the checked tables with `atlas/records.js`. Use `--write` only to refresh that file after a verified change. The second writes `dist/Quantum-Ruler.html` with local fonts, licenses, code and display data embedded. The brief uses ReportLab 4 and the bundled fonts, with a fixed document timestamp. A build with different ReportLab or font versions can have a different binary digest.

The optional DOM test uses Node.js and LinkeDOM. Install `linkedom` in an isolated development environment accessible to Node or supply a path to its standalone worker module as the first argument. Run `node tools/test_atlas.mjs` after building the standalone file. This tests navigation, input changes, chart generation and parity with the embedded scripts. It does not test browser layout. For a manual check open the single file, navigate all material and calculator tabs, change the temperature, field and error budgets, then export a report and check it in the CLI where the interface offers a measurement input.

## Check a downloaded release

Compare the release assets with `SHA256SUMS` from the same tag using `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS` in a directory containing all the listed assets. This checks file integrity. Match the release tag to the commit and inspect the underlying sources independently for any scientific use.
