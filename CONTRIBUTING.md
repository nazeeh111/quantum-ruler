# Adding evidence to the atlas

An atlas entry is a claim someone else can try to defeat. Begin with a physical alternative that the measurement could rule out. For instance, allow arbitrary quantum correlations within a layer and ask whether classical correlations among layers suffice.

1. **Identify the sample.** Give the material, isotope, spin representation, site coordinates and multiplicities, temperature and field including direction, sample or run identifiers, instrument and links to the original reduction. Cite a retrievable version. Do not redistribute data without permission.
2. **State the exclusion.** Specify whether it applies to a factor in every product decomposition, a fraction of actual reduced states, a single fixed bipartition or a hypothetical model. Write the quantifiers explicitly. Define the physical distance and its uncertainty.
3. **Account for invisible intensity.** Give energy sign and folding convention, spin components, weights, absolute or common relative scale, form factor, polarization, resolution, backgrounds, coherent interference, elastic line and unobserved tails. State which bounds are deterministic and which use simultaneous statistical coverage. Document the search over temperatures, windows or hypotheses.
4. **Supply a replay.** Add an immutable input or a fetcher with provenance and checksums. Add the verified reduction, a control under the null, an adverse systematic that removes the claimed exclusion and a test of the output. See [worked cases](docs/reproduce.md). If the case is inconclusive, state the measurement that would change it.
5. **Keep experimental and model statements separate.** Add assumptions and exact source locations to [the evidence ledger](docs/evidence.md). A model calculation can motivate a high-value experiment. Moving it to a direct result requires a measurement of the sufficient statistic with adequate controls.
6. **Regenerate and review.** Run the replay, numerical checks relevant to the change, tests and atlas build. Keep previous versions accessible. Report contradictory inputs as such. A failed witness cannot establish separability.

For prepared registers, identify which measurements share a single preparation. Record the local basis transformations, postselection, preparation and readout errors, conditioning on other spins and any environment memory. Separate uncertain site assignment from uncertain state overlap. When reusing a graph across publications, give the join keys, alternatives and a deletion test. A graph of separately prepared links cannot identify a simultaneous entangled component.

When a solver, language model or simulation proposes a promising witness, keep it separate from the final decision. Provide a proof or an independently executable check of the proposed inequality. A proposal can use exploratory data. The confirmation must preserve simultaneous coverage, use independent data or be clearly labeled exploratory.

For a discrepancy, report the release, command, input digest, expected behavior and a minimal reproducible counterexample. Avoid sample-owner details, unpublished records or personal data in public issues.
