# Phase 8DO — initial-state acceptance and KREN completion proposal

**Status:** Provisional reference-fixture proposal; not canon  
**Date:** 2026-12-18  
**Finding:** P8DO-TEMP-INITIAL-STATE-01  
**Canon effect:** none; no new spoken forms, operator signatures or parser/runtime behaviour  
**Tests executed:** 0; acceptance cases are blocked specifications  
**Depends on:** Incantations v1.1–v1.3, v1.6–v1.8; Phase 8DM; Phase 8DN

## 1. Purpose

Define what it means for the temperature reference target to have successfully reached its nominal 300 K setpoint, and define the event that permits the 60-second FREM interval to begin.

The key distinction is:

- KREN is the requested establishment operation.
- An executor's report that its operation has ended is not proof that the goal was achieved.
- The typed postcondition must be evaluated against accepted evidence.
- Only an accepted TRUE postcondition establishes the initial state and provides the temporal hand-off to FREM.

This follows v1.3's separation of goal, transition, mechanism and observed outcome, and v1.7's postcondition semantics.

## 2. Reference-fixture setpoint tolerance

For this one reference fixture, select the provisional engineering acceptance band:

    299 K <= T(x, t0) <= 301 K

This is nominal 300 K ±1 K. It is a fixture parameter, not a universal Arcane tolerance, not a canonical unit rule, and not a claim that any mechanism can achieve it. It may be revised if the chosen physical model requires another tolerance.

A request for a nominal setpoint is not a claim that the actual temperature is exactly 300 K. The setpoint tolerance must be an explicit typed quantity with kelvin dimension.

## 3. Target identity and thermal domain

Resolve one unambiguous target referent under v1.1. For the reference case, model the target as one bounded physical test body with an explicitly declared thermal domain Ω(target). A volume scope is the leading representation for a solid body, provided its geometry, frame, boundary and validity are declared under v1.1/v1.8.

The target reference identifies which entity is being operated on. Ω describes the part of that entity over which the thermal predicate applies. It does not select every object that happens to lie inside a geometric volume.

If the test subject is genuinely point-like, Ω may instead be a singleton under a declared point/node model. Do not silently convert point, surface, volume and region scopes into one another. The concrete reference fixture must choose and bind one scope before evaluation.

## 4. Initial-state predicate

For an extended body, an average temperature is not an adequate acceptance test because it can conceal a local hot or cold region. The reference predicate therefore requires every location in the declared thermal domain to fall inside the acceptance band:

    INITIAL-SETPOINT-ACCEPTED(target, t0) :=
      for every x in Ω(target):
        299 K <= T(x, t0) <= 301 K

Equivalently, where the spatial model supports conservative extrema:

    T_min(target, t0) >= 299 K
    and
    T_max(target, t0) <= 301 K

This is a proposed predicate definition for this fixture. It is not a recovered universal meaning of TEVA and does not establish that the current engine implements spatial extrema.

For measurement intervals [L(x), U(x)] with defensible hard bounds:
- **TRUE:** complete spatial coverage and, for every x, L(x) >= 299 K and U(x) <= 301 K;
- **FALSE:** at least one covered location is conclusively outside the band, meaning U(x) < 299 K or L(x) > 301 K;
- **UNKNOWN:** any required location is not covered, a bound overlaps either acceptance boundary, evidence is stale/conflicting, or the spatial model cannot conservatively bound unobserved portions;
- **ERROR/INVALID:** acquisition/evaluation failed or the target, unit, type, frame or predicate violates its declared contract.

A statistical confidence interval is not automatically a hard bound. The measurement policy must define and justify the uncertainty representation. The result is not TRUE merely because a central estimate is 300 K.

## 5. KREN establishment contract for this fixture

The v1.3 source contract says KREN requires:
1. a typed goal;
2. a defined transition from a known or explicitly modelled initial state;
3. a mechanism model when the requested state is not a direct assignment in a supported domain.

Temperature establishment must not be treated as a direct assignment by assumption. The fixture therefore requires a supported, versioned thermal mechanism model before feasibility can be claimed. The model must declare its participants, inputs, transformation, outputs, domain assumptions and evidence level. A free-text description such as “apply heat until 300 K” is not a mechanism model.

The KREN goal is:

    subject: resolved target
    property: temperature over Ω(target)
    nominal setpoint: 300 K
    acceptance band: [299 K, 301 K]
    acceptance test: INITIAL-SETPOINT-ACCEPTED

The transition must state the initial-state knowledge or uncertainty model and the typed final state. Required v1.2 preconditions, invariants, resource checks, feasibility checks and external authorisation remain independent gates. No physical heat source, cooling source, coupling, resource amount or control law is selected here.

## 6. Completion and hand-off to FREM

Use this reference-fixture event sequence:

