# WP-B4.30 — Recursive Assurance Graph Evaluation, Cycle Control, Defeater Applicability and Decision-Policy Completeness

**Status:** Provisional technical specification and reference implementation  
**Date:** 27 December 2026  
**Scope:** Assurance argument semantics only. No magic-system canon, mana law, spell execution or physical qualification is changed.

## 1. Executive result

WP-B4.29 established premise, argument, defeater and claim aggregation semantics. Its evaluator did not recursively resolve claim-valued premises. It also treated every attached defeater as globally relevant to its argument and had no explicit top-level policy coverage model. WP-B4.30 closes these model-level gaps with a second-generation evaluator and adversarial fixtures ARG-029–ARG-058.

The extension introduces:
- recursive subordinate-claim evaluation with memoisation;
- explicit claim-support cycle detection and exact cycle paths;
- typed, context-sensitive defeater applicability;
- time-bounded challenge applicability evaluated against an explicit timestamp;
- resolution records linked to the proposition they address;
- explicit decision-policy coverage over claim IDs and claim classes;
- a strict distinction between coverage completeness for a declared policy and proof that the policy itself is exhaustive.

The WP-B4.29 evaluator remains intact as the v1 reference. The new graph evaluator is additive rather than a silent reinterpretation of old inputs.

## 2. Graph semantics and identity

The assurance model contains three distinct graph families, consistent with the earlier assurance information model:
1. **Claim-support graph:** claims, arguments and claim-valued premises. This is the graph recursively evaluated here.
2. **Provenance graph:** evidence derivation, source lineage, shared origin and review history. It is not traversed as a claim-support edge.
3. **Runtime interaction graph:** operational components, control interactions, physical effects and execution events. It is not a claim-support graph.

A premise of kind `claim` must carry an explicit `claimId`. Its premise record ID and the referenced claim ID are different namespaces. This avoids guessing that a premise ID is also a claim ID.

An argument must conclude exactly one claim. The claim's `argumentIds` must point back to arguments whose `conclusionClaimId` matches that claim. Missing references and ownership mismatches are graph-integrity defects, not evidence that the proposition is false.

## 3. Recursive evaluation and memoisation

Evaluation proceeds from a requested claim to its supporting arguments and then to subordinate claim premises. A completed claim evaluation is memoised by claim ID so shared subclaims are not recomputed in a diamond-shaped dependency graph.

The evaluator preserves the four-valued premise/claim semantics:
- SUPPORTED;
- REFUTED;
- UNKNOWN;
- CONDITIONAL.

A challenged subordinate claim is not converted into support. At the parent premise boundary it is conservatively treated as unresolved; the reason retains the subordinate state. A refuted subordinate claim propagates as refutation. A conditional subordinate claim remains conditional.

The evaluator does not infer physical independence from recursive structure. In particular, support counts from separate claim levels are not summed into a global corroboration score. Provenance-aware independence across a complete evidence lineage requires a separate provenance graph analysis.

## 4. Cycle detection and fail-closed behaviour

An iterative depth-first traversal uses three colours (unvisited, active, complete) and an explicit traversal stack, so cycle detection does not consume the JavaScript call stack. Recursive claim evaluation is additionally bounded at 128 nested levels; exceeding the bound returns UNKNOWN with an explicit reason rather than risking unbounded recursion. An edge to an active node identifies a directed cycle. The report includes a closed path, for example `C1 → C2 → C1`.

Every claim participating in a detected support cycle is quarantined as UNKNOWN. The evaluator does not recurse indefinitely, does not use a cycle as evidence for itself and does not classify circular support as REFUTED. The overall decision cannot become ACCEPTABLE_WITHIN_SCOPE while a support cycle exists.

Only explicit claim-valued premise edges create claim-support dependencies. A cycle in a provenance or runtime graph is not automatically a claim-support cycle. Those graph types require their own typed cycle rules.

## 5. Defeater applicability

A defeater is retained as a record even when it does not apply to the current evaluation. Its scope can constrain:
- claim and argument IDs;
- configuration ID;
- target ID;
- environment ID;
- operating-envelope ID;
- validity start and end.

Applicability is tri-valued:
- **APPLIES:** all specified dimensions match and the evaluation time is inside the validity interval;
- **DOES_NOT_APPLY:** a known dimension mismatches or the record is definitely outside its validity interval;
- **UNKNOWN:** a required context value is absent or a temporal value cannot be parsed.

Only APPLIES triggers the defeater disposition. DOES_NOT_APPLY is recorded as non-blocking. UNKNOWN is not silently ignored: an unresolved potentially relevant challenge prevents acceptance.

The time source is the explicit `evaluatedAt` context value. The evaluator does not read the machine clock, so historical and repeatable evaluations remain deterministic. Interval boundaries are inclusive: a record is applicable at its stated start and end instants.

## 6. Defeater resolution semantics

A `resolved_in_favour` disposition now requires both:
1. at least one resolution evidence identifier; and
2. an explicit link identifying the claim proposition addressed.

This is a structural traceability requirement, not a substantive adjudication engine. The evaluator does not determine whether the resolution evidence is authentic, current, sufficient, independent or actually answers the challenge. Those remain evidence-review and human/authority responsibilities. An evidence ID alone cannot prove resolution.

An upheld applicable defeater refutes the affected argument. An open applicable defeater challenges it. A resolved defeater with incomplete linkage leaves the argument UNKNOWN.

## 7. Decision-policy completeness

A decision policy explicitly identifies:
- policy ID and version;
- approving authority;
- source record;
- required claim IDs;
- required claim classes;
- policy applicability scope;
- approval state.

