# Phase 8ED — local non-periodic field-recoil solver and prepared-state acceptance design

**Status:** Numerical-method specification; implementation not yet accepted  
**Date:** 2026-12-26 · **Finding:** P8ED-LOCAL-OPEN-BOUNDARY-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed in this phase:** 0; P8ED cases are blocked specifications  
**Depends on:** Magic System v3.0 §§1–8, 12, 19–21; Incantations v1.9; Phases 8DY, 8DZ, 8EA, 8EB and 8EC

## 1. Why this phase exists

Phase 8EC's dimensionless scalar field/body model showed reciprocal momentum exchange and explicit energy/momentum accounting for a sponge absorber. Seven Python tests passed for that research prototype. However, the body response remains sensitive to absorber placement and initial pulse profile; the initial body-bound field is not prepared consistently; late body momentum is not settled; and the periodic Fourier embedding is not a genuinely local non-periodic boundary method.

The correct next step is not to add more pulses, raise coupling, or move to three dimensions. It is to replace the numerical boundary treatment and make the initial field/body state physically accountable. This phase specifies that work; it does not claim a solver was implemented or run.

## 2. Capability boundary

This is only the one-dimensional mathematical benchmark for the proposed Tier A propulsion subsystem. Tier A remains continuous subluminal movement through ordinary space; Tier B PACT remains traversable portal transit; Tier C remains god-tier true teleportation by direct spatial relocation. This phase advances neither portal nor true-teleportation feasibility.

No scalar toy-model result establishes mana propulsion, a living caster's biological coupling, or a repeatable movement ability.

## 3. Continuum model retained

Retain the Phase 8EB/8EC scalar benchmark, with body coordinate X(t), momentum p(t), positive inertial mass M, field φ(x,t), canonical momentum π=∂tφ, and reciprocal interaction window W(x−X):

    H = p²/(2M) + ∫[π²/2 + cM²(∂xφ)²/2 + μ²φ²/2] dx
        + g∫W(x−X)φ(x,t) dx

    ∂tφ = π
    ∂tπ = cM²∂xxφ − μ²φ − gW(x−X)
    dX/dt = p/M
    dp/dt = g∫W'(x−X)φ(x,t) dx

These remain dimensionless toy equations. M, μ, g, cM and W are not approved mana constants. Source and force must come from the same interaction Hamiltonian; no externally prescribed body thrust is permitted.

Retain the Phase 8EC conventions:

    eM = (π² + cM²(∂xφ)² + μ²φ²)/2
    PM = −π∂xφ
    SM = −cM²π∂xφ
    ΠM = (π² + cM²(∂xφ)² − μ²φ²)/2

Derive the discrete boundary fluxes from the semi-discrete equations and verify signs against these conventions. Do not copy signs from a different stress-tensor convention without checking.

## 4. Local non-periodic spatial operator

Replace the periodic Fourier-spectral derivative with a local finite-difference operator on [xL,xR]. Preferred starting point: a diagonal-norm summation-by-parts (SBP) first-derivative operator D satisfying:

    H D + Dᵀ H = B
    B = diag(−1, 0, …, 0, +1)

H must be a positive norm matrix. Construct the second derivative in a compatible SBP form, or use a first-order-in-space reduction with an explicit energy estimate. State the exact stencil, boundary closure, order, norm matrix and refinement sequence. Do not call an arbitrary one-sided stencil SBP without verifying the identity.

A compatible second-derivative form is schematically:

    D₂ = H⁻¹(−Dᵀ H D + B S)

where S is the boundary derivative operator; the exact SBP family and closure must be supplied. This schematic relation does not replace the actual boundary terms or SAT penalties.

## 5. Boundary treatment and energy estimate

Use characteristic/outgoing boundary conditions for the wave part, imposed weakly with a stable simultaneous-approximation-term (SAT) penalty or an equivalently energy-stable construction. Derive the semi-discrete energy estimate before selecting penalty parameters.

