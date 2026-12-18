# Phase 8DN — temperature measurement predicate and coverage proposal

**Status:** Provisional research proposal; not canon  
**Date:** 2026-12-18  
**Finding:** P8DN-TEMP-MEASUREMENT-01  
**Canon effect:** none; no new Arcana forms or operator signatures  
**Runtime/parser changes:** none  
**Tests executed:** 0; acceptance cases are blocked specifications  
**Sources:** Incantations v1.1, v1.6 and v1.7; Arcane Language v3.0-L; Phase 7X; Phase 8DM

## 1. Purpose

Define the measurement and evidence requirements for the temperature reference predicate:

    target temperature remains strictly below 305 K throughout [t0, t1]

This is a semantic/evidence proposal. It does not define a spoken Arcana sentence, a SIMA signature, a sensor design, a physical mechanism or an executable evaluator.

## 2. Existing locked contracts we can reuse

Incantations v1.6 defines **Measurement<T>** as a typed observation with method, time, uncertainty and provenance. It also requires type, payload, provenance, validity and uncertainty to remain distinct. A measurement is not the same thing as a reference, snapshot or live reference.

Incantations v1.7 defines predicates with typed inputs, test definition, domain, temporal scope, evidence requirements and result semantics. It defines abstract temporal operators including **THROUGHOUT**, and evidence labels:
- **asserted** — supplied by the author/caller;
- **derived** — computed from declared inputs under a known rule;
- **observed** — obtained through a declared observation method;
- **verified** — evidence satisfies the predicate's acceptance contract.

A required condition evaluates TRUE, FALSE, UNKNOWN, ERROR or INVALID. UNKNOWN is not FALSE. A required invariant that becomes unknown cannot be treated as satisfied; the execution contract must block or stop according to its interruption/failure policy. These are modern incantation metalanguage contracts, not new spoken Arcana forms.

## 3. Proposed predicate scope

For the reference fixture, define the target as a resolved entity with a declared spatial extent Ω(target). The safety-relevant property should be the **maximum local temperature across that declared extent**, not an average that could conceal a hot region.

Neutral mathematical definition:

    T_max(target, t) = sup { T(x, t) : x in Ω(target) }

Required invariant:

    for every t in [t0, t1], T_max(target, t) < 305 K

This is a proposal for the reference predicate, not a recovered definition of TEVA. It must be reviewed against the target/property semantics in the canon. If the intended target is explicitly a point-like thermal node rather than an extended body, Ω can be a singleton under that target's declared model. Do not silently assume homogeneity.

## 4. Typed measurement record

The measurement evidence should conform to the v1.6 conceptual type Measurement<Quantity<Temperature,K>> and preserve at least:

- resolved target identity and target-resolution provenance;
- declared spatial extent or point/node model;
- property measured (temperature) and unit (kelvin);
- observation method and physical pathway;
- observation timestamp and clock/reference basis;
- calibration and validity status;
- uncertainty representation and whether it is a defensible hard bound;
- spatial coverage and any validated interpolation/model provenance;
- freshness/latency and the interval for which the evidence is valid.

A raw number labelled K is not sufficient evidence. A measurement without target identity, method, timestamp, uncertainty or required coverage must not be upgraded to verified.

## 5. Spatial and temporal coverage

To support the maximum-temperature predicate, the evidence must cover the full declared target extent. This may be achieved by a measurement arrangement or by a validated model that conservatively bounds unobserved locations. No sensor count, placement or technology is selected here.

To support THROUGHOUT, evidence must also cover the entire interval [t0,t1]. Discrete observations require a validated bound/model for possible changes between observations, including latency and maximum gaps. Start/end samples alone are insufficient. An arbitrary sampling rate is not selected.

The coverage contract therefore has two independent dimensions:
1. **spatial coverage:** all of Ω(target), or a validated conservative bound for every unobserved portion;
2. **temporal coverage:** all of [t0,t1], or a validated continuous-monitoring/enforcement guarantee.

If either dimension is missing, the predicate result is UNKNOWN rather than TRUE.

## 6. Uncertainty and predicate outcomes

For each covered location or conservative spatial bound, let measured value be m with a defensible hard uncertainty U. The conservative upper bound is m+U. The strict guard is supported only when that upper bound is below 305 K.

For a bounded interval [L,U]:
- U < 305 K: evidence supports TRUE for that observation;
- L >= 305 K: evidence supports FALSE / confirmed violation;
- L < 305 K <= U: UNKNOWN (the evidence cannot establish either side);
- missing or uncharacterised uncertainty where required: UNKNOWN;
- invalid calibration, target identity or measurement method: ERROR or INVALID according to the specific contract.

A statistical confidence interval is not automatically a hard bound. The measurement contract must state what uncertainty representation means and how it is accepted.