1. Resolve and bind the unique target and its declared thermal domain.
2. Validate the KREN goal, transition, mechanism model, required preconditions, constraints, resource requirements, feasibility and external authorisation.
3. Execute KREN under the external execution contract.
4. When the executor reports the establishment operation complete, evaluate the KREN postcondition using fresh, valid measurement evidence.
5. If the postcondition is TRUE, record the accepted verification event and its timestamp as **t0**. The FREM 60-second interval begins at this hand-off event.
6. If the postcondition is FALSE, KREN has not achieved the requested goal. Do not start FREM.
7. If the postcondition is UNKNOWN, ERROR or INVALID, establishment is not verified. Do not start FREM and do not claim successful KREN completion.

The t0 evidence must still be valid at hand-off. If acquisition/verification delay means the observation no longer establishes the state at hand-off, acquire fresh evidence or leave the state unresolved. A stale earlier reading cannot start the maintenance clock.

This avoids circularity: the KREN postcondition is checked after KREN reports completion; FREM is a separate dependent operation and is eligible only after the postcondition is verified TRUE. The 60-second timer does not start when the request is spoken, when KREN is merely armed, or when an executor reports completion without accepted postcondition evidence.

## 7. Relationship to the maintenance invariant

Initial acceptance and maintenance are different predicates:

- Initial acceptance: every location is within [299 K, 301 K] at t0.
- Maintenance: the maximum local temperature remains strictly below 305 K throughout [t0, t0 + 60 s].

The first predicate establishes the starting condition. The second constrains the subsequent interval. Passing the first does not prove the second will remain true; FREM still needs its own mechanism, monitoring/enforcement, resource and termination contracts.

## 8. Acceptance cases — specified, not executed

All cases remain blocked pending normative predicate, measurement, mechanism and execution contracts.

| ID | Scenario | Required result |
|---|---|---|
| TREF-INIT-001 | Target selector resolves to multiple entities | AMBIGUOUS; block KREN |
| TREF-INIT-002 | Target identity resolves but thermal domain/scope is absent | UNDERSPECIFIED |
| TREF-INIT-003 | Target is a bounded body with declared volume geometry/domain | Scope may be used if frame/representation/validity are valid |
| TREF-INIT-004 | Geometric volume is mistaken for selecting all contained objects | Reject scope/identity conflation |
| TREF-INIT-005 | Setpoint is asserted as exactly 300 K without tolerance | Reject as incomplete acceptance contract |
| TREF-INIT-006 | Every covered local uncertainty interval lies within [299 K, 301 K] | Predicate TRUE |
| TREF-INIT-007 | A location is conclusively below 299 K or above 301 K | Predicate FALSE |
| TREF-INIT-008 | An uncertainty interval overlaps an acceptance boundary | UNKNOWN |
| TREF-INIT-009 | Only average temperature is available for an extended body | UNKNOWN; cannot establish all-local predicate |
| TREF-INIT-010 | Spatial coverage is incomplete | UNKNOWN |
| TREF-INIT-011 | Measurement evidence is stale at hand-off | Do not accept initial state |
| TREF-INIT-012 | KREN has no supported transition/mechanism model | UNDERSPECIFIED or INFEASIBLE per evidence |
| TREF-INIT-013 | Executor reports completion but postcondition is not evaluated | No success claim; FREM blocked |
| TREF-INIT-014 | KREN postcondition is FALSE | KREN goal failed; FREM blocked |
| TREF-INIT-015 | KREN postcondition is UNKNOWN/ERROR/INVALID | Establishment unverified; FREM blocked |
| TREF-INIT-016 | KREN postcondition TRUE with fresh evidence | Record verification hand-off as t0 |
| TREF-INIT-017 | FREM starts at request invocation rather than accepted hand-off | Reject temporal anchor |
| TREF-INIT-018 | Initial predicate is TRUE but FREM mechanism is absent | Initial state accepted; maintenance still blocked |

## 9. Decisions and unresolved items

**Selected for this reference fixture:**
- nominal setpoint 300 K with provisional ±1 K acceptance band;
- one uniquely resolved bounded test body;
- explicit thermal domain Ω(target), with volume as the leading scope for a solid body;
- all-local acceptance, not average-only acceptance;
- conservative measurement bounds and complete spatial coverage;
- KREN postcondition must evaluate TRUE before FREM can begin;
- t0 is the fresh, accepted verification hand-off event.

**Still unresolved:**
1. Whether ±1 K is appropriate for the eventual fictional physical model; it is not universal canon.
2. Exact target geometry and the representation/boundary contract for Ω.
3. Canonical TEVA spatial/property semantics and registered predicate signature.
4. SIMA signature and the actual measurement pathway.
5. Hard-bound uncertainty policy, calibration and spatial coverage implementation.
6. A supported thermal mechanism model, its participants, coupling and resource budget.
7. KREN's concrete operation signature and executor completion contract.
8. External authorisation and safe interruption behaviour.
9. FREM's mechanism, control, termination and resource contracts.
10. Spoken Arcana grammar and AST-to-Construction mapping.

**Canon effect:** none. This is a reference-fixture acceptance proposal using the locked modern incantation contracts; it does not add spoken Arcana grammar or claim physical executability.