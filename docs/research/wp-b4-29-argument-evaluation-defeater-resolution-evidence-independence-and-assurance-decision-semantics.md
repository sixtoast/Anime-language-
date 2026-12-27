# WP-B4.29 — Argument Evaluation, Defeater Resolution, Evidence Independence and Assurance Decision Semantics

**Status:** Provisional technical model and executable reference implementation. **Parent:** WP-B4.28. **Canon impact:** None. **Spell execution / mana simulation / physical experiment:** None.

## 1. Executive result

WP-B4.28 established a wider record catalogue and typed relations. It did not yet define how the framework should reason over a network of claims, assumptions, evidence and defeaters. WP-B4.29 adds an explicit argument-evaluation layer.

The central rule is that assurance is not a vote-count. Multiple documents may share one underlying source; a claim may depend on an assumption that is unresolved; an open defeater may challenge an otherwise well-supported argument. A decision must expose these dependencies instead of hiding them behind a single confidence score.

This stage introduces:
- explicit ALL, ANY and AT_LEAST argument operators;
- separate claim-level ANY/ALL aggregation across arguments;
- typed premise states and evidence applicability checks;
- explicit defeater dispositions and resolution evidence;
- evidence-independence groups, counted once for threshold evaluation;
- required versus optional claims;
- a conservative top-level decision result with reasons, blockers and warnings;
- 24 conformance fixtures, ARG-001–ARG-024.

The implementation is deterministic and deliberately avoids probabilistic confidence arithmetic. It is an executable reference model, not a complete safety-case engine.

## 2. Argument graph model

An assurance argument connects premises to a conclusion claim. A premise is one of:
- **Evidence:** a reviewed observation, test, model result or other evidence item with an explicit disposition and freshness.
- **Assumption:** a condition whose truth is not established merely by writing it down.
- **Claim:** a subordinate proposition whose evaluation may be reused as a premise in a larger argument.

Each argument names its conclusion claim, premise IDs, logical operator, optional defeater IDs and explicit conditional dependencies. Each claim lists the arguments offered in its support and declares whether those alternatives are combined by ANY or ALL.

The distinction between argument operator and claim aggregation is intentional:
- An individual argument may require all its premises (ALL).
- An individual argument may be supported by one of several alternative premises (ANY).
- An individual argument may require at least *k* independent premise groups (AT_LEAST).
- A claim may be supported by any one complete argument (ANY), or may require all listed arguments (ALL).

The operators express declared reasoning structure. They do not infer that a particular physical theory is true.

## 3. Four-valued premise semantics

The model preserves four truth/knowledge states:
- **SUPPORTED:** current evidence or an accepted premise supports the proposition within its declared scope.
- **REFUTED:** applicable evidence or an accepted premise contradicts it.
- **UNKNOWN:** evidence is absent, stale, unreviewed, neutral, inapplicable or insufficient.
- **CONDITIONAL:** the proposition holds only if one or more named conditions are established.

These states are not a numerical probability scale. UNKNOWN does not mean 50%, and CONDITIONAL is not a weaker synonym for SUPPORTED.

Evidence is treated as supporting only when it is explicitly marked as supporting, current and reviewed or accepted. Stale, invalid, unknown-freshness, unreviewed and neutral evidence cannot satisfy a support premise. Refuting evidence remains a refuting premise; it is not averaged against supporting evidence.

The model does not infer evidence state from a filename, report count, author confidence or claim status. Those require explicit review and provenance.

## 4. Logical operator semantics

### ALL
- Any REFUTED premise makes the argument REFUTED.
- All SUPPORTED premises make it SUPPORTED.
- If none is refuted but at least one is CONDITIONAL, the argument is CONDITIONAL.
- Otherwise it is UNKNOWN.

### ANY
- One SUPPORTED premise is sufficient.
- If every premise is REFUTED, the argument is REFUTED.
- Otherwise a CONDITIONAL premise yields CONDITIONAL; unresolved remainder yields UNKNOWN.

### AT_LEAST(k)
- At least *k* supported independent premise groups yields SUPPORTED.
- If even treating all conditional/unknown premises as potentially true cannot reach *k*, the argument is REFUTED.
- If the threshold could be met only conditionally, the result is CONDITIONAL.
- Otherwise it is UNKNOWN.
- An invalid threshold is UNKNOWN, never an implicit pass.

The AT_LEAST operator counts evidence with the same explicit `independenceGroup` once in the actual threshold calculation, not merely in the displayed support count. If no group is supplied, the evidence record is treated as its own group for the limited purpose of this calculation. This is a declared independence model, not a statistical proof that sources are independent.

## 5. Defeaters and challenge resolution

A defeater is not simply negative evidence. It is an explicit challenge to an inference, assumption or claim. Three dispositions are represented:

| Disposition | Meaning | Evaluation effect |
|---|---|---|
| open | Challenge has not been resolved | Argument becomes CHALLENGED |
| resolved_in_favour | Challenge reviewed and resolved without defeating the argument | Requires resolution evidence |
| upheld | Challenge is sustained | Argument becomes REFUTED |

An open defeater challenges that argument. At claim level, an ANY claim may still be supported by a separate, unchallenged argument; an ALL claim remains challenged if any required argument is challenged. An open defeater therefore prevents acceptance only when it affects a required argument path. An upheld defeater defeats the argument. A resolved-in-favour defeater must point to resolution evidence; a status change alone is insufficient.

The model does not decide whether the resolution evidence is substantively adequate. That remains a review obligation and is a known limitation.

## 6. Evidence independence and shared provenance

Counting reports is not counting independent observations.

