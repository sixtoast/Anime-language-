# Phase 8EC — open-boundary field recoil and pulse-shaping benchmark

**Status:** Executed dimensionless open-boundary approximation; sustained propulsion remains unproven  
**Date:** 2026-12-25 · **Finding:** P8EC-OPEN-RECOIL-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Numerical prototype:** executed · **Unit tests:** 7 passed · **Real-world validation:** none  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.9; Phases 8DX–8EB

## 1. Purpose and result

Phase 8EB demonstrated reciprocal field–body momentum exchange in a periodic one-dimensional toy model, but its long run showed repeated body-momentum reversal. It therefore did not establish a settled propulsion stroke. Phase 8EB explicitly required the next phase to distinguish a bound field/body oscillation from a genuinely outgoing momentum-carrying disturbance before moving to three dimensions.

Phase 8EC adds an explicit absorbing-layer ledger and tests multiple initial packet profiles. The numerical implementation uses a Fourier-spectral spatial operator on a large periodic computational box, with a smooth damping layer placed well inside the outer seam. The damping layer is treated as an explicit numerical absorber account: its energy and momentum receipts are integrated and reported. The field is driven to negligible amplitude at the outer computational edge before it can wrap around.

**Main result:** the default Gaussian-packet run closes its energy and momentum ledgers to a residual that decreases by approximately fourfold under each simultaneous spatial/time refinement. The field's momentum loss is balanced, within that residual, by body momentum gain and momentum delivered to the explicit absorber account. Reversing the packet direction reverses the body response; zero coupling removes it.

**Negative result:** the body response is not yet independent of the absorber placement, and it continues to vary after the main packet has been absorbed. Other packet profiles produce substantially different impulse magnitudes and even a different final sign. A spatial near/far energy split is available, but it does not yet constitute a rigorous bound-mode/radiation decomposition. No clean, repeatable, settled propulsion stroke has been accepted.

This is an **open-boundary approximation**, not an exact non-periodic boundary-value solver. The periodic spectral embedding is retained for its clean derivative and conservation diagnostics; the sponge suppresses the field before the computational seam, and its reaction is explicitly booked. The remaining dependence on sponge placement is exposed rather than concealed. A non-periodic summation-by-parts boundary formulation remains a required follow-up.

All parameters are dimensionless numerical test values. They are not mana constants, measured values, canon, SI predictions or performance claims.

## 2. Source and ontology boundary

Magic System v3.0 describes mana as a fundamental field with internal orientation/polarisation degrees of freedom. Those are not ordinary spacetime-vector components. A scalar branch is permitted as a simplification when the omitted direction structure is not being tested.

This phase retains the single-component scalar reduction used in Phase 8EB. It does not resolve the full internal multiplet, its component count, symmetry, polarisation dynamics or biological interface. A successful scalar recoil calculation would still not prove the full mana ontology or a caster's ability to prepare the required state.

Incantations v1.9 remains the resource-accounting contract. This numerical model has no approved mana account, mana-to-energy conversion, reserve, regeneration, source, or biological cost. The absorber ledger is a numerical diagnostic, not a newly invented mana sink.

## 3. Field, body and interaction model

The one-dimensional field is \(\phi(x,t)\), with canonical momentum \(\pi(x,t)=\partial_t\phi\). A finite-mass body has position \(X(t)\), momentum \(p(t)\), and inertial mass \(M>0\). Its smooth spatial coupling window is:

\[
W(x-X)=\frac{1}{\sqrt{2\pi}w}
\exp\left[-\frac{(x-X)^2}{2w^2}\right].
\]

The conservative Hamiltonian is:

\[
H=\frac{p^2}{2M}
+\int dx\left[
\frac12\pi^2+
\frac12c_M^2(\partial_x\phi)^2+
\frac12\mu^2\phi^2
\right]
+g\int dx\,W(x-X)\phi(x,t).
\]

The coupling is reciprocal. The field equation and body force follow from this same interaction Hamiltonian:

\[
\partial_t\phi=\pi,
\]

\[
\partial_t\pi=
c_M^2\partial_x^2\phi-\mu^2\phi-gW(x-X),
\]

\[
\dot X=\frac{p}{M},
\]

\[
\dot p=g\int dx\,(\partial_xW(x-X))\phi(x,t).
\]

