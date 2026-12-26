# WP-B2 — Mana Equilibrium, Vacuum Structure and Stability Model Comparison

**Status:** Comparative theoretical research; all candidate models provisional  
**Date:** 2026-12-26  
**Finding:** WPB2-MANA-EQUILIBRIUM-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0 source recovery; WP-B1 source-constrained field baseline; Phase 8EA candidate multiplet action

## 1. Executive result

The canonical source says mana normally exists throughout space near equilibrium and that meaningful magical configurations are organised excitations of the field. It does not specify the equilibrium value, the number of stable backgrounds, the field potential, the excitation spectrum or the existence of massless modes.

This report compares three mathematically distinct candidate background structures:

1. **A — unique isolated minimum:** one stable background with a mass gap for all small field modes.
2. **B — continuous vacuum manifold:** a family of equally stable backgrounds related by an exact internal symmetry, with a massless angular mode in the simplest global-symmetry model.
3. **C — discrete multiple minima:** two or more isolated stable backgrounds, with the possibility of domain boundaries between regions in different phases.

All three can be built from positive-kinetic-energy scalar fields with finite-speed Lorentz-invariant propagation. None is selected as the actual mana model. The equations are conditional examples used to identify distinguishing consequences, not claims about canon.

**Main research recommendation:** retain A as the simplest reference benchmark because it is the least structurally committal starting point already compatible with Phase 8EA. Compare it against B and C before deciding whether mana has a unique vacuum, continuous degeneracy or multiple discrete phases. Do not identify the coordinate value zero in any model with “no mana”.

## 2. Canonical constraints inherited by B2

The following are source statements, not results of the candidate models:

- Mana is a fundamental physical field \(\Psi_M(x,t)\).
- Mana normally exists throughout space near an equilibrium state.
- Meaningful magical configurations are organised excitations of the field.
- Scalar shorthand is allowed when direction is irrelevant; fuller notation may include internal orientation/polarisation.
- Mana disturbances propagate finitely, with the current canonical bound \(v_M\leq c\).
- Mana may carry energy but is not identical to energy or free energy.
- Closed systems conserve total energy and momentum.
- Mana responds to physical control patterns, not semantic intent.

B2 may derive consequences from explicitly declared candidate actions. It may not use those consequences to rewrite the source statements or fill unknowns without owner approval.

## 3. Terminology: equilibrium, vacuum and background

These terms must not be treated as interchangeable.

- **Background state:** the field configuration around which a local calculation is organised.
- **Equilibrium:** a state satisfying the relevant stationary field equations and boundary/source conditions. Stability is a further requirement.
- **Stable equilibrium:** a stationary solution whose admissible small perturbations do not grow exponentially in the regime being considered.
- **Vacuum:** in a classical field model, often the lowest-energy source-free state under specified boundary conditions; in quantum field theory, a more precise ground-state concept. The current canon does not define mana's vacuum in either sense.
- **Vacuum manifold:** the set of degenerate minima of a potential, if such degeneracy exists.
- **Excitation:** a departure from a chosen background. Its mode content depends on the action, symmetries and boundary conditions.

A field can be present in a nonzero background even when the perturbation variable used by a model is zero. Thus \(\delta\Psi_M=0\) means “no perturbation relative to the selected background” where that subtraction is defined; it does not mean “mana is absent”.

## 4. Common mathematical assumptions for comparison

For a clean comparison, use flat spacetime, metric signature \((+,-,-,-)\), natural units \(c=\hbar=1\), and real spacetime-scalar field coordinates \(\phi^A\). These are modelling assumptions, not canonical decisions.

A common kinetic term is
\[
\mathcal L_{\mathrm{kin}}=
\frac12\delta_{AB}\,\partial_\mu\phi^A\partial^\mu\phi^B.
\]

The positive-definite internal metric \(\delta_{AB}\) avoids wrong-sign kinetic directions in this baseline. The index \(A\) labels internal components; it is not a spatial index. This does not turn mana into an ordinary spacetime vector field.

A homogeneous source-free equilibrium \(\phi_0^A\) must satisfy
\[
\left.\frac{\partial V}{\partial\phi^A}\right|_{\phi_0}=0.
\]
The Hessian
\[
H_{AB}=\left.\frac{\partial^2V}
{\partial\phi^A\partial\phi^B}\right|_{\phi_0}
\]
determines the quadratic restoring behaviour. With canonical positive kinetic terms, non-negative Hessian eigenvalues are required for linear stability; strictly positive eigenvalues give locally isolated restoring directions. Zero eigenvalues require further analysis: they may be symmetry directions, flat directions or signs of an instability at higher order.