The Klein–Gordon mass term means a simple first-order Sommerfeld condition is an asymptotic approximation, not an exact transparent boundary for all frequencies. Compare:

1. characteristic/Sommerfeld conditions with quantified reflection over a declared frequency band;
2. a higher-quality non-reflecting treatment, such as a derived discrete Dirichlet-to-Neumann/convolution boundary if practical;
3. a sponge retained only as an explicit auxiliary absorber, never as a substitute for boundary analysis.

Keep the physical computational boundary, numerical boundary condition and sponge region distinct. Report reflected energy/momentum, transmitted boundary flux and sponge receipts separately.

For the undamped field/body system, derive the discrete counterpart of:

    d/dt(E_field + E_body + E_interaction) = −[S_M]_(xL)^(xR)

with exact signs and boundary work terms. The momentum identity must include [ΠM] and body/field exchange. Boundary momentum transport is a flux, not a hidden conservation failure. Integrate sponge energy and momentum receipts from the actual damping terms, separately from boundary flux.

Choose a time integrator compatible with the semi-discrete stability bound. Record convergence order and a step restriction derived from grid spacing, wave speed and operator spectral bound. Reject unstable or under-resolved steps.

## 6. Prepared initial state

Phase 8EC's initial travelling packet and active body coupling are not a complete preparation protocol. Test two distinct experiments.

**A — stationary dressed body:** find a stationary field/body state at X=0, p=0, satisfying the selected boundary conditions and:

    F_body(0) = g∫W'(x)φ₀(x) dx ≈ 0

State the preparation method, function space, boundary conditions and whether energy is bounded below. A converged nonlinear solve alone does not prove stability.

**B — explicit preparation/turn-on:** if no acceptable stationary state exists, model a time-dependent coupling g(t), source protocol or field-assembly event. Book all preparation work and momentum in the same ledger. The initial state may not be inserted for free.

Every result must identify which initialisation is used; do not blend these experiments.

## 7. Bound field versus outgoing radiation

A spatial near/far split does not identify a bound mode. Use and justify one of:

- linearised normal-mode/eigenfunction analysis about the stationary dressed-body state;
- spectral projection onto discrete bound modes and continuum/radiative subspace;
- flux-based radiation measurement on a control surface outside the interaction region, with demonstrated surface-placement independence.

The decomposition must be orthogonal or quantify its cross-term. Report bound-mode energy/momentum, radiation energy/momentum, boundary flux and absorber receipt independently. Persistent near-body amplitude is not automatically a stable reservoir.

## 8. Single-stroke acceptance gate

Do not add repeated pulses or braking cycles until one stroke passes all gates:

1. Establish a prepared baseline with negligible residual force and bounded field energy.
2. Apply one explicitly parameterised field perturbation or controlled preparation event; derive body force from the interaction.
3. Track body momentum while the outgoing disturbance leaves the interaction region.
4. Separate bound and radiative field components.
5. Continue after the main outgoing pulse crosses the measurement surface.
6. Show final body momentum approaches a stable plateau within a predeclared tolerance/time window.
7. Repeat under grid refinement, larger domain, changed boundary placement and changed boundary treatment.
8. Reverse the perturbation and test zero coupling as sign/null controls.
9. Close energy and momentum ledgers including body, field, interaction, boundary flux, preparation work and absorber.

Accept only if impulse is converged, boundary/sponge independent, preparation accounted for, decomposition justified and late momentum stable. Otherwise mark UNKNOWN/BLOCKED, not PASS.

## 9. Required run metadata

Record source and solver revision; operator family and exact stencil; domain, grid, time step, final time and stability bound; initial-state type; all dimensionless parameters; field/body initial and final states; field, body and interaction energies; boundary energy and momentum fluxes; absorber receipts; preparation work/momentum; bound/radiation decomposition and cross-term; reflection versus frequency; residual force; late-time plateau estimate; refinement/domain/boundary/profile sensitivity; warnings and failed gates.

