# Phase 8EA — minimal mana-field action and matter-coupling benchmark for propulsion

**Status:** Provisional mathematical toy model; research benchmark only, not canon  
**Date:** 2026-12-25 · **Finding:** P8EA-MULTIPLET-COUPLING-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; acceptance cases below are blocked specifications  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.9; Phases 8DX–8DZ

## 1. Purpose and result

Phase 8DZ selected field-recoil propulsion (FRP) as the preferred candidate: a mana configuration acts on the caster while an outgoing mana-field disturbance carries the opposing momentum. It did not derive the field's momentum or matter-coupling law.

This phase makes the next step concrete. It proposes a minimal **internal-component scalar multiplet** as the first mathematical benchmark for the mana field, coupled locally to matter through a scalar interaction potential. The components are internal degrees of freedom, not ordinary spacetime vector components. This respects Magic System v3.0 §2, which permits a scalar simplification when direction is irrelevant while describing the full mana field as having internal orientation/polarisation degrees of freedom.

**Main result:** a translation-invariant action for a positive-kinetic-energy multiplet plus local matter coupling gives a field equation, a matter force density, a mana stress-energy tensor and a total momentum-exchange identity. A directed wave packet can, in principle, carry field momentum opposite to the caster's impulse. This is a mathematically coherent starting point for testing FRP.

**Important limit:** this is not yet a demonstrated propulsion solution. The model does not establish the actual mana degrees of freedom, a physically correct coupling to biological matter, sufficient thrust, a stable emission profile, vacuum availability, or safe body protection. It is a benchmark to falsify or refine.

## 2. Canonical constraints and interpretation

The following are source-backed project constraints:

- Mana is a fundamental physical field Ψ_M(x,t), with internal degrees of freedom such as orientation/polarisation; it is not automatically an ordinary electromagnetic vector field.
- A scalar notation Ψ_M = A e^(iφ) is an allowed simplification only where direction is irrelevant.
- Information, mana, energy, force, coupling and effect are distinct.
- Mana may carry energy; it is not free energy.
- Total energy and momentum are conserved for a closed system.
- Mana disturbances propagate finitely, v_M ≤ c.
- Mana does not understand intent. The biological interface constructs a physical control pattern.
- Spell feasibility requires a physical mechanism, coupling, resources, information, control and stability.
- Resource events under Incantations v1.9 remain attributable, typed and time-scoped.

**Interpretation boundary:** the multiplet introduced here is a convenient mathematical representation of several internal mana components. It does not assert that canon has a fixed component count, a particular internal symmetry group, a field mass, a particle spectrum, or a new mana species.

## 3. Why begin with a multiplet rather than a spacetime vector?

The v3.0 ontology already allows internal directional degrees of freedom but explicitly warns that vector notation does not make mana an ordinary electromagnetic vector field.

A spacetime vector model such as Proca theory is therefore not the default first step: it adds a Lorentz-vector field with its own constraints and degrees of freedom. It may be a later comparison if the internal-component model cannot reproduce required directional behaviour.

A multiplet of real scalar fields φ^A(x), with A an internal index, offers a conservative starting point:

- each φ^A is a spacetime scalar;
- the collection can encode internal orientation/polarisation;
- the kinetic term can be chosen positive;
- spatial direction can arise from field gradients and directed wave packets;
- translation symmetry supplies a well-defined energy-momentum tensor;
- matter coupling can be tested without assuming a new spacetime vector field.

The index A is not a spatial index. No claim is made that the internal components transform like x, y and z. The internal metric h_AB must be positive definite in the baseline model; an indefinite internal kinetic metric would introduce negative-energy directions and is excluded from the first benchmark.

## 4. Minimal action: free mana multiplet

For a first flat-spacetime benchmark, take metric signature (+,−,−,−), coordinates x⁰ = ct, and use natural units c = ℏ = 1 inside the equations. Restore units before any numerical prediction.

Let φ^A be real internal components. A candidate mana Lagrangian density is:

L_M = (1/2) h_AB ∂_μ φ^A ∂^μ φ^B − V(φ)

where:
- h_AB is a constant, symmetric, positive-definite internal metric;
- V(φ) is a potential bounded below in the operating region;
- repeated internal indices are summed;
- the number of components and the potential remain open.

For the simplest benchmark, h_AB = δ_AB. This is a mathematical normalisation choice, not canon.

The action is:

S_M = ∫ d⁴x L_M

