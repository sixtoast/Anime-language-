# WP-B3.5 — Unified Field Dynamics and Model-Selection Gate

**Status:** Provisional synthesis and decision gate; no mana model selected  
**Date:** 2026-12-26  
**Finding:** WPB35-UNIFIED-DYNAMICS-GATE-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0, WP-B1, WP-B2, WP-B2.1, WP-B3.1–B3.4; Phase 8EA, Phase 8DZ and Phase 8EF  
**Scope:** Synthesis of field ontology, equilibrium candidates, linear dynamics, stability, causal propagation, energy/momentum transport, matter coupling and simulation-readiness criteria.

## 1. Executive decision

WP-B3.1–B3.4 establish a mutually compatible *benchmark family* for studying small mana-field disturbances. They do not establish the true mana action or select its ontology.

The synthesis yields the following decisions:

1. **Retain the field as the source-supported physical entity.** The project may continue to represent it provisionally by one or more real field variables, but the number, type and transformation properties of those variables remain open.
2. **Use the quadratic multi-component action as a comparison framework, not canon.** It is the smallest useful family that exposes kinetic mixing, anisotropy, mode spectra, energy flux and momentum flux without prematurely selecting a particular vacuum or coupling.
3. **Treat A/B/C as alternative vacuum/potential structures, not three separate propagation theories.** Each can be placed over a compatible kinetic/gradient sector, subject to its own stability and symmetry assumptions.
4. **Separate stability, hyperbolicity and causality.** Positive energy near a vacuum does not alone prove a well-posed initial-value problem; hyperbolicity does not by itself prove a chosen speed bound; a group velocity is not generally the causal front speed.
5. **Keep energy and momentum ledgers together.** Any physical field–matter interaction must derive reciprocal exchange from a common action or an equally explicit constitutive law, and include interaction, medium and support degrees of freedom where relevant.
6. **Do not infer mana–spacetime coupling.** A symmetric stress tensor or a conserved momentum current does not imply that mana gravitates or couples to geometry in any particular way.
7. **Do not extend Phase 8EF into a multi-component mana simulation yet.** First specify an owner-approved action/constitutive model, matter coupling, units/normalisation, initial and boundary conditions, and acceptance criteria.

**Gate result:** the project is ready to define a minimum mathematical *benchmark contract* and collect owner decisions. It is not ready to select a mana microphysics model or make propulsion-performance claims.

## 2. Evidence hierarchy

### 2.1 Source-constrained project statements

The current source-constrained baseline records:
- mana as a physical field \(\Psi_M(x,t)\);
- mana normally existing throughout space near equilibrium;
- meaningful magical configurations as organised excitations;
- finite propagation, with the current source constraint \(v_M\leq c\);
- mana may carry energy but is not energy itself;
- physical control patterns, rather than semantic intent, determine field response;
- closed systems conserve total energy and momentum.

These statements do not specify a field component count, scalar/vector/tensor character, gauge structure, action, potential, vacuum symmetry, constitutive matrices, field–matter interaction, physical units or a gravitational coupling.

### 2.2 Mathematical results conditional on a benchmark

The B3 derivations are conditional on explicit model assumptions. Their equations are correct within those assumptions; they are not observations of mana. A candidate model that violates an assumption must re-derive the affected results rather than inherit them by name.

### 2.3 Open proposals

The following remain proposals, not approved canon:
- treating \(\eta^A\) as a real scalar multiplet;
- selecting a two-derivative local action;
- identifying \(K_t\) and \(K^{ij}\) as mana constitutive matrices;
- selecting any of the A/B/C vacuum candidates;
- selecting a local potential coupling \(U_{\mathrm{int}}\);
- interpreting the current speed bound specifically as a front/characteristic-speed bound;
- applying field recoil to mortal propulsion.

## 3. Unified benchmark family

### 3.1 General multi-component quadratic model

For comparison, take \(N\) real components \(\eta^A(x,t)\) and

\[
\mathcal L_M=
\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
-\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
-V_M(\boldsymbol\eta).
\]