Declare tolerances before production runs and tighten them under refinement. Report absolute and normalised residuals. Do not select tolerances after inspecting results.

## 10. Failure classification

| Condition | Classification |
|---|---|
| SBP identity or energy estimate fails | INVALID NUMERICAL METHOD |
| Boundary reflection contaminates interaction window | BOUNDARY FAILURE |
| Ledger residual does not converge | CONSERVATION FAILURE |
| Result varies materially with domain/boundary/sponge placement | BOUNDARY-DEPENDENT / UNKNOWN |
| Prepared state has residual force or unbounded energy | INITIAL-STATE FAILURE |
| Bound/radiation split is unjustified | MODE-IDENTIFICATION UNKNOWN |
| Body momentum has no stable plateau | NO ACCEPTED SINGLE STROKE |
| Reversed perturbation fails sign reversal | RECIPROCITY FAILURE |
| Zero coupling produces impulse | NULL-CASE FAILURE |
| All numerical gates pass | ACCEPTED TOY-MODEL STROKE ONLY |

Even the final status does not prove mana propulsion or a mortal spell.

## 11. Deliberately deferred

Before the 1D single-stroke gate passes, do not add repeated acceleration/braking pulses, reservoir depletion/replenishment, a 3D mana multiplet, finite-body/organ stress, biological tolerance, neural interface, environmental shock/heat/debris mitigation, passengers/cargo, numerical performance/cost claims, Construction mappings, Arcana forms or executable spells.

After a single 1D stroke passes, investigate repeated cycles and reservoir depletion/replenishment. Only later widen to the full Coupled Movement Envelope.

## 12. Canon and owner-direction boundary

**Canon-grounded:** mana is a physical field with internal degrees of freedom; force changes momentum; closed-system energy and momentum are conserved; mana disturbances propagate finitely; mana, energy, force, coupling and effect are distinct; spells require physical mechanisms.

**Owner-directed:** mortal apparent teleportation is extreme-speed movement through ordinary space; true teleportation is god-tier direct relocation. These definitions are unchanged.

**Provisional:** scalar field/body Hamiltonian, field-recoil propulsion, SBP family, boundary treatment, dressed state and propulsion pulse. No canonical source, Arcana vocabulary, Construction, parser, compiler, runtime, executor or production website is changed.

## 13. Research references

1. Mattsson & Nordström (2004), "Summation by parts operators for finite difference approximations of second derivatives", *Journal of Computational Physics* 199, 503–540. https://doi.org/10.1016/j.jcp.2004.03.001
2. Svärd & Nordström (2014), "Review of summation-by-parts schemes for initial–boundary-value problems", *Journal of Computational Physics*. https://doi.org/10.1016/j.jcp.2014.02.031
3. "An Energy-Based Summation-by-Parts Finite Difference Method for the Wave Equation in Second Order Form" (2022), *Journal of Scientific Computing* 91, 52. https://doi.org/10.1007/s10915-022-01829-4
4. Tong, *Lectures on Quantum Field Theory*, §1.3, for translation symmetry and Noether currents. https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html

These sources support numerical-method design principles; they do not establish mana, magical propulsion or real-world field-recoil flight.

## 14. Blocked acceptance cases

P8ED-001–P8ED-024 cover: SBP identity; exact boundary closure; energy-stable SAT; local finite propagation; energy-flux signs; momentum-flux signs; separate boundary/sponge ledgers; reflection measurement; boundary-placement convergence; domain-size convergence; derived time-step bound; prepared stationary state; explicit preparation work; residual-force check; bounded initial energy; bound/radiation decomposition; quantified cross-term; stable late-time impulse; reversed-pulse sign control; zero-coupling null control; grid/time refinement; reproducibility metadata; deferral of repeated cycles; and preservation of the mortal-speed/portal/god-tier hierarchy.

**Acceptance status:** design specification only. No solver implementation, numerical run or test execution occurred in Phase 8ED.
