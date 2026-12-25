# Phase 8DP — thermal mechanism and operation-contract reconciliation

**Status:** Provisional research proposal; not canon  
**Date:** 2026-12-25 · **Finding:** P8DP-THERMAL-MECHANISM-01  
**Canon effect:** none · **New Arcane forms/signatures:** 0 · **Runtime/compiler:** unchanged  
**Tests executed:** 0; cases below are blocked specifications

## 1. Purpose and source boundary

Investigate the missing physical mechanism for the existing temperature reference case. This phase does not reopen temporal, measurement, initial-state, resource-accounting, authority, sequencing or failure contracts.

Reused sources:
- **Magic System v3.0 §§1–10:** mana is a physical field; mana, energy, force, coupling and effect are distinct; mana can carry energy but is not free energy; conservation applies; physical changes require mechanisms; mana–matter interaction may include a thermal coupling pathway; control, available power and bandwidth are distinct.
- **Magic System v3.0 §§5, 14, 20:** sensing, feedback and correction are part of the control architecture; sensing has range, bandwidth, resolution, noise and blind spots.
- **Incantations v1.3:** goal, transition, mechanism, coupling, feasibility and observed outcome are separate. A mechanism identifies model, participants, inputs, transformation, outputs, domain assumptions and evidence level. KREN establishes a state; FREM maintains a predicate over an interval and requires a capable mechanism, resources and termination rules.
- **Incantations v1.6–v1.7:** typed measurements, uncertainty, provenance, predicate scope, THROUGHOUT and TRUE/FALSE/UNKNOWN/ERROR/INVALID remain applicable.
- **Incantations v1.9:** source, transfer, transformation, budget, reservation, conservation, uncertainty and reconciliation use existing contracts. No implicit mana-to-energy conversion.
- **Phases 8DM–8DO:** temporal requirement, measurement coverage, provisional initial acceptance band and KREN verification hand-off are already documented.
- **Phases 8DJ, 8AO, 8CK and 8CL:** macro pattern evidence exists, but full signatures, expansions, Construction interfaces, resource semantics, side effects and termination remain unrecovered.

## 2. Existing reference-case requirements retained

Inherited decisions, not new choices:
- One uniquely resolved target with declared thermal domain Ω(target).
- KREN requests nominal 300 K.
- Phase 8DO's provisional fixture band is 299–301 K inclusive, applying locally throughout the declared domain.
- KREN's postcondition must evaluate TRUE using fresh, valid evidence before FREM hand-off.
- The accepted verification event is t0.
- FREM's invariant is maximum local temperature strictly below 305 K throughout [t0, t0 + 60 seconds].
- Samples without validated spatial and between-observation coverage cannot establish THROUGHOUT.
- Ending maintenance does not imply restoration or reversal.
- These are reference-fixture decisions, not universal canon.

## 3. Physical requirements of a valid mechanism

Temperature is a property of physical state, not an independent substance assignable without cause. For an extended target, the relevant state is a temperature field over Ω(target), not just an average.

A mechanism must explain, within a declared system boundary:
1. Target material/state and relevant thermal response properties.
2. Initial temperature field and uncertainty.
3. Energy entering, leaving or being redistributed within the target.
4. Mana-to-target interaction through a supported thermal pathway.
5. Spatial distribution, gradients and local extrema.
6. Environmental exchanges and bounded disturbances.
7. What is sensed, what is controlled and how correction occurs.
8. Transfer rate, available power, stability, control bandwidth, response latency and valid operating range.
9. Resource sources, sinks, transfers, transformations, losses and uncertainty under v1.9.
10. Termination and residual physical activity.

“Make it 300 K” and “keep it below 305 K” restate goals; neither is a mechanism.

## 4. Candidate family: controlled thermal energy exchange

Magic System v3.0 permits thermal mana–matter interaction as a possible pathway. It also says mana may carry energy but is not free energy. Investigate a controlled mana configuration mediating physical energy exchange with the target.

The model must identify the actual energy source and/or sink. A reservoir, environment or other subsystem may be considered only when explicitly defined; none is selected here. Account for energy across a declared boundary and interval using v1.9. Do not treat energy as created, discarded or converted from mana by matching numerical magnitudes.

The target material, phase, geometry, boundary conditions and constitutive behaviour have not been chosen. Therefore no numeric heat capacity, transfer coefficient, power demand or energy budget can yet be calculated.

### 4.1 KREN — establishment

KREN's existing role is to establish the typed goal state. Here it must bring the target's local thermal state into the Phase 8DO acceptance band.

The mechanism must declare:
- initial thermal state or supported uncertainty model;
- target thermal response properties;
- energy source/sink and permitted exchange pathway;
- mana-to-target thermal interaction model;
- spatial distribution of the effect;
- transition rule and stopping/acceptance conditions;
- evidence needed to verify the postcondition.