Varying with respect to φ^A gives:

∂_μ(h_AB ∂^μ φ^B) + ∂V/∂φ^A = 0

For constant h_AB:

h_AB □φ^B + V_,A = 0

Linearise around a stable background φ₀^A by writing φ^A = φ₀^A + δφ^A. A stable local vacuum requires:
- first variation V_,A(φ₀) = 0;
- the mass/Hessian matrix h^AC V_,CB has non-negative eigenvalues in the simple benchmark;
- the kinetic matrix h_AB is positive definite.

For a diagonalised component with mass parameter μ_A, the linearised equation has Klein–Gordon form:

(□ + μ_A²) δφ^A = 0

In natural units the characteristic wavefront speed of the canonical Lorentz-invariant principal part is c when units are restored. A massive mode's group velocity is below c; no signal or control information may exceed the project's v_M ≤ c limit. If a future constitutive model modifies the principal part, its characteristic cones must be recalculated rather than assumed.

The canonical Hamiltonian density in the flat, uncoupled benchmark is:

H_M = (1/2) h_AB [∂_t φ^A ∂_t φ^B + ∇φ^A · ∇φ^B] + V(φ)

With h positive definite and V bounded below (after choosing the zero of energy), this is bounded below. This is the reason to begin with the ordinary positive-sign kinetic term, not a wrong-sign or phantom kinetic term.

## 5. Add local matter coupling

A field cannot propel a caster merely by existing. It must couple to matter through a specified interaction.

For a deliberately simple continuum benchmark, introduce a matter rest-density field ρ(x) and a scalar interaction potential U(φ):

L_total = L_M + L_matter − ρ U(φ)

This is a phenomenological interaction ansatz. It is not yet a microscopic model of the biological mana interface. It assumes that ρ and U are defined in a consistent local rest-frame description; a fully covariant matter action must replace this shorthand in a later gate.

Varying with respect to φ^A gives:

h_AB □φ^B + V_,A = −ρ U_,A

This is the field's sourced equation. Matter changes the mana configuration, and the mana configuration reacts to matter. The coupling is reciprocal; it is not a one-way command.

In a static, low-speed matter approximation, the interaction energy density is ρ U(φ). The corresponding force density on matter is:

f_i = −ρ ∂_i U(φ)

This expression is a useful local benchmark: a spatially varying mana configuration can exert a force on matter through a gradient in the interaction potential. It does not imply that arbitrary force profiles are available. The field equation determines which gradients can actually be produced and maintained.

For a finite caster volume Ω_C, the net force is:

F_i = ∫_(Ω_C) f_i d³x

The centre-of-mass impulse over a time interval is:

Δp_C,i = ∫ dt ∫_(Ω_C) f_i d³x

The field's stress-energy flux and the interaction boundary terms must provide the equal-and-opposite change in the complete closed-system momentum. The force equation alone is not the conservation proof; the complete action and boundary accounting are.

## 6. Stress-energy and momentum density

For the free multiplet, the canonical flat-spacetime stress-energy tensor is:

T_M^{μν} = h_AB ∂^μ φ^A ∂^ν φ^B − η^{μν} L_M

The symmetric tensor follows directly for this scalar multiplet. Its energy density is the Hamiltonian density above.

With metric signature (+,−,−,−), x⁰ = ct, and the contravariant stress-energy convention used above, the spatial momentum density is:

T_M^{0i} = −π_A ∂_i φ^A,   where π_A = h_AB ∂_t φ^B

The integrated contravariant spatial momentum is therefore:

P_M^i = ∫ d³x T_M^{0i} = −∫ d³x π_A ∂_i φ^A

The sign is tied to this metric and index convention; a lower-index spatial component carries the corresponding opposite sign. Use one convention consistently in force and momentum ledgers. **Correction recorded in Phase 8EB:** the earlier shorthand g_M,i = +π_A ∂_i φ^A in this section had the wrong sign for the stated contravariant T^{0i} convention.

This is the key result for propulsion: a directed mana wave packet can carry nonzero field momentum. A symmetric standing wave or isotropic configuration may have zero net momentum even while storing energy. The relevant control target is not simply "more mana"; it is a prepared, directed field configuration with a calculable momentum flux.

For a localised packet moving in the +x direction, the packet's momentum is directed +x. If the caster receives an impulse in −x from the interaction, the packet and caster can form a momentum-balanced pair. The direction labels can of course be reversed. A real calculation must solve the coupled initial-value problem and include the residual near-field momentum, not merely assert that a pulse exists.

