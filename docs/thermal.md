# Turning fitted interactions into falsifiable bounds

These are statements about equilibrium spin models. They require the stated lattice, spins, interactions and temperature. A transfer to a specimen depends on those hypotheses. An experimental upper bound on the test energy can instead go directly into the [shape theorem](geometry.md).

## DIMPY at zero field

Use $r=J_{\rm rung}/J_{\rm leg}$ and measure energy per spin in units of the leg exchange. The two quoted intervals give $20/37\le r\le21/34$. They define a stress test under the Hamiltonian in [Schmidiger et al.](https://arxiv.org/abs/1306.1671). No Gaussian interpretation or joint coverage is implied. Write $\theta=k_BT/J_{\rm leg}$. Use $0.086174\,T/1.36$ as its upper bound in the conditional calculation, for $T$ in kelvin. [CODATA](https://physics.nist.gov/cuu/pdf/RevModPhys.97.025002.pdf) gives the conversion.

### Entropy

For any state with ideal exchange energy $u$ and entropy $s$ in nats per spin, the Gibbs variational principle implies

$$s\le p_\beta(r)+\beta u,\qquad p_\beta(r)=\frac1{16}\log\operatorname{Tr}\exp(-\beta H_8).$$

Here $\beta$ is an adjustable **dimensionless** inverse temperature chosen by the analyst. The eight-rung periodic partition function bounds the actual pressure from above by the same spatial trace argument used for the ground energy in the [geometry proof](geometry.md), before sending the inverse temperature to infinity. This works for even periodic ladders of at least eight columns. Subadditivity gives the bound on an array of such ladders even if they are correlated. At $\beta=0$ use $\log 2$. Convexity of the log partition function in $r$ permits interpolation along the chord between the certified endpoint upper bounds. Concavity of minimum energies permits interpolation of their lower bounds, including minimization over the field $x$ in the shape theorem.

### A state we can actually prepare mathematically

A variational algorithm proposes a pair of real matrix product tensors. The proof uses them only as coefficients of a finite memory channel. Each step emits one physical rung with four basis states. Given integer matrices $A_i$, scale $S$ and memory dimension $D$, define $L=S^2 I-\sum_i A_i A_i^T$. The checker requires symmetric diagonal dominance with nonnegative diagonal for $L$. The Heisenberg map for physical insertion $O$ and future observable $X$ is

$$
E_O(X)=S^{-2}\left(\sum_{ij}O_{ij} A_i X A_j^T+O_{00}L\,\operatorname{Tr}(X)/D\right).
$$

The first term is a single Kraus contraction on the joint output. The second corresponds to emitting basis state zero and resetting the memory to the maximally mixed state on the leftover branch. Their sum is completely positive and $E_I(I)=I$. Alternate emitters $A,B$. The two-step channel $P=E^A_I E^B_I$ has a stationary density matrix for its dual by compactness and Cesàro averaging.

The code computes a matrix $G$ for each of the two exchange terms per spin. One cell contains four spins. For the two horizontal links within a cell and the two crossing into the next, the spin products contribute a factor $1/4$ when written with Pauli matrices. Hence the denominator $16$ before clearing channel denominators. The rung observable uses the same divisor for its two bonds. For each $G$ a symmetric integer-scaled potential $Y$ satisfies

$$G+P(Y)-Y\preceq g I.$$

The upper row sum of the diagonal and absolute off-diagonal entries supplies $g$. A stationary expectation cancels $P(Y)-Y$. All these operations use integer numerators with rational scales. The certificate never assumes an infinite tensor network is normalized, that optimization converged or that a floating eigenvector is exact. Cut an even $N$-rung segment from this construction and close it. Replacing the two end bonds costs at most $2$ total, since each spin product has spectral width 1. This adds $1/N$ per spin. Global spin averaging makes the trial isotropic without changing its ideal energy. Use independent spin-averaged trials across ladders.

### Departures from the ideal model

Let $t(r)$ denote a trial upper bound. Write $H_{\rm physical}/J_{\rm leg}=H+V+W$, where $V$ is a leg Dzyaloshinskii–Moriya interaction with axes collinear on each ladder and bond coefficients of absolute size at most $d$. It has zero mean in the spin-averaged trial. Let $\epsilon$ bound the trial expectation of $W$ minus its actual expectation **per spin**, in leg units. For example, for extra exchange only between distinct ladders, the product trial has zero mean on each such bond. One may charge $3/4$ times the sum of absolute exchange strengths per spin. For arbitrary other interactions a spectral-width bound suffices. A measurement of one characteristic exchange does not establish this total budget.

To control $\langle V\rangle$ more tightly, choose $z>1$. In a basis quantized along the common DM axis, the leg exchange hops for $H+zV$ have magnitude at most $\sqrt{1+z^2d^2}/2$ and unchanged diagonal. Taking absolute values of wavefunction components and making all hops negative lowers the comparison energy. On this bipartite ladder the negative-hopping model with magnitudes $1/2$ on leg bonds and $r/2$ on rung bonds is unitarily equivalent to $H$. Let $a=\sqrt{1+z^2d^2}-1\le z^2d^2/2$. By taking componentwise absolute values one may further enlarge every negative leg hopping to magnitude $(1+a)/2$. Their excess is a multiple of the uniform XY exchange on the horizontal chains, with no change of the longitudinal exchange.

The four-site periodic XY chain has ground energy $-\sqrt{2}$ in total. In the two-up sector its unsigned hopping graph is the complete bipartite graph on two and four vertices with hopping $1/2$. The one-up and one-down sectors have minimum $-1$ and the polarized sectors have zero. The column trace argument uses only the two transverse components in this case. It bounds the ground energy per site of every even ring of length at least four from below by $-\sqrt{2}/4>-0.354$. Thus
$u+z\langle V\rangle_{\rm per\ spin}\ge b-0.177z^2d^2$.

Gibbs comparison with the trial, dropping its nonnegative entropy, gives $u+\langle V\rangle_{\rm per\ spin}\le t+\epsilon+1/N+\theta s$. The same calculation allows a known free-energy excess of a prepared state to be added to $\epsilon$. Setting $\delta=u-b$ gives

$$
\delta\le\frac{t(r)-b+\epsilon+1/N+\theta(p_\beta+\beta b)+0.177zd^2}
                    {1-\theta\beta-1/z}.
$$

Only a positive denominator is used. With no DM terms omit both $z$ terms. The assumptions are separate from an inference of their numerical values. The trial and pressure can be chosen independently for each closed subinterval. For a fixed choice the numerator is affine after replacing the unknown extremal functions by their chords. Taking the larger endpoint first and the best certificate second makes a bound valid throughout that subinterval. The software splits the exchange interval at $4/7$. It divides every meV error budget by the smallest allowed leg exchange.

## BPCB in a magnetic field

Use energies in kelvin with leg coupling $j$, rung coupling $r$ and Zeeman energy $h=(\mu_B/k_B)gB$. In this section $r$ denotes the rung energy. [The NIST value](https://physics.nist.gov/cgi-bin/cuu/Value?mubskk%7Ccategory=elecmag_in) lies between 0.67171 and 0.67172 K/T. The fitted intervals and field direction are specified in [the data notes](evidence.md).

Use [the polarization inequality](plaquettes.md) with a fixed $0\le x<1$. On a rung of spins $A,B$ with concurrence $C$ it gives

$$
\langle{\bf S}_A\cdot{\bf S}_B-x(S_A^z+S_B^z)\rangle
\ge -1/4-x^2/2-(1-x^2)C/2.
$$

Compare the physical free energy per spin to a reference at $r_0<r$, $h_0=h-x(r-r_0)$. The leg interaction and temperature stay fixed. The physical Gibbs state is a competitor in the reference model. If $F_0^-$ is a lower bound for the reference and $F^+$ is a trial upper bound for the physical model, then

$$
\overline C \ge \frac{4}{(r-r_0)(1-x^2)}
\left(F_0^--F^+ - (r-r_0)\frac{1+2x^2}{8}\right).
$$

This certifies entanglement in reduced rung states. Periodicity of the ideal Hamiltonian makes the rung states equivalent. Even without equivalence, concurrence takes values in [0,1] so this lower bound also applies to the fraction of entangled rungs. An extra interaction with a known trial-minus-actual debit can be charged by adding that debit to $F^+$.

For the reference model average the open Hamiltonians on $w=4$ adjacent rungs with leg strength $wj/(w-1)$ and unchanged local terms. Tiling and averaging over all shifts recovers the ring Hamiltonian when $w$ divides $N$. Concavity of free energy then gives the lower bound from one cell divided by $2w$. The thermodynamic result follows along these sizes. A boundary correction vanishes for general increasing sizes. The reference free energy is concave jointly in all couplings, including $h_0$. Each trial energy minus its entropy term is affine in those parameters. Hence checking the corners suffices for a proposed common concurrence lower bound. This also covers the full field interval between any two checked fields with the same temperature and trial.

For 0.35 and 0.75 K take $x=1/2$, $r_0=7+(7-B)5/2$ in kelvin with $B$ entered in tesla. This choice is affine in the field, so the corner argument still applies. The spin-averaged [field trial](../quantum_ruler/data/field.json) uses the finite-memory proof above with a memory of dimension eight. The trial upper bound is $-0.12246293j-0.35721628r$ with zero magnetization. At 2.5 K take $x=43/100,r_0=6$. The warmer trial is independent rungs with singlet probability $4/5$ and fully polarized up-triplet probability $1/5$. Its entropy per rung exceeds 0.5004 nats.

The [four-spin test](plaquettes.md) uses the same trial energies with a second pressure comparison. It certifies a different property of the reduced state. A second published BPCB fit with antisymmetric exchange and a symmetric partner is analyzed [separately](twists.md).

For a high-field upper bound normalize the magnetization deficit $p$ to the mean density of down spins. Each antiferromagnetic bond benefits by at most its exchange times the sum of the neighboring down-spin occupations relative to the all-up state. This is the operator inequality $P_{\rm singlet}\preceq n_i+n_j$. Thus the energy above that state is at least $(h-r-2j)p$ per spin. Entropy per spin is at most the binary entropy of $p$, bounded above by $p(1-\log p)$. Gibbs comparison to the all-up vector yields $p\le\exp(1-(h-r-2j)/T)$ at positive temperature. The thermal state commutes with total $S^z$. In the reduced two-qubit matrix the single-excitation block has coherence of magnitude at most half its population. Its concurrence cannot exceed that population, so $\overline C\le 2p$. The same last inequality applies directly to a calibrated magnetization deficit under the axial symmetry assumption. The measured low-field points and high-field extrapolation must be distinguished.
