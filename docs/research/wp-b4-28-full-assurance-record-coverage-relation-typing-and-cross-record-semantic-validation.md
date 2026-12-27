# WP-B4.28 — Full Assurance Record Coverage, Relation Typing and Cross-Record Semantic Validation

**Status:** Provisional technical model and checker extension. **Parent:** WP-B4.27. **Canon impact:** None. **Spell execution / mana simulation / physical experiment:** None.

## 1. Executive result

WP-B4.27 established the first structural schema and semantic checker. Its limitation was deliberate: it covered a small core record set and checked relation vocabulary and endpoint existence, but did not establish whether a relation was meaningful for the kinds of records it connected. It also treated evidence freshness and support as relatively local properties.

WP-B4.28 expands the catalogue and adds a second semantic pass. The result is still an assurance-data validator, not an automated safety-case decision-maker. It can detect selected contradictions in records and relationships; it cannot determine whether a physical model is true, whether a spell is safe, or whether a claim is justified in the real world.

The implementation preserves the original `inspectAssuranceModel` entry point and adds `inspectAssuranceModelV2`. This avoids silently changing the meaning of existing callers while allowing new fixtures to exercise stronger rules.

## 2. Expanded record catalogue

The v2 schema recognises the following record families:

| Family | Record kinds |
|---|---|
| Argument and context | claim, argument, defeater, context, assumption, justification |
| Hazard and risk | loss, hazard, causalScenario, safetyConstraint, risk, residualRisk |
| Engineering definition | requirement, contract, interface, module, artifact, dependency |
| Configuration | configuration, rootDefinition, dependencyLock, operatingEnvelope, calibration |
| Authority | capabilityGrant, revocationEvent, approval, waiver, agent |
| Evidence and verification | evidence, testPlan, testCase, testResult, reviewFinding |
| Operation and recovery | execution, monitor, recoveryProcedure, postOperationAssessment |
| Change and acceptance | changeRequest, impactAssessment, qualificationDecision |

The catalogue is intentionally broader than the set of records currently given specialised semantic rules. Recognising a record kind does not mean every field, workflow or policy for that kind is complete. The schema supplies a common immutable-revision envelope and a typed vocabulary of fields; semantic obligations are added incrementally and must remain explicit.

A record's identity, revision, status, review state, configuration and provenance are not interchangeable. In particular:
- logical identity says which record is being discussed;
- revision identity says which immutable version is referenced;
- status says the record's declared lifecycle or assessment state;
- review state says whether a review process has occurred;
- evidence freshness says whether evidence remains applicable;
- qualification/approval says whether a governed decision has been made.

No one field substitutes for another.

## 3. Directed relation contracts

A relation is not merely a label joining two IDs. It is a directed assertion with a source kind, target kind, revision context and rationale. WP-B4.28 adds endpoint-kind contracts for the existing relation vocabulary.

| Relation | Source → target examples | Intended meaning |
|---|---|---|
| supports | evidence/argument/claim → claim/argument/requirement | contributes a stated reason or evidence |
| refutes | evidence/defeater/review finding → claim/argument/assumption | challenges or defeats a proposition |
| depends_on | module/configuration/execution → dependency/configuration/interface | requires another record or component |
| assumes | claim/argument/configuration → assumption/context | declares a premise or boundary |
| implements | artifact/module/contract → requirement/contract | realises a requirement or contract |
| constrains | hazard/constraint/requirement → artifact/module/configuration | limits design or operation |
| verified_by | evidence/test result → requirement/contract/claim | supplies verification evidence |
| validated_by | evidence/test result/review → claim/context/assumption | supplies validation evidence |
| measured_by | evidence/test result → risk/hazard/claim | records a measurement relevant to a property |
| monitored_by | monitor/evidence → hazard/risk/execution | observes a condition or operational state |
| recovered_by | recovery procedure → hazard/execution/residual risk | defines a recovery relationship |
| invalidates | change/finding/defeater/revocation → claim/evidence/configuration/decision | challenges continuing applicability |
| supersedes | newer revision/record → older revision/record | replaces a prior record without erasing history |
| composed_with | module/contract/interface → module/contract/interface | declares composition |
| grants | capability grant → module/artifact/execution/agent | grants scoped authority |
| revokes | revocation event → capability grant | records withdrawal of a grant |
| derived_from | artifact/evidence/claim/analysis → source record | records derivation/provenance |
| configured_by | execution/module/artifact → configuration/dependency lock/root definition | binds a subject to its configuration basis |

These are project-level conventions, not universal meanings imposed by an external standard. Their direction is deliberate and must be used consistently. For example, `verified_by` is evidence → requirement, while `implements` is implementation → requirement. A reversed edge is not silently repaired; it is reported.

The current checker uses explicit source and target kind allow-lists. It does not yet prove all domain-specific subtyping, version compatibility or transitive refinement relations. Those remain separate work.

## 4. Configuration and evidence applicability

Evidence can be genuine and accurately recorded yet irrelevant to the claim under review. The validator therefore compares available evidence bindings against the configuration and claim to which the evidence is applied.

The new checks cover:
- evidence referencing a missing configuration;
- evidence target scope differing from its configuration;
- evidence physical-model, calibration or operating-envelope revision differing from the configuration;
- evidence and claim naming different configurations;
- evidence and claim declaring different target scopes;
- evidence and claim declaring different environment scopes;
- stale, invalid or unknown freshness;
- contradicted uncertainty state.

A mismatch is not a minor metadata defect. If a thermal-maintenance test was performed against one target class, calibration set or operating envelope, it cannot automatically support a claim about a different target or configuration.

The checker only compares declared values. It does not infer that two differently named environments are physically equivalent, nor that matching labels guarantee equivalence. A future scope model should support explicit, reviewable containment and compatibility relations rather than relying indefinitely on string equality.

## 5. Authority grant and revocation semantics

A capability grant is modelled as a scoped authority record with a subject, action set, scope, validity interval and optional parent grant. An execution references the grants on which its authorisation relies.

The current semantic checks identify:
- missing or wrongly typed grant references;
- execution beginning before grant validity;
- execution beginning at or after expiry;
- execution beginning after revocation;
- target-scope mismatch;
- delegated actions not contained in the parent action set;
- delegated expiry later than the parent expiry;
- revocation during a potentially active execution.

A grant is not a physical force. Revocation changes the authority state; it does not reverse an effect already produced in the world. A revocation during execution therefore creates a separate termination, containment and residual-state question. The checker emits a warning for that condition and does not claim the spell stopped, rolled back or became physically harmless.

Delegated scope is deliberately conservative. If a child scope differs from its parent scope, the checker reports that subset containment has not been established. It does not pretend that opaque scope identifiers can be ordered. A future structured scope algebra must define target sets, actions, conditions, attenuation and delegation boundaries.

The current time checks are deterministic: they compare explicit timestamps in the records and do not consult the wall clock. Missing or unparsable timestamps cannot establish validity.

## 6. Argument structure, defeaters and uncertainty

The record catalogue now includes argument, defeater, context, assumption and justification records. The relation vocabulary permits support and refutation, but the implementation does not yet evaluate a full argumentation calculus.

The following principles are preserved:
1. A supported subclaim does not automatically establish its parent claim unless the argument structure and inference rule are represented.
2. Multiple supporting records are not necessarily independent. Evidence records with identical declared source inputs are flagged as potentially shared provenance.
3. A defeater is not equivalent to a negative test result; its scope and defeating conditions must be explicit.
4. Contradictory evidence must remain visible. The system must not average incompatible observations into an apparently confident status.
5. UNKNOWN and CONDITIONAL remain legitimate outcomes. Missing information must not be converted to success or failure merely to simplify a user interface.
6. A support cycle is checked only in the claim-to-claim support graph. Runtime feedback loops, provenance cycles and dependency cycles are not automatically logical support cycles.

The v2 checker detects only a subset of these obligations. It does not yet implement AND/OR argument nodes, defeater resolution, conditional premise evaluation, contradiction reconciliation or a complete top-level acceptance policy.

## 7. Adversarial challenge coverage

The A1–A10 challenges remain the controlling challenge set from WP-B4.25. WP-B4.28 maps them to the expanded record model:

| Challenge | Required record relationships | Current coverage |
|---|---|---|
| A1 — correct construction, wrong physical assumption | assumption, model, claim, evidence, defeater | Catalogue and typed relations; assumption evaluation remains open |
| A2 — individually valid modules create a global hazard | module, interface, hazard, scenario, constraint, composition | Endpoint typing and composition vocabulary; physical interaction not evaluated |
| A3 — stale but internally consistent evidence | evidence, calibration, configuration, claim | Freshness and configuration mismatch checks added |
| A4 — hidden target heterogeneity | target scope, context, evidence, claim | Exact declared-scope mismatch only; heterogeneity model remains open |
| A5 — partial execution followed by cancellation | execution, event, residual assessment, recovery | Residual assessment obligation retained and extended to partial outcomes |
| A6 — dependency revoked during active execution | grant, revocation event, execution, residual assessment | Grant validity/revocation warning added; active termination policy remains open |
| A7 — concurrent resource contention | execution, module, resource, monitor, hazard | Record kinds available; contention semantics not implemented |
| A8 — incomplete observability / false confidence | monitor, evidence, uncertainty, claim | Evidence uncertainty and provenance warnings; observability model remains separate |
| A9 — Logos-assisted action with unclear attribution | agent, execution, grant, provenance activity | Agent and grant records available; attribution policy remains open |
| A10 — small change invalidates large assurance area | change request, impact assessment, dependency graph, claims/evidence | Record kinds and invalidates relation available; transitive impact closure not yet computed |