## 7. Translation symmetry and the exchange identity

If the total action has no explicit coordinate dependence, it is invariant under spacetime translations. Noether's theorem then supplies a total energy-momentum tensor for the complete mana-plus-matter system.

For the interacting system, the mana subsystem alone is not conserved:

∂_μ T_M^{μν} = Q^ν

The matter subsystem receives the opposite exchange:

∂_μ T_matter^{μν} = −Q^ν

Therefore:

∂_μ(T_M^{μν} + T_matter^{μν}) = 0

Here Q^ν is not an arbitrary force inserted by hand. It is the exchange term derived by varying the same interaction action. The exact expression depends on the covariant matter action and the definition of ρ and U. This phase deliberately does not publish a final Q^ν formula for a non-covariant density shorthand.

For an isolated system with suitable vanishing boundary flux, the integrated total four-momentum is constant. For a finite region, the surface flux must be retained. The outgoing mana pulse crossing the boundary is precisely one of the terms that must appear in the ledger.

This establishes the right conservation architecture, but not a numeric thrust law.

## 8. One-dimensional recoil benchmark

Use a one-dimensional, low-speed diagnostic with the caster, near-field configuration and outgoing packet as the explicitly declared system.

Before interaction, take total momentum:

P_initial = p_C,initial + P_near,initial + P_packet,initial

After interaction:

P_final = p_C,final + P_near,final + P_packet,final

For an isolated system with no external boundary flux:

P_final = P_initial

Thus:

Δp_C + ΔP_near + ΔP_packet = 0

If the near field returns to the same state after the operation, ΔP_near = 0 and:

Δp_C = −ΔP_packet

This is the cleanest FRP target. It gives a falsifiable model requirement: a numerical solution must show that the caster's momentum gain is balanced by the mana packet's opposing momentum, within numerical and boundary-flux error.

If the near field does not return to its initial state, its residual momentum must remain in the ledger. It cannot be silently discarded or treated as recovered.

For a repeated sequence, sum every emission and every residual state. A field reservoir that is not replenished must change its state and eventually become unable to sustain the same output. Repeated identical acceleration is only possible while the source and recovery process can support the required energy and momentum flux.

## 9. Energy, momentum and field supply remain distinct

The field action provides a route to calculate energy and momentum from the same solution, but these are different conserved quantities.

The model must calculate:
- energy stored in the near-field configuration;
- energy carried by outgoing excitations;
- momentum stored in the near field;
- momentum carried by outgoing excitations;
- work done on the caster and coupled load;
- energy transferred to biological matter and the environment;
- interaction energy and residual configuration;
- source replenishment and dissipation.

No universal momentum-per-unit-mana or energy-per-unit-mana ratio is assumed. Such a relationship would have to follow from the field normalisation, dispersion relation and interaction parameters.

Mana capacity, field energy, power, throughput, coherence, control bandwidth and momentum flux remain separate quantities under Magic System v3.0 §§6–8.

## 10. Does this model work in vacuum?

The field equations above contain no air, water or ground term. If mana is a field that exists and propagates in vacuum, the field-recoil channel is not dependent on an atmospheric or mechanical reaction medium.

That is a conditional mathematical statement, not proof that vacuum mana behaviour is already fully specified. The canonical text says mana normally exists throughout space near equilibrium, but the detailed vacuum dispersion relation and boundary conditions are not yet supplied.

Vacuum-capability gate:
1. specify the asymptotic background mana state in vacuum;
2. show the linearised field equations admit propagating modes there;
3. derive the mode's energy and momentum;
4. establish finite characteristic speed not exceeding c;
5. show the caster coupling remains nonzero in the vacuum limit;
6. solve a local emission/recoil interaction with a closed momentum ledger;
7. verify no hidden environmental or boundary reaction was used.

If any of these fail, the vacuum claim must be narrowed. It must not be rescued by treating empty space as an infinite fixed momentum sink.

## 11. Directionality without inventing a spacetime vector mana field

The internal index A labels components of the mana multiplet, not the three spatial axes. The model can nevertheless form a directed spatial configuration because φ^A(x,t) varies across space and time.

Possible sources of directional structure include:
- a localised wave packet with a nonzero spatial phase gradient;
- a non-spherical field envelope;
- a correlated internal-component configuration whose spatial profile has a preferred direction;
- controlled boundary conditions that select the outgoing packet direction.