The Lorentz-invariant canonical principal part gives characteristic wavefront speed \(c\) when units are restored. This is compatible with the current mana limit, but does not prove that every possible mana mode has this dispersion relation. Non-canonical derivative terms or medium-dependent constitutive laws can change characteristic cones and must be re-analysed.

## 5. Candidate A — unique isolated equilibrium

### 5.1 Example potential

For an \(N\)-component real scalar multiplet, consider
\[
V_A(\phi)=V_0+
\frac12m^2\,\phi^A\phi_A+
\frac{\lambda}{4}(\phi^A\phi_A)^2,
\]
with \(m^2>0\) and \(\lambda\geq0\).

The field equation is
\[
\Box\phi^A+m^2\phi^A+
\lambda(\phi^B\phi_B)\phi^A=0.
\]

The source-free homogeneous stationary point is
\[
\phi_0^A=0.
\]
Its Hessian is \(H_{AB}=m^2\delta_{AB}\), so all internal directions have positive restoring curvature. It is an isolated local minimum and, for these parameter signs, the unique global minimum in field space.

### 5.2 Small perturbations and spectrum

For small \(\delta\phi^A\), the quartic term is higher order and
\[
(\Box+m^2)\delta\phi^A=0.
\]
For a plane-wave mode,
\[
\omega^2=|\mathbf k|^2+m^2.
\]
Its group speed is
\[
v_g=\frac{|\mathbf k|}{\sqrt{|\mathbf k|^2+m^2}}<1,
\]
while the characteristic wavefront speed of the canonical equation is 1 in natural units. Restoring units, the front speed is \(c\) and the massive-mode group speed is below \(c\).

Every small mode is gapped by \(m\). The static linear response has a finite characteristic length scale proportional to \(m^{-1}\) in natural units. There is no massless internal angular mode in this example.

### 5.3 Interpretation and limits

- There is one preferred source-free background in this candidate.
- Small perturbations have restoring dynamics in every internal direction.
- Long-lived localised configurations are not ruled out, but they are not guaranteed by the quadratic stability calculation. Their existence requires nonlinear solution and stability analysis.
- Environmental variation is not automatic. It requires matter coupling, boundary conditions or another explicitly specified source.
- The coordinate value \(\phi=0\) is the selected background in this parametrisation, not an assertion that mana is absent.

**Distinguishing prediction:** if this model is correct in its simplest regime, there should be no exactly gapless internal mode and no distinct degenerate background phases.

## 6. Candidate B — continuous family of equilibria

### 6.1 Example with exact global internal U(1) symmetry

Use two real scalar components \((\phi_1,\phi_2)\) and
\[
V_B(\phi_1,\phi_2)=V_0+
\frac{\lambda}{4}
\left(\phi_1^2+\phi_2^2-v^2\right)^2,
\qquad \lambda>0,\;v>0.
\]

This potential is invariant under rotations in the internal \((\phi_1,\phi_2)\) plane. Its source-free minima satisfy
\[
\phi_1^2+\phi_2^2=v^2.
\]
The vacuum manifold is a circle rather than one isolated point.

Choose one representative minimum, \((\phi_1,\phi_2)=(v,0)\), and write radial and angular perturbations locally. The radial direction has positive curvature and mass squared
\[
m_r^2=2\lambda v^2,
\]
whereas the angular direction is flat at quadratic order. With an exact continuous global symmetry, the angular perturbation is a massless Goldstone mode in this classical field model.

### 6.2 Consequences

- There are continuously many degenerate background orientations in internal space.
- Small radial perturbations are gapped; angular perturbations are gapless in the exact-symmetry limit.
- Long-wavelength angular disturbances can have a much longer-ranged response than in Candidate A.
- Different regions could, in principle, settle into different internal orientations. Whether such regions form, persist or interact depends on initial conditions, coupling and dynamics.
- A spatially varying internal orientation is not the same as a spacetime-vector mana field.

The existence of a vacuum manifold does not by itself establish stable localised mana structures. Defects and coherent configurations require separate topology, finite-energy and stability analysis.

### 6.3 Important caveats

The exact global U(1) symmetry is an additional assumption. It is not stated in Magic System v3.0. If the symmetry is only approximate, the angular mode can acquire a small gap. If the symmetry is gauged rather than global, the field content and mode analysis change substantially; that is a different model and is not included here.

The canonical complex shorthand \(\Psi_M=Ae^{i\phi}\) does not prove this U(1) symmetry. A polar amplitude/phase notation is not by itself evidence of a physical continuous internal symmetry.

**Distinguishing prediction:** a truly exact continuous degeneracy produces a gapless angular mode. Evidence against such a mode in the relevant regime would constrain or reject this simplest version.

## 7. Candidate C — multiple discrete equilibria and phase boundaries

### 7.1 Example double-well potential

