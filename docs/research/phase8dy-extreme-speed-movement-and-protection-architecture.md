# Phase 8DY — extreme-speed movement and coupled protection architecture

**Status:** Provisional mechanism architecture; no physical mana law or ability is canon-approved  
**Date:** 2026-12-25 · **Finding:** P8DY-MOVEMENT-SAFETY-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; acceptance cases below are blocked specifications  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.8–v1.9; Phases 8DT and 8DX

## 1. Purpose and owner-directed capability boundary

Phase 8DX records the owner's direction: ordinary/mortal teleport-like movement is extraordinary speed through ordinary space; true teleportation is reserved for gods and means direct spatial relocation. This phase develops only the ordinary movement tier.

**Tier A is movement.** The caster and any explicitly coupled load follow a continuous trajectory through ordinary space. An observer may perceive departure and arrival without resolving the intervening motion, but the physical path, finite duration, momentum, energy and environmental interactions remain.

This is not portal transit (Tier B) and not true teleportation (Tier C). No amount of visual blur changes the mechanism category.

The objective is a repeatable trained technique, not a one-off lucky event. Repeatability requires a declared operating envelope, preflight checks, controlled acceleration, safe path, active steering, planned braking and post-run reconciliation.

## 2. Canon constraints inherited

The following are source-backed constraints, not new proposals:

- Mana is a physical field; its internal degrees of freedom may include orientation/polarisation. A scalar simplification is allowed only where direction is irrelevant (Magic System v3.0 §2).
- Mana, energy, force, coupling and effect are distinct (§1). Mana may carry energy but is not free energy (§8).
- Force changes momentum, and closed-system total momentum is conserved (§§1, 8).
- Mana disturbances propagate finitely, with v_M ≤ c (§4).
- A spell is a physical mana-field trajectory with geometry, temporal structure, boundaries, mechanism and control (§§5, 20).
- Effective control bandwidth is limited by neural, mana-channel and construction bandwidth; capacity is not throughput or power (§§6–7).
- A desired state does not supply its physical mechanism (§§9, 21).
- Incantations v1.9 requires attributable, typed, time-scoped resource events and does not treat a budget or reservation as consumption or a source.

No new mana-to-energy conversion, momentum source, inertial cancellation law or biological immunity is inferred.

## 3. Candidate architecture: coupled movement envelope

The recommended research architecture is a **coupled movement envelope (CME)**. This is a descriptive research label, not a canon ability name, Arcana word, Construction Foot or approved mana field.

The CME is a coordinated set of separately accountable subsystems:

1. **Propulsion coupling:** supplies the force that changes the caster's momentum. Candidate exchange partners are the local mana field, ground, air or a combination. The actual momentum flux and reaction pathway must be derived; the caster cannot accelerate without an equal-and-opposite exchange somewhere in the complete system.
2. **Load-distribution coupling:** distributes mechanical stress across the caster's body and any explicitly included carried load. It may reduce damaging local stress concentrations, but does not erase proper acceleration or make organs automatically immune. It must transfer stress to a physically modelled field/load pathway.
3. **Environmental-flow coupling:** may shape or redirect airflow around the moving envelope to reduce drag, heating and harmful pressure gradients. The air's momentum and energy changes remain in the account. A field that merely declares "no air resistance" is incomplete.
4. **Stability and attitude control:** maintains body orientation and suppresses unwanted rotation or tumbling. It must be capable of responding to disturbances within finite bandwidth.
5. **Sensing and trajectory control:** obtains a sufficiently fresh map of the route, predicts near-future hazards and updates the trajectory using local sensing and feedback. It cannot depend on instantaneous remote information.
6. **Braking and landing:** produces a controlled negative acceleration and transfers momentum/energy through declared channels. Braking is planned before acceleration, not improvised after the caster reaches maximum speed.

The subsystems may share one coherent mana configuration, but their functions and failure states must remain separately inspectable. One subsystem's success cannot be assumed from another's.

## 4. Acceleration, comfort and structural safety

For a low-speed Newtonian screening model, the centre-of-mass equation is:

F_net = dp/dt, and for constant mass at non-relativistic speeds, F_net = m a.

The approximate constant-acceleration distance is d = (v²-u²)/(2a). This is a planning relation, not a chosen spell profile. The corresponding braking distance must be included in the safe route.

For a relativistic extension, use p = γmv and K = (γ−1)mc², with γ = 1/sqrt(1−v²/c²). Do not use ½mv² outside its low-speed regime. A massive body cannot reach c under special relativity; energy demand grows sharply as speed approaches c.