These are mathematical possibilities, not approved mana microphysics. The field's internal symmetry and the physical meaning of orientation/polarisation remain open. Do not identify the multiplet index with a Cartesian vector or assume that a scalar component alone provides thrust.

## 12. Stability and admissibility checks

The toy model must pass at least these checks before any propulsion claim:

**Kinetic sign:** h_AB must be positive definite around the operating background. A negative kinetic eigenvalue signals a ghost-like negative-energy degree of freedom and is rejected for this baseline.

**Potential stability:** the operating background must be a local stable solution; the Hessian must not introduce a tachyonic runaway in the intended operating region. A bounded-below potential globally is preferred, but metastability requires explicit lifetime analysis.

**Hyperbolicity:** the principal part of the equations must yield a well-posed initial-value problem with finite characteristic speeds. The canonical Lorentz-invariant kinetic term is the starting benchmark; derivative self-interactions can change characteristic cones and require a fresh analysis.

**Coupling stability:** matter coupling must not destabilise the background or create unbounded local field growth around biological material.

**Perturbative stability:** small disturbances around the prepared propulsion configuration must remain bounded over the required operation interval, or have a controllable decay path.

**Back-reaction:** the caster's acceleration changes the coupled field configuration. The calculation must evolve both together; the field cannot be treated as a fixed external potential while also claiming recoil.

**Finite control:** the caster's neural/mana interface must be able to prepare and steer the configuration within its actual bandwidth. The mathematical field solution does not automatically imply a human can control it.

## 13. Alternative model families retained

### 13.1 Canonical scalar multiplet — preferred first benchmark

Pros: fits internal-component reading of v3.0; simple positive kinetic term; transparent Noether momentum; relatively few extra degrees of freedom.

Cons: directionality must arise from spatial configuration and coupling; a simple scalar potential may not deliver sufficient stable thrust; matter coupling is still phenomenological.

Decision: develop and test first.

### 13.2 Spacetime vector field (Proca-like) — comparison only

A Proca-type model has a spacetime vector potential and antisymmetric field strength, with its own mass term, constraints and stress-energy tensor. It is a legitimate established field-theory family, but it adds spacetime-vector structure that the canon explicitly warns should not be inferred from internal mana orientation.

Decision: retain only if the multiplet model cannot encode the required directional degrees of freedom, and only after owner approval if it would change the interpretation of the mana ontology.

### 13.3 Non-canonical derivative or elastic-medium-like model — later option

Derivative self-interactions or medium-like constitutive terms could produce richer anisotropic stresses and control behaviour. They can also change characteristic speeds, introduce gradient instabilities or create strong-coupling regimes.

Decision: do not add before the canonical baseline has been solved. Any extension must be derived from an action and pass hyperbolicity, stability, energy and causality tests.

### 13.4 Wrong-sign kinetic / phantom model — rejected as baseline

A wrong-sign kinetic term can make negative-energy modes available in formal models, but introduces severe stability problems. It is neither necessary nor desirable for ordinary propulsion. It must not be used as a shortcut to create unlimited thrust or a free momentum reservoir.

Decision: reject for the mortal movement model.

## 14. How this connects to the three spatial tiers

- **Tier A — mortal extreme-speed movement:** this phase supplies a candidate local force and recoil model for continuous travel through ordinary space. It does not solve body protection, drag, sensing, steering or braking.
- **Tier B — PACT portal transit:** uses a spatial throat and separate spacetime-geometry coupling; the local propulsion model does not establish a portal.
- **Tier C — god-tier true teleportation:** direct spatial relocation remains a separate god-level capability with its own continuity, destination, occupancy, momentum, frame, causality, energy and stability obligations. It is not derived from faster movement or from the multiplet model.

The hierarchy is unchanged: mortal movement is extraordinarily fast travel; portal transit is a separate advanced spatial mechanism; true teleportation is reserved for gods.

## 15. Required numerical work before claiming propulsion feasibility

A future solver must implement a coupled matter–field initial-value problem, not a hand-picked force curve.

