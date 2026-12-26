# WP-B2.1 — Detailed Equilibrium Modes, Response, Symmetry Breaking and Localised Structures

**Status:** Analytical extension of provisional comparative models; no candidate selected  
**Date:** 2026-12-26  
**Finding:** WPB21-EQUILIBRIUM-MODES-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Parent research:** WP-B0, WP-B1, WP-B2; Phase 8EA action benchmark  
**Scope:** Linear mode decomposition, static response, stress-energy, explicit symmetry breaking, matter-induced shifts, topological sectors and localisation limits.

## 1. Executive result

WP-B2 compared three possible equilibrium structures. WP-B2.1 derives their local mode content and response more fully and tests how explicit symmetry breaking and matter sources change the picture.

The principal results are:

1. Candidate A has N massive linear modes with a common mass parameter m in the symmetric example. Its static response is Yukawa-screened, with characteristic length 1/m.
2. Candidate B has one radial massive mode and one angular massless mode when its global internal U(1) symmetry is exact. The angular zero mode is symmetry-protected, not a linear instability. A small explicit breaking term gaps it.
3. Candidate C has massive fluctuations around either discrete minimum. Its disconnected vacuum set permits domain walls under suitable boundary conditions; a small bias makes one phase energetically preferred.
4. A matter-density coupling can shift both the equilibrium and its Hessian. It must be embedded in a reciprocal matter action before closed-system conservation can be claimed.
5. The same action must generate field equations and stress-energy. Excitation energy above a chosen background is distinct from absolute vacuum energy.
6. Homogeneous stability does not establish stable localised mana reservoirs. Derrick-type scaling restrictions obstruct generic static scalar lumps in three spatial dimensions; topological defects, higher-derivative terms, gauge fields, charges or time-dependent configurations require separate models and stability proofs.

**Recommendation:** retain A as the simplest reference calculation, B as the most informative test of long-range internal response, and C as the phase-boundary comparison. Do not select or combine them as mana canon.

## 2. Evidence and modelling status

### 2.1 Source-supported constraints

The underlying source material supports only the broad mana-field ontology: mana is a physical field, normally exists throughout space near equilibrium, meaningful magical configurations are organised excitations, disturbances propagate finitely with the current bound v_M ≤ c, and closed systems conserve energy and momentum. The source does not choose a potential, vacuum structure, component count, exact symmetry, spectrum or localised stable object.

### 2.2 Provisional assumptions used here

All calculations inherit WP-B2's comparison assumptions:

- flat spacetime and metric signature (+,−,−,−);
- natural units c = ħ = 1;
- real spacetime-scalar coordinates φ^A with positive-definite internal kinetic metric δ_AB;
- canonical two-derivative kinetic term;
- homogeneous source-free backgrounds unless a source is explicitly added.

The internal index A is not a spatial vector index. The examples are mathematical test models, not a claim that mana is an ordinary scalar multiplet.

## 3. General linearised mode calculation

Take

\[
\mathcal L=\frac12\partial_\mu\phi^A\partial^\mu\phi_A-V(\phi).
\]

A homogeneous stationary background φ_0 satisfies

\[
\left.\frac{\partial V}{\partial\phi^A}\right|_{\phi_0}=0.
\]

Write φ^A = φ_0^A + η^A. To quadratic order,

\[
\mathcal L^{(2)}=
\frac12\partial_\mu\eta^A\partial^\mu\eta_A
-\frac12 H_{AB}\eta^A\eta^B,
\qquad
H_{AB}=\left.\partial_A\partial_B V\right|_{\phi_0}.
\]

For a constant positive kinetic metric, diagonalise the real symmetric Hessian with an orthogonal transformation. Each eigenmode η_i obeys

\[
(\Box+m_i^2)\eta_i=0,
\qquad m_i^2=\lambda_i(H).
\]

The plane-wave dispersion is

\[
\omega_i^2=|\mathbf k|^2+m_i^2.
\]

Interpretation:
- m_i^2 > 0: a linearly restoring, gapped mode;
- m_i^2 = 0: a gapless linear mode, whose origin must be investigated;
- m_i^2 < 0: exponentially growing long-wavelength perturbations around this background (a tachyonic instability in this model).