The evaluator checks whether required IDs exist, whether every required claim class is represented, whether the policy applies to the evaluation context, and whether version, authority, source and approval are present. Policy-listed claim IDs and every claim belonging to a policy-required class are treated as required for the decision, even if an individual claim record is marked optional.

Three concepts remain separate:
- **Decision state:** result of evaluating the declared required claims.
- **Declared coverage complete:** every claim ID and class listed by the policy is represented and the policy applies.
- **Authoritatively validated policy:** declared coverage is complete and policy identity, source, authority and approval are all supplied.

The status `COMPLETE_FOR_DECLARED_SCOPE` means only that the declared policy's explicit coverage has been met. It does not mean the policy contains every hazard class that exists in reality. Exhaustiveness requires an independent, authoritative policy review and domain-specific hazard-discovery evidence. No finite list can prove its own completeness merely by containing all of its own entries.

A missing required claim ID or class makes policy status INCOMPLETE. Missing authority/version/source/approval or unknown applicability also prevents authoritative validation. The decision engine does not upgrade a decision because the policy is incomplete.

## 8. Worked abstract thermal-maintenance example

Consider a proposed claim:

**C-THERMAL:** The configured maintenance spell keeps every relevant point of the target within its declared temperature limit throughout the declared interval and operating envelope.

Its supporting graph may contain:
- a target-definition claim;
- a measurement-coverage claim;
- a local-maximum bound claim;
- a thermal-boundary and disturbance claim;
- a control-response claim;
- a residual-state and termination claim.

The top-level claim can be supported only when the required subordinate claims are supported under the same relevant configuration, target, environment and operating envelope. A measurement claim about an average temperature cannot silently substitute for a claim about the maximum local temperature. A challenge scoped to one target configuration must not contaminate a different configuration, but a missing configuration identifier must not make the challenge disappear.

The policy might require claim classes such as hazard, measurement, control, recovery and operational authority. If the graph contains no recovery-class claim, the policy coverage check reports the omission even if all currently supplied claims pass. If every listed class is present, the result is only complete relative to that declared list; it does not prove that the list omitted no relevant failure mode.

No thermal coefficient, mana cost, field law, threshold or physical result is introduced by this example.

## 9. Conformance fixtures

The new Vitest suite defines ARG-029–ARG-058 (30 cases) covering:
- single- and multi-level nested claims;
- missing subordinate claims;
- two- and three-node support cycles;
- separation of claim-support edges from unrelated record relationships;
- applicable, non-applicable and unknown defeater scope;
- configuration, target and environment mismatch;
- expired, future and malformed temporal scope;
- resolution evidence linked or not linked to the challenged proposition;
- missing policy claim IDs and claim classes;
- absent policy authority/version/source;
- complete declared policy with bounded interpretation;
- missing arguments, refutation propagation and graph ownership mismatch;
- the explicit limitation on cross-level independence aggregation.

Fixtures are authored, not executed in this environment.

## 10. Compatibility and migration

WP-B4.29's `evaluateAssuranceArguments` function and v1 schema are retained. WP-B4.30 adds `evaluateAssuranceGraph` with explicit context and optional policy input. Existing v1 records do not acquire implicit claim references, scope or policy metadata. A migration must add `claimId`, scope identifiers and policy fields explicitly; absent information remains unknown rather than inferred.

The v2 schema is additive and records the new graph, scope and policy structures. Schema validity remains a structural property and does not establish semantic truth.

## 11. Limitations and outstanding work

- Tests were authored but not run; no passing test claim is made.
- The Draft 2020-12 schema was not independently meta-schema validated.
- The evaluator's structural resolution linkage does not adjudicate evidence sufficiency.
- Scope matching is exact identifier matching; no hierarchy, wildcard, inheritance or set-containment semantics are inferred.
- Temporal validity uses explicit ISO date-time strings and the supplied evaluation timestamp; clock synchronisation and trusted timestamp provenance are outside this evaluator.
- Recursive evaluation is deliberately bounded at 128 nested levels; deeper graphs fail closed as UNKNOWN and require graph decomposition or a future iterative evaluator.\n- Claim-class completeness is only as reliable as the policy's authoritative taxonomy and claim classification. Class membership is enforced as required for this decision; this does not prove the taxonomy is exhaustive.
- The evaluator does not discover hazards, infer missing classes, or prove policy exhaustiveness.
- Evidence independence across nested claim lineages is not computed; no statistical independence is asserted.
- Typed provenance and runtime graphs require separate validation algorithms.
- No mana simulation, spell execution, physical experiment, or numerical thermal validation was performed.
- G1–G9 remain open; this work does not close any physical-model gate or change canon.

## 12. Research basis

The architecture follows established assurance and provenance principles while adapting them to the project's explicit claim/evidence model:

1. W3C, **PROV-O: The PROV Ontology**, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/
2. Object Management Group, **Structured Assurance Case Metamodel (SACM), Version 2.3**, October 2023. https://www.omg.org/spec/SACM/2.3
3. NASA, **Systems Engineering Handbook**, NASA/SP-2016-6105 Rev 2. https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf
4. UK Ministry of Defence, **ASEMS SMP12 Safety Case and Safety Case Report**, Version 4.6, effective 8 July 2024. https://www.asems.mod.uk/guidance/posms/smp12

These sources inform traceability, assurance argument structure and controlled safety-case governance. They do not validate fictional mana physics or the project's specific policy taxonomy.

## 13. Next stage

WP-B4.31 should address provenance-aware independence and claim-class taxonomy governance: trace shared source ancestry through nested arguments, detect evidence laundering and duplicated derivations, and validate policy taxonomy ownership/versioning without confusing evidence independence with physical truth. It should also reconcile the v1 and v2 schema identifiers and establish a formal migration/conformance path.