Assumptions for this benchmark:
- \(K_t\) is a constant, symmetric, positive-definite \(N\times N\) matrix;
- the combined spatial quadratic form is real and symmetric, with the required index symmetry \(K^{ij}_{AB}=K^{ji}_{BA}\);
- the potential is sufficiently differentiable and bounded below in the region of interest;
- there is no explicit spacetime dependence in the isolated-field action;
- higher-time-derivative operators are absent from the leading model.

Kinetic mixing is allowed: \(K_t\) need not be diagonal in the initially chosen component basis. Spatial mixing and anisotropy are allowed through \(K^{ij}\). A change of field basis can simplify a positive kinetic matrix, but does not by itself prove that the resulting basis directions are separately observable physical species.

### 3.2 Equations of motion

The canonical field momentum is

\[
\boldsymbol\pi=K_t\dot{\boldsymbol\eta}.
\]

The Euler–Lagrange equations are

\[
K_t\ddot{\boldsymbol\eta}
-\partial_i(K^{ij}\partial_j\boldsymbol\eta)
+\nabla_{\eta}V_M=0.
\]

For constant matrices this becomes

\[
K_t\ddot{\boldsymbol\eta}
-K^{ij}\partial_i\partial_j\boldsymbol\eta
+\nabla_{\eta}V_M=0.
\]

This is the common dynamical starting point for B3.1–B3.4. It is not the only possible mana equation; nonlinear, nonlocal, constrained, gauge, dissipative or higher-order descriptions remain possible if supported by future source evidence.

### 3.3 Linearisation around an equilibrium

Let \(\boldsymbol\eta_0\) satisfy

\[
\nabla_\eta V_M(\boldsymbol\eta_0)=0,
\]

and write \(\boldsymbol\eta=\boldsymbol\eta_0+\boldsymbol\xi\). Define the Hessian

\[
M^2_{AB}=
\left.\frac{\partial^2V_M}{\partial\eta^A\partial\eta^B}\right|_{\eta_0}.
\]

The linearised equations are

\[
K_t\ddot{\boldsymbol\xi}
-K^{ij}\partial_i\partial_j\boldsymbol\xi
+M^2\boldsymbol\xi=0.
\]

For a plane-wave ansatz \(\boldsymbol\xi=\mathbf e\,e^{i(\mathbf k\cdot\mathbf x-\omega t)}\),

\[
\boxed{
\left[k_i k_jK^{ij}+M^2-\omega^2K_t\right]\mathbf e=0.
}
\]

The dispersion branches satisfy

\[
\det\left[k_i k_jK^{ij}+M^2-\omega^2K_t\right]=0.
\]

This matrix equation is the common spectral object. It includes kinetic mixing, gradient mixing, anisotropy and potential-induced mode mixing. A diagonal normal-mode representation may exist for a particular background and wave vector, but it need not be a single wave-vector-independent basis in all anisotropic models.

## 4. Stability, hyperbolicity and causality are separate gates

### 4.1 Energetic stability near an equilibrium

For the quadratic benchmark, the perturbation energy density is

\[
u^{(2)}=
\frac12\dot{\boldsymbol\xi}^{T}K_t\dot{\boldsymbol\xi}
+\frac12\partial_i\boldsymbol\xi^{T}K^{ij}\partial_j\boldsymbol\xi
+\frac12\boldsymbol\xi^{T}M^2\boldsymbol\xi.
\]

Useful sufficient local conditions are:
- \(K_t\) positive definite;
- the spatial gradient quadratic form non-negative for every real spatial gradient;
- \(M^2\) positive semidefinite at the equilibrium.

A negative Hessian eigenvalue indicates a local instability in the corresponding direction. A zero Hessian eigenvalue can be a symmetry-protected flat direction, a marginal mode, or an accidental degeneracy; it must not automatically be called a Goldstone mode.

These local conditions do not prove global stability, nonlinear stability, absence of solitonic instabilities, or stability under coupling to matter.

### 4.2 Hyperbolicity and a well-posed initial-value problem

The principal (highest-derivative) part determines the characteristic structure. For a unit spatial direction \(\mathbf n\), define

\[
K(\mathbf n)=n_i n_jK^{ij}.
\]

The characteristic squared speeds of the two-derivative constant-coefficient benchmark solve the generalised eigenvalue problem

\[
K(\mathbf n)\mathbf e_a
=c_a^2(\mathbf n)K_t\mathbf e_a.
\]

With positive-definite \(K_t\), symmetric non-negative \(K(\mathbf n)\) gives real non-negative eigenvalues in this restricted model. Degenerate modes and the chosen first-order reduction still need to be checked for strong hyperbolicity and well-posedness, particularly for variable coefficients, constraints or boundaries.

The project must not use “stable”, “hyperbolic” and “causal” as synonyms. They answer different questions:
- energetic stability: does perturbation energy remain bounded in the regime?
- hyperbolicity: does the PDE have a well-posed evolution with real characteristic structure?
- causality: do the characteristic domains respect the intended maximum signal/front speed?

### 4.3 The \(v_M\leq c\) constraint

For an anisotropic system, the characteristic speed depends on direction and branch. A natural causal gate for a local two-derivative theory is

\[
\sup_{\mathbf n,a}c_a(\mathbf n)\leq c,
\]

where \(c\) is the project's adopted causal speed. If the medium has a preferred rest frame, the frame in which this bound applies must be stated.

This is a proposed mathematical interpretation of the source constraint, not an owner-approved canon clarification. B3.1 established why phase and group velocities are not generally interchangeable with a causal front speed. In a dispersive effective theory, high-frequency behaviour and the theory's domain of validity must also be specified before identifying a front speed.

**Owner decision remains open:** does the existing \(v_M\leq c\) statement constrain characteristic/front propagation, every group velocity, or a more narrowly defined mana signal speed?

## 5. Shared energy and momentum structure

For the isolated, homogeneous benchmark, B3.3 and B3.4 give:

\[
u_M=
\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
+\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
+V_M,
\]

\[
S_M^i=-\dot{\boldsymbol\eta}^{T}K^{ij}\partial_j\boldsymbol\eta,
\]

\[
g_i=-\pi_A\partial_i\eta^A,
\]

\[
\Pi_{ij}=
(K^{jk}\partial_k\boldsymbol\eta)_A\partial_i\eta^A
+\delta_{ij}\mathcal L_M.
\]

Under the benchmark assumptions and equations of motion,

\[
\partial_tu_M+\partial_iS_M^i=0,
\qquad
\partial_tg_i+\partial_j\Pi_{ij}=0.
\]

These are local conservation laws. Their finite-volume forms identify energy and momentum crossing the boundary. They are not independent optional diagnostics: a physical interaction or propulsion proposal must close both ledgers with the same subsystem definitions.

If damping, gain, explicit spacetime dependence, a prescribed background, an interface, or a material coupling is introduced, the right-hand sides and total system must be re-derived. A loss term in a reduced field equation means transfer to omitted degrees of freedom only if those degrees of freedom are actually represented in the complete model.

### 5.1 Canonical versus symmetric stress-energy

The canonical Noether tensor follows from translation symmetry. In Lorentz-invariant theories, an appropriate Belinfante–Rosenfeld improvement can yield a symmetric tensor without changing the conserved total charges under suitable boundary conditions. A scalar field with the standard canonical kinetic term has the familiar symmetric tensor.

An anisotropic medium generally selects a preferred frame and breaks Lorentz invariance. The project must not symmetrise its canonical current by aesthetic preference and then call that unique physical stress. A metric/Hilbert stress tensor requires a specified covariant action and a declared coupling to the metric. No such mana–gravity coupling is approved.

## 6. Matter coupling and total conservation

A minimal illustrative conservative coupling is

\[
\mathcal L_{\mathrm{total}}
=\mathcal L_M(\eta,\partial\eta)
+\mathcal L_{\mathrm{mat}}(\chi,\partial\chi)
-U_{\mathrm{int}}(\eta,\chi).
\]

For this restricted non-derivative interaction, the field and matter subsystems exchange energy and momentum. Their separate currents need not be conserved. The complete translation-invariant action has a conserved total Noether current, including the interaction contribution.

This is a template, not a selected mana coupling. Derivative couplings, finite-size biological interfaces, dissipative response, memory effects, constraints and medium degrees of freedom require additional terms and a fresh derivation.

Minimum coupling requirements:
1. Identify the actual matter degrees of freedom: caster tissue, specialised interface, external medium, or another explicitly modelled subsystem.
2. Specify which mana variables couple to which matter variables and through what local or nonlocal operators.
3. Derive the field equation and matter force/response from one common action or a closed constitutive law.
4. Include interaction energy and momentum, or clearly define a non-overlapping subsystem partition with the exchange terms.
5. Model external supports and prescribed inhomogeneities dynamically, or record their energy/momentum input.
6. State whether the coupling is conservative, dissipative, active, or a combination, and identify the degrees of freedom receiving any transferred energy.

A force on the caster must not be inserted by hand. Its reciprocal field/medium exchange must be present in the same model.

## 7. Field ontology: fundamental variables versus derived observables

The project currently has a list of candidate mana properties, but that list must not be mistaken for a list of independent field variables.

A disciplined ontology separates:

| Layer | Meaning | Examples in the benchmark | Status |
|---|---|---|---|
| Fundamental dynamical variables | Quantities whose evolution is solved | \(\eta^A\), or a future alternative field variable | Component type/count open |
| Constitutive/action structure | Defines dynamics and response | \(K_t\), \(K^{ij}\), \(V_M\), couplings | Not selected |
| Derived local observables | Calculated from variables and action | \(u_M\), \(\mathbf S_M\), \(\mathbf g_M\), \(\Pi_{ij}\) | Conditional benchmark formulae |
| Mode descriptors | Properties of solutions around a background | \(\omega_a(\mathbf k)\), polarisation vector, group velocity | Background-dependent |
| Operational/control variables | What a caster or device can prepare or manipulate | source profile, boundary condition, control pattern | Physical mapping unresolved |
| Information/semantic layer | Meaning assigned by an agent or formal language | spell intention, Arcana expression | Not a fundamental field source |

“Phase”, “coherence”, “frequency”, “orientation”, “information structure” and “susceptibility” must each be classified as a fundamental variable, a derived observable, a state descriptor or a control parameter before implementation. A term must not be made an independent degree of freedom simply because it is useful in prose.

### 7.1 Internal orientation and physical observability

An internal component basis is not automatically a physical orientation that a caster can perceive or control. If a field-basis transformation leaves all observables and couplings unchanged, the basis labels may be representational redundancy. An internal direction becomes operationally meaningful only if a symmetry, coupling, boundary condition or measurement distinguishes it.

A physical internal orientation therefore needs:
- a defined transformation law;
- an observable or coupling that detects it;
- a rule for how it changes under propagation and interaction;
- a measurable distinction from a mere change of component basis.

No such full mapping has been selected.

## 8. A/B/C candidate compatibility matrix

The three candidates describe different equilibrium/potential structures. They can share a kinetic/gradient sector but predict different low-energy mode content and defects.

| Question | A — isolated equilibrium | B — continuous internal symmetry | C — discrete multiple minima |
|---|---|---|---|
| Simplest vacuum structure | One isolated minimum | Continuous vacuum manifold | Two or more disconnected minima |
| Hessian at a stable vacuum | Positive eigenvalues in simplest non-degenerate case | Radial direction positive; symmetry direction flat for exact global symmetry | Positive local curvature at each isolated minimum |
| Low-energy modes | All modes gapped in simplest model | Goldstone mode(s) if exact continuous global symmetry and assumptions hold; radial mode may be massive | No symmetry-required Goldstone mode |
| Domain walls | Not implied | Not generally implied by connected vacuum manifold alone | Possible between disconnected vacua |
| Extra assumptions | Unique global minimum and stable potential | Exact symmetry, spontaneous breaking, suitable field theory assumptions; gauge/local symmetry changes interpretation | Degenerate or sufficiently long-lived minima and admissible boundary conditions |
| Propagation sector | Same general \(K_t,K^{ij}\) framework | Same framework, with symmetry constraints on \(K,V\) | Same framework, with discrete symmetry constraints on \(V\) |
| Momentum/energy accounting | B3 ledgers apply conditionally | B3 ledgers apply conditionally to each mode | B3 ledgers apply conditionally, including wall momentum |
| What is not inferred | No proof of single component | No free energy, free momentum or automatically observable angle | No guaranteed stable wall, wall mobility or useful reservoir |

**No candidate is preferred by the B3 derivations alone.** The propagation and conservation machinery does not decide the vacuum structure.

## 9. Causality, dispersion and effective descriptions

The B3 sequence distinguishes:
- phase velocity: phase-front motion of a monochromatic component;
- group velocity: local motion of a narrow-band wave-packet envelope in the relevant approximation;
- energy velocity: energy flux divided by energy density when this ratio is meaningful;
- characteristic speed: propagation speed of the PDE's characteristic surfaces;
- front/signal speed: earliest causal influence in the full theory.

These quantities may coincide in special nondispersive models but must not be equated universally. In anisotropic media, the corresponding vectors need not be parallel to the wave vector. In lossy or frequency-dependent media, a reduced mana-only theory can omit energy and momentum stored in material response.

A higher-derivative effective action also requires care. Non-degenerate higher-time-derivative Lagrangians can introduce Ostrogradsky instabilities; special degenerate structures and effective-theory order reduction are important exceptions. Therefore:
- retain the two-derivative action as the baseline benchmark;
- introduce higher-derivative corrections only with an explicit cutoff and regime of validity;
- distinguish physical extra modes from spurious roots outside the effective theory's domain;
- check the full coupled equations for stability and hyperbolicity;
- do not assume every higher-derivative term is automatically pathological, or automatically safe.

## 10. Minimum viable benchmark contract

The following is the minimum *research contract* for a future numerical model. It is deliberately not a completed mana model.

### Required before a multi-component simulation

1. **Variable declaration:** component count, mathematical type, units or explicit dimensionless normalisation, transformation law and constraints.
2. **Action/constitutive declaration:** kinetic, gradient, potential and any allowed higher-order terms; field domain and boundary terms.
3. **Background declaration:** chosen equilibrium, symmetry assumptions, stability domain and initial state.
4. **Propagation declaration:** dispersion relation or principal symbol, characteristic speeds by direction, causal frame and cutoff.
5. **Matter declaration:** caster/medium degrees of freedom and their equations of motion.
6. **Coupling declaration:** field–matter interaction, derived reciprocal force, dissipation/gain channels and interaction storage.
7. **Conservation declaration:** complete energy and momentum ledgers, including interfaces, supports and external control.
8. **Boundary declaration:** domain, boundary conditions, incoming/outgoing fluxes, interface dynamics and treatment of reflections.
9. **Numerical declaration:** discretisation, discrete energy/momentum identities, convergence strategy, solver tolerances and failure criteria.
10. **Evidence declaration:** which tests are mathematical consistency checks, which are numerical validation, and which would constitute physical evidence. These categories must never be conflated.

### Optional until justified

- quantum/particle interpretation;
- mana quantisation;
- coupling to gravity or spacetime geometry;
- stable localised mana reservoirs;
- nonlinear mode conversion;
- biological sensing or control of internal orientation;
- portal or teleportation mechanisms;
- propulsion performance estimates.

## 11. Model-selection gates and owner decisions

| Gate | Decision required | Why it cannot be silently assumed |
|---|---|---|
| G1 — ontology | What are the fundamental mana variables and their transformation type? | Determines the correct action and observable content. |
| G2 — symmetry/vacuum | Which, if any, of A/B/C is supported? | Determines equilibrium modes, defects and low-energy behaviour. |
| G3 — spacetime symmetry | Lorentz-invariant vacuum, preferred-frame medium, or a more general structure? | Determines principal symbol, stress interpretation and causal frame. |
| G4 — speed bound | What exactly does \(v_M\leq c\) constrain? | Prevents phase/group/front-speed conflation. |
| G5 — constitutive law | Are \(K_t,K^{ij}\) acceptable leading-order descriptors? | They are a modelling proposal, not source-established mana properties. |
| G6 — matter coupling | What physically couples mana to caster and environment? | Determines whether any force, sensing or propulsion is possible. |
| G7 — momentum partition | Which degrees carry field, interaction and medium momentum? | Needed for recoil and boundary balance. |
| G8 — units/normalisation | What sets the mana field scale, energy scale and coupling strength? | Without it, no SI prediction or biological threshold is meaningful. |
| G9 — numerical purpose | What question should Phase 8EF answer after model selection? | Prevents simulations from becoming an accidental source of canon. |

None of these gates is marked owner-approved by this report.

## 12. Numerical readiness decision

**Current decision: do not extend Phase 8EF to a multi-component mana model yet.**

Phase 8EF currently provides dimensionless scalar prototype evidence and isolated conservation tests. It does not establish physical mana values, units, a biological interaction or a multi-component anisotropic law.

A future prototype becomes justified once G1–G8 have enough approved content to write a single, internally consistent action/constitutive system. The first extension should be a deliberately small validation model, not a full propulsion simulation.

Recommended staged validation after approval:

**N1 — Free multi-component propagation**
- diagonal and mixed kinetic matrices;
- isotropic and anisotropic gradients;
- stable and deliberately unstable Hessian cases;
- numerical dispersion against the analytic eigenvalue problem;
- characteristic-speed checks in all sampled directions.

**N2 — Energy and momentum conservation**
- independently compute energy and momentum residuals;
- test periodic and open boundaries;
- verify boundary flux and finite-volume impulse;
- refine both space and time.

**N3 — Dynamical matter coupling**
- include a mobile caster/body degree of freedom;
- test zero-coupling null behaviour;
- test reciprocal force and energy transfer;
- verify total momentum and energy with no fixed external support.

**N4 — Interfaces and medium response**
- reflection, transmission and mode conversion;
- dynamic interface/support recoil;
- field/medium momentum partition;
- interface storage and dissipative heating.

**N5 — Propulsion acceptance**
- only after N1–N4 pass and biological/control constraints are independently specified;
- test complete repeatable strokes, not isolated impulses;
- no performance claims from a dimensionless toy model.

## 13. Research conclusions and next action

WP-B3.1–B3.4 form a coherent analytical sequence when their assumptions are kept explicit. They supply:
- a conditional wave/dispersion framework;
- a common multi-component quadratic benchmark;
- energy density, flux and exchange;
- momentum density, stress and impulse exchange;
- the conservation requirements for a possible field-recoil mechanism.

They do **not** select mana's component count, vacuum, symmetry, constitutive law, field–matter coupling, causal interpretation, physical units or propulsion performance.

**Recommended next action:** pause broad mathematical expansion and resolve the highest-impact owner decisions in G1–G4. Once the field ontology, vacuum candidate, spacetime symmetry and meaning of the speed bound are clarified, the project can select a defensible leading-order action and then specify matter coupling. This is the shortest route to a simulation that tests the intended theory rather than an arbitrary toy model.

## 14. Research references

These sources support general mathematical methods. They do not provide evidence about mana.

1. David Tong, *Quantum Field Theory*, §1.3.2 — Noether currents and canonical energy–momentum tensor.
2. E. Bernardi, A. Bove and V. Petkov, *The principle of triple hyperbolicity* — principal symbols, hyperbolicity and well-posedness conditions.
3. A. Ganz and K. Noui, “Reconsidering the Ostrogradsky theorem: Higher-derivatives Lagrangians, Ghosts and Degeneracy,” *Classical and Quantum Gravity* 38 (2021) 075005, DOI: 10.1088/1361-6382/abe31d — explains the instability in non-degenerate higher-derivative theories and the role of degeneracy.
4. R. P. Woodard, “The Theorem of Ostrogradsky,” arXiv:1506.02210 — review of the higher-derivative Hamiltonian instability.
5. Heidelberg University, *QFT Lecture Notes*, Chapter 2 — scalar-field stress-energy and conserved four-momentum.
6. Bradshaw, Shi, Boyd and Milonni, “Electromagnetic momenta and forces in dispersive dielectric media,” *Optics Communications* 283 (2010), DOI: 10.1016/j.optcom.2009.10.056 — field/medium momentum partition as a cautionary analogy.

**Final status:** WP-B3.5 completes the analytical synthesis and model-selection gate. No candidate, mana action, coupling, causal reinterpretation, canon rule or implementation is selected. The correct next step is owner clarification, not further parameter invention.