A zero eigenvalue is not enough to establish stability. One must inspect higher-order terms, constraints, boundary conditions and whether an exact symmetry protects the flat direction. A positive Hessian establishes local quadratic stability, not global or nonlinear stability.

For a nonconstant kinetic metric, the correct mass eigenproblem is a generalised eigenvalue problem involving that metric and the Hessian. The simple ordinary eigenvalues above apply only to the declared canonical comparison model.

## 4. Candidate A — unique isolated minimum

Use

\[
V_A=V_0+\frac12m^2\phi^A\phi_A+
\frac{\lambda}{4}(\phi^A\phi_A)^2,
\qquad m^2>0,\;\lambda\geq0.
\]

At φ_0=0,

\[
H_{AB}=m^2\delta_{AB}.
\]

There are N degenerate massive modes in this particular O(N)-symmetric example. The symmetry of the potential is unbroken at the origin; it does not create a Goldstone mode because the background does not select a direction on a continuous vacuum manifold.

The static Green's function for each mode in three spatial dimensions is

\[
G_m(r)=\frac{e^{-mr}}{4\pi r},
\]

so a static point source produces an exponentially screened response. The characteristic length is ℓ_A = m^{-1} in natural units (restoring units, ℓ_A = ħ/(mc)).

This model offers the cleanest finite-range reference response. It does not prohibit all nonlinear or time-dependent structures, but it does not supply a topological sector or a stable finite-size reservoir by itself.

## 5. Candidate B — continuous internal vacuum manifold

Use two real components and

\[
V_B=V_0+\frac{\lambda}{4}
(\phi_1^2+\phi_2^2-v^2)^2,
\qquad \lambda>0,\;v>0.
\]

The vacuum set is a circle. Around the representative (v,0), define radial and transverse fluctuations by φ_1=v+σ and φ_2=π. The quadratic potential is

\[
V_B^{(2)}=\lambda v^2\sigma^2
=\frac12(2\lambda v^2)\sigma^2,
\]

with no π² term. Thus

\[
m_\sigma^2=2\lambda v^2,
\qquad m_\pi^2=0.
\]

The radial static response is Yukawa-screened with length 1/(√(2λ)v). The angular static response is unscreened in the exact global-symmetry limit:

\[
G_0(r)=\frac{1}{4\pi r}.
\]

This is the Goldstone direction associated with spontaneous breaking of the exact global internal U(1) symmetry. The zero mode is tangent to the vacuum circle; it does not move the field radially up the potential.

### 5.1 Explicit symmetry breaking

Add a small orientation-selecting term

\[
\Delta V=-h\phi_1,\qquad h>0.
\]

The background shifts slightly from radius v, and the angular mode becomes a pseudo-Goldstone mode. To leading order for h ≪ λv^3,

\[
m_\pi^2\simeq\frac{h}{v}.
\]

The exact numerical expression depends on the shifted background; the leading relation is the small-breaking approximation. The angular response is now screened at length approximately √(v/h).

This shows that a near-continuous symmetry can produce a very light mode without requiring an exactly massless one. The explicit breaking term is an added hypothesis, not canon.

### 5.2 Topological qualification

The vacuum manifold S¹ has π₁(S¹)=ℤ. Under suitable asymptotic boundary conditions, this permits winding sectors and global string-like defects in three spatial dimensions. This is a statement about possible topology, not a guarantee of finite-energy, stable or useful mana reservoirs. Global strings have long-range gradients and require careful energy and boundary analysis.

The polar notation Ψ_M=Ae^{iθ} alone does not establish a physical U(1) symmetry.

## 6. Candidate C — discrete multiple minima

Use

\[
V_C=V_0+\frac{\lambda}{4}(\chi^2-v^2)^2.
\]

The minima are χ=±v, with

\[
V_C''(\pm v)=2\lambda v^2>0.
\]

Each phase therefore has a massive small fluctuation with m²=2λv² and static response length

\[
\ell_C=\frac{1}{\sqrt{2\lambda}v}.
\]

The vacuum set consists of two disconnected points. Since π₀ of this vacuum set is nontrivial, configurations that approach different minima at opposite spatial boundaries can contain a domain wall.

For the ideal one-dimensional static kink,

\[
\chi(x)=v\tanh\left(v\sqrt{\frac{\lambda}{2}}x\right).
\]

Its energy per unit area (wall tension) in this canonical model is

