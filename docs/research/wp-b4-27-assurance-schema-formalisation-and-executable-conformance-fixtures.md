# WP-B4.27 — Assurance Schema Formalisation and Executable Conformance Fixtures

**Status:** Provisional schema and conformance specification. **Dialect:** JSON Schema Draft 2020-12. **Canon impact:** None. **Mana simulation or spell execution:** None.

## 1. Executive result

WP-B4.26 defined the assurance information model. WP-B4.27 creates a first machine-readable record schema and a semantic conformance harness with fifteen executable test cases.

Two validation layers are separate:
- **Structural validation:** whether a JSON record has the required shape, types, enumerated values and mandatory fields. The JSON Schema specifies this layer.
- **Semantic validation:** whether multiple individually well-formed records make sense together. The TypeScript checker covers a first subset: unique record identities, mandatory configuration bindings, execution-to-configuration references, residual assessment after abnormal execution, support for SUPPORTED claims, evidence freshness/review state, relation endpoint integrity, relation vocabulary and support-cycle detection.

JSON Schema validates instances against declared structural constraints; it is not a graph database, policy engine or proof checker. Draft 2020-12 is the current published dialect, with separate Core and Validation specifications. [1][2]

The stage adds a versioned schema, semantic checker, fifteen fixtures, documentation and repository indexing. It is a first enforceable vertical slice, not complete coverage of WP-B4.26.

## 2. Standards and design rationale

### 2.1 JSON Schema Draft 2020-12

The official specification identifies Draft 2020-12 as the current version and separates Core from Validation. The Validation vocabulary defines assertions over JSON instances, including object properties and required fields. [1][2]

The project selects Draft 2020-12 as its initial structural schema dialect. This is a provisional implementation choice, not a canon decision or a commitment to JSON as the only long-term exchange format.

The date-time format may be annotation-only unless a validator enables format assertion. Implementations must configure and test this behaviour explicitly. Schema acceptance alone does not establish semantic or temporal correctness.

### 2.2 W3C PROV-O

PROV-O models provenance using entities, activities and agents, with relations for generation, derivation, attribution, usage and association. It is designed for provenance representation and interchange and can be specialised for domain-specific applications. [3]

A later mapping can align evidence and immutable artefacts with PROV entities; tests, measurements, reviews and executions with activities; and operators, instruments, organisations and software agents with PROV agents. This is a mapping direction, not a claim of formal PROV-O conformance. No RDF or OWL representation is implemented here.

### 2.3 OMG SACM

OMG SACM 2.3 is a formal specification for structured assurance cases, representing auditable claims, arguments and evidence within a defined system and operational context. It also publishes normative machine-readable material. [4]

A future exchange adapter may map project claims, argument structures and evidence to SACM. It must not silently discard project-specific configuration, execution or authority semantics.

## 3. Schema package

Schema path: docs/schemas/spell-assurance-record-v1.schema.json

The top-level schema accepts six record classes: artifact, configuration, evidence, claim, execution and relation. Each has a common record envelope and type-specific required fields. Identifiers are constrained to stable machine identifiers; timestamps use the JSON Schema date-time format; enumerations reduce accidental state-name drift.

### 3.1 Common envelope and configuration

Every schema record has recordType, recordId, revisionId, createdAt and createdBy. recordId identifies the logical record; revisionId identifies an immutable revision.

A configuration requires references for root artifact revision, dependency lock, physical model revision, calibration set, operating-envelope revision, authority-policy revision, target scope, manifest revision and qualification state. The schema does not verify that references exist or revisions are compatible. A structurally valid configuration may still be unqualified.

### 3.2 Evidence and claims

Evidence requires kind, subject scope, producer, generation activity, method revision, source inputs, environment scope, uncertainty, freshness, review state, limitations and provenance reference. Configuration and execution references are optional because some evidence addresses a general artefact property rather than a particular physical execution.

Claims require statement, kind, scope, status, review state, owner and decision-criticality. Status and review state are independent. A claim labelled SUPPORTED is not thereby proven true; the semantic layer checks only a minimum support condition.

