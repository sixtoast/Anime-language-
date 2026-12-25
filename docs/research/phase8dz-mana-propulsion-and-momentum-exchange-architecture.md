# Phase 8DZ — mana propulsion and momentum-exchange architecture

**Status:** Provisional mechanism comparison and preferred research direction; no mana force law or ability is canon-approved  
**Date:** 2026-12-25 · **Finding:** P8DZ-FIELD-REACTION-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; acceptance cases below are blocked specifications  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.8–v1.9; Phases 8DX–8DY

## 1. Purpose and owner-directed boundary

Phase 8DX establishes three non-interchangeable spatial capability tiers:

- Tier A: mortal-capable extreme-speed movement along a continuous path through ordinary space.
- Tier B: advanced portal/spatial-connection transit (PACT research).
- Tier C: god-tier true teleportation by direct spatial relocation, not ordinary travel or a traversable portal.

Phase 8DY defined a coupled movement envelope (CME) with propulsion, body/load protection, environmental-flow management, sensing, steering and braking. Its propulsion mechanism remained open.

This phase investigates the missing momentum pathway. The objective is a repeatable movement technique that can operate without requiring the caster to push against the ground, air or water. It must also remain compatible with momentum conservation, finite mana propagation, physical energy accounting and the existing mana-field ontology.

**Finding:** the most promising candidate is a **field-recoil propulsion architecture**: the caster exchanges momentum with the mana field, while the opposing momentum is carried by a controlled mana-field disturbance/excitation. Environmental coupling may assist, but is not required as the fundamental reaction partner. This is a research recommendation, not a demonstrated or canon-approved mana law.

## 2. Source-backed constraints

The following constraints are inherited from Magic System v3.0 and Incantations v1.9:

- Mana is a physical field, not a synonym for energy, force or effect.
- Mana can carry energy; it is not a free-energy source.
- The field has internal degrees of freedom including directional/orientational structure; scalar simplification is allowed only when direction is irrelevant.
- Mana disturbances have finite propagation speed, bounded by v_M ≤ c.
- Force changes momentum; total momentum of a closed system is conserved.
- A spell is a physical mana-field trajectory with geometry, temporal structure, boundaries, mechanism and control.
- Neural, mana-channel and Construction bandwidth constrain effective control; capacity is not interchangeable with throughput or power.
- Incantation resource events must be typed, attributable and time-scoped. A budget or reservation is not itself a source or consumption event.

No propulsion reaction partner, mana momentum density, mana stress tensor, mana-to-joule conversion, thrust coefficient or inertial-cancellation law is already established by these constraints.

## 3. What momentum conservation actually requires

For a closed system, the relevant accounting boundary must include the caster, carried load, mana field and every other body or field that exchanges momentum with them.

A schematic non-relativistic ledger is:

Δp_caster + Δp_load + Δp_mana + Δp_environment = 0

This is a bookkeeping identity for the complete closed system, not a proposed constitutive law. In a relativistic field model, use the total stress-energy tensor and its momentum density/flux rather than adding a non-relativistic particle expression outside its domain.

The key consequence is important:

**The caster can accelerate in an otherwise empty vacuum if the mana field carries the opposing momentum.** The field cannot disappear from the ledger. It must recoil, develop an anisotropic momentum distribution, emit a propagating disturbance, or transfer momentum to another declared system.

A field that pushes the caster but has no recoil, no outgoing momentum flux and no other reaction partner is reactionless propulsion. That is rejected.

## 4. Candidate propulsion families

### 4.1 Environmental reaction propulsion

The mana field pushes against air, water, ground, a wall or another external body.

**Advantages**
- The reaction partner is directly identifiable.
- Momentum transfer can be checked against the environment.
- The mechanism can be strong when a suitable medium or surface is available.

**Limitations**
- Performance depends on environmental density, coupling and geometry.
- A ground-coupled technique may fail when airborne or in free fall.
- Air/water propulsion produces wakes, pressure changes, heating and collateral effects.
- Ground coupling can damage the surface and can fail on unstable or moving terrain.
- Vacuum operation is unavailable unless another reaction channel is added.

**Decision:** retain as an optional auxiliary channel, not the universal basis of the technique.

### 4.2 Field-recoil propulsion by outgoing mana disturbances

The caster couples to a local anisotropic mana configuration. The configuration exerts force on the caster while launching a directed mana-field disturbance whose momentum balances the caster's momentum change.

Schematic impulse ledger for an isolated caster-plus-field launch:

Δp_caster = −Δp_outgoing-mana