The model uses an explicit `independenceGroup` to identify evidence records that share a declared underlying source or dependence. For example, two analyses generated from the same sensor reading should be assigned the same group for a threshold argument. They count as one support group, not two.

This mechanism is intentionally conservative but incomplete:
- missing independence-group metadata falls back to record identity and therefore cannot discover hidden common causes;
- group equality is a declared dependency, not a statistical model;
- different group identifiers do not prove independence;
- causal dependence, common calibration, shared operators, shared algorithms and common environmental disturbances require richer provenance analysis.

The evaluator therefore reports an independent support count only under the declared grouping. It must never be presented as a probability or a universal measure of evidence quality.

## 7. Claim aggregation and top-level decision

Claims explicitly declare whether their listed arguments are alternatives (ANY) or jointly required (ALL). Required claims participate in the top-level decision; optional claims remain visible but do not block acceptance.

The decision states are:
- **ACCEPTABLE_WITHIN_SCOPE:** every required claim is SUPPORTED under the supplied model.
- **CONDITIONAL:** at least one required claim is conditional and none is refuted, challenged or unknown.
- **NOT_ESTABLISHED:** at least one required claim remains unknown, or no required claims were supplied.
- **CHALLENGED:** at least one required claim has an unresolved defeater.
- **REJECTED:** at least one required claim is refuted.

This is a narrow decision over the declared claim set. ACCEPTABLE_WITHIN_SCOPE does not mean “the spell is safe” in an unrestricted sense. The caller must separately establish that the top-level claim set is complete, configuration and environment are correct, the operating envelope is bounded, qualification authority is valid, residual risks are accepted, and the physical evidence is adequate.

The result contains per-claim evaluations, reasons, blockers and warnings. It deliberately avoids a single confidence percentage.

## 8. Worked abstract thermal-maintenance example

Consider a claim that a particular thermal-maintenance configuration keeps a declared target within its specified operating envelope.

A possible argument might require ALL of:
1. current, reviewed target-temperature evidence;
2. current calibration evidence;
3. a supported target-homogeneity assumption;
4. evidence that the declared disturbance envelope is applicable.

If the target-homogeneity assumption is UNKNOWN, the conclusion cannot be reported as unconditionally supported. If calibration evidence is stale, it cannot satisfy the support premise. If two reports are derived from one sensor stream, they do not satisfy an AT_LEAST(2) independent-evidence requirement when assigned the same independence group.

Suppose a defeater alleges that an unmeasured local hot spot could violate the maximum-temperature constraint. Until that challenge is resolved with appropriate spatial evidence or a justified bound, the argument remains CHALLENGED. A successful average-temperature measurement cannot silently dispose of a local-maximum defeater.

No temperature values, magical heat-transfer law, mana coefficient, numerical threshold or physical outcome is invented here. This is an assurance-logic example, not a thermal simulation.

## 9. Implementation and fixtures

New files:
- `src/engine/assuranceArgumentEvaluation.ts`
- `src/engine/assuranceArgumentEvaluation.test.ts`
- `docs/schemas/assurance-argument-model-v1.schema.json`
- `docs/research/wp-b4-29-argument-evaluation-defeater-resolution-evidence-independence-and-assurance-decision-semantics.md`

The evaluator is a pure function. It does not read the wall clock, access external services, mutate records or execute spells. It returns a deterministic decision object.

The 24 fixtures cover ALL/ANY/AT_LEAST, missing premises, conditional assumptions, stale and unreviewed evidence, refuting evidence, open/upheld/resolved defeaters, shared independence groups, claim aggregation, optional claims and top-level decisions.

The schema describes the argument-model envelope. Cross-record identity, referential integrity, semantic correctness and evidence adequacy require additional validation; JSON Schema structural validation alone cannot establish them.

Tests are authored but not executed in this environment. The schema has not been independently meta-validated. No build or CI pass is claimed.

## 10. Limitations and next stage

Still open:
- recursive claim-to-claim evaluation and cycle-safe memoisation;
- argument trees with nested subarguments and inference-rule typing;
- explicit defeater scope, applicability conditions and challenge ownership;
- proof that resolution evidence actually answers the defeater;
- richer evidence dependence graphs and common-cause analysis;
- temporal assumptions, expiry and event ordering;
- configuration/environment scope propagation through every premise;
- top-level acceptance-policy completeness and approval authority;
- separation of epistemic status from operational state and legal/authority status;
- reviewer independence and assurance-case mutation testing.

The next stage is **WP-B4.30 — Recursive Assurance Graph Evaluation, Cycle Control, Defeater Applicability and Decision-Policy Completeness**. It should evaluate nested claim graphs without allowing circular support, distinguish a defeater that applies from one that is merely recorded, and make the completeness of the top-level decision policy explicit.

## 11. Canon and physics boundary

WP-B4.29 changes no Arcana grammar, Construction morphology, mana ontology, constitutive equation, coupling law, teleportation rule, character ability or story event. It performs no physical experiment, numerical mana simulation or spell execution. G1–G9 remain open; G6 and G7 remain partially informed but open.

## 12. References

1. W3C, PROV-O: The PROV Ontology, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/
2. Object Management Group, Structured Assurance Case Metamodel (SACM), Version 2.3, October 2023. https://www.omg.org/spec/SACM/2.3
3. NASA, Systems Engineering Handbook, NASA/SP-2016-6105 Rev 2. https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf
4. UK Ministry of Defence, ASEMS SMP12 Safety Case and Safety Case Report, Version 4.6, effective 8 July 2024. https://www.asems.mod.uk/guidance/posms/smp12