\[
\tau=\int_{-\infty}^{\infty}dx
\left[\frac12(\partial_x\chi)^2+V_C(\chi)-V_C(v)\right]
=\frac{2\sqrt{2\lambda}}{3}v^3.
\]

This is a model-specific result. It assumes a planar static wall, the stated potential and canonical kinetic term. It is not a mana tension value.

### 6.1 Biasing the phases

Add

\[
\Delta V=-\epsilon\chi.
\]

For small positive ε, the +v phase is lower. The energy-density difference between the former minima is, to leading order,

\[
\Delta V_{\mathrm{phase}}\simeq2\epsilon v.
\]

The higher-energy phase may be metastable. Its lifetime and transition pathway depend on the barrier, dynamics, fluctuations and boundary conditions. A bias can drive wall motion; it does not make arbitrary phase changes instantaneous.

## 7. Matter-induced equilibrium and spectrum shifts

For a static approximately homogeneous matter source, the phenomenological WP-B2 interaction gives

\[
V_{\mathrm{eff}}(\phi;\rho)=V(\phi)+\rho U(\phi).
\]

The sourced background φ_ρ must satisfy

\[
\partial_A V(\phi_\rho)+\rho\partial_A U(\phi_\rho)=0.
\]

The fluctuation matrix becomes

\[
(H_{\mathrm{eff}})_{AB}
=\partial_A\partial_BV(\phi_\rho)
+\rho\partial_A\partial_BU(\phi_\rho).
\]

Consequently, matter may shift the background, alter mass gaps, lift a degeneracy, or destabilise a previously stable direction. Which outcome occurs depends on U and the source.

For Candidate B, an orientation-dependent U can explicitly select an internal direction and gap the angular mode. For Candidate C, a source term odd in χ can bias the two phases. For Candidate A, matter can shift the unique minimum and change its local curvature, but does not automatically create multiple phases.

This treatment is only a static-source approximation. A closed model needs a covariant matter action and reciprocal evolution. Energy and momentum transferred to the field must be removed from or supplied by the matter subsystem, with total stress-energy conserved.

## 8. Stress-energy and vacuum-energy bookkeeping

For the canonical action,

\[
T_{\mu\nu}
=\partial_\mu\phi^A\partial_\nu\phi_A
-\eta_{\mu\nu}\mathcal L.
\]

The field energy density is

\[
T_{00}=\frac12\dot\phi^A\dot\phi_A
+\frac12\nabla\phi^A\cdot\nabla\phi_A+V(\phi).
\]

This same tensor must be used consistently when evaluating background energy, perturbation energy, gradients, radiation and localised configurations.

In nongravitating flat-spacetime calculations, subtracting the potential minimum is a conventional way to quote excitation energies. If the field couples to gravity, the absolute vacuum contribution can matter. The mana–spacetime coupling is not established, so neither zero nor nonzero physical vacuum energy is selected here.

The field subsystem alone need not conserve energy or momentum when it interacts with matter. Conservation applies to the complete closed system, including interaction terms and boundary fluxes. This is consistent with the bookkeeping architecture explored in Phase 8EA and the discrete numerical ledger in Phase 8EF, but those toy models do not validate mana microphysics.

## 9. Localised structures: what topology and scaling do—and do not—give us

A stable homogeneous equilibrium is not a proof of a stable finite-size object.

For canonical scalar fields with ordinary two-derivative kinetic terms in three spatial dimensions, Derrick's scaling argument obstructs generic nontrivial, static, finite-energy scalar lumps under its standard assumptions. A proposed static mana reservoir cannot be accepted merely by drawing a localised profile or finding a stationary numerical solution.

Possible routes around the simplest obstruction include:
- topological defects supported by nontrivial vacuum topology and boundary conditions;
- gauge fields and additional field content;
- higher-derivative terms, provided they remain stable and causal;
- conserved charges or time-dependent coherent configurations;
- external confinement or matter coupling, with the confining subsystem included in the energy ledger.

Each route adds physics and new acceptance requirements. A topological charge can prevent a configuration from unwinding, but does not by itself establish finite total energy, dynamical stability, a useful lifetime or controllability.

Candidate comparison:
- A: no topological protection follows from its single isolated vacuum.
- B: π₁(S¹)=ℤ permits string-like winding sectors under suitable boundary conditions; long-range gradients and energy must be treated.
- C: disconnected vacua permit domain walls; wall tension and phase bias govern their energetics and dynamics.