For a finite interaction region, the exact relation also includes any residual near-field momentum and boundary flux. The disturbance must carry momentum determined by the field's own action and stress-energy tensor; it cannot be assigned an arbitrary momentum-per-mana coefficient.

**Advantages**
- Does not require ground, air or water.
- Can operate in vacuum in principle, provided the mana field and its excitations exist there.
- Provides an explicit reaction channel and naturally fits the existing physical-field ontology.
- Repeated thrust can be supported by successive controlled field emissions, subject to finite source, power and bandwidth.

**Limitations**
- Requires a mana-field action/constitutive model with a well-defined positive-energy propagating mode and momentum density.
- The emitted field carries energy away or stores it in a propagating excitation; it is not free.
- The caster's recoil and outgoing field momentum must be equal and opposite in the chosen closed-system accounting.
- A finite local mana reservoir cannot provide unlimited repeated impulse without replenishment or a continuing field source.
- Field disturbances propagate at finite speed; remote field preparation and feedback cannot be instantaneous.
- The field may have anisotropic dispersion, mode conversion, instability or back-reaction that limits thrust.

**Decision:** preferred primary research candidate.

### 4.3 Background-field or medium-coupled propulsion

The caster exchanges momentum with a pervasive mana background or large-scale field configuration rather than emitting all recoil as a directed pulse.

**Advantages**
- Could provide a persistent reaction partner without an atmosphere or solid surface.
- Could support sustained thrust while coupled to an extended field configuration.

**Limitations**
- A homogeneous background cannot simply be treated as an infinite momentum sink.
- The background's state must change, carry a momentum flux, or be anchored to a larger system whose recoil is tracked.
- A preferred rest frame may arise; compatibility with the setting's relativistic and causal assumptions must be examined.
- Local depletion, wake formation, field gradients and recovery time must be modelled.

**Decision:** retain as a secondary hypothesis. Do not assume the background is fixed, infinite or unaffected.

### 4.4 Hybrid field/environment propulsion

The field distributes reaction across outgoing mana disturbances and environmental coupling.

**Advantages**
- Could improve thrust, efficiency or control in suitable environments.
- Can transition between ground, air, water and vacuum operation if the field-recoil channel remains available.

**Limitations**
- Requires simultaneous accounting of multiple reaction partners.
- More coupling channels increase calibration and control complexity.
- Environmental side effects remain for the portion of impulse delivered to matter.

**Decision:** useful future optimisation, not the minimum viable mechanism.

## 5. Preferred candidate: field-recoil propulsion

The recommended Tier A baseline is **field-recoil propulsion (FRP)**, a research label only. It is not an Arcana term, Construction Foot, canon ability name or approved formal field type.

The proposed sequence is:

1. A local mana configuration is prepared around the caster and coupled to a declared body boundary.
2. The configuration establishes a directional stress/force distribution on the caster.
3. The field launches a controlled outgoing mana disturbance with an opposing momentum flux.
4. The caster gains momentum along the intended trajectory.
5. Continued acceleration uses additional controlled field exchange, subject to field replenishment, energy supply, coherence, throughput and neural control.
6. Steering changes the direction of subsequent momentum exchange; it does not instantaneously rotate the caster's velocity.
7. Braking emits or redirects momentum flux in a direction that reduces the caster's momentum, with the reaction partner and energy transfer still accounted for.
8. After arrival, the field configuration is reconciled and safely discharged or returned to a known state.

The field disturbance is not a rocket exhaust made of ordinary matter. It is a mana-field excitation. It must nevertheless carry real momentum and energy according to the future mana field theory.

### 5.1 Why the field must be anisotropic

A purely isotropic scalar field configuration has no preferred direction for a net thrust vector. The propulsion interaction must therefore use directional degrees of freedom already permitted by the mana ontology, or a spatially varying configuration that creates a directional stress gradient.

This does not require inventing a new kind of mana. It requires deriving how the existing field's internal directional degrees of freedom produce a force density and momentum flux.

### 5.2 Force and field stress

A future field model must derive, rather than stipulate:

- mana momentum density;
- mana stress/momentum-flux tensor;
- force density exerted on matter;
- field equation and propagation modes;
- energy density and energy flux;
- matter–mana exchange term;
- total conservation identity.

A schematic local balance may be written:

∂_t(g_mana + g_matter) + ∇·(Π_mana + Π_matter) = 0

where g denotes momentum density and Π denotes momentum flux/stress in a consistent convention. This is only a target form for a closed, locally conserved model. The sign and index conventions must be fixed when the action and stress tensor are derived.

For an interacting subsystem, its individual stress-energy tensor need not be conserved separately. The exchange terms must cancel in the total matter-plus-mana balance. In curved spacetime the appropriate covariant conservation statement must be used.