For a real scalar coordinate \(\chi\), consider
\[
V_C(\chi)=V_0+
\frac{\lambda}{4}(\chi^2-v^2)^2,
\qquad \lambda>0,\;v>0.
\]
The minima are
\[
\chi_0=+v\quad\text{or}\quad\chi_0=-v.
\]
Both are isolated and degenerate. The Hessian at either minimum is
\[
V_C''(\pm v)=2\lambda v^2>0,
\]
so small local perturbations are massive with \(m^2=2\lambda v^2\).

This model has two discrete source-free equilibrium phases, rather than Candidate A's single minimum or Candidate B's continuous family.

### 7.2 Domain boundaries

If different spatial regions occupy different minima, a transition layer can connect them. In the ideal one-dimensional static model with canonical kinetic term, the familiar kink profile is
\[
\chi(x)=v\tanh\left(v\sqrt{\frac{\lambda}{2}}\,x\right).
\]
This illustrates a finite-width domain wall between the two phases. Its existence is a consequence of this particular potential and boundary conditions, not a mana fact.

A domain wall is not automatically a useful magical structure. Its formation energy, stability in three dimensions, interactions with matter and response to perturbations would all need to be calculated.

### 7.3 Biasing one phase

A small symmetry-breaking term could make one minimum lower in energy than the other. Then the higher-energy phase could be metastable rather than exactly degenerate. Transitions could proceed through nucleation or domain-wall motion, depending on the dynamics.

That would introduce possible environmental/history dependence, but it would also require a physical mechanism for changing the effective potential. The model cannot simply declare that locations have different phases because the story needs them to.

**Distinguishing prediction:** multiple discrete phases can support interfaces between regions in different backgrounds. Their observable properties and persistence depend on wall tension, phase bias and nucleation dynamics.

## 8. Comparison

| Feature | A: unique minimum | B: continuous manifold | C: discrete minima |
|---|---|---|---|
| Source-free equilibrium set | One point | Continuous circle in example | Two points in example |
| Small-mode spectrum | All gapped | One radial gapped mode and one gapless angular mode | Gapped around either minimum |
| Internal symmetry | Optional symmetry of potential, unbroken at origin | Exact global U(1), spontaneously broken | Discrete \(\mathbb Z_2\) symmetry in symmetric example |
| Long-range low-energy mode | No in massive example | Yes, angular Goldstone mode | No in simple example |
| Distinct phase domains | Not in the simplest model | Different internal orientations possible | Two discrete phases possible |
| Domain walls | Not implied | Not implied by circle vacuum topology | Natural interfaces between disconnected minima |
| Environmental phase changes | Requires explicit source/coupling | Possible with explicit sources or symmetry breaking | Possible with bias/nucleation dynamics |
| Main extra assumption | Positive mass term and stable potential | Exact continuous internal symmetry | Discrete symmetry and degenerate minima |
| Key discriminator | Absence of gapless modes and unique background | Gapless angular mode | Multiple phases and interfaces |

No row is a direct observation about mana. These are conditional predictions that would distinguish the example models if the relevant observables could be defined.

## 9. How matter and environment could shift equilibrium

The Phase 8EA benchmark uses a phenomenological local interaction of the form
\[
\mathcal L_{\mathrm{int}}=-\rho\,U(\phi).
\]
If a suitable matter rest-density field \(\rho\) is approximately static and homogeneous, the illustrative effective potential becomes
\[
V_{\mathrm{eff}}(\phi;\rho)=V(\phi)+\rho U(\phi).
\]
A background in that environment must satisfy
\[
\frac{\partial V_{\mathrm{eff}}}{\partial\phi^A}=0,
\]
and its local stability depends on the Hessian of \(V_{\mathrm{eff}}\).

This shows how a material environment could shift a preferred field configuration in a model. It does **not** establish that mana equilibrium varies with geography, temperature, living organisms or ambient mana density. Those effects require a justified covariant matter action and a specified \(U\), not an arbitrary environmental dial.

A changing effective minimum also entails energy and momentum exchange with the matter source. The source cannot be treated as an immovable background if the calculation claims a closed-system conservation result.

## 10. Energy of the equilibrium state

The additive constant \(V_0\) does not change the flat-spacetime scalar equations of motion in these examples. In a nongravitating field calculation it is common to subtract the minimum of the potential when calculating excitation energies relative to the background.

However, if mana couples to spacetime geometry, an absolute vacuum-energy contribution may become physically relevant. Because mana–spacetime coupling is not established, we cannot decide whether the constant is physically observable, removable by convention, or contributes to a gravitational source.

Therefore:
- do not state that mana equilibrium has zero physical energy density;
- do not state that it has nonzero physical energy density;
- distinguish energy differences above a selected background from the absolute background contribution;
- do not use an arbitrary constant offset as a source of usable energy;
- any future gravity-coupled model must specify how vacuum energy enters its stress-energy source.