A planar wall extending infinitely far has infinite total energy in the ideal infinite geometry, though finite tension per unit area. A finite wall patch generally needs support or a separate stabilising mechanism.

## 10. Distinguishing consequences and discriminating research

| Test | Candidate A | Candidate B | Candidate C |
|---|---|---|---|
| Linear spectrum | All modes gapped | Angular gapless if exact U(1) | Modes gapped around either phase |
| Static response | Exponential in all modes | Long-range angular response if exact | Exponential within each phase |
| Weak explicit breaking | Shifts mass/background | Gaps angular mode | Biases one phase |
| Distinct backgrounds | No | Continuous internal orientations | Discrete phases |
| Topological sector | Not implied | Winding/string sector possible | Domain-wall sector possible |
| Localised reservoir | Not established | Not established | Not established |

A meaningful empirical discriminator would require an operationally defined mana perturbation, controlled source, response measurement and uncertainty budget. Merely observing a long-range magical effect would not uniquely identify a Goldstone mode: other massless fields, boundary effects or driven non-equilibrium processes could imitate part of the response.

## 11. Acceptance gates before any candidate is promoted

1. Recover or owner-approve the intended field ontology and component interpretation.
2. Specify the complete action, including matter and any additional fields.
3. Verify positive kinetic energy and a Hamiltonian bounded below in the operating regime.
4. Compute the full generalised mode spectrum around every proposed background.
5. Distinguish symmetry-protected zero modes from accidental flat directions and instabilities.
6. Establish hyperbolicity and characteristic cones; verify finite propagation and v_M ≤ c.
7. Derive static response functions and identify boundary-condition dependence.
8. Derive stress-energy from the same action and close energy/momentum exchange with matter.
9. Analyse explicit symmetry breaking, environmental sources and back-reaction.
10. Prove existence and nonlinear stability of any proposed localised structure.
11. If using topology, specify boundary conditions, conserved topological charge and finite-energy requirements.
12. For numerical work, demonstrate spatial and temporal convergence, boundary control and perturbation robustness.

## 12. Decision and next research

**Decision:** no equilibrium candidate selected. Candidate A remains the reference benchmark; B and C remain structured alternatives. This is a research prioritisation, not a claim that A is more likely to describe mana.

**Next stage: WP-B3 — Propagation, Dispersion, Energy and Momentum Transport.** It should derive mode propagation from each surviving candidate action, distinguish phase/group/front velocities, calculate field energy and momentum flux, and close reciprocal exchange with matter. It must not assume that group velocity alone determines causal propagation, and it must not turn the Phase 8EF dimensionless residuals into physical mana values.

After B3, compare which equilibrium families can support the actual interaction classes required by the magic system. Only then should the project decide whether one model deserves a focused numerical programme.

## 13. Sources and scope

1. G. H. Derrick, “Comments on nonlinear wave equations as models for elementary particles,” *Journal of Mathematical Physics* 5 (1964), 1252–1254. https://doi.org/10.1063/1.1704233 — scaling obstruction for static scalar configurations under its assumptions.
2. David Tong, *Lectures on Quantum Field Theory*, classical field theory and spontaneous symmetry breaking. https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
3. H. Allaman et al., *Quantum Field Theory: Lecture Notes*, EPFL (2024). https://www.epfl.ch/labs/lptp/wp-content/uploads/2022/05/NewQFTLectureNotes.pdf

These sources support standard field-theory methods. They do not establish mana, its equilibrium, its symmetries, its matter coupling or any magical capability.

## 14. Explicit non-results

- No mana equilibrium, potential, mass, symmetry or vacuum structure is selected.
- No actual mana mass gap, response length, Goldstone mode, domain wall or string is claimed.
- No stable localised mana reservoir is demonstrated.
- No mana energy density, mana-to-joule conversion, thrust, propulsion or performance value is derived.
- No mana–gravity coupling is established.
- No canon, Arcana vocabulary, Construction, parser, compiler, runtime, executor or production implementation is changed.
- No numerical simulation or repository test was run for this analytical report.

**Final status:** WP-B2.1 analytical comparison complete as a provisional research report. WP-B3 is the next research gate.