No independently prescribed thrust or acceleration curve is present. The force is the derivative of the interaction energy with respect to the body's position.

## 4. Energy and momentum fluxes

For the stated scalar-field convention, define field energy density:

\[
\mathcal E_M=
\frac12\pi^2+
\frac12c_M^2(\partial_x\phi)^2+
\frac12\mu^2\phi^2
\]

and field momentum density:

\[
\mathcal P_M=-\pi\,\partial_x\phi.
\]

The corresponding one-dimensional energy flux and momentum flux are:

\[
S_M=-c_M^2\pi\,\partial_x\phi,
\]

\[
\Pi_M=
\frac12\pi^2+
\frac12c_M^2(\partial_x\phi)^2-
\frac12\mu^2\phi^2.
\]

For the conservative field/body system, the matter–field exchange terms cancel in the total ledger. On a non-periodic interval, the remaining change is the outward boundary flux. This phase uses a periodic spectral embedding, for which the net flux through the computational seam cancels. The sponge layer is therefore the only intentional non-Hamiltonian term in the numerical evolution.

## 5. Explicit absorber account

The damping layer adds \(-\eta(x)\pi\) to the field-momentum equation:

\[
\partial_t\pi=
c_M^2\partial_x^2\phi-\mu^2\phi-gW(x-X)-\eta(x)\pi.
\]

Here \(\eta(x)=0\) in the central interaction region and rises smoothly to a positive value in the outer sponge. The absorber is not included as an unmodelled force on the body.

The field loses energy to the sponge at rate:

\[
\dot E_{\mathrm{abs}}=
\int dx\,\eta(x)\pi^2.
\]

The damping contribution to field momentum is \(+\int dx\,\eta\pi\partial_x\phi\). The corresponding momentum credited to the absorber account is therefore:

\[
\dot P_{\mathrm{abs}}=
-\int dx\,\eta(x)\pi\,\partial_x\phi.
\]

The integrated checks are:

\[
\Delta H+E_{\mathrm{abs}}=0
\]

and

\[
\Delta(P_{\mathrm{field}}+p)+P_{\mathrm{abs}}=0,
\]

up to spatial, temporal and quadrature error.

The signs are important: energy absorbed is non-negative for \(\eta\ge0\), but the absorber's momentum receipt is signed. It can receive momentum in either direction. The absorber account is an explicit numerical bookkeeping device; it is not evidence that a physical mana field can deposit momentum into an equivalent physical sink.

## 6. Numerical method and boundary qualification