Minimum benchmark:
- one spatial dimension first, with a finite matter body or a controlled centre-of-mass degree of freedom;
- a finite mana field domain with absorbing or explicitly modelled boundaries;
- initial mana background and finite-energy directed packet;
- explicit matter–mana coupling region;
- simultaneous evolution of field and matter;
- computed mana stress-energy and matter stress-energy;
- integrated momentum before and after, including boundary flux;
- integrated energy before and after, including work, radiation and residual field;
- grid and time-step convergence;
- sensitivity to coupling, packet shape, field background and boundary placement;
- stability under small perturbations;
- repeated acceleration and braking cycles with field recovery/depletion tracked.

Acceptance requires:
1. total momentum residual converges to zero within declared numerical tolerance;
2. total energy residual converges to zero within declared numerical tolerance;
3. the caster receives a nonzero controlled impulse;
4. the outgoing or residual mana field carries the equal-and-opposite momentum;
5. the field remains stable and finite during the run;
6. the result persists under mesh/time-step refinement and reasonable parameter perturbations;
7. no unmodelled boundary, fixed background or external medium supplies the reaction.

No solver has been run in this phase. There are no numerical results or selected coupling constants.

## 16. Open questions

1. How many internal components does Ψ_M require for its full orientation/polarisation state?
2. What internal symmetry, if any, acts on φ^A?
3. Is the positive-definite h_AB constant, or does the field require a field-dependent internal metric?
4. What is the correct potential V(φ), and what is the equilibrium background?
5. Does the field have a mass gap, multiple branches or dispersive modes?
6. What matter variable replaces the phenomenological rest density ρ in a covariant biological action?
7. Which biological structures provide the mana susceptibility and coupling?
8. Can the coupling act coherently on the caster's centre of mass without destructive internal stress?
9. Can a finite local field reservoir create a directed outgoing packet and recover between uses?
10. What is the minimum energy and power for a given impulse?
11. Does the mana field propagate in vacuum with the same dispersion and coupling?
12. How does the field's preferred background state relate to Lorentz symmetry and the project's reference-frame rules?
13. What independent field or mechanism distributes acceleration loads safely through the body?

## 17. What this phase does not establish

- No mana action, multiplet component count, internal symmetry, potential or coupling constant is canon.
- No exact mana stress-energy tensor is canon; the displayed tensor belongs only to this proposed benchmark.
- No thrust, acceleration, speed, range, mass capacity, energy cost, mana cost, efficiency or cooldown is calculated.
- No vacuum propulsion is demonstrated; it remains conditional on the vacuum mode and coupling gate.
- No biological inertial immunity, load protection, passenger protection or aerodynamic shielding is derived.
- No portal or god-tier true-teleportation mechanism is changed.
- No new Arcana vocabulary, Construction Foot, spell signature, parser, compiler, runtime or executor is added.
- No numerical solver, physical simulation, laboratory experiment or test was executed.

## 18. Research references

1. H. Allaman et al., *Quantum Field Theory: Lecture Notes*, EPFL, 2024, §§3.3 and 4.1 (stress-energy from translation symmetry; canonical scalar field Hamiltonian and momentum). https://www.epfl.ch/labs/lptp/wp-content/uploads/2022/05/NewQFTLectureNotes.pdf
2. David Tong, *Lectures on Quantum Field Theory*, §1.3, “Classical Field Theory” (Noether stress-energy tensor and scalar-field example). https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
3. C. Joaquin and M. Alcubierre, “Proca stars in excited states,” *General Relativity and Gravitation* 57, 45 (2025), §§2.1–2.2. Used only to characterise a spacetime-vector alternative and its action/stress-energy structure, not as the preferred mana ontology. https://doi.org/10.1007/s10714-025-03375-4

These sources establish standard field-theory tools and comparison models. They do not establish mana, magical matter coupling or propulsion.

## 19. Blocked acceptance cases

The associated P8EA fixtures cover: internal rather than spacetime-vector indices; positive-definite kinetic metric; bounded/stable potential; field equation from action; matter coupling reciprocity; force density derived from interaction; stress-energy derivation; field momentum density; Noether translation symmetry; equal-and-opposite subsystem exchange; boundary flux accounting; directed packet momentum; recoil balance; energy/momentum separation; finite propagation; vacuum mode/coupling conditionality; hyperbolicity; ghost/tachyon/gradient checks; back-reaction; no fixed-background momentum sink; repeated-cycle reservoir accounting; distinction from body protection; and separation of movement, portal and god-tier relocation.

**Acceptance status:** all cases remain blocked pending a covariant matter action, specified mana potential/coupling, numerical initial-value solution and stability/convergence analysis. No solver or tests were executed.