The caster's injury risk depends on acceleration magnitude, direction, duration, onset/jerk, posture, restraint and the distribution of forces through the body. A protection field therefore needs a measurable body-load model, not a generic "inertia immunity" flag.

**Recommended design rule:** acceleration is limited by the weakest of (a) propulsion capacity, (b) protection-envelope load tolerance, (c) sensing/control bandwidth, (d) route clearance, (e) braking capacity and (f) resource reserve. The speed ceiling is a derived operating limit, not an arbitrary character stat.

## 5. Air, heat, pressure and collision hazards

At high speed through an atmosphere, aerodynamic drag and dynamic pressure become major constraints. Drag depends on air density, velocity, drag coefficient and projected area; the power dissipated against drag rises with speed. The movement envelope must therefore either accept and account for those loads or use a specified flow-interaction mechanism.

The research model must separately consider:

- drag force and work;
- heating of the caster, carried objects and surrounding gas;
- pressure waves and possible shock formation;
- debris entrainment and secondary impacts;
- wake effects on nearby people and structures;
- collision with obstacles, including hazards not visible from the starting point;
- environmental effects during acceleration, cruise, turning and braking.

A protective sheath must not silently delete the displaced air or its momentum. It must define where the air goes, how pressure is managed and what energy is deposited. If the field diverts air, that diversion is a physical interaction with an environmental medium.

A clear route is a hard precondition. The technique does not permit passage through sealed walls, occupied volumes or unknown obstacles. It must abort or reduce speed when route confidence is insufficient.

## 6. Perception, reaction and control

High speed makes perception and control at least as important as propulsion. The caster needs:

- a route representation with known coverage and uncertainty;
- obstacle detection far enough ahead to permit braking;
- a control update rate compatible with the shortest relevant hazard timescale;
- predictive steering that accounts for momentum and turning radius;
- local feedback to correct deviations;
- a safe response when sensors are occluded, stale, saturated or disrupted.

The system must not assume that ordinary human visual processing is automatically accelerated just because the body moves faster. Possible mechanisms include enhanced biological processing, mana-mediated sensing, predictive trajectory control, or a combination. Each requires its own bandwidth, noise, latency, neural-load and failure specification.

Prediction is not perfect knowledge. Unobserved obstacles and unexpected environmental changes remain possible. A reliable technique should have a conservative fallback: brake, divert into a prevalidated clear region, or refuse to initiate.

## 7. Carried loads and passengers

The caster's protection envelope does not automatically include clothing, weapons, bags, another person or anything merely being touched.

Each carried item/passenger must be bound into the movement domain before launch. The system must account for target identity and boundary, relative motion, load mass and centre of mass, structural attachment, local stress, independent biological tolerance for passengers, safe inclusion/exclusion of loose objects, and failure if the load shifts, detaches or exceeds the declared envelope.

A passenger requires their own acceleration and environmental protection assessment. The caster cannot use their own tolerance as proof of the passenger's safety.

## 8. Operational lifecycle and fail-closed behaviour

Recommended lifecycle (research proposal, not a new canonical spell lifecycle):

1. **DEFINED:** target, route, frame, load, destination and operating limits are specified.
2. **SENSED:** local route observations and environmental conditions are acquired with freshness/uncertainty records.
3. **PREFLIGHT:** acceleration, turning, braking, clearance, protection, resources and control bandwidth are checked.
4. **ARMED:** propulsion, load-distribution, flow and control configurations are established in a stable state.
5. **ACCELERATING:** momentum is changed along the validated trajectory.
6. **CRUISE / STEER:** speed is maintained or adjusted with local feedback and continuous hazard monitoring.
7. **BRAKING:** a planned deceleration profile is executed with a declared momentum/energy exchange.
8. **ARRIVAL CHECK:** position, velocity, orientation, load integrity and biological condition are verified.
9. **RECONCILED:** mana-field, energy, momentum, environmental and residual accounts are closed or carried forward explicitly.

Abort before acceleration if the route, braking corridor, load boundary, protection envelope, sensing confidence or resource reserve is inadequate. During motion, loss of one subsystem must trigger a predefined safe response; it must not cause uncontrolled acceleration or leave braking undefined.

## 9. Resource and conservation ledger

Maintain distinct accounts:

- mana-field state, coherence, flux, throughput and residual configuration;
- physical energy supplied, transferred, stored, dissipated and recovered;
- caster momentum and kinetic energy;
- momentum/energy exchanged with the mana field, ground, air and other declared partners;
- environmental gas momentum, pressure and heat;
- carried matter and load integrity;
- information acquisition, control bandwidth and sensing uncertainty;
- neural load and biological tolerance.

Do not count the same energy transfer twice. Do not treat mana reserve as joules without an approved conversion law. Do not infer momentum conservation merely from a successful arrival. The complete system boundary must include all reaction partners and residual field/environment changes.

## 10. Repeatability and progression

Repeatability is established by reproducing the same declared operating envelope, not by claiming that the caster can always move at the same maximum speed.

A training progression should increase one constrained variable at a time:

- stable low-speed straight-line movement;
- controlled acceleration and stopping;
- repeatable turns with generous clearance;
- improved route sensing and predictive control;
- higher speed only after the braking and protection margins are demonstrated;
- varied environments and bounded carried loads;
- recovery from controlled disturbances;
- repeatability under independent observation and resource reconciliation.

No exact speeds, acceleration limits, mass limits, range, energy costs, cooldowns or training durations are assigned. These require a validated model and character-specific biology.

## 11. Failure modes

| Failure | Required response |
|---|---|
| Route uncertainty or occlusion | Do not launch; in motion, brake using validated corridor |
| Insufficient braking distance | Reject requested speed/route |
| Protection-envelope instability | Abort before launch; controlled deceleration if active |
| Load not fully bound | Exclude load or reject operation |
| Propulsion momentum partner undefined | Reject operation |
| Excess drag/thermal/pressure load | Reduce speed or reject environment |
| Sensor/control bandwidth insufficient | Reduce speed or reject operation |
| Neural tolerance exceeded | Stop escalation; controlled recovery |
| Mana reserve/throughput inadequate | Reject launch or enter safe deceleration |
| Collision unavoidable within current envelope | Choose safe collision response only if modelled; otherwise this route is invalid |

The design must not promise zero collateral effects. It must bound and minimise them within the declared operating envelope.

## 12. What this phase does not solve

- No propulsion coupling law or mana momentum-flux tensor is derived.
- No inertial-load distribution field equation is derived.
- No aerodynamic sheath law or shock-control solution is derived.
- No neural enhancement or mana-sensing bandwidth is quantified.
- No biological injury thresholds or species-specific tolerance curves are selected.
- No numeric speed, acceleration, range, carried mass, energy or mana budget is selected.
- No spell, Arcana expression, Construction Foot, spoken form, parser signature or runtime implementation is added.
- No portal or god-tier true-teleportation mechanism is changed.

The CME is a coherent architecture for the next physical modelling work, not proof that a particular speed profile is feasible.

## 13. Research references

1. OpenStax, University Physics Volume 3, §5.9, "Relativistic Energy": https://openstax.org/books/university-physics-volume-3/pages/5-9-relativistic-energy. Supports the relativistic kinetic-energy expression and the massive-body speed limit.
2. OpenStax, College Physics 2e, §28.6, "Relativistic Energy": https://openstax.org/books/college-physics-2e/pages/28-6-relativistic-energy. Supports the low-speed classical limit and increasing energy requirement near c.
3. "Biomechanics of human locomotion in the wind", Journal of Applied Physiology (2024): https://journals.physiology.org/doi/10.1152/japplphysiol.00253.2024. Discusses locomotion work against air resistance and the dependence of drag on projected area and dynamic pressure.
4. UK Ministry of Defence, AP3456 Central Flying School Manual of Flying, Volume 6: Aviation Medicine: https://assets.publishing.service.gov.uk/media/5e18b047ed915d3b0d1b767b/Volume_06_Aviation_Medicine.pdf. Aviation medicine reference for acceleration direction, duration, posture, restraint and injury.

These references support real-world constraints only. They do not establish magical propulsion, protective fields or extreme-speed human travel.

## 14. Blocked acceptance cases

The associated P8DY fixtures cover: continuous trajectory; declared frame; momentum exchange; energy accounting; acceleration and jerk; load-distribution mechanism; air drag and pressure; heating and wake; obstacle clearance; sensing freshness; finite control bandwidth; turning and braking; carried-load binding; passenger-specific tolerance; safe abort; lifecycle reconciliation; repeatable envelope; no arbitrary FTL; no conflation with portals or true teleportation.

**Acceptance status:** all cases are blocked by missing physical specifications. No solver, prototype, biological validation, field experiment or runtime test was executed.