## 6. Energy and power are separate from momentum

A propulsion model must account for both momentum and energy. A field may transfer momentum while doing little or no work in a particular idealised interaction, but the complete acceleration trajectory still changes the caster's kinetic energy and the outgoing mana mode has its own energy.

The model must track:

- caster and load kinetic energy;
- energy carried by outgoing mana excitations;
- energy stored in the near-field configuration;
- energy supplied to prepare and maintain the coupling;
- energy transferred to air, water, ground or other matter;
- dissipative losses and residual field energy;
- recovery/replenishment energy and field relaxation.

Do not infer a universal thrust-to-energy ratio. It depends on the mana dispersion relation, field mode, coupling law, emission geometry and velocity regime.

For relativistic motion of a massive caster, use relativistic momentum and kinetic energy. The ordinary low-speed approximation is not valid arbitrarily close to c. This phase does not grant faster-than-light movement.

## 7. Operating environments

| Environment | Field-recoil baseline | Environmental auxiliary |
|---|---|---|
| Grounded | Candidate can operate; recoil is in mana disturbance | Ground interaction may assist but risks surface damage |
| Airborne | Candidate can operate without ground contact | Air coupling can add thrust and wake |
| Free fall | Candidate can operate if field source and control remain available | No ground channel assumed |
| Underwater | Candidate can operate if mana modes propagate and couple in water | Water coupling adds drag, pressure and wake constraints |
| Vacuum | Candidate can operate in principle if mana exists and propagates there | No air/water/ground reaction available |
| Confined room | Candidate can operate only if the field disturbance and boundaries are safely managed | Environmental coupling may create dangerous pressure or structural loads |

"Can operate in principle" means the momentum pathway is conceptually available, not that a working mana action, stable mode or numerical performance has been demonstrated.

## 8. Interaction with the coupled movement envelope

FRP supplies only the propulsion/momentum-exchange function of the Phase 8DY CME. It does not automatically solve:

- internal body stress and organ loading;
- passenger or carried-load protection;
- drag, heat, shock and wake management;
- route sensing and hazard avoidance;
- turning, attitude control and braking;
- neural tolerance or control bandwidth.

The load-distribution subsystem must be derived independently. It cannot be justified by saying the propulsion field acts on the body as a whole: internal stresses and biological deformation still require a model.

A passenger is a separate coupled load with their own biological tolerance. Merely touching a passenger does not automatically bind them into a safe movement envelope.

## 9. Finite propagation, field supply and repeated use

The mana disturbance speed remains bounded by the existing v_M ≤ c rule. The technique may establish a local configuration before the movement begins, but it cannot coordinate distant field regions instantaneously.

Repeated propulsion requires one or more of:
- a sufficiently large local field configuration whose state is replenished by a declared source;
- a continuing mana-field supply with finite incoming energy/momentum flux;
- repeated emission of outgoing excitations from a controlled reservoir;
- interaction with an extended background field whose back-reaction is tracked.

No option is free. A finite reservoir must deplete or change state. A replenished source must have a finite rate and propagation delay. An extended background must recoil or transport the exchanged momentum elsewhere.

A key distinction: **mana capacity, mana throughput, energy supply and momentum flux are four different quantities.** A large reserve does not automatically mean high instantaneous thrust.

## 10. Failure modes and safe responses

| Failure | Required response |
|---|---|
| No derived field momentum mode | FRP is not physically specified; do not cast |
| Undefined matter–mana force density | Reject propulsion configuration |
| Missing reaction momentum | Reject as reactionless/incomplete |
| Insufficient outgoing field flux | Limit acceleration or abort |
| Field reservoir depleted or unstable | Controlled deceleration; no continued thrust |
| Propagation/control latency too high | Reduce operating envelope or reject |
| Unbounded residual field momentum | Do not declare reconciliation complete |
| Energy account fails to close | Reject model/run pending reconciliation |
| Environmental coupling causes unsafe wake | Disable auxiliary channel or reject environment |
| Load protection is unverified | Do not include passenger/carried load |
| Steering/braking channel unavailable | Do not launch or enter safe deceleration |
| Field mode becomes unstable | Use a validated shutdown/decay path; never assume instantaneous disappearance |

## 11. Research programme and gates

### Gate A — field-theory derivation
Start from an action/constitutive model compatible with Magic System v3.0. Derive the mana stress-energy tensor, field momentum density, propagating modes and matter coupling. Establish a local exchange identity and global conserved charges for a closed system.