Implementation: \`tools/field_recoil_open_1d.py\`.

- Fourier-spectral first and second spatial derivatives.
- Fourth-order Runge–Kutta time integration of the coupled field/body state.
- Smooth Gaussian matter-coupling window.
- Smooth sponge ramp outside the central region.
- Midpoint integration of absorber energy and momentum receipts.
- Discrete body force uses the derivative of the same sampled coupling window that appears in the interaction Hamiltonian.
- Input guard limits the spectral time step and keeps the sponge inside the computational boundary.
- The outer-edge field amplitude is recorded as a wraparound diagnostic.
- The code reports the energy and momentum ledger residuals rather than rounding them away.

The spectral derivative is non-local at the discrete level. Consequently, this calculation is not a strict numerical proof of a finite-speed causal cone, even though the underlying continuum Klein–Gordon equation is hyperbolic. The spectral result is used for smooth-field conservation and pulse diagnostics; a local finite-difference/SBP solver is still needed for a numerical domain-of-dependence proof.

The periodic seam is not claimed to be a physical momentum reservoir. The sponge is placed before it and its receipts are explicit. The edge-field diagnostic is required to remain negligible. Sponge-placement sensitivity is also tested because a low edge amplitude alone does not prove that the interior trajectory is independent of the absorber.

## 7. Dispersion and finite propagation

The undamped free-field equation has dispersion relation:

\[
\omega^2=c_M^2k^2+\mu^2.
\]

For \(\mu>0\), the group speed is:

\[
v_g=\left|\frac{d\omega}{dk}\right|
=\frac{c_M^2|k|}{\sqrt{c_M^2k^2+\mu^2}}
<c_M.
\]

The continuum principal part has characteristic/front speed \(c_M\). The project constraint remains \(v_M\le c\). The model does not set a mana value for \(c_M\), and the numerical spectral discretisation does not independently establish the finite-speed front.

The massive branch is retained as a deliberately chosen toy model from Phase 8EB. It is not a claim that mana has a mass gap or a positive mass parameter of this value.

## 8. Default dimensionless run

Reference parameters:

| Parameter | Value | Meaning |
|---|---:|---|
| Grid points | 1600 | Spectral spatial samples |
| \(\Delta x\) | 0.1 | Dimensionless length |
| \(\Delta t\) | 0.02 | Dimensionless time |
| Duration | 60 | Dimensionless time |
| \(c_M\) | 1 | Dimensionless wave speed |
| \(\mu\) | 0.1 | Dimensionless mass parameter |
| \(M\) | 1 | Dimensionless body mass |
| \(g\) | 0.2 | Dimensionless coupling |
| \(w\) | 0.4 | Coupling-window width |
| Packet amplitude | 0.5 | Dimensionless |
| Packet width | 1 | Dimensionless |
| Initial packet offset | 7 | Dimensionless |
| Sponge start / width | 30 / 20 | Dimensionless |
| Sponge strength | 1.5 | Dimensionless |

The initial packet is a direction-biased Gaussian with \(\pi=-c_M\partial_x\phi\). The body starts at rest at the origin. The body source is active from the beginning; the model does not separately simulate a preparation stage or an adiabatic coupling turn-on. That initialisation choice may contribute to the transient response and must be addressed before interpreting the impulse as a realistic casting stroke.

### Reference energy and momentum ledger

| Quantity | Result |
|---|---:|
| Initial total energy | +0.223772298739 |
| Final total energy | −0.039990767970 |
| Absorber energy received | +0.263728182396 |
| Energy ledger residual | −3.48843×10⁻⁵ |
| Initial total momentum | +0.221556731363 |
| Final field momentum | +0.000756160507 |
| Final body momentum | +0.004608941223 |
| Absorber momentum received | +0.216158198240 |
| Momentum ledger residual | −3.34314×10⁻⁵ |
| Body displacement | +0.350619271564 |
| Maximum field amplitude at outer edge | 5.87×10⁻¹⁷ |

The interaction energy is negative in this convention. The total Hamiltonian need not be positive relative to an arbitrary zero; the relevant requirement is that the chosen quadratic field branch plus linear source has a finite lower bound for fixed parameters. No physical energy scale is inferred.

The initial field carries positive momentum. By the end of the run, most of that momentum has been credited to the absorber, while the body has acquired a smaller positive momentum. The small residual is reported explicitly.

## 9. Trajectory: the pulse is not a settled stroke

| Time | Body position | Body momentum |
|---:|---:|---:|
| 10 | +0.242745629 | −0.007360649 |
| 20 | +0.184913706 | −0.001596029 |
| 30 | +0.197728850 | +0.003522384 |
| 40 | +0.244739570 | +0.005454278 |
| 50 | +0.300305523 | +0.005429494 |
| 60 | +0.350619272 | +0.004608941 |

The body momentum reverses sign during the interaction. It then becomes positive as the outgoing field reaches the sponge. Extending the same run shows that the late body momentum continues to vary: approximately +0.000944 at \(t=80\), +0.006270 at \(t=100\), and +0.003267 at \(t=120\). The body therefore has not reached a demonstrated stationary recoil state after the main pulse is absorbed.

The end-of-run field energy within a spatial band of four coupling widths around the body is approximately 0.01572; the energy outside that band is approximately 0.07270. This is only a spatial partition. It does not separate a true bound normal mode from radiation, and it must not be described as a validated near-field reservoir measurement.

## 10. Refinement and absorber sensitivity

### Grid refinement

The physical dimensionless setup and duration are held fixed while \(\Delta x\) and \(\Delta t\) are halved together.

| \(\Delta x\) | \(\Delta t\) | Body momentum at end | Energy ledger residual | Momentum ledger residual |
|---:|---:|---:|---:|---:|
| 0.20 | 0.040 | +0.004608942370 | −1.39607×10⁻⁴ | −1.33782×10⁻⁴ |
| 0.10 | 0.020 | +0.004608941223 | −3.48843×10⁻⁵ | −3.34314×10⁻⁵ |
| 0.05 | 0.010 | +0.004608941155 | −8.72135×10⁻⁶ | −8.35819×10⁻⁶ |

Both ledger residuals decrease by approximately fourfold per refinement. The body momentum is stable across these resolutions to the displayed precision. This is a convergence diagnostic for the stated spectral toy model, not a formal error bound or physical validation.

### Sponge placement

The sponge width and strength are held fixed while its start position changes.

| Sponge start | Final body momentum | Body displacement |
|---:|---:|---:|
| 25 | +0.005263001 | +0.351592982 |
| 30 | +0.004608941 | +0.350619272 |
| 35 | +0.004563483 | +0.350543808 |

Moving the sponge farther from the body changes the final momentum less between starts 30 and 35 than between 25 and 35, but the result is not yet fully absorber-independent. The displacement is less sensitive than the final momentum. This sensitivity is an explicit open acceptance gate, not a detail to be hidden by selecting one sponge placement.

## 11. Pulse-profile comparison

Five smooth initial profiles were tested at the same nominal amplitude and width parameters. The profiles are numerical initial conditions, not mana techniques or optimised casting waveforms.

| Profile | Final body momentum | Body displacement | Absorber momentum | Momentum residual |
|---|---:|---:|---:|---:|
| Gaussian | +0.004608941 | +0.350619272 | +0.216158198 | −3.34×10⁻⁵ |
| Derivative | +0.000288841 | +0.037366645 | +0.332347933 | −8.33×10⁻⁵ |
| Two-lobe | −0.000313895 | −0.015632297 | +0.672072933 | −2.37×10⁻⁴ |
| Skew | +0.004693410 | +0.361085361 | +0.256923355 | −4.36×10⁻⁵ |
| Chirped | +0.000602932 | +0.050855263 | +0.997678946 | −6.39×10⁻⁴ |

The final body response is strongly profile-dependent. The two-lobe case reverses the sign of the final body momentum relative to the Gaussian case. The derivative and chirped cases produce much smaller final body momentum despite delivering more momentum to the absorber. The latter two profile cases also have larger ledger residuals and require their own refinement studies before quantitative comparison.

This is evidence that pulse shape matters in the toy model. It is not evidence that a caster can freely choose or sustain these profiles, nor that any profile is a viable propulsion stroke.

## 12. Automated tests

Implementation: \`tools/test_field_recoil_open_1d.py\`.

Seven Python unit tests were executed successfully:

1. Zero coupling produces no body impulse.
2. Reversing the packet reverses the body's momentum response.
3. Energy and momentum absorber ledgers close within the stated default tolerance.
4. Both ledger residuals decrease under grid refinement.
5. The sponge suppresses the field at the outer computational edge.
6. Absorber-placement sensitivity is detected rather than hidden.
7. An over-large spectral time step is rejected.

**Execution result:** 7 tests passed. These tests exercise only this Python research prototype. They do not run the website TypeScript suite, the Arcana engine, a physical experiment or a mana implementation.

## 13. What Phase 8EC establishes

Within this dimensionless numerical model:

- the matter force follows from the same sampled interaction Hamiltonian as the field source;
- a directed field configuration transfers momentum to the body;
- the field and body exchange momentum reciprocally;
- energy and momentum received by the numerical absorber are explicitly recorded;
- the default conservation residuals converge under grid refinement;
- reversing the packet direction reverses the body response;
- zero coupling removes the body impulse;
- packet profile and absorber placement materially affect the result.

## 14. What remains unproven or failed

This phase does **not** establish:

- a mathematically exact non-periodic open boundary;
- complete independence from sponge placement;
- a clean separation of bound field modes and outgoing radiation;
- a settled, repeatable one-dimensional propulsion stroke;
- a stable finite near-field reservoir;
- deliberate depletion, reconfiguration or replenishment of that reservoir;
- repeated acceleration and braking cycles;
- a physically identified sink for the absorber's momentum;
- a preparation mechanism for the initial packet or bound field;
- a full internal mana multiplet or its biological coupling;
- a validated matter action for a living caster;
- a mana reserve, throughput, regeneration rate or cost;
- SI force, acceleration, speed, range or power;
- vacuum propulsion in the full mana ontology;
- biological, organ, passenger or carried-load protection;
- environmental-flow, heating, shock or debris management;
- safe braking, landing or arrival;
- a strict numerical causal-cone proof from the spectral discretisation;
- a physical experiment or real-world validation.

The current run has no repeated-cycle test because the single-stroke acceptance gate has not passed. Adding a second prescribed pulse before the first stroke is understood would risk disguising an unmodelled energy source or an uncontrolled residual field state.

## 15. Required next phase

The next phase should remain one-dimensional until a clean stroke is demonstrated. Its priority is a **non-periodic, local, boundary-consistent solver** and a prepared initial state.

Required work:

1. Replace the periodic spectral embedding with a non-periodic summation-by-parts finite-difference or equivalent energy-stable open-boundary formulation.
2. Derive and numerically verify boundary energy and momentum flux at the physical computational boundary.
3. Keep absorber energy and momentum as explicit accounts, and vary both absorber location and profile until the body result converges independently of them.
4. Initialise the stationary body-bound field consistently, or model the field preparation/turn-on as an explicit event with its work and momentum in the ledger.
5. Separate bound modes from outgoing radiation using a justified modal or flux-based decomposition, not only a spatial near/far cut.
6. Shape incoming pulses only through initial field configurations with fully computed energy and momentum; do not prescribe body force.
7. Track the body after outgoing radiation has left the interaction region and require a stable directed momentum change.
8. Only after a single stroke passes should repeated acceleration/braking pulses, reservoir depletion/replenishment and cumulative cycle accounting be attempted.
9. Only after the one-dimensional stroke is accepted should the project add three-dimensional field orientation, finite-body stress, arbitrary-direction steering and the remaining Coupled Movement Envelope subsystems.

## 16. Capability hierarchy remains unchanged

- **Tier A — mortal extreme-speed movement:** continuous physical travel through ordinary space. Field recoil is only a candidate propulsion subsystem; this phase does not yet establish a working movement technique.
- **Tier B — PACT portal transit:** a distinct traversable spatial connection, not a propulsion pulse.
- **Tier C — god-tier true teleportation:** direct spatial relocation, not ordinary speed and not portal transit.

No FTL, direct mortal relocation, portal capability or god-tier teleportation follows from this model.

## 17. Reproducibility

Install the existing propulsion research dependency:

    python -m pip install -r tools/requirements-propulsion-research.txt

Run the default benchmark:

    python tools/field_recoil_open_1d.py

Compare packet profiles:

    python tools/field_recoil_open_1d.py --profiles

Run the tests:

    python -m unittest discover -s tools -p 'test_field_recoil_open_1d.py' -v

The executed reference results are stored in \`tools/field_recoil_open_reference_results.json\`.

## 18. References and source boundaries

1. Magic System v3.0, project canonical source, especially §§1–12, 14–15 and 19–21.
2. Arcane Incantations v1.9, project canonical resource-accounting and conservation contract.
3. Phase 8EA, “Minimal mana-field action and matter-coupling benchmark for propulsion”.
4. Phase 8EB, “One-dimensional field-recoil numerical prototype”, including its explicit next-phase requirement for open-boundary flux and pulse shaping.
5. David Tong, *Lectures on Quantum Field Theory*, §1.3, for scalar-field translation symmetry and Noether currents: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html

These sources support the mathematical field-theory framework and project constraints. They do not establish mana or magical propulsion.

## 19. Blocked acceptance cases

P8EC-001–P8EC-026 record the remaining gates: action-consistent force; reciprocal source; explicit absorber energy; explicit absorber momentum; correct flux signs; ledger closure; spatial/time refinement; negligible outer-edge field; non-periodic boundary replacement; absorber-placement independence; bound/radiative mode separation; preparation-state accounting; profile robustness; settled body momentum; finite propagation; no FTL; no arbitrary thrust; no hidden absorber sink; no free energy; no mana-to-joule conversion; no unsupported repeated-cycle claim; separate braking; separate CME protection; separate PACT; separate god-tier relocation; and no physical validation claim.

**Acceptance status:** the dimensionless open-boundary approximation and its seven Python tests passed. Full open-boundary, absorber-independent, sustained-propulsion and mana-model acceptance remain blocked. No canon, Arcana vocabulary, Construction, parser, compiler, runtime, executor or production website change was made.
