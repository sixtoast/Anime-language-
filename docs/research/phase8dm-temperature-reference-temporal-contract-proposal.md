# Phase 8DM — temperature reference temporal contract proposal

**Status:** Provisional research proposal; not canon. **Date:** 2026-12-18.  
**Finding:** P8DM-TEMPORAL-REFERENCE-01. **Canon effect:** none. **New Arcane forms:** 0. **Parser/runtime changes:** none. **Tests executed:** 0; cases below are blocked specifications.

## Purpose

Specify the temporal meaning for the first reference case: establish one uniquely resolved target at a nominal 300 K setpoint; after successful establishment and accepted initial verification, maintain temperature strictly below 305 K for 60 seconds; distinguish successful completion, confirmed violation and insufficient evidence; do not imply automatic reversion. Setpoint tolerance remains unresolved: exact equality to 300 K cannot be asserted without an approved tolerance and measurement contract.

## Source-grounded temporal distinctions

Arcane Language v3.0-L §12 names NOW, BEFORE, AFTER, DURATION, DELAY, RATE, UNTIL, DEADLINE and INTERVAL, but says complete forms/signatures have not all been recovered. Phase 7D records candidate forms:

| Form | Recorded gloss | Reference-case role |
|---|---|---|
| WELA | duration | Candidate for 60-second elapsed interval |
| KOLE | until | Not needed if duration defines endpoint |
| VITU | repetition interval | Not selected; monitoring cadence is separate |
| SHOWA | deadline | Not needed for fixed active duration |

These are not promoted to canonical surface grammar. Argument order, units, attachment and scope remain unresolved. Duration is not delay; repetition interval is not duration; an until-condition is not a deadline.

## Selected temporal semantics

Let **t0** be the instant when establishment reports success and initial verification is accepted under a future approved measurement/tolerance contract. The 60-second clock begins at t0—not when the request is spoken or Construction is merely armed.

Let **t1 = t0 + 60 seconds**. The strict invariant applies over the closed interval:

    for every t in [t0, t1], temperature(target, t) < 305 K

Exactly 305 K fails the strict comparison. The nominal 300 K setpoint and the <305 K maintenance invariant are separate requirements. The request does not require exactly 300 K throughout the interval unless a further invariant is added.

If the invariant is verified over the complete interval, the lifecycle outcome is **SATISFIED**.

**Correction to the earlier informal wording:** successful completion must not be called EXPIRED. Magic System v3.0 names SATISFIED as the successful terminal outcome and EXPIRED among alternative outcomes. EXPIRED is not a synonym for a successfully completed duration.

At t1 the maintenance instruction ends. No return to the prior temperature, release, cooling, heating or other state transition is implied.

## Continuous invariant versus sampled evidence

The semantic requirement is continuous, but finite discrete readings alone cannot prove the temperature stayed below the limit between samples. Do not claim continuous satisfaction merely because all recorded samples are below 305 K.

A real measurement contract must specify: physical pathway and target coverage; sensor calibration/validity; defensible bounded uncertainty; timestamps and maximum latency; maximum observation gap; a validated bound/model for temperature change between observations or another continuous-monitoring guarantee; and missing/stale/contradictory/out-of-range behaviour.

No sampling frequency is selected. It must be derived from the pathway, latency, uncertainty and validated dynamic bound. Arbitrary polling creates false assurance.

Where a defensible hard uncertainty bound U applies to measured value m, define **T_upper = m + U**. An observation supports the guard only when **T_upper < 305 K**. For [T_lower,T_upper]: if T_upper < 305 K, the observation supports the guard; if T_lower >= 305 K, a threshold violation is confirmed; if T_lower < 305 K <= T_upper, the result is indeterminate. A statistical confidence interval/standard deviation is not automatically a hard error bound. Individual acceptable samples still do not prove the continuous invariant between observations.

## Failure and lifecycle distinctions

| Condition | Verification result | Interpretation |
|---|---|---|
| Full interval and continuous coverage verified | SATISFIED | Successful completion |
| Temperature confirmed >=305 K | VIOLATED | FAILED, threshold-violation cause |
| Uncertainty interval overlaps 305 K | INDETERMINATE | Never report SATISFIED |
| Sensor invalid/stale/unavailable or coverage gap exceeded | UNVERIFIED | Never report SATISFIED |
| Construction cannot maintain condition | INFEASIBLE/FAILED | No success claim |

