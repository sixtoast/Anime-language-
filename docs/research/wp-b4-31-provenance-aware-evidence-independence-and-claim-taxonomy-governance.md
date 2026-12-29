# WP-B4.31 — Provenance-Aware Evidence Independence and Claim-Taxonomy Governance

**Status:** Provisional technical specification and reference implementations  
**Date:** 29 December 2026  
**Scope:** Evidence lineage, declared source overlap, taxonomy governance and schema compatibility. No magic-system canon, mana law, spell execution or physical qualification is changed.

## 1. Executive result

WP-B4.30 introduced recursive assurance arguments but deliberately did not infer independence across nested claim levels. WP-B4.31 adds a separate provenance graph and a separately governed claim-class taxonomy.

The stage establishes:
- evidence-to-provenance bindings;
- typed provenance entities and directed derivation/use edges;
- transitive source-ancestry traversal;
- shared-source detection across distinct evidence records;
- explicit UNKNOWN results for incomplete, missing or cyclic lineage;
- a strict distinction between no recorded shared ancestry and statistical independence;
- taxonomy identity, version, ownership, authority, source and effective period;
- stable class identifiers with definitions and inclusion/exclusion criteria;
- version comparison that detects semantic redefinition under a reused class ID;
- retirement tombstones and replacement mappings;
- explicit policy binding to an exact taxonomy version;
- a stable schema identifier path and a documented v1/v2 migration boundary.

The implementation is additive. WP-B4.29's premise evaluator and WP-B4.30's recursive graph evaluator remain separate modules. During integration, the WP-B4.30 source's literal escaped-newline artefacts were normalised to actual line breaks without changing evaluator rules. The v2 schema identifier was also normalised to the repository's stable main-path identifier, retaining its former branch-qualified identifier as a legacy alias.

## 2. Three graphs remain distinct

The assurance architecture retains three typed graph families:

1. **Claim-support graph:** claims, arguments and claim-valued premises. It answers how a conclusion is argued.
2. **Provenance graph:** evidence artefacts, observations, datasets, assumptions, models, calibrations and derivation/use relationships. It answers where evidence came from and what influenced it.
3. **Runtime interaction graph:** spell components, control interactions, physical effects and execution events. It describes operational behaviour.

A provenance edge is not a claim-support edge. A runtime interaction is not evidence of its own safety. A cycle in one graph must not be interpreted as a cycle in another without an explicit typed rule.

## 3. Evidence provenance model

Each evidence item is bound to a provenance entity. Provenance entities identify evidence artefacts and their ancestors. Directed edges point from a derived entity to the entity it depends on.

Supported relation labels are derived_from, used, based_on and calibrated_by.

Terminal source-kind entities include primary sources, external records, observations, datasets, assumptions, models, calibrations and methods. A terminal report or test-result record without declared ancestry is not silently accepted as an ultimate source.

Every node declares lineage status: COMPLETE, PARTIAL or UNKNOWN. An evidence lineage is complete only when all reachable nodes declare complete lineage, all references resolve, no cycle is encountered and every terminal node has a source-capable kind.

An optional sourceIdentity allows two separate records to identify the same underlying source using a stable, reviewed identity. This is useful when the same source is represented by different local record IDs. It is a declaration to review, not cryptographic proof.

## 4. Shared provenance and independence semantics

For each selected evidence item, the evaluator computes the set of terminal source identities reachable through its ancestry.

Pairwise results are:

| Result | Meaning |
|---|---|
| SAME_EVIDENCE | The same evidence identifier was selected twice. |
| SHARED_PROVENANCE | Distinct evidence items have at least one common terminal source identity. |
| NO_SHARED_RECORDED_PROVENANCE | Both lineages are complete and no terminal source identity overlaps. |
| UNKNOWN_PROVENANCE | At least one lineage is missing, partial, unknown, dangling or cyclic. |

A shared source is sufficient to flag dependence; two reports may still contain additional distinct sources, but the overlap must remain visible. Connected components of shared recorded ancestry produce a count of distinct recorded lineage groups when every lineage is complete.