### 3.3 Execution and relations

An execution references one configuration and declares request, environment snapshot, target scope, authority grants and lifecycle state. The semantic checker requires residual-state assessment after interruption, failure or unknown outcome.

Relations have explicit type and directed endpoints, exact revision references, scope and rationale. The schema checks vocabulary membership; it cannot alone establish endpoint-kind compatibility.

## 4. Semantic conformance checker

Implementation: src/engine/spellAssuranceConformance.ts

The checker accepts record and relation collections and returns issue objects with stable codes and explanatory detail.

| Rule code | Rule |
|---|---|
| DUPLICATE_ID | Record IDs unique within evaluated model |
| UNKNOWN_RELATION | Relation belongs to controlled vocabulary |
| BROKEN_EDGE | Both relation endpoints exist |
| INCOMPLETE_CONFIGURATION | Mandatory configuration bindings present |
| EXECUTION_CONFIGURATION_MISSING | Execution points to an existing configuration |
| RESIDUAL_ASSESSMENT_MISSING | Abnormal/indeterminate execution has residual assessment |
| UNSUPPORTED_CLAIM | SUPPORTED claim has an incoming supports relation |
| INAPPLICABLE_SUPPORT | Supporting evidence is current and reviewed or accepted |
| SUPPORT_CYCLE | Claim-to-claim support dependency is acyclic |

These are minimum conformance rules, not a complete assurance decision procedure.

The checker does not yet validate endpoint type compatibility for every relation; immutable revision uniqueness across repositories; dependency-lock completeness; grant validity, revocation and delegation attenuation; evidence/configuration/environment/target scope compatibility; source independence; AND/OR/conditional argument semantics; defeater resolution; contradiction sets; change-impact closure; digest reproducibility; migration validity; event-time ordering; approval authority; or top-level acceptance policy. These are omissions, not implicit approvals.

## 5. Executable fixture set

Tests: src/engine/spellAssuranceConformance.test.ts. All records are synthetic and do not refer to real spells, mana measurements or canon rules.

| Fixture | Objective | Expected result |
|---|---|---|
| SAF-001 | Complete configuration | Accept |
| SAF-002 | Duplicate record identity | DUPLICATE_ID |
| SAF-003 | Missing physical-model binding | INCOMPLETE_CONFIGURATION |
| SAF-004 | Execution references absent configuration | EXECUTION_CONFIGURATION_MISSING |
| SAF-005 | Execution references known configuration | Accept |
| SAF-006 | Interrupted execution lacks residual assessment | RESIDUAL_ASSESSMENT_MISSING |
| SAF-007 | Failed/unknown execution lacks residual assessment | RESIDUAL_ASSESSMENT_MISSING |
| SAF-008 | SUPPORTED claim has no support edge | UNSUPPORTED_CLAIM |
| SAF-009 | Current accepted evidence supports claim | Accept |
| SAF-010 | Stale evidence supports SUPPORTED claim | INAPPLICABLE_SUPPORT |
| SAF-011 | Unreviewed evidence supports SUPPORTED claim | INAPPLICABLE_SUPPORT |
| SAF-012 | Relation endpoint absent | BROKEN_EDGE |
| SAF-013 | Relation type unrecognised | UNKNOWN_RELATION |
| SAF-014 | Circular claim-support graph | SUPPORT_CYCLE |
| SAF-015 | UNKNOWN claim has no evidence | Accept |

SAF-015 is a deliberate negative control. Missing evidence must not force unknown information into a false supported/failed binary. Each test asserts a specific issue code or acceptance result.

## 6. Structural and semantic validation layers

The intended validation pipeline is: (1) parsing; (2) structural schema validation; (3) local semantic validation; (4) graph semantic validation; (5) assurance evaluation; (6) configuration-specific qualification; (7) operational monitoring; (8) post-operation verification.

Passing a lower layer does not imply passing a higher layer. Valid JSON is not a valid assurance record; a consistent graph is not a valid physical model; a valid model is not proof of real-world safety; a qualified configuration does not prove that a particular execution succeeded.

## 7. Identity, failure behaviour and unknowns

recordId identifies the logical record; revisionId identifies one immutable revision. A revised record preserves logical identity but receives a new revision identity. Relations point to exact source and target revisions. The current checker does not yet enforce repository-wide revision lineage.

The checker returns issues rather than silently repairing records. It does not fill absent values, substitute dependencies, infer physical facts or upgrade claim states. Structural failure should reject ingestion; missing references should block graph publication or mark it incomplete; contradictions should be preserved and reviewed; unknown physical/contextual facts remain UNKNOWN; incomplete residual assessment leaves execution outcome unresolved.

Fail-closed integrity and authority rules must not convert epistemic uncertainty into a false claim of physical failure.

## 8. Coverage against adversarial scenarios A1–A10

Direct initial coverage is limited:
- A3 stale evidence: partial coverage through freshness checks.
- A5 interrupted/failed/unknown execution: partial coverage through residual-assessment requirements.
- A10 graph cycles and broken references: partial coverage, but transitive change impact is not implemented.
- A6 revoked dependencies/grants: not yet implemented.
- A8 observability gaps: not yet implemented.

A1, A2, A4, A7 and A9 require richer physical-model, target-scope, interaction, attribution and concurrency records. WP-B4.27 establishes future validation targets; it does not claim these scenarios are already detected.

## 9. Test execution status

The fifteen Vitest test cases have been authored but were **not executed in this stage**. The available repository connection supports inspection and commits but did not provide a local checkout/test runner for this branch. No test result is claimed.

The repository's normal test command is npm test (Vitest). The next implementation pass should run the focused test file, TypeScript no-emit checking, the full Vitest suite and repository build pipeline.

The JSON Schema has not yet been checked by an independent Draft 2020-12 validator. That is an explicit acceptance requirement for the next stage; the file's presence is not evidence of meta-schema conformance.

## 10. Limitations and next increments

The first schema is a record-envelope and core-record schema, not the complete WP-B4.26 catalogue. Next increments should add schemas for assumptions, defeaters, arguments, hazards, requirements, grants, calibration, tests, monitors, recovery, changes, impact assessments, waivers and approvals; endpoint-type constraints; scope compatibility; grant expiry/revocation; evidence freshness triggers; manifest completeness; AND/OR/conditional argument logic; contradiction sets; common-source independence; and migration compatibility tests.

Changing a required field, enum meaning or identity rule is breaking and requires a new schema version or migration.

## 11. Cross-stage consistency and canon boundary

WP-B4.27 preserves the work from WP-B4.16 through WP-B4.26: failure/recovery distinctions, measurement versus estimate, skill versus configuration, concurrency as runtime interaction, execution lifecycle, contract assumptions and guarantees, immutable module/interface revisions, dependency locks and grants, qualification versus acceptance, evidence freshness and adversarial traceability.

No Arcana syntax, Construction semantics, mana ontology, physical law, teleportation mechanism, character ability, authority hierarchy or narrative canon is changed. Gates G1–G9 remain open.

## 12. Next stage

**WP-B4.28 — Full Assurance Record Coverage, Relation Typing and Cross-Record Semantic Validation.**

Expand the schema to the full core record catalogue; define endpoint-type compatibility for every relation; validate configuration, target and environment scope; represent grant expiry/revocation against active executions; model defeaters, assumptions, AND/OR argument structure and contradiction sets; build A1–A10 fixtures with expected findings; validate the JSON Schema with an independent Draft 2020-12 implementation; and run focused and full repository tests where the execution environment permits.

The goal is increasingly machine-checkable assurance data without confusing data validity with physical truth.

## References

[1] JSON Schema, Specification, current dialect Draft 2020-12. https://json-schema.org/specification

[2] JSON Schema, Draft 2020-12 Validation Vocabulary. https://json-schema.org/draft/2020-12/json-schema-validation

[3] W3C, PROV-O: The PROV Ontology, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/

[4] Object Management Group, Structured Assurance Case Metamodel (SACM), Version 2.3, formal specification, October 2023. https://www.omg.org/spec/SACM/2.3