Adopt fail-closed verification: confirmed violation or loss of required evidence prevents SATISFIED. Keep cause codes distinct; inability to verify is not proof that temperature crossed the limit. Terminal lifecycle mapping for INDETERMINATE/UNVERIFIED and the safe physical response remain open. Do not assume SHREN is a universal emergency stop, cancellation is safe, or an automatic correction exists.

## Control architecture implication

Phase 4/Phase 8DJ distinguishes FREM open-loop maintenance patterns (m/n) from a feedback-maintenance pattern (ng). Feedback is the leading hypothesis for maintaining a measured temperature invariant under disturbances. This does not select a Foot, coda, mechanism or executable form; passive stabilisation remains possible if supported by a physical model. No sensor coupling, resource budget, heating/cooling mechanism, gain, response time or Construction sequence is invented.

## Neutral semantic fixture (not Arcana syntax)

    after establishment_success(target)
    and initial_verification_accepted(target, nominal_setpoint=300 K):
        maintain temperature(target, t) < 305 K
        for elapsed_duration 60 seconds
        with approved_continuous_monitoring_evidence
    on verified full-interval completion: SATISFIED
    on confirmed threshold violation: FAILED(threshold_violation)
    on insufficient monitoring evidence: UNVERIFIED, never SATISFIED

This is research notation only, not spoken Arcana, parser input or executable code.

## Acceptance cases — specified, not executed

All are blocked by missing normative temporal/measurement contracts.

| ID | Scenario | Required result |
|---|---|---|
| TREF-TEMP-001 | Clock starts before establishment succeeds | Reject timing anchor |
| TREF-TEMP-002 | Clock starts after success and accepted initial verification | Use that event as t0 |
| TREF-TEMP-003 | Duration is 60 seconds | t1 = t0 + 60 seconds |
| TREF-TEMP-004 | Temperature equals 305 K | Strict guard is false |
| TREF-TEMP-005 | Samples below 305 K, no between-sample bound | Do not claim continuous satisfaction |
| TREF-TEMP-006 | Hard uncertainty upper bound below 305 K | Observation supports guard |
| TREF-TEMP-007 | Uncertainty overlaps 305 K | Indeterminate |
| TREF-TEMP-008 | Lower uncertainty bound at or above 305 K | Confirm violation |
| TREF-TEMP-009 | Monitoring coverage or sensor validity lost | Unverified; never satisfied |
| TREF-TEMP-010 | Full interval verified | SATISFIED, not EXPIRED |
| TREF-TEMP-011 | Maintenance ends successfully | No automatic reversion |
| TREF-TEMP-012 | Monitoring fails | No invented SHREN/correction/cancellation behaviour |
| TREF-TEMP-013 | Duration confused with repetition interval | Reject conflation |
| TREF-TEMP-014 | Unneeded until/deadline form added | Do not add unused temporal operators |

## Remaining blockers

1. Canonical status, pronunciation, syntax and signatures of WELA, KOLE, VITU and SHOWA.
2. Formal Arcana time-unit representation and dimensional rules.
3. KREN completion event and exact contract.
4. FREM signature, interval attachment, control semantics and termination.
5. Initial setpoint tolerance and measurement acceptance.
6. Sensor/pathway, calibration, uncertainty, latency and target coverage.
7. Continuous-coverage proof or validated between-sample dynamic bound.
8. Lifecycle mapping for indeterminate/unverified outcomes and safe response.
9. Construction mechanism, feedback/passive-control decision, coupling, resources and AST-to-Construction mapping.
10. Spoken syntax and Formal/Performed round-trip.

**Selected:** 60-second duration; clock after successful establishment and accepted initial verification; strict invariant over full closed interval; success is SATISFIED; no automatic reversion; fail-closed verification; samples alone cannot certify a continuous invariant.

**Not selected:** sampling frequency; initial tolerance; temporal surface syntax; FREM Foot/coda; sensor; physical mechanism; resource budget; emergency action; compiler or execution behaviour.

**Canon effect:** none. This advances only the reference-case semantic specification.