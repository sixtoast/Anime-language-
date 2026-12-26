# WP-B3.2 — Advanced Dispersion, Kinetic Mixing and Internal Mode Structure

**Status:** Provisional analytical extension; no mana mode structure selected  
**Date:** 2026-12-26  
**Finding:** WPB32-ADVANCED-MODES-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0, WP-B1, WP-B2, WP-B2.1, WP-B3.1; Phase 8EA field-action benchmark; Phase 8DZ recoil architecture; Phase 8EF discrete conservation audit  
**Scope:** Multi-component kinetic mixing, normal-mode diagonalisation, anisotropic propagation, internal polarisation/orientation, frequency-dependent dispersion, mode conversion, symmetry breaking, stability and causal characteristics.

## 1. Executive result

WP-B3.1 established the canonical two-derivative Lorentz-invariant benchmark. WP-B3.2 asks what changes when internal components have non-identical kinetic responses, propagation depends on direction, or the local background changes.

The main findings are:

1. A multi-component field generally has a **matrix-valued dispersion problem**, not necessarily one independent Klein–Gordon equation per named component. The physical linear modes are eigenvectors of the coupled kinetic, gradient and mass matrices.
2. Kinetic mixing does not by itself imply a new physical species or a new mana ability. Some mixing is only a choice of field coordinates; it becomes observable when it changes eigenfrequencies, propagation, or couplings to matter and detectors.
3. Anisotropic propagation is mathematically possible if the effective spatial-gradient response distinguishes directions. Its characteristic speeds must be checked in every direction, not only along a preferred axis.
4. Internal orientation/polarisation can label distinct eigenmodes only if the theory supplies distinguishable internal states and an observable coupling or response. An internal index is not an ordinary spatial vector index.
5. A medium, background state or higher-order effective interaction can make dispersion frequency-dependent. A low-energy expansion cannot be extrapolated beyond its cutoff to infer the true high-frequency causal front.
6. Mode conversion requires a coupling mechanism: non-diagonal homogeneous dynamics, nonlinear interactions, an interface, or a spatially/temporally varying background. A constant, already-diagonal linear system does not spontaneously exchange energy between its normal modes.
7. Exact symmetries can protect degeneracies or massless modes; explicit symmetry breaking can gap or mix them. Candidate A, B and C therefore remain useful distinct comparison cases.
8. Positive kinetic energy, gradient stability, a well-posed hyperbolic initial-value problem and causal characteristic cones are independent checks. A plausible dispersion curve alone is not enough.

**Conclusion:** the project can consistently investigate a richer multi-mode mana field without committing to a particular component count or polarisation law. No specific kinetic matrix, anisotropy, mode conversion rule, frequency law, internal symmetry or mana microphysics is selected.

## 2. Evidence boundary and inherited assumptions

### 2.1 Source-supported project constraints

WP-B1 records the current source-grounded baseline:
- Mana is a physical field \(\Psi_M(x,t)\), normally present throughout space near equilibrium.
- Meaningful magical configurations are organised field excitations.
- Disturbances propagate finitely, with the current canonical bound \(v_M\leq c\).
- Mana may carry energy but is not itself energy.
- Closed systems conserve total energy and momentum.
- Mana responds to physical control patterns, not semantic intent.
- The fuller ontology permits internal orientation/polarisation descriptors, but does not specify their mathematical transformation law, component count or constitutive behaviour.

Phase 8EA explicitly treats its scalar multiplet as an internal-component benchmark. Its index \(A\) is not a spacetime vector index. Its positive-definite kinetic metric is a conservative modelling choice, not a canon decision.

### 2.2 Mathematical benchmark assumptions

Unless a section states otherwise, use:
- flat spacetime and metric signature \((+,-,-,-)\);
- natural units \(c=\hbar=1\) during derivations;
- real spacetime-scalar perturbations \(\eta^A\);
- a homogeneous stationary background;
- a local quadratic action with at most two derivatives;
- no gauge constraints in the minimal scalar example.

These assumptions permit clean matrix calculations. They do not assert that the actual mana field is a scalar multiplet, that spacetime is globally flat, or that its complete dynamics are local and two-derivative.

## 3. General quadratic multi-component model

Let \(\boldsymbol\eta=(\eta^1,\ldots,\eta^N)^T\) be perturbations around a chosen homogeneous background. A useful general quadratic benchmark is

\[
\mathcal L_2=
\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
-\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
-\frac12\boldsymbol\eta^{T}M^2\boldsymbol\eta.
\]

Here:
- \(K_t\) is the temporal kinetic matrix;
- \(K^{ij}\) is the spatial-gradient matrix, with internal indices implicit;
- \(M^2\) is the Hessian/restoring-force matrix;
- off-diagonal entries encode mixing between the chosen component coordinates.

The simplest Lorentz-invariant canonical model is the special case where, after a field normalisation, \(K_t=I\), \(K^{ij}=c^2\delta^{ij}I\), and \(M^2\) is the potential Hessian.

For a plane wave \(\boldsymbol\eta=\mathbf a e^{i(\mathbf k\cdot\mathbf x-\omega t)}\), the equations give

\[
\left[M^2+k_i k_jK^{ij}-\omega^2K_t\right]\mathbf a=0.
\]

A non-zero mode vector exists only if

\[
\boxed{\det\left[M^2+k_i k_jK^{ij}-\omega^2K_t\right]=0.}
\]

This is the multi-component dispersion relation. It can produce several branches \(\omega_a(\mathbf k)\), with eigenvectors \(\mathbf a_a(\mathbf k)\). In general, the composition of a mode can depend on its frequency and direction of travel.

## 4. Kinetic mixing and normal-mode diagonalisation

### 4.1 What kinetic mixing means

An off-diagonal entry such as \((K_t)_{12}\neq0\) means the chosen component coordinates have a cross-kinetic term. Similarly, off-diagonal entries in \(K^{ij}\) or \(M^2\) couple component disturbances.

One must not assume that the named components themselves are the propagating modes. The normal modes are the combinations that diagonalise the complete quadratic problem.

If \(K_t\) is symmetric positive definite, define the canonically normalised variables

\[
\boldsymbol\chi=K_t^{1/2}\boldsymbol\eta.
\]

Then the frequency problem becomes an ordinary eigenvalue problem for

\[
K_t^{-1/2}\left(M^2+k_i k_jK^{ij}\right)K_t^{-1/2}.
\]

The eigenvalues are \(\omega_a^2\); the eigenvectors specify the component mixtures.

### 4.2 Coordinate mixing versus physical mixing

A constant invertible field redefinition can move mixing between matrices. Therefore an off-diagonal coefficient by itself is not an observable.

A distinction is essential:

- **Coordinate mixing:** a different basis describes the same physical modes. It creates no new effect.
- **Dynamical mixing:** the eigenmode composition or spectrum changes with momentum, direction, background or environment.
- **Observable mixing:** matter couplings, boundaries or detectors respond differently to the resulting eigenmodes.

Only the latter two can produce measurable physical consequences. A complete model must transform the matter-coupling terms along with the field variables; diagonalising the free-field action while leaving the interaction law unchanged would generally be inconsistent.

### 4.3 Stability conditions

For this benchmark, necessary baseline checks are:

1. \(K_t\) is positive definite, so the propagating scalar degrees of freedom have positive kinetic energy.
2. The mass/Hessian form is non-negative at a stable homogeneous equilibrium, allowing symmetry-protected zero modes.
3. The spatial-gradient form is non-negative for every real wave vector in the intended regime.
4. The resulting principal system has real characteristic speeds and a complete, well-behaved set of characteristic modes.

A negative eigenvalue of \(\omega^2\) at sufficiently small \(k\) signals an instability of the assumed background, not a new useful propagation mode. A negative kinetic eigenvalue is a ghost/negative-energy warning, not a mana resource advantage.

## 5. Anisotropic propagation

### 5.1 Direction-dependent gradient response

The spatial matrix need not be proportional to \(\delta^{ij}\). In a preferred background or medium, different spatial directions can have different propagation responses.

For a unit direction \(\mathbf n=\mathbf k/|\mathbf k|\), define

\[
K(\mathbf n)=n_i n_jK^{ij}.
\]

At sufficiently high frequency relative to the mass terms, the characteristic speeds are determined by the eigenvalues of

\[
C(\mathbf n)=K_t^{-1/2}K(\mathbf n)K_t^{-1/2}.
\]

If its eigenvalues are \(c_a^2(\mathbf n)\), the corresponding high-frequency characteristic speeds are \(c_a(\mathbf n)\) in the two-derivative model.

The causal condition is not merely that one selected speed be below \(c\). Every physical characteristic branch and every allowed propagation direction must remain inside or on the canonical causal cone:

\[
0\leq c_a^2(\mathbf n)\leq c^2
\quad\text{for all physical branches }a\text{ and directions }\mathbf n.
\]

This is a conditional model test, not a newly established mana anisotropy law.

### 5.2 What anisotropy would mean physically

Anisotropy could produce:
- different packet travel times along different directions;
- direction-dependent refraction at an interface;
- preferred orientations for energy and momentum transport;
- direction-dependent mode composition;
- different coupling strengths to an oriented material or biological structure.

It would not automatically mean that mana has a preferred cosmic direction. Anisotropy could be local to a medium, a background configuration, a defect or a field state. A model must identify which of these supplies the preferred structure and whether it moves or reacts.

### 5.3 Group velocity and causal fronts in anisotropic media

For anisotropic dispersion, the group velocity is a vector:

\[
\mathbf v_g=\nabla_{\mathbf k}\omega_a(\mathbf k).
\]

It need not point parallel to \(\mathbf k\). The phase normal and energy/envelope direction can differ.

The causal front is determined by the characteristic structure of the full equations, not inferred solely from one group-velocity measurement. The recent causality literature also cautions that simple inequalities on phase or asymptotic group velocity are not, by themselves, universal proofs of causal propagation. The initial-value problem and its principal symbol must be examined.

## 6. Internal orientation and polarisation

### 6.1 The internal index is not a spatial vector

The project sources permit internal orientation/polarisation descriptors, while Phase 8EA deliberately uses spacetime-scalar components. These statements are compatible.

An internal vector \(\boldsymbol\eta\) lives in a space of field components. A spatial vector lives in ordinary space and transforms under spatial rotations. They are not interchangeable.

For example, rotating the basis of internal components does not necessarily rotate a disturbance's direction of travel. Conversely, a wave travelling along the x-axis does not thereby select the first internal component.

### 6.2 When polarisation is physically meaningful

A polarisation label is physically meaningful only when the theory supplies distinguishable mode states. Examples include:
- different eigenvectors with different dispersion branches;
- degenerate modes that couple differently to a specified oriented detector or material;
- symmetry-defined transformation properties and corresponding selection rules;
- a background that splits otherwise degenerate modes.

If two eigenvectors are exactly degenerate and all interactions respect the relevant internal symmetry, choosing one basis rather than another may be only a representational choice. A preferred polarisation cannot be asserted without an observable that distinguishes it.

### 6.3 Possible physical consequences — conditional only

If a future mana model establishes physical internal polarisation, it could affect:
- which modes a material absorbs or transmits;
- which disturbances couple to a biological control interface;
- whether an interface converts one internal mode into another;
- how a directed field packet carries momentum;
- whether two otherwise similar constructions interact or interfere differently.

None of these consequences is currently established by the source material. In particular, no polarisation-based spell affinity, immunity, colour, sensory channel or control shortcut is introduced here.

## 7. Frequency-dependent dispersion and effective theories

### 7.1 Why frequency dependence appears

Frequency-dependent propagation can arise when:
- the field interacts with a medium whose response varies with frequency;
- a light mode mixes with a heavier internal mode;
- the background itself has a characteristic response time;
- nonlinear interactions become relevant at larger amplitudes;
- the low-energy description is an approximation to a more complete theory.

A useful schematic description is a frequency- and momentum-dependent inverse response matrix:

\[
\mathcal D^{-1}(\omega,\mathbf k)\mathbf a=0.
\]

Its determinant determines the allowed branches. If the response is dispersive or absorptive, the effective coefficients may depend on \(\omega\) and \(\mathbf k\), and the frequencies may acquire imaginary parts representing attenuation or growth.

A real, stable propagating branch requires more than a real part of \(\omega\): the sign of the imaginary part, the energy norm and the background stability must also be checked using a consistent time convention.

### 7.2 Higher-derivative expansion

A low-energy effective model may contain corrections such as

\[
\omega^2=m^2+c_0^2k^2+
\alpha\frac{k^4}{\Lambda^2}+\cdots,
\]

where \(\Lambda\) is a cutoff scale and \(\alpha\) is a dimensionless coefficient in the chosen units.

This expression is useful only in its declared low-energy regime, typically \(k\ll\Lambda\). It is not safe to extrapolate a truncated polynomial to arbitrarily large \(k\). For example, a positive \(k^4\) term can make the group velocity grow without bound if naively treated as a complete equation. That is a failure of the extrapolation as a causal fundamental model, not evidence that mana can send information infinitely fast.

### 7.3 Higher time derivatives and ghosts

Generic non-degenerate higher-time-derivative theories can introduce additional degrees of freedom with unbounded Hamiltonians (Ostrogradsky instabilities). There are special degenerate constructions that evade the simplest theorem, so “any higher derivative is forbidden” would be too strong. Nevertheless, WP-B3.2 adopts the conservative rule: do not add higher-time-derivative terms to a mana action without a full degree-of-freedom and stability analysis.

Higher-spatial-derivative terms are not automatically harmless either: they alter the principal/high-frequency behaviour and need a valid causal completion. A low-energy effective theory must not be mistaken for its unknown ultraviolet completion.

## 8. Mode conversion

### 8.1 Homogeneous, constant system

If the background and all quadratic matrices are constant, one can diagonalise the system into normal modes. In the exactly linear theory, each normal mode then evolves independently. There is no automatic conversion simply because several components exist.

### 8.2 Spatially or temporally varying background

If the local background changes, the eigenvectors and eigenfrequencies can change with position or time. A disturbance that begins in one local eigenmode can emerge as a mixture of modes.

This is the standard coupled-mode mechanism: the varying local eigenbasis introduces coupling between amplitudes. Conversion is typically weak in a sufficiently gradual, non-degenerate (adiabatic) variation and stronger near rapid changes or small eigenvalue gaps. Interfaces, defects and domain walls are natural places to investigate it.

### 8.3 Nonlinear conversion

Nonlinear terms can couple normal modes even in a homogeneous background. However, a conversion channel must satisfy the model's symmetries and kinematic conditions. It cannot be assumed that any mode can turn into any other mode at will.

### 8.4 Energy and momentum ledger

Mode conversion redistributes energy and momentum among field modes; it does not create either quantity. If matter or a boundary causes conversion, the reciprocal exchange with that matter or boundary must appear in the complete stress-energy accounting.

This is especially important for Phase 8DZ field-recoil propulsion. A proposed mode-conversion mechanism cannot be used to create a convenient recoil direction without including the momentum transferred to the field, caster, medium and outgoing radiation.

## 9. Symmetry and the three equilibrium candidates

The three WP-B2 candidates remain distinct.

### 9.1 Candidate A — isolated equilibrium

A unique isolated minimum has no continuous vacuum degeneracy in the simple model. If its Hessian and kinetic matrices are proportional to the identity, its modes are degenerate and no internal polarisation is preferred by the free-field dynamics.

If the Hessian or kinetic matrices are not internally symmetric, the degeneracy can split and the normal modes can become distinct component mixtures. Such splitting requires a specified potential, kinetic structure or background; it is not implied by the existence of several components.

### 9.2 Candidate B — continuous internal symmetry

For an exact global U(1) symmetry with spontaneous symmetry breaking, the radial and angular fluctuations separate in the ideal symmetric example. The angular Goldstone mode is massless; the radial mode is massive.

Explicit symmetry breaking can gap the angular mode. More general symmetry-breaking terms or an asymmetric environment can also mix the radial and angular fluctuations. The size and form of that mixing must be derived from the actual potential and background.

The Goldstone result is conditional on the symmetry assumptions. It does not establish a mana information channel, a privileged polarisation or a universal long-range signal.

### 9.3 Candidate C — discrete multiple minima

A discrete vacuum set does not require a Goldstone mode. Bulk modes around each minimum can remain massive. A domain wall is an inhomogeneous background, so its local eigenmodes may differ from the bulk modes.

A wall may reflect, transmit, trap or convert disturbances depending on its profile and couplings. Localised wall modes are possible in some field theories but are not guaranteed by the existence of two minima alone. The wall's stability and recoil must be calculated from the chosen action.

## 10. Matter coupling and observable mode selectivity

A field's free normal modes do not determine how matter senses or controls them. The interaction action is essential.

If the interaction is schematically \(\mathcal L_{int}(\boldsymbol\eta,\text{matter})\), then its expansion around the background determines which mode combinations couple to each matter variable. A material may:
- couple strongly to one eigenmode and weakly to another;
- mix modes through an oriented or spatially varying response;
- absorb or scatter a mode;
- shift the local equilibrium and therefore alter the mode basis.

The same coupling must determine the reciprocal force and energy/momentum transfer. A rule that lets a caster selectively excite a mode must also explain how that mode exchanges energy and momentum with the caster and with any surrounding matter.

This is a key dependency for any later attempt to model biological mana control or polarisation-selective Construction. The language's physical control patterns do not replace the missing field–matter interaction law.

## 11. Consequences for field-recoil propulsion

WP-B3.2 strengthens the research requirements for Phase 8DZ without rejecting its field-recoil candidate.

A viable recoil model must identify:
1. which normal mode or combination is emitted;
2. its dispersion and group/energy transport in the operating environment;
3. its field momentum density and stress flux from the same action;
4. whether anisotropy or polarisation changes its momentum direction;
5. whether mode conversion occurs at the caster boundary;
6. the reciprocal force and energy transfer to the caster;
7. stability and causal propagation for every excited branch;
8. whether repeated emissions alter the local background or available mode spectrum.

A directional internal eigenvector is not itself a momentum vector. The emitted packet's spatial momentum comes from its spatial dependence and stress-energy, and must be calculated rather than assigned from a polarisation label.

Phase 8EF remains a dimensionless 1-D scalar discretisation audit. It does not test multi-component mixing, anisotropic propagation, polarisation, mode conversion or actual mana recoil.

## 12. What this research does not establish

This report does not establish:
- the number or type of mana components;
- a specific internal symmetry group;
- a preferred polarisation basis;
- anisotropic mana propagation;
- a frequency-dependent mana refractive index or dispersion curve;
- mode conversion as an available magical operation;
- a material or biological mode-selection rule;
- a mana mass spectrum or numerical cutoff;
- a superluminal channel;
- a new propulsion capability or movement performance.

No canon, Arcana lexicon, Construction, parser, compiler, runtime, executor, website behaviour or implementation was changed.

## 13. Open questions and next research gates

| Question | Why it matters | Evidence needed |
|---|---|---|
| What is the full mathematical value space of \(\Psi_M\)? | Determines whether scalar multiplets, vectors or another structure are appropriate. | Recover original field-ontology sources or owner-approved ontology specification. |
| Does internal orientation transform under a physical symmetry? | Distinguishes basis labels from observable polarisation. | Transformation law and measurable coupling. |
| Is the kinetic response Lorentz invariant in vacuum? | Determines whether a preferred frame or anisotropic principal cone exists. | Full action and characteristic analysis. |
| Can the field have environment-dependent kinetic matrices? | Controls refraction, mode splitting and conversion. | Reciprocal matter action and measurable response. |
| Are higher-derivative terms fundamental or effective? | Prevents cutoff artefacts being mistaken for real propagation. | Valid regime and stable causal completion. |
| Which modes couple to biological control? | Determines what a caster can actually prepare and steer. | Biological interface action, bandwidth and response measurements. |
| Can a mode conversion transfer a controlled momentum vector? | Relevant to FRP and field-mediated movement. | Full stress-energy calculation and accepted recoil benchmark. |

**Recommended next stage: WP-B3.3 — Energy Transport, Flux and Field–Matter Exchange.** It should derive energy density, energy current, group/energy transport, attenuation and absorption for the general multi-mode system, then connect those quantities to the reciprocal matter coupling. It should retain the same strict separation between the toy model and actual mana.

## 14. Research references

The following sources support general mathematical methods used in this report; they do not provide evidence about mana itself.

1. *Geometric Wave Equations*, University of Potsdam lecture material — symmetric hyperbolic systems and principal-symbol conditions.
2. *Dispersion relations alone cannot guarantee causality*, Physical Review Letters 132, 162301 (2024) — explains why simple phase/group/asymptotic-speed tests are not universal causality proofs.
3. de Rham and Matas, *Ostrogradsky in Theories with Multiple Fields* (2016), arXiv:1604.08638 — higher-derivative instabilities and the role of degeneracy in multi-field systems.
4. Jia-ming Liu, *Photonic Devices*, Chapter 4, Cambridge University Press — coupled-wave and coupled-mode formalisms.
5. MIT 18.369 Nanophotonics course materials — eigenmode coupling, slowly varying perturbations and adiabatic mode evolution.

**Final status:** WP-B3.2 is an analytical comparison framework only. All mana-specific kinetic matrices, anisotropy, polarisation observables, dispersion corrections and conversion laws remain unassigned. Canon and implementation are unchanged.