## 11. Stability and propagation acceptance tests

Every candidate that advances beyond paper comparison must pass:

1. **Stationarity:** solve the background field equations with declared sources and boundary conditions.
2. **Hessian:** compute all eigenvalues of the quadratic fluctuation operator; identify positive, zero and negative directions.
3. **Mode spectrum:** derive dispersion relations for every perturbation branch.
4. **Finite propagation:** derive characteristic cones/front speeds, not merely group velocities, and show no control signal exceeds the canonical bound.
5. **Energy boundedness:** establish the Hamiltonian is bounded below in the operating domain.
6. **Hyperbolicity:** establish a well-posed initial-value problem.
7. **Nonlinear stability:** test whether finite perturbations remain bounded, disperse, form stable structures or trigger phase transitions.
8. **Environmental response:** derive shifts from an explicit matter action and track reciprocal exchange.
9. **Boundary sensitivity:** determine whether apparent equilibrium depends on an artificial finite-box boundary.
10. **Background recovery:** establish whether a disturbed region returns to its original state and on what timescale.
11. **Vacuum-energy treatment:** separate relative excitation energy from any absolute contribution.
12. **Numerical convergence:** verify spatial and temporal refinement for any numerical result.

A non-negative Hessian alone is only a local linear test. It does not prove nonlinear or global stability.

## 12. What B2 does and does not tell us about magic

If A is the right model, ordinary mana disturbances may tend to relax towards one preferred background, with no exactly massless internal branch in the simplest regime.

If B is right, mana may have a continuous internal orientation degeneracy and a gapless low-energy mode. This could have consequences for long-range coherence and persistent large-scale field organisation, but it is not yet a spell mechanism.

If C is right, mana may support multiple phases and interfaces between them. This could eventually help explain persistent regional differences or phase-boundary phenomena, but only if the physical coupling and transition dynamics support them.

None of these models yet explains:
- mana's origin;
- why the field exists;
- why it couples to so many physical domains;
- the complete biological interface;
- the operational meaning of mana capacity or throughput;
- how a caster constructs arbitrary stable excitations;
- mana–spacetime coupling;
- Witness, Logos or god-tier spatial relocation.

The three spatial tiers remain separate: ordinary continuous movement, PACT portal transit and god-tier direct spatial relocation are not consequences of choosing an equilibrium potential.

## 13. Current ranking and recommendation

**Reference model: Candidate A.** It is the simplest baseline and adds the fewest structural commitments to the existing Phase 8EA multiplet approach. Its advantage is methodological simplicity, not stronger evidence.

**Primary alternative: Candidate B.** It tests whether the internal orientation/polarisation language might correspond to a continuous internal symmetry with a physically meaningful gapless mode. That is a substantial additional hypothesis and must earn its place.

**Secondary alternative: Candidate C.** It tests whether mana can possess distinct stable phases and phase boundaries. It is particularly relevant to environmental variation, but no such variation is currently established by canon.

Do not combine A, B and C into a hybrid model merely to retain every attractive feature. A hybrid requires its own explicit potential, symmetry, vacuum structure and predictions. Model selection should be driven by source constraints and discriminating consequences, not by narrative convenience.

## 14. Next gate — B2.1 and B3

B2.1 should perform a controlled analytical comparison:
- derive the full Hessian and mode decomposition for A, B and C;
- determine which zero modes are symmetry-protected and which signal instability;
- calculate the static Green's functions/response lengths for the linearised modes;
- derive energy densities and stress-energy for the same actions;
- test the effect of explicit symmetry-breaking and matter-density sources;
- identify which predictions remain distinct after realistic couplings are added.

B3 should then address the propagation spectrum, energy-momentum flux and interaction exchange. Do not begin a propulsion feasibility claim or claim persistent mana reservoirs until these are defined.

## 15. Decision and evidence status

- Canonical field existence and near-equilibrium background: **CANON**.
- Organised excitations: **CANON**.
- Candidate A unique isolated minimum: **HYPOTHESIS / REFERENCE MODEL**.
- Candidate B continuous vacuum manifold and Goldstone mode: **HYPOTHESIS**.
- Candidate C discrete multiple minima and domain walls: **HYPOTHESIS**.
- Actual mana potential, vacuum, equilibrium value, component count and excitation spectrum: **UNKNOWN**.
- Mana environmental phase variation: **UNKNOWN**.
- Absolute equilibrium energy density: **UNKNOWN**.
- Mana–spacetime coupling: **UNPROVEN**.

**B2 result:** the comparison is complete at the analytical model-definition level. No actual mana equilibrium has been identified, no candidate is canon, and no numerical simulation or physical test has been performed.

**Decision ID:** WPB2-MANA-EQUILIBRIUM-01 · **Canon effect:** NONE