Transfer direction depends on the actual initial state. A target below the band requires a supported way to increase thermal energy; a target above it requires a supported way to decrease or redistribute thermal energy. Unknown initial state does not justify choosing a direction from the setpoint alone.

No particular heat source, cooling source, Foot, coupling syllable or KREN argument order is selected.

### 4.2 FREM — maintenance

FREM must preserve the existing predicate, not merely repeat KREN's setpoint request.

Two physical strategies remain candidates:

- **Passive stabilisation:** target properties, boundary conditions, insulation or thermal buffering preserve the predicate under a proven disturbance envelope without active correction.
- **Active feedback regulation:** sensing observes thermal state; a controller evaluates the predicate or conservative control objective; the mana configuration adjusts thermal energy exchange; the result is observed again.

Active feedback is the leading research candidate because this fixture requires a bounded local predicate over time and Magic System v3.0 already describes sensing → feedback → correction. It is not selected as the final mechanism. Passive stabilisation remains admissible if a supported model proves the invariant for the full interval under all declared disturbances.

Feedback requires a defined control law, observation pathway, update/response latency, stability conditions, disturbance envelope, actuator limits, energy source/sink and termination behaviour. It cannot guarantee success under arbitrary environments or unbounded heat loads. If environmental energy input exceeds supported removal/redistribution capacity, the invariant is infeasible under that model. If the mechanism cannot observe local extremes or conservatively bound them, it cannot establish the all-local invariant.

## 5. Distinctions that prevent false mappings

### 5.1 Thermal pathway is not the H-series energy form

Magic System v3.0 identifies thermal interaction as a mana–matter pathway. The H-series Construction vocabulary separately records forms glossed as mana, matter, energy, living, information and field.

The energy gloss of ha does not prove that ha means thermal coupling, is the required participant, or supplies energy. H-series physical mappings, participant slots, direction and signatures remain provisional or unresolved in Phases 8DJ/8CK. A coupling category is not a source, reservoir or budget.

### 5.2 Mana is not energy

Any claimed conversion requires an explicit v1.9 transformation/transfer contract. No universal mana-to-energy conversion factor exists in reviewed canon. No resource quantity can be calculated until units, source, transformation, losses and uncertainty are defined.

### 5.3 Measurement is not control

SIMA's source gloss concerns measurement through a physical pathway. Measurement may inform a controller but does not itself create corrective energy transfer. NES retrieval and DAVE inference remain distinct from new physical measurement.

### 5.4 Feedback is not proof of feasibility

Feedback still requires a valid sensor, model, controller, actuator/coupling, sufficient energy and power, stability, response time and a feasible disturbance envelope.

## 6. FREM open-loop and feedback pattern evidence

Phase 8DJ records FREM's pattern association as m/n open-loop maintenance and ng/ŋ feedback maintenance. This is pattern evidence only. It does not establish that every FREM invocation needs feedback, that ng is the form for this case, or any controller signature, sensor binding, coupling signature or Construction expansion. No such form is selected.

## 7. KREN/FREM relationship

KREN and FREM may share a broad thermal interaction family while retaining separate operation contracts:
- KREN moves the target into the accepted initial band.
- FREM preserves the maintenance invariant over the specified interval.

A shared pathway does not prove a shared Construction, control law, Foot sequence, resource reservation or execution contract. The model must state what is reusable and what must be separately configured. The plan remains sequential under v1.4; FREM is eligible only after KREN's accepted postcondition event.

## 8. Resource derivation under v1.9

Derive resource requirements only after a candidate physical model exists. Identify resource kinds/dimensions, source and sink accounts, permitted transfers/transformations, boundary and interval, conservation invariant, efficiency/loss model, uncertainty/evidence, rate and cumulative budgets, step scopes, reservations/concurrency and reported/reconciled events.

Do not assume one fixed mana cost. KREN's cost may depend on initial state and target response; FREM's may depend on disturbance, duration, control activity and efficiency. These are model-dependent, not established values.

RESOURCE-READY does not prove physical feasibility. Resource reconciliation does not prove the target postcondition.

## 9. Construction boundary

The performed Construction stage order is reference → spatial role/vector → Feet → couplings → quantity → control → release. Phase 8AO establishes that this is order evidence, not recovered stage interfaces. Phase 8CL records nine macro dimensions still missing: input signature, output signature, Foot cardinality, sequence scope, preconditions, resource semantics, side effects/physical outcomes, termination, and composition/compatibility.

This phase assigns no Foot to thermal transfer, no H-series participant, no parameter vowel to temperature, no quantity syntax/unit, no control syntax, and no release form. Physical mechanism research cannot reverse-engineer morphology; recovered morphology cannot prove a physical mechanism.

## 10. Candidate comparison and recommendation

| Candidate | Proof obligations | Status |
|---|---|---|
| Passive thermal stabilisation | Bounded disturbance envelope, target response, boundary conditions and local extrema | Possible alternative; not established |
| Active feedback thermal regulation | Sensor coverage, control law, response time, stability, power, source/sink, coupling and resource model | Leading research candidate; not selected |
| Direct temperature assignment | No causal energy pathway or physical transition model | Reject as unsupported mechanism claim |

**Recommendation:** investigate active feedback thermal regulation first, while retaining passive stabilisation if a physical model proves it sufficient. Do not select an Arcana form or Construction pattern yet.

## 11. Required next evidence

The next decisive input is a declared physical test-target and bounded environment model. Specify or approve:
1. Target material/class and physical state.
2. Geometry and thermal domain Ω.
3. Initial-state range and relevant thermal properties.
4. Environmental temperature and bounded heat-exchange/disturbance conditions.
5. Available energy source and possible sink, including capacities.
6. Passive or active regulation model.
7. If active: sensing/actuation model, control bandwidth and response limits.
8. Evidence/model that bounds unobserved local temperatures.

Without these inputs, no defensible numerical energy budget, power requirement, controller design or physical feasibility result can be produced.

## 12. Blocked acceptance/rejection fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| TREF-MECH-001 | Goal “reach 300 K” is repeated as mechanism | Reject as non-explanatory |
| TREF-MECH-002 | KREN has no supported initial-state/transition model | UNDERSPECIFIED or INSUFFICIENT-EVIDENCE |
| TREF-MECH-003 | Target thermal response properties are absent | UNDERSPECIFIED |
| TREF-MECH-004 | Energy has no verified source, transfer or permitted transformation | Apply v1.9 source/conversion failure |
| TREF-MECH-005 | Energy leaves target but sink/boundary is omitted | CONSERVATION-UNRESOLVED |
| TREF-MECH-006 | Mana magnitude is treated as energy without conversion contract | Reject |
| TREF-MECH-007 | ha energy gloss is treated as thermal coupling or energy supply | Reject unsupported inference |
| TREF-MECH-008 | Feedback is claimed without physical measurement pathway | Unsupported/underspecified |
| TREF-MECH-009 | Measurement pathway is treated as corrective actuator | Reject measurement/control conflation |
| TREF-MECH-010 | Controller cannot cover local extrema over Ω | Cannot verify all-local invariant |
| TREF-MECH-011 | Environmental heat load exceeds removal capacity | INFEASIBLE under declared model |
| TREF-MECH-012 | Sink capacity or permitted energy rejection is undefined | UNDERSPECIFIED |
| TREF-MECH-013 | Feedback latency exceeds validated response bound | INFEASIBLE or OUT-OF-DOMAIN |
| TREF-MECH-014 | Passive model proves invariant under bounded environment | May be supported for that domain only |
| TREF-MECH-015 | FREM ng/ŋ association is treated as executable signature | Reject |
| TREF-MECH-016 | Shared thermal pathway is taken to prove identical KREN/FREM contracts | Reject |
| TREF-MECH-017 | Resource preflight is treated as physical feasibility | Reject status conflation |
| TREF-MECH-018 | Resource ledger reconciles but target postcondition is false/unknown | No overall success |
| TREF-MECH-019 | Average temperature is used to prove all-local safety | UNKNOWN / insufficient coverage |
| TREF-MECH-020 | Mechanism is claimed to work under unbounded disturbances | Reject unsupported guarantee |
| TREF-MECH-021 | Target thermal response is assumed uniform without evidence | Reject |
| TREF-MECH-022 | Passive model is selected without disturbance envelope | UNDERSPECIFIED |
| TREF-MECH-023 | Feedback model lacks termination/residual-state contract | UNDERSPECIFIED |
| TREF-MECH-024 | Construction stage order is treated as proof of thermal interface | Reject |

## 13. Decision record

**Selected for continued research:** thermal interaction as a possible mana–matter pathway; explicit physical energy pathway and source/sink accounting; active feedback as the leading FREM candidate; passive stabilisation retained as alternative; separate KREN/FREM operation contracts; resource derivation under v1.9; measurement, control, coupling, source and effect remain distinct.

**Not selected:** source, sink, reservoir, target material, numeric energy/mana cost, power requirement, transfer coefficient, controller gain, sensor, SIMA signature, sampling rate, Foot, coda, H-series participant mapping, Construction expansion, mana-to-energy conversion, automatic SHREN/rollback/restoration/safe-stop behaviour, or any new spoken form.

**Canon effect:** NONE. This phase narrows mechanism research and identifies required model inputs; it does not establish physical feasibility or executability.