**Critical boundary:** NO_SHARED_RECORDED_PROVENANCE is not a claim of statistical independence. It establishes only that the declared, complete provenance graphs have no common recorded terminal source identity. Hidden common causes, copied or transformed data whose lineage was omitted, correlated instruments, shared methods, common calibration errors and false source declarations can still create dependence.

Therefore the result must not be converted directly into a probability, confidence score or automatic acceptance credit. It is an evidence-review diagnostic.

## 5. Incomplete lineage and evidence laundering

Missing provenance is not treated as independence. The evaluator returns UNKNOWN_PROVENANCE when:
- an evidence item has no binding;
- a bound entity does not exist;
- a referenced ancestor is missing;
- any traversed node declares PARTIAL or UNKNOWN lineage;
- a terminal node is an artefact kind that should have declared its sources;
- a provenance cycle is found;
- duplicate IDs or bindings make identity ambiguous.

This prevents an evidence item from gaining apparent independence simply because its ancestry was not recorded. It also makes lineage repair explicit: add the missing source record, correct the derivation edges, or retain UNKNOWN if the origin cannot be recovered.

Repeated evidence identifiers are explicitly reported as the same evidence rather than being silently deduplicated. The evaluator does not infer lineage from file names, authorship, publication count or textual similarity. Those can be additional review signals, but they are not proof of common origin.

## 6. Taxonomy governance model

A claim taxonomy is a versioned controlled vocabulary. Each taxonomy record requires:
- stable taxonomy ID and version;
- lifecycle status;
- accountable owner;
- approving authority;
- source record;
- effective period;
- class definitions.

Each class requires:
- stable class ID;
- label and definition;
- inclusion criteria;
- exclusion criteria;
- active/deprecated/retired status;
- optional mandatory designation and replacement IDs.

A decision-policy binding must identify the exact taxonomy ID and version. Any taxonomy class marked mandatory must also appear in the policy's required-class list, and each policy-required class must be represented by at least one claim assignment in the evaluated graph. It also requires policy identity/version, authority, approval and required class IDs.

A taxonomy that is draft, retired, outside its effective period, missing governance metadata or not exactly version-matched to the policy cannot govern an acceptance decision.

## 7. Taxonomy evolution and anti-drift rules

A class ID denotes a stable meaning. If its definition or inclusion/exclusion criteria change materially, the new taxonomy must allocate a new class ID and provide an explicit migration relationship. Reusing the old ID for a new meaning is a semantic identity defect.

Removed classes should remain as retired records rather than disappearing. Retirement requires replacement class IDs or an explicitly documented no-replacement rationale. Every replacement reference must resolve in the new taxonomy. Required policy classes must also be represented by at least one claim assignment in the evaluated graph. Invalid effective-period timestamps are rejected.

A taxonomy version change must be explicit. Changed content under the same version is reported. A policy cannot silently follow the latest taxonomy; it pins the exact taxonomy version it was approved against.

This design does not decide which hazard classes the fictional magic system must contain. It governs how an owner-approved taxonomy is maintained once those classes are decided.

## 8. Schema compatibility and migration

The v1 assurance argument schema remains the legacy flat-argument contract. The v2 assurance argument schema remains the recursive claim graph and decision-policy contract. Their schemas are not interchangeable and the evaluator entry points are not silently redirected.

The v2 schema identifier is normalised to the stable repository main path, matching the v1 identifier convention. The prior branch-qualified v2 identifier is retained in an x-legacyIds annotation for reference. JSON Schema defines $id as a schema resource identifier, not a promise that the identifier is a live download endpoint; the repository path is used here as the stable project identifier.

The new provenance/taxonomy contract is a separate schema. Existing v1/v2 payloads do not become provenance-complete merely by being parsed under the new schema. Migration is explicit:
1. preserve the original assurance record IDs and source payload;
2. create provenance bindings for each evidence record;
3. recover source entities and derivation/use edges;
4. mark unrecoverable ancestry PARTIAL or UNKNOWN rather than inventing it;
5. create an owner-approved taxonomy with stable class IDs;
6. bind each decision policy to an exact taxonomy version;
7. validate semantic references and governance before using the migrated records.

A migration must not assign independent groups merely because old records have different IDs.

## 9. Worked abstract thermal-maintenance example

Suppose a spell's average-temperature test report and a separate engineering summary both claim that a target remained within its permitted temperature envelope.

The report and summary are distinct evidence artefacts. If both derive from the same sensor log and calibration record, the provenance traversal identifies a shared terminal source. They are therefore marked SHARED_PROVENANCE. The second document may improve explanation or reviewability, but it does not create a second independent measurement.

A separate test from a different sensor may have no shared recorded source ancestry. It receives NO_SHARED_RECORDED_PROVENANCE only if its lineage is complete and all source identities are accounted for. That still does not prove statistical independence: both sensors may share a calibration standard, environmental bias or flawed measurement method. Those relationships must be represented where known and challenged where uncertain.

If the original sensor log is unavailable, the report lineage is PARTIAL. The evaluator returns UNKNOWN_PROVENANCE instead of granting independence by omission.

The example introduces no temperature threshold, mana coefficient, physical law or claim that any actual spell has passed qualification.

## 10. Conformance fixtures

The provenance evaluator adds PRV-001–PRV-017 covering common ancestry, distinct recorded lineages, canonical source identity, missing bindings, partial/unknown lineage, cycles, dangling references, invalid terminal artefact kinds, duplicate bindings/nodes and multi-source overlap.

The taxonomy evaluator adds TAX-001–TAX-022 covering approval, governance metadata, version pinning, required class coverage, inactive classes, incomplete definitions, duplicate IDs, invalid assignments, effective periods, semantic redefinition, retirement and replacement references.

These are authored Vitest fixtures. They have not been executed in this environment.

## 11. Limitations and unresolved questions

- Source identity is a reviewed identifier; the evaluator does not authenticate it cryptographically.
- Provenance graph completeness is self-declared and structurally checked, not independently proven.
- No similarity analysis, source fingerprinting, statistical dependence test or causal inference is implemented.
- Shared method/calibration ancestry is detectable only when represented as provenance edges.
- NO_SHARED_RECORDED_PROVENANCE does not establish statistical independence.
- Taxonomy ownership and approval are represented as identifiers and booleans; external authority credentials are not authenticated.
- Class inclusion/exclusion criteria are recorded but not interpreted as a natural-language classifier.
- Taxonomy completeness remains a governance and hazard-discovery question, not a schema property.
- Existing v1/v2 test suites and the new suites are authored but not executed.
- Draft 2020-12 schema meta-validation has not been run.
- No GitHub Actions run is claimed unless a run is returned for the final commit.
- No canon change, mana simulation, spell execution or physical validation is claimed. G1–G9 remain open.

## 12. References

1. W3C, **PROV-O: The PROV Ontology**, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/ — entity, activity, agent and derivation vocabulary.
2. W3C, **PROV Model Primer**, W3C Note, 30 April 2013. https://www.w3.org/TR/prov-primer/ — provenance entities, activities, usage and generation.
3. Object Management Group, **Structured Assurance Case Metamodel (SACM), Version 2.3**, October 2023. https://www.omg.org/spec/SACM/2.3 — assurance argument and controlled vocabulary metamodel.
4. JSON Schema, **Draft 2020-12 Core Specification**, 16 June 2022. https://json-schema.org/draft/2020-12/json-schema-core.html — schema resource identifiers and base URI behaviour.

These sources inform provenance representation, assurance argument exchange, controlled vocabulary and schema identity. They do not validate the project's particular independence judgments or fictional physical model.

## 13. Next stage

WP-B4.32 should integrate provenance assessments into evidence admissibility and assurance decision explanations without turning source-overlap labels into probabilities. It should also add evidence mutation/change-impact analysis, immutable provenance snapshots and explicit review requirements when a source, calibration, model or taxonomy version changes.