The full THROUGHOUT predicate is TRUE only when the complete spatial and temporal coverage contract is satisfied and all required evidence supports the invariant. A single confirmed violation makes the invariant FALSE. A coverage gap, stale evidence, unresolved uncertainty or conflicting observations makes it UNKNOWN unless the approved predicate contract resolves the issue.

## 7. Preserve SIMA, NES and DAVE distinctions

- **SIMA:** source gloss is measurement through a physical pathway. It is the relevant conceptual operation for acquiring a new physical temperature observation, but its exact signature remains unresolved.
- **NES:** reads/retrieves information already available. It may retrieve an existing measurement record, but does not itself perform a new physical measurement.
- **DAVE:** infers from evidence under an inference model. It may contribute a derived conservative bound only if the model and provenance are declared; it must not be relabelled as direct observation.

These operators are not interchangeable. Their signatures remain blocked where not recovered.

## 8. Initial setpoint is a separate predicate

The nominal 300 K setpoint must not be conflated with the <305 K maintenance invariant.

A future initial-state predicate must define:
- the accepted tolerance around 300 K;
- whether it applies to the maximum local temperature, a reference node or another explicitly defined quantity;
- the measurement uncertainty/coverage required for acceptance;
- the completion event that starts t0.

No numerical tolerance is chosen in this proposal. Until approved, the initial verification predicate remains blocked. The 60-second clock cannot start merely because a nominal 300 K value was requested or asserted.

## 9. Non-inferences and safety boundaries

This proposal does not:
- invent SIMA's arity or surface argument order;
- turn NES into physical sensing;
- turn DAVE into direct observation;
- assume a homogeneous target or one sensor is sufficient;
- infer full spatial coverage from a single point measurement;
- infer continuous safety from discrete samples;
- equate unknown with false or true;
- define a safe physical response, automatic correction or SHREN cancellation;
- establish sensor technology, sensor count, placement, resource costs or Construction mappings;
- promote this abstract predicate into spoken Arcana syntax.

## 10. Acceptance cases — specified, not executed

| ID | Scenario | Required result |
|---|---|---|
| TREF-MEAS-001 | Measurement lacks resolved target identity | UNKNOWN/INVALID; block verification |
| TREF-MEAS-002 | Measurement lacks method or physical pathway | Not verified |
| TREF-MEAS-003 | Unit is absent or not Kelvin-compatible | Type/domain failure |
| TREF-MEAS-004 | Measurement has no timestamp/reference basis | Not verified |
| TREF-MEAS-005 | Uncertainty is uncharacterised where required | UNKNOWN |
| TREF-MEAS-006 | Evidence covers only part of target extent | UNKNOWN unless conservative model covers remainder |
| TREF-MEAS-007 | Evidence covers only start/end points | Does not satisfy THROUGHOUT |
| TREF-MEAS-008 | Between-observation dynamics are unbounded | UNKNOWN; no continuous claim |
| TREF-MEAS-009 | Defensible upper bound is below 305 K everywhere covered | Observation supports predicate |
| TREF-MEAS-010 | Defensible lower bound reaches/exceeds 305 K | Predicate FALSE / violation |
| TREF-MEAS-011 | Uncertainty interval overlaps 305 K | UNKNOWN |
| TREF-MEAS-012 | Evidence is stale or calibration invalid | UNKNOWN/ERROR; block verification |
| TREF-MEAS-013 | NES retrieves a stored record | Retrieval only; no new measurement claim |
| TREF-MEAS-014 | DAVE derives a value from declared evidence/model | Derived evidence; preserve model/provenance |
| TREF-MEAS-015 | Initial setpoint tolerance is absent | Do not start maintenance timer |
| TREF-MEAS-016 | Only an asserted value says 300 K | Not an observed or verified initial state |

## 11. Open decisions

1. Canonical property scope/semantics of TEVA for extended targets.
2. Whether the reference target is a point/node or a spatially extended body.
3. Accepted 300 K setpoint tolerance.
4. Exact SIMA signature and measurement-pathway representation.
5. Approved uncertainty model and hard-bound policy.
6. Spatial coverage and between-observation dynamic model.
7. Clock synchronisation and maximum latency/gap.
8. UNKNOWN/ERROR/INVALID mapping into v1.5 interruption and lifecycle outcomes.
9. Actual sensor/coupling/Construction mechanism and resource budget.

**Selected for research:** define the safety predicate over the maximum local temperature of the resolved target extent; require spatial and temporal coverage; use v1.7 THROUGHOUT; preserve Measurement<T>, provenance, validity and uncertainty; treat missing coverage as UNKNOWN; keep SIMA/NES/DAVE distinct.

**Not selected:** target geometry, sensor architecture, sample rate, setpoint tolerance, operator signature, safe response or executable implementation.

**Canon effect:** none.