The table prevents a common mistake: declaring an adversarial scenario “covered” merely because a corresponding record type exists. Coverage is split into catalogue coverage, relation coverage, semantic detection and demonstrated fixture coverage.

## 8. Abstract thermal-maintenance example

Consider a proposed operation intended to maintain the temperature of a declared target within an operating envelope.

The assurance records would identify:
- the root spell/module revision and dependency lock;
- the physical model, calibration set and operating-envelope revision;
- the target class and target scope;
- the thermal-maintenance requirement and relevant hazard scenarios;
- the operating assumptions, such as target homogeneity and boundary conditions;
- the evidence items, their methods, source inputs, uncertainty and freshness;
- the execution instance, authority grants and environment snapshot;
- monitoring and recovery procedures;
- residual-risk and post-operation assessments.

Suppose a test report is marked current and accepted but references a different calibration set from the active configuration. The report may be a valid record, but it is not applicable evidence for that configuration. WP-B4.28 can detect the declared mismatch.

Suppose two reports are presented as independent corroboration but both derive from the same measurement source. The checker can flag shared declared source inputs. It cannot establish statistical dependence from identifiers alone; that requires a richer provenance and measurement model.

Suppose the authority grant is revoked while the operation is active. The checker can flag the temporal overlap. It cannot infer the resulting physical state, whether the operation terminated, or whether the target returned to baseline. Those questions require execution evidence, monitoring and residual-state assessment.

No temperature values, mana coefficients, thresholds, thermal laws or spell outcomes are assumed in this example.

## 9. Implementation and validation boundary

New/updated implementation:
- `docs/schemas/spell-assurance-record-v2.schema.json`
- `src/engine/spellAssuranceConformance.ts`
- `src/engine/spellAssuranceConformance.test.ts`

The original v1 schema and original checker API are retained. The new checker returns severity-tagged issues and adds endpoint typing, revision-reference consistency, configuration/evidence scope checks, authority validity and delegation checks, and shared-provenance warnings.

The test file retains SAF-001–SAF-015 and adds SAF-016–SAF-028. These fixtures are authored test cases, not proof that the suite passed. A test runner must execute them in the repository environment before any passing status is claimed.

The v2 schema uses the published JSON Schema Draft 2020-12 dialect. Its identifier is a repository URL rather than the placeholder `.example` identifier used in v1. This identifier is a provisional stable locator; a dedicated canonical schema-hosting policy may replace it later. The schema remains a structural envelope: cross-record rules are implemented in TypeScript, not expressible through ordinary JSON Schema references alone.

## 10. Known gaps and next work

The following are explicitly not complete:
- schema meta-validation and runtime validation of representative records;
- relation contracts for every specialised record subtype and version relation;
- exact revision resolution against immutable record stores;
- a typed set/interval algebra for target, environment and operating-envelope scopes;
- AND/OR/conditional argument evaluation and defeater resolution;
- contradictions, challenge response and evidence independence beyond identical declared input lists;
- transitive dependency and change-impact closure;
- full capability scope attenuation, conditions, delegation chains and concurrent revocation policy;
- event ordering, clock trust, timestamp provenance and execution start/stop semantics;
- waiver expiry, approval authority, separation of duties and qualification decision policy;
- monitor coverage, observability and recovery adequacy;
- mutation testing and independent review of the assurance checker itself.

The next stage should therefore focus on **WP-B4.29 — Argument Evaluation, Defeater Resolution, Evidence Independence and Assurance Decision Semantics**. That stage should turn the newly represented argument records into a cautious, explainable evaluation model while preserving UNKNOWN, CONDITIONAL and unresolved challenges.

## 11. Canon and physics boundary

WP-B4.28 changes no Arcana grammar, Construction morphology, mana ontology, constitutive equation, coupling law, teleportation rule, character ability or story event. It performs no physical experiment, numerical mana simulation or spell execution. G1–G9 remain open; G6 and G7 remain partially informed but open.

## 12. References

1. JSON Schema, Specification, Draft 2020-12. https://json-schema.org/specification
2. JSON Schema, Draft 2020-12 Validation Vocabulary. https://json-schema.org/draft/2020-12/json-schema-validation
3. W3C, PROV-O: The PROV Ontology, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/
4. Object Management Group, Structured Assurance Case Metamodel (SACM), Version 2.3, October 2023. https://www.omg.org/spec/SACM/2.3
5. NASA, Systems Engineering Handbook, NASA/SP-2016-6105 Rev 2. https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf
