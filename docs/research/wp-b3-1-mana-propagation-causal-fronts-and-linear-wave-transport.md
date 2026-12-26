# WP-B3.1 — Mana Propagation, Causal Fronts and Linear Wave Transport

**Status:** Provisional analytical propagation study; candidate actions only  
**Date:** 2026-12-26  
**Finding:** WPB31-PROPAGATION-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0, WP-B1, WP-B2, WP-B2.1; Phase 8EA field-action benchmark; Phase 8EF discrete conservation audit  
**Scope:** Linear propagation around homogeneous equilibria, phase/group/front velocities, candidate-mode comparison, energy and momentum flux, effective media, interfaces, information carriage and mode conversion.

## 1. Executive result

This report derives the propagation behaviour of the canonical two-derivative field benchmark around the three provisional equilibrium candidates.

Main findings:

1. For a Lorentz-invariant canonical scalar multiplet, each linear normal mode has dispersion \(\omega_i^2=c^2k^2+\omega_{0,i}^2\).
2. Massive modes are dispersive: their group velocity is below c and approaches c at high wave number. Their phase velocity exceeds c in this ideal equation; that does not transmit information faster than c.
3. A massless mode in the same Lorentz-invariant benchmark has \(\omega=ck\), so its phase, group and front velocities coincide at c.
4. The causal front speed is determined by the principal/highest-derivative part of the field equations, not by phase velocity and not generally by group velocity. For the canonical Lorentz-invariant action it is c.
5. Candidate A has only massive modes in its simple model; B has a massless angular mode if exact global U(1) symmetry is maintained; C has massive bulk modes within either homogeneous phase. Propagation near a domain wall requires a separate inhomogeneous-background calculation.
6. The same canonical action yields field energy and momentum flux. A propagating disturbance can carry both; their transfer to matter must be reciprocal.
7. Matter may alter effective propagation, scatter, absorb or convert modes, but only through a specified consistent interaction. A low-energy effective speed is not by itself the fundamental causal-front speed.
8. Carrying information requires encoding and reception; the mere existence of a background field throughout space does not grant instantaneous knowledge.

No candidate propagation law is selected for mana. The canonical source constraint \(v_M\leq c\) remains unchanged. Interpreting it specifically as a bound on causal/front propagation is the cleanest compatibility condition for field theory, but the exact formal definition of \(v_M\) should be owner-confirmed before changing canon.

## 2. Source-grounded constraints and assumptions

### 2.1 Existing constraints

The current magic-system sources establish a physical mana field, a near-equilibrium background, organised field excitations as meaningful magical configurations, finite disturbance propagation with the current bound \(v_M\leq c\), and energy/momentum conservation for closed systems. They do not specify a unique field equation, dispersion relation, medium response or information-encoding protocol.

### 2.2 Comparison assumptions

Use flat spacetime, metric signature (+,−,−,−), natural units \(c=\hbar=1\) for action and stress-energy derivations, real spacetime-scalar field coordinates \(\phi^A\), positive-definite canonical internal kinetic metric, and a homogeneous source-free background unless otherwise stated. Restored-c units are used when discussing physical velocities.

These are mathematical benchmark assumptions, not mana microphysics. The internal index A labels internal field components, not ordinary spatial vector components.

## 3. Linear propagation from the action

Take

\[
\mathcal L=\frac12\partial_\mu\phi^A\partial^\mu\phi_A-V(\phi).
\]

The Euler–Lagrange equations are

\[
\Box\phi^A+\partial^A V=0.
\]

Around a stationary homogeneous background, write \(\phi^A=\phi_0^A+\eta^A\). To linear order,

\[
\Box\eta^A+H^A{}_B\eta^B=0,
\qquad H_{AB}=\left.\partial_A\partial_BV\right|_{\phi_0}.
\]

Diagonalising the real symmetric Hessian gives independent linear normal modes \(\eta_i\), each obeying

\[
(\Box+m_i^2)\eta_i=0.
\]

For a plane wave \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\),

\[
\omega_i^2=c^2k^2+\omega_{0,i}^2,
\]

where \(\omega_{0,i}=m_i c^2/\hbar\) when the mass notation is restored. In natural units, \(\omega_{0,i}=m_i\).

This dispersion relation is conditional on a canonical Lorentz-invariant two-derivative kinetic term and a homogeneous background. It is not a universal consequence of merely calling mana a field.

## 4. Phase, group and front velocities

For the isotropic dispersion above,

\[
v_{p,i}=\frac{\omega_i}{k}
=\sqrt{c^2+\frac{\omega_{0,i}^2}{k^2}},
\]

and

\[
v_{g,i}=\frac{d\omega_i}{dk}
=\frac{c^2k}{\omega_i}.
\]

For a massive mode at finite nonzero k, \(v_p>c\) and \(v_g<c\). As k becomes large, \(v_g\to c\). For a massless mode, \(\omega=ck\) and both phase and group velocity equal c.

**Phase velocity** tracks a constant phase of a sinusoidal component. It can exceed c without transporting a new causal signal.

**Group velocity** describes the envelope motion of a sufficiently narrow-band packet in a regime where a group-velocity approximation is meaningful. In more complex dispersive or absorptive media it need not equal the signal or front velocity; anomalous dispersion can even produce superluminal or negative group velocities without superluminal causal information transfer.

**Front velocity** is the speed of the leading causal edge of a disturbance. For a well-posed hyperbolic field equation it is controlled by the characteristic cones of the principal, highest-derivative terms, with the full physical theory and boundary conditions taken into account.

For the canonical Lorentz-invariant benchmark, the characteristic cone is the spacetime light cone and the front speed is c. This is the quantity that should enforce the no-faster-than-light causal constraint.

The existing canon says disturbances propagate finitely and gives \(v_M\leq c\), but it does not formally define whether \(v_M\) denotes front speed, every packet/group speed, or a particular signal speed. This report recommends treating the inequality as a causal/front bound for physical consistency, while recording that wording as a proposed clarification requiring owner approval. It does not alter canon.

## 5. Candidate A/B/C propagation comparison

### 5.1 Candidate A: isolated minimum

All N modes have \(m_i^2=m^2>0\) in the WP-B2 example:

\[
\omega_i^2=c^2k^2+\omega_0^2.
\]

All modes are dispersive and approach c in group velocity at high k. There is no massless internal mode in this simplest candidate. This does not exclude other modes in a richer model, but adding them would require additional field content or symmetry structure.

### 5.2 Candidate B: continuous internal vacuum manifold

In the exact global U(1) example, the radial mode is massive and the angular Goldstone mode is massless:

\[
\omega_r^2=c^2k^2+\omega_{0,r}^2,
\qquad
\omega_\theta^2=c^2k^2.
\]

Thus the angular mode is nondispersive in the ideal Lorentz-invariant linear limit, while the radial mode is dispersive. A small explicit symmetry-breaking term gives the angular mode a nonzero gap and makes it dispersive.

This is a possible source of distinct propagation channels, not evidence that mana has an angular information channel or radial energy channel. Both modes carry energy and momentum according to their action.

### 5.3 Candidate C: discrete phases

Within either homogeneous minimum, the bulk fluctuation is massive and has the same Klein–Gordon-type dispersion in the symmetric example. A domain wall makes the background spatially varying, so a global plane-wave dispersion relation is no longer sufficient. One must solve the linearised operator in the wall background and investigate reflection, transmission, bound modes, radiation and wall recoil.

## 6. Energy transport from the same action

For the canonical scalar action in natural units, the stress-energy tensor is

\[
T^{\mu\nu}
=\partial^\mu\phi^A\partial^\nu\phi_A
-\eta^{\mu\nu}\mathcal L.
\]

The energy density is

\[
T^{00}=\frac12\dot\phi^A\dot\phi_A
+\frac12\nabla\phi^A\cdot\nabla\phi_A+V(\phi).
\]

The energy flux is

\[
S^i=T^{i0}=-\dot\phi^A\partial_i\phi_A
\]

in natural units. Restoring conventional units with the corresponding field/action normalisation gives the usual relation between energy flux and momentum density; for this Lorentz-invariant benchmark, \(\mathbf S=c^2\mathbf g\).

For a source-free field,

\[
\partial_t T^{00}+\partial_i T^{i0}=0.
\]

This is a local conservation law. Energy in a finite region can still change because flux crosses its boundary. With matter coupling, the field subsystem can exchange energy with matter; only the complete closed system, including interaction energy and boundary flux, must conserve total energy.

## 7. Momentum transport and recoil

The spatial momentum density is the corresponding stress-energy component,

\[
g_i=T^{0i}=-\dot\phi^A\partial_i\phi_A
\]

in natural units. For the Lorentz-invariant canonical benchmark, energy flux and momentum density are related by \(\mathbf S=c^2\mathbf g\) after restoring units.

A travelling disturbance can therefore transport momentum. If it transfers momentum to a body, the body receives an opposing impulse. The total ledger must include:
- body momentum change;
- field momentum change;
- momentum carried away by outgoing disturbances;
- stresses and fluxes at boundaries;
- any other interacting matter.

This supports the mathematical plausibility of a field-recoil channel, already selected as a candidate in Phase 8DZ. It does not establish adequate thrust, controllability, efficiency, biological tolerance, repeated-cycle operation or mortal movement performance. Phase 8EF's dimensionless discrete ledger remains a toy-model accounting result, not a physical mana measurement.

## 8. Propagation in matter and effective media

A simple low-energy effective equation may be written

\[
K_t\partial_t^2\eta-K_s\nabla^2\eta+M^2\eta=J,
\]

where the coefficients encode a medium's effective temporal and spatial response in a preferred rest frame. For constant positive coefficients,

\[
\omega^2=\frac{K_s}{K_t}k^2+\frac{M^2}{K_t}.
\]

The low-energy wave-speed parameter is \(c_{\mathrm{eff}}=\sqrt{K_s/K_t}\) in the chosen normalisation. This is an illustrative effective description, not an established mana constitutive law.

A medium may in principle:
- change dispersion and group velocity;
- reflect or transmit different modes differently;
- scatter a disturbance;
- absorb energy and momentum;
- convert one internal mode into another;
- introduce attenuation or delay.

A consistent model must derive these effects from a specified interaction and include reciprocal matter response. It must also be hyperbolic and stable in its regime of validity. If a low-energy effective speed appears to exceed c, that is a warning requiring analysis of the full theory; it does not alone determine the high-frequency causal front. A fundamental mana model must still respect the source-supported causal limit.

## 9. Interfaces and boundaries

At an interface, the field equations and material action determine matching conditions. For simple linear media, one may calculate reflection and transmission coefficients by matching the field and the appropriate normal flux. More complicated couplings can produce surface modes, mode conversion or absorption.

The required questions for any proposed material interaction are:
1. What field variable couples to the material?
2. Which boundary/matching conditions follow from the action?
3. What fraction of incident energy is reflected, transmitted or absorbed?
4. What momentum is transferred to the material or interface?
5. Are there surface or bound modes?
6. Does the interface preserve or break internal symmetries?
7. Are all modes stable and causal?

No material is declared mana-proof, mana-conductive, mana-insulating or mana-amplifying by this report. Such categories need operational definitions and measured or model-derived constitutive properties.

## 10. Information carriage is not automatic

A propagating field disturbance can carry energy and momentum without encoding a useful message. Information transmission requires:
- a source that prepares distinguishable physical states;
- an encoding protocol;
- propagation through the field;
- a receiver that couples to the relevant degrees of freedom;
- sufficient bandwidth and signal-to-noise ratio;
- a decoding mechanism and prior knowledge.

The existence of a mana background everywhere does not give a caster immediate knowledge of distant events. A remote observation needs a causal signal or an interaction that physically brings information to the observer. This preserves the established distinction between READ, MEASURE and INFER and does not alter Witness or Logos.

## 11. Mode coupling and nonlinear propagation

Diagonalising the Hessian produces independent modes only at linear order around the selected homogeneous background. Nonlinear terms such as

\[
\mathcal L_{\mathrm{int}}\supset
-\frac{1}{3!}C_{ABC}\eta^A\eta^B\eta^C
-\frac{1}{4!}D_{ABCD}\eta^A\eta^B\eta^C\eta^D
\]

can couple modes, permit scattering and transfer energy between them when the relevant symmetries and kinematics allow it.

A wave initially prepared in one normal mode may therefore generate other modes during propagation or interaction. Whether this occurs depends on the full potential, derivative interactions and matter couplings. No mode is assigned a permanent magical function here.

## 12. Open questions and discriminating work

1. What precisely does the canon's \(v_M\leq c\) constrain: causal front, all signal speeds, or a specified disturbance measure?
2. Is the mana kinetic operator Lorentz invariant, or does the equilibrium background/medium define a preferred rest frame?
3. Are there multiple mode families with distinct gaps and polarisation?
4. What interactions allow mode conversion, scattering and attenuation?
5. What is the mana analogue of impedance or constitutive response at material interfaces?
6. Can a biological interface selectively launch or receive modes, and at what bandwidth and energy cost?
7. What measurable signal distinguishes a propagating field excitation from a static near-field response?
8. Can a complete matter-coupled action close the momentum ledger for a controlled finite pulse and repeated cycles?
9. How do propagation and mode conversion behave near Candidate C domain walls or Candidate B defects?

## 13. Acceptance gates

Before any propagation law is promoted:
- derive the principal symbol and characteristic cones from the complete field equations;
- prove hyperbolicity and a well-posed initial-value problem;
- establish the causal front bound in every allowed background and medium;
- derive dispersion and polarisation from the same action;
- check positive kinetic energy and absence of gradient instabilities;
- derive energy and momentum flux from the same stress-energy tensor;
- include reciprocal matter exchange and boundary fluxes;
- calculate scattering, reflection, transmission and mode conversion for declared interfaces;
- distinguish signal velocity from phase/group velocities;
- demonstrate convergence and boundary control for numerical tests;
- specify operational observables and units before assigning mana values.

## 14. Decision and next stage

**Decision:** retain the canonical Lorentz-invariant Klein–Gordon-type propagation law as a reference benchmark only. Do not select it as mana canon. Keep Candidates A, B and C alive pending further comparison.

**Next:** WP-B3.2 — dispersion and mode structure under more general kinetic operators and backgrounds. This should test multi-component kinetic mixing, anisotropy, weak symmetry breaking, effective-medium dispersion and causal characteristics. Thereafter WP-B3.3 should develop energy transport and flux in greater depth, followed by B3.4 momentum transfer and reciprocal matter exchange.

## 15. Explicit non-results

- No actual mana dispersion relation or propagation speed beyond the existing finite causal bound is established.
- No massless mana mode, Goldstone mode, material response coefficient or mana impedance is established.
- No mana communication, remote sensing, biological bandwidth or information protocol is implemented.
- No mana-to-joule conversion, energy density, thrust, propulsion performance or mortal movement capability is derived.
- No candidate equilibrium or mana microphysics is selected.
- No canon, Arcana vocabulary, Construction, parser, compiler, runtime, executor or production implementation is changed.
- No numerical simulation or repository test was run for this analytical report.

**Final status:** WP-B3.1 complete as a provisional analytical propagation benchmark. WP-B3.2 is the next research gate.