### Gate B — minimal force-exchange solution
Solve a simplified caster-plus-field configuration and demonstrate that the caster's momentum change is balanced by field momentum change/flux. Verify dimensional consistency, sign conventions and boundary terms. No arbitrary force term may be inserted without a corresponding interaction law.

### Gate C — positive-energy and stability analysis
Check that the propagating mana mode has an acceptable energy sign, hyperbolic equations, finite characteristic speeds, no uncontrolled gradient/ghost instability and a stable operating background. The mode must obey the existing finite-propagation constraint.

### Gate D — energy/power and reservoir budget
Determine energy carried by the outgoing mode, source requirements, maximum sustainable flux and depletion/replenishment behaviour. Keep reserve, throughput, power and momentum flux separate.

### Gate E — coupling to CME
Only after A–D should the propulsion subsystem be joined to the Phase 8DY load-distribution, environmental-flow, sensing, steering and braking subsystems.

### Gate F — environment and repeatability
Compare grounded, airborne, underwater, vacuum and confined operation. Demonstrate repeated acceleration/braking cycles with a closed ledger and stable field recovery.

No gate is passed by this document. The preferred candidate is selected for mathematical development, not declared feasible.

## 12. Open questions

1. What is the precise mana field variable or set of variables in the v3.0 ontology?
2. Which directional degrees of freedom are dynamical and which are merely descriptive?
3. What is the mana action and what symmetries does it possess?
4. What dispersion relation governs outgoing mana disturbances?
5. What are the mana momentum density and stress tensor?
6. What matter current or operator couples to mana?
7. Can the interaction produce a stable, controllable force on ordinary matter?
8. Does the field have positive energy and a well-posed initial-value problem?
9. How is the field configuration replenished between bursts?
10. What is the minimum safe residual-field state after braking?
11. Does the field have a preferred rest frame, and if so, how does this fit the setting's relativistic structure?
12. How does propulsion interact with the independent biological protection field?

## 13. What this phase does not establish

- No mana stress-energy tensor or field action is canon.
- No exact propulsion law, force density, thrust, efficiency, speed, range, acceleration, energy or mana cost is derived.
- No claim is made that the mana field has already been shown to propagate in vacuum; this is an explicit model requirement.
- No reactionless propulsion is permitted.
- No inertial immunity, body-wide protection, passenger protection or aerodynamic immunity is implied.
- No portal or true-teleportation mechanism is changed.
- No Arcana vocabulary, Construction Foot, spell signature, parser, compiler, runtime or executor is added or modified.
- No physical simulation or test was executed.

## 14. Research references

1. Douglas Cline, *Variational Principles in Classical Mechanics*, §16.6, “Electromagnetic Field Theory,” LibreTexts. Derives the electromagnetic field momentum and Maxwell stress tensor and relates mechanical force to field momentum change and boundary momentum flux: https://phys.libretexts.org/Bookshelves/Classical_Mechanics/Variational_Principles_in_Classical_Mechanics_(Cline)/16:_Analytical_Formulations_for_Continuous_Systems/16.06:_Electromagnetic_Field_Theory
2. Jene A. Golovchenko and Edlyn V. Levine, “Appendix D — Momentum in Electromagnetic Fields,” *Lectures on Classical Electromagnetism*, Cambridge University Press (online 16 October 2026), DOI: 10.1017/9781009669399.021. Explains field momentum density and Maxwell stress as momentum flux: https://doi.org/10.1017/9781009669399.021
3. David Tong, *Lectures on Quantum Field Theory*, §1.3, “Symmetries”. Explains how continuous translation symmetries of a field Lagrangian produce conserved currents: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
4. “Forces on fields,” *Studies in History and Philosophy of Science Part B* 63 (2018), 1–11, DOI: 10.1016/j.shpsb.2017.09.005. Discusses reciprocal field–matter force and field momentum: https://doi.org/10.1016/j.shpsb.2017.09.005

These sources establish examples and mathematical tools from established field theories. They do not demonstrate mana, magical propulsion or a real-world reactionless drive.

## 15. Blocked acceptance cases

The associated P8DZ fixtures cover: explicit closed-system boundary; environmental reaction accounting; field recoil; outgoing mana momentum flux; anisotropic directionality; no reactionless thrust; energy/momentum separation; local conservation; matter–mana exchange cancellation; stress-energy derivation; finite propagation; vacuum assumptions; reservoir depletion; source replenishment; capacity/throughput/power/flux separation; positive-energy mode; hyperbolicity and stability; environmental side effects; braking/reverse momentum exchange; residual-field reconciliation; load protection separation; and no conflation with portal or true teleportation.

**Acceptance status:** all cases remain blocked by missing field-theory specifications. No solver, field simulation, experiment, physical validation or runtime test was executed.
