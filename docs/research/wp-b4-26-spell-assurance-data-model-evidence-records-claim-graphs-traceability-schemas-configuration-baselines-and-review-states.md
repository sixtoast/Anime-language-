# WP-B4.26 — Spell Assurance Data Model: Evidence Records, Claim Graphs, Traceability Schemas, Configuration Baselines and Review States

**Status:** Provisional research architecture  
**Scope:** Technology-neutral information model for the assurance framework developed in WP-B4.24 and adversarially examined in WP-B4.25.  
**Canon impact:** None.  
**Numerical mana simulation:** Not authorised.  
**Implementation status:** Conceptual schemas only. No database, API, runtime, parser or executable spell system selected or implemented.

## 1. Executive result

WP-B4.24 defined what a defensible spell assurance case must establish. WP-B4.25 tested whether that case could detect stale evidence, hidden assumptions, unsafe composition, configuration drift, partial execution, revocation and misleading claims. WP-B4.26 now defines the information that must exist for those obligations to be recorded and checked.

The central architectural result is that four identities must never be collapsed:

1. **Artifact identity:** what logical spell, module, contract, model, requirement or procedure is being discussed.
2. **Configuration identity:** the exact mutually dependent versions, settings, physical assumptions, calibration, envelope and authority policy assembled for a particular qualification or use.
3. **Execution identity:** one concrete attempt to perform an operation under a particular configuration and context.
4. **Evidence identity:** one immutable observation, analysis, proof, test result, review finding or other evidential item, with its own provenance and scope.

A spell definition can remain unchanged while its physical model, calibration, dependency lock, target class, environment or authority policy changes. Those changes can create a new configuration identity without creating a new logical spell. A configuration can be executed repeatedly, producing distinct execution records. Each execution may generate multiple evidence items, none of which should be silently substituted for evidence from another execution.

This separation prevents a common assurance error: treating evidence about a spell in general as evidence about the exact configuration and operation currently being considered.

The report defines stable logical identifiers and immutable revision identifiers; four separate identity domains and a configuration manifest; typed records for claims, arguments, hazards, requirements, configurations, evidence, tests, execution, monitoring, recovery, changes and decisions; three distinct directed graphs for assurance reasoning, provenance and runtime interaction; evidence provenance, uncertainty, applicability, freshness and contradiction handling; claim-state evaluation without fabricated confidence scores; baseline, change, supersession, waiver and approval semantics; append-only event history as a conceptual requirement, without mandating event-sourced software architecture; consistency queries and invariants; a thermal-maintenance worked example; and explicit mapping to all ten WP-B4.25 adversarial scenarios.

The result is a minimum viable information model, not a declaration that any spell is safe or that any particular data-storage technology should be used.

## 2. Research basis and modelling principles

### 2.1 Provenance: W3C PROV

W3C PROV provides a useful conceptual distinction between **entities**, **activities** and **agents**. An entity is something whose provenance is described; an activity uses or generates entities; an agent bears responsibility for an activity or entity. PROV also represents derivation, attribution, association, collections and provenance bundles. [1][2]

Project application:
- a test report is an entity;
- the test execution that generated it is an activity;
- the operator, laboratory, instrument or responsible organisation may be represented as agents;
- the test report is derived from input measurements, a procedure revision and a configuration baseline;
- the activity records which entities it used and which outputs it generated.

PROV is a provenance foundation, not a complete spell assurance schema. It does not itself define our hazards, physical configuration, authority grants, operational acceptance or claim-state rules. Those remain project-specific.

### 2.2 Structured assurance: OMG SACM

The Object Management Group's Structured Assurance Case Metamodel offers a formal way to represent assurance-case concepts. SACM 2.3 is a formal version; SACM 2.4 is listed as beta, adopted in September 2026. This report therefore uses the general separation of claims, arguments and evidence as a design reference, but does not bind the project to a particular SACM release or serialization. [3][4]

A claim is not evidence. An argument explains why evidence and subordinate claims support a claim. A defeater records a reason that the argument may fail. These must be separately addressable records.

### 2.3 Traceability and configuration management

NASA systems-engineering guidance calls for bidirectional traceability, controlled change to baselined requirements and consistency between requirements, architecture and design. Its configuration-management guidance also describes status accounting for configuration history, changes, deviations and waivers. [5][6]

Project application:
- traceability is stored as typed relationships, not merely copied labels in prose;
- every controlled revision is identifiable;
- change requests and dispositions remain part of the history;
- an approved waiver does not rewrite the baseline or make the waived requirement disappear;
- historical configurations remain queryable.

### 2.4 Modelling principles

The data model follows twelve principles:

1. **Identity before interpretation.** Every record has a stable identifier; every immutable revision has a distinct revision identifier.
2. **Typed relationships.** A relationship states what it means. Generic links are insufficient for assurance.
3. **Scope is mandatory.** Claims and evidence state where, when and under which conditions they apply.
4. **Unknown is representable.** Missing values are not silently replaced by defaults.
5. **Evidence is immutable by revision.** Corrections create a new record or revision and preserve the prior record.
6. **Provenance is first-class.** Evidence without origin, method and scope cannot be treated as fully qualified evidence.
7. **Configuration is composite.** No single source-code commit identifies the complete physical operating configuration.
8. **Execution is an event-bearing instance.** Planned operation and actual operation are different records.
9. **Status is not confidence.** A status label, evidence quality, uncertainty and approval are distinct dimensions.
10. **Contradictions remain visible.** Conflicting results are not deleted or averaged away by default.
11. **Authority is explicit and time-bounded.** Creation, review, approval, revocation and waiver are separate powers.
12. **No inference beyond evidence.** A well-formed record does not prove its contents are true.

## 3. Identity model: four domains

### 3.1 Logical artifact identity

An artifact represents a continuing conceptual item, such as a spell definition, reusable Construction module, contract or interface, physical model, hazard definition, test procedure or operating policy.

Fields:
- artifact_id (required): stable logical identifier;
- artifact_kind (required): controlled type;
- canonical_name (required): human-readable name;
- owner (required): responsible owner or role;
- lifecycle_state (required): draft, active, withdrawn, superseded, etc.;
- created_at (required): creation time;
- description (required): scope and purpose.

The logical identifier survives ordinary revisions. It does not imply that every revision is interchangeable.

### 3.2 Immutable artifact revision

Each controlled change produces a distinct revision:
- revision_id (required): globally unique immutable revision identity;
- artifact_id (required): parent logical artifact;
- revision_label (required): human-facing version, if applicable;
- content_digest (conditional): digest of canonicalised content where feasible;
- created_by and created_at (required);
- change_record_id (conditional): change that produced the revision;
- supersedes_revision_id (conditional): prior revision;
- review_state (required): draft, reviewed, approved, rejected, withdrawn;
- source_location (optional): repository path, document URI or registry location.

A content digest can establish byte-level identity under the chosen canonicalisation and cryptographic assumptions. It does **not** establish correctness, authorship, trustworthiness, physical equivalence or safety. If semantically equivalent content serialises differently, a raw digest may differ; canonicalisation rules must therefore be versioned and explicit.

### 3.3 Configuration identity

A configuration is a frozen, reviewable assembly of exact revisions and context bindings. It is not simply the spell artifact revision.

A configuration manifest should identify at least:
- root spell artifact revision;
- resolved module and dependency revisions;
- interface and contract revisions;
- Construction interpretation/compiler/parser revisions where applicable;
- physical model revision and its declared assumptions;
- calibration revisions and instrument identities;
- target class/state assumptions;
- operating-envelope revision;
- environment description or environment snapshot;
- authority policy and relevant capability-grant revisions;
- monitoring and recovery procedure revisions;
- qualification evidence set and exclusions;
- configuration assembly procedure/version.

Configuration fields:
- configuration_id (required): immutable configuration identity;
- manifest_revision_id (required): exact manifest record;
- root_artifact_revision (required): root spell revision;
- dependency_lock_id (required): fully resolved dependency lock;
- physical_model_revision (required): model used for physical claims;
- calibration_set_id (required): applicable calibration bundle;
- envelope_revision_id (required): declared operating envelope;
- authority_policy_revision (required): governing authority policy;
- target_scope_id (required): declared target class/scope;
- assembled_at and assembled_by (required);
- qualification_state (required): unqualified, under review, qualified, suspended, expired, withdrawn;
- configuration_digest (conditional): digest of canonical manifest;
- predecessor_configuration_id (conditional): prior configuration from which derived.

A configuration may be qualified only for its declared scope. A changed calibration, dependency, physical model or operating envelope may require a new configuration identity even if the spell's visible expression has not changed.

### 3.4 Execution identity

An execution record identifies one attempted operation, including attempts that never reach activation.

Fields:
- execution_id (required): unique operation instance;
- configuration_id (required): exact configuration invoked;
- request_id (required): request or invocation record;
- target_instance_or_class (required): target reference or declared class;
- environment_snapshot_id (required): recorded environment/context;
- authority_grant_ids (required): grants relied upon;
- preflight_record_id (required): preflight decision and inputs;
- start_time/end_time (conditional): actual times, if started/ended;
- lifecycle_state (required): planned, preflight, active, interrupted, completed, failed, unknown;
- termination_reason (conditional): completion, cancellation, fault, revocation, timeout, etc.;
- operator_or_controller (required): responsible agent(s);
- runtime_event_set_id (conditional): collected execution events;
- post_operation_assessment_id (conditional): residual-state assessment.

An execution is not a configuration. Repeating a spell creates a new execution record, even if the same configuration is used. An execution rejected at preflight remains an auditable attempt but has no active-operation evidence.

### 3.5 Evidence identity

Each evidence item is an immutable evidential assertion or artefact with a unique evidence identifier and a precise scope.

Fields:
- evidence_id (required): unique immutable evidence identity;
- evidence_kind (required): proof, analysis, model, simulation, test, measurement, observation, review, operational record;
- subject_scope (required): claim, requirement, configuration, execution or target scope addressed;
- producer_agent (required): agent or instrument responsible;
- generation_activity_id (required): activity that produced the item;
- created_at (required): evidence creation time;
- method_revision_id (required): procedure, method or toolchain revision;
- source_inputs (required): input entity revisions;
- configuration_id (conditional): exact configuration addressed;
- execution_id (conditional): exact execution addressed;
- environment_scope (required): conditions under which evidence applies;
- uncertainty_record_id (required): uncertainty or limitations, including explicit unknown;
- provenance_record_id (required): provenance chain;
- integrity_reference (conditional): digest, signature or other integrity evidence;
- review_state (required): unreviewed, reviewed, accepted, challenged, invalidated;
- freshness_state (required): current, review due, stale, invalid, unknown;
- limitations (required): known limits and excluded conclusions;
- contradiction_set_id (conditional): related contradictory evidence.

The evidence kind must not be confused with its strength. A formal proof can be rigorous within an abstract model and still fail to validate that model against physical reality. A measurement can be direct and still be poorly calibrated or outside the required scope.

## 4. Typed record catalogue

The following record groups form the minimum core. Optional extensions may be added later without changing the identity rules.

### 4.1 Assurance argument records

**Claim**
- claim_id, claim_revision_id;
- statement;
- claim_kind (top-level, subclaim, assumption claim, context claim);
- scope and applicability;
- owner;
- status;
- required_by_decision;
- validity interval or review trigger;
- rationale and linked defeaters.

**Argument**
- argument_id, revision_id;
- parent_claim_id;
- reasoning_pattern (AND, OR, conditional, defeasible, comparative or explicitly unresolved);
- premises and inference rule;
- assumptions;
- scope;
- author and reviewer;
- argument validity status.

**Defeater**
- defeater_id, revision_id;
- challenged_claim_id or argument_id;
- defeater_kind (rebutting, undercutting, missing assumption, scope mismatch, invalid inference);
- description;
- source evidence or challenge scenario;
- severity/disposition;
- resolution status.

**Context**
- context_id, revision_id;
- system boundary;
- target class;
- environment;
- operational purpose;
- included/excluded components;
- temporal scope;
- declared limits.

**Assumption**
- assumption_id, revision_id;
- statement;
- owner;
- rationale;
- dependent claims;
- validation method;
- expiry/review trigger;
- status (active, challenged, unknown, invalid, retired).

**Justification**
- justification_id, revision_id;
- proposition being justified;
- rationale;
- supporting source/evidence;
- applicability and limits.

### 4.2 Hazard and risk records

**Loss:** loss_id, description, affected stakeholder/system, consequence class, owner.

**Hazard:** hazard_id, unsafe system condition, associated losses, system state/context, detection assumptions, disposition.

**Causal scenario:** scenario_id, initiating conditions, control actions/interactions, causal sequence description, environmental assumptions, hazard produced, challenge coverage.

**Safety constraint:** constraint_id, hazard_id, required system condition or prohibited condition, applicability, owner, verification/monitoring requirements.

**Risk record:** risk_id, scenario, likelihood/uncertainty representation, consequence, exposure assumptions, controls, residual risk, review and acceptance authority. Do not force unsupported numerical probabilities.

**Residual-risk decision:** decision_id, risk_id, exact configuration/envelope, evidence reviewed, decision authority, rationale, conditions, expiry/review trigger.

### 4.3 Design and composition records

**Requirement:** requirement_id, revision_id, statement, source, rationale, verification method, validation need, priority/criticality, owner, acceptance criteria.

**Contract:** contract_id, revision_id, assumptions, preconditions, invariants, guarantees, postconditions, abnormal-path obligations, resource/evidence obligations.

**Interface:** interface_id, revision_id, type definitions, units/dimensions where established, direction/role, compatibility constraints, lifecycle protocol, unresolved fields.

**Module:** module_id, revision_id, provided/required interfaces, dependencies, side effects, resource declarations, contract references, maturity and evidence status.

**Dependency lock:** dependency_lock_id, resolver version, complete canonical dependency set, exact revisions, compatibility decisions, provenance, unresolved/optional dependencies, resolution timestamp.

**Capability grant:** grant_id, revision_id, subject, object scope, permitted actions, conditions, validity interval, delegation boundary, issuer, revocation status and event reference.

### 4.4 Configuration and calibration records

**Spell configuration:** the composite manifest described in Section 3.3.

**Operating envelope:** envelope_id, revision_id, intended conditions, target classes/states, environment ranges or categories, exclusions, monitored variables, assumptions, out-of-envelope response and qualification evidence.

**Physical model:** model_id, revision_id, represented phenomena, equations/assumptions, boundary conditions, parameter set, validation status, domain and known omissions.

**Calibration record:** calibration_id, instrument/sensor identity, reference standard, procedure revision, date, validity interval, calibration result, uncertainty, environmental conditions, traceability chain and status.

**Target description:** target_scope_id, relevant state/composition/geometry/boundaries and declared equivalence classes. Do not encode an identity discriminator unless a physically supported mechanism exists.

### 4.5 Evidence and test records

**Evidence item:** Section 3.5.

**Test plan:** plan_id, revision_id, objectives, hazard/claim coverage, test environment, configuration constraints, entry/exit criteria, procedure references, safety controls, reviewer.

**Test case:** test_case_id, plan_id, input conditions, expected observable result, oracle, boundary partitions, abnormal paths, evidence required.

**Test execution:** test_execution_id, test_case_id, configuration_id, environment_snapshot_id, operator/tool identities, timestamps, deviations, raw data references, result status.

**Test result:** result_id, test_execution_id, observed outcome, verdict, uncertainty, deviations, reviewer, limitations, derived evidence references.

**Monitor definition:** monitor_id, revision_id, signal/observation, threshold or decision rule where established, validity, latency, coverage, alert semantics, response link. Unknown thresholds must remain unknown.

**Recovery procedure:** recovery_id, revision_id, applicable states, preconditions, steps/actions, physical residual-state obligations, termination criteria, verification evidence and owner.

### 4.6 Change, governance and decision records

**Change request:** change_id, requester, affected artifacts/configurations, rationale, proposed delta, hazards, urgency, review status.

**Impact assessment:** impact_id, change_id, dependency graph snapshot, affected claims/evidence/tests/envelopes, requalification scope, unaffected evidence rationale, reviewer.

**Review finding:** finding_id, review activity, target record, severity, evidence, required action, owner, disposition.

**Waiver/deviation:** waiver_id, exact requirement/constraint and configuration scope, reason, compensating controls, residual risk, authoriser, validity interval, review/expiry, affected claims. A waiver does not rewrite the original requirement.

**Approval:** approval_id, decision type, object/configuration scope, decision-maker, authority basis, evidence reviewed, conditions, timestamp, expiry/revocation status.

**Qualification/acceptance decision:** decision_id, configuration_id, envelope_revision_id, target scope, claim graph revision, evidence baseline, unresolved issues, decision, restrictions, authority and validity.

**Audit event:** event_id, event type, actor, timestamp, affected record/revision, prior state, new state, reason, supporting evidence and integrity reference.

## 5. Typed graph architecture

A single graph is not sufficient. At least three related but distinct graph views are required.

### 5.1 Assurance argument graph

This graph expresses claims, arguments, assumptions, defeaters and evidence.

Core directed relations:
- supports: evidence/claim → claim;
- refutes: evidence/defeater → claim or argument;
- depends_on: claim/argument → prerequisite claim/assumption;
- assumes: claim/argument → assumption;
- justifies: justification → claim/decision;
- challenges: defeater/review finding → claim/argument;
- supersedes: new claim/revision → prior claim/revision;
- invalidates: event/evidence/change → affected claim/evidence.

**Invariant:** a claim cannot support itself through a cycle of claims and arguments. Detect cycles in the support-dependency subgraph. This does not prohibit cycles in other graphs, such as feedback control or runtime interaction.

AND/OR semantics must be explicit:
- AND: all required premises must be adequately established;
- OR: at least one acceptable branch must be established, but branch-selection criteria and common-mode dependencies must be reviewed;
- conditional: the conclusion applies only while listed conditions remain valid;
- defeasible: the conclusion remains open to a named class of defeaters.

A graph traversal must not infer that every linked item supports a claim. The edge type and argument rule determine the meaning.

### 5.2 Provenance graph

This graph records where evidence and artefacts came from and how they were produced.

Core relations:
- derived_from: output entity → source entity;
- generated_by: entity → activity;
- used: activity → input entity;
- associated_with: activity → responsible agent;
- attributed_to: entity → responsible agent;
- configured_by: configuration → manifest/baseline;
- measured_by: observation → instrument/method;
- reviewed_by: evidence/claim → review activity/agent;
- supersedes: new immutable record → prior record.

This graph is compatible in spirit with W3C PROV's entity/activity/agent distinction. [1][2]

Provenance does not establish truth. It establishes the recorded origin and derivation path. A complete provenance chain can faithfully document a flawed test.

### 5.3 Runtime interaction graph

This graph records the actual or intended operation structure:
- composed_with: spell/module → another module;
- depends_on: operation/module → prerequisite;
- implements: module/control → requirement/constraint;
- constrained_by: constraint/policy → operation/configuration;
- grants: grant → subject/action/object scope;
- revokes: revocation event → grant;
- monitored_by: execution/condition → monitor;
- recovered_by: hazard/state → recovery procedure;
- executed_as: request → execution;
- produces: execution/activity → physical observation/evidence record.

This graph can contain legitimate feedback loops, shared-resource relationships and concurrent interactions. It must not be subjected to the same acyclicity rule as the assurance support graph.

### 5.4 Edge schema

Every edge must minimally contain:
- edge_id;
- relation_type;
- source_record_id and source_revision_id;
- target_record_id and target_revision_id;
- scope/context;
- created_by and created_at;
- rationale or method;
- validity state;
- provenance/change reference.

Where appropriate, edges also include conditions, temporal interval, cardinality, confidence/uncertainty description, directionality and reviewer.

The edge endpoints must be type-compatible. For example, a verified_by relation must connect an item requiring verification to an appropriate verification activity/evidence record; it cannot be used as a generic synonym for supports.

### 5.5 Relationship catalogue and direction

| Relation | Direction | Meaning |
|---|---|---|
| supports | evidence/claim → claim | Contributes to the stated argument |
| refutes | evidence/defeater → claim | Contradicts or defeats a claim |
| depends_on | dependent → prerequisite | Requires the target to remain valid |
| assumes | claim/argument → assumption | States a necessary premise |
| implements | control/module → requirement | Claims to realise the requirement |
| constrains | constraint/policy → operation/configuration | Limits permitted operation |
| verified_by | requirement/property → verification evidence | Checks conformity to a specified requirement |
| validated_by | model/system → validation evidence | Tests fitness for intended use |
| measured_by | observation/property → measurement activity/instrument | Records measurement method |
| monitored_by | execution/condition → monitor | Provides runtime observation |
| recovered_by | hazard/state → recovery procedure | Specifies recovery path |
| invalidates | change/event/evidence → affected record | Removes validity for stated scope |
| supersedes | newer revision → prior revision | Replaces current use while preserving history |
| composed_with | module/operation ↔ module/operation | Declares composition; edge carries relation details |
| grants | grant → subject/action/object scope | Defines delegated authority |
| revokes | revocation event → grant | Withdraws authority |
| derived_from | output → source | Records derivation |
| configured_by | configuration → manifest/revision set | Binds exact configuration contents |

Directionality is normative for this model. If a query needs the reverse view, it traverses the edge in reverse; it does not create a second semantically conflicting relation.

## 6. Evidence record quality and uncertainty

### 6.1 Evidence is multi-dimensional

Evidence records should not be reduced to a single score. Record at least:
1. relevance: which claim/requirement it addresses;
2. scope fit: whether configuration, target, environment and conditions match;
3. method validity: whether the procedure is suitable for the question;
4. provenance completeness: whether inputs, tools, agents and transformations are known;
5. integrity: whether the record is protected against unnoticed alteration;
6. uncertainty: what is unknown or bounded about the result;
7. independence: whether it is genuinely independent of other supporting evidence;
8. freshness: whether the evidence remains applicable after time or change;
9. review: whether competent review has occurred;
10. contradiction state: whether conflicting evidence exists.

A high value on one dimension does not compensate automatically for failure on another.

### 6.2 Evidence types and limits

| Evidence type | Can support | Cannot establish by itself |
|---|---|---|
| Formal proof | Properties of the formal model under its assumptions | That the model represents physical reality |
| Static analysis | Properties detectable in the analysed artefact | Runtime or physical behaviour not represented |
| Simulation | Behaviour of the implemented model over tested conditions | Physical validity outside model validation |
| Test | Observed result under a stated procedure and conditions | All untested configurations or states |
| Measurement | Recorded quantity under instrument/method limits | Correct interpretation without context |
| Operational observation | Real-use behaviour within recorded conditions | Universal safety or future behaviour |
| Expert review | Reasoned judgement within reviewer competence | Independent empirical confirmation by itself |
| Historical record | Prior occurrence and recorded outcome | Guaranteed recurrence or identical conditions |

### 6.3 Uncertainty representation

Do not invent a universal numerical confidence scale. Each uncertainty record should state:
- uncertainty kind (measurement, parameter, model-form, sampling, interpretation, timing, environmental, provenance, epistemic unknown);
- affected variable/claim;
- method of estimation or reason not estimable;
- known bounds or distribution, only where supported;
- assumptions;
- correlation/dependence with other uncertainties;
- limitations and unresolved unknowns;
- decision consequence.

Use explicit qualitative categories where quantification is unavailable: KNOWN_WITHIN_STATED_LIMITS, BOUNDED, UNQUANTIFIED, UNKNOWN, CONTRADICTED. These describe the epistemic record, not a probability or confidence score.

### 6.4 Freshness

Freshness is evaluated against applicability, not merely age. A calibration may expire by its defined validity interval; a physical model may become stale after a relevant model change; an environmental observation may become stale as soon as the environment changes.

Recommended evidence freshness states:
- CURRENT;
- REVIEW_DUE;
- STALE;
- INVALID;
- UNKNOWN.

A freshness evaluation must identify its rule, trigger, evaluation time and affected configuration. Evidence can remain historically valid while no longer being applicable to a new configuration.

### 6.5 Contradictory evidence

Contradictory evidence is represented explicitly through a contradiction-set record:
- contradiction_set_id;
- participating evidence IDs;
- claim(s) affected;
- nature of conflict;
- possible scope/method differences;
- investigation owner;
- resolution state;
- resolution rationale and new evidence.

Do not delete a contradictory result merely because it is later explained. Preserve it with a disposition. If two results concern different configurations or scopes, the apparent contradiction may resolve into a scope distinction; that distinction must be recorded rather than assumed.

## 7. Claim-state semantics and decision rules

### 7.1 Separate state dimensions

A claim record has separate fields for:
- **argument status:** SUPPORTED, CONDITIONAL, UNKNOWN, CHALLENGED, SUSPENDED, REJECTED, SUPERSEDED;
- **review state:** unreviewed, in review, accepted, rejected, reopened;
- **evidence freshness:** current, review due, stale, invalid, unknown;
- **uncertainty:** described independently;
- **approval state:** not requested, pending, approved with conditions, denied, withdrawn, expired.

This prevents a reviewed claim from being mistaken for a supported claim, or an approved configuration from being mistaken for a universally valid one.

### 7.2 Status evaluation

The following rules are recommended:
- A claim is **SUPPORTED** only when its required argument structure is complete, required evidence is applicable and valid, assumptions are adequately established, and no unresolved material defeater blocks the stated scope.
- A claim is **CONDITIONAL** when support depends on explicit, enforceable and monitored conditions.
- A claim is **UNKNOWN** when necessary information is absent or inconclusive and no stronger adverse status is established.
- A claim is **CHALLENGED** when credible contrary evidence or a material defeater is under investigation.
- A claim is **SUSPENDED** when a previously necessary basis is no longer established, such as revoked dependency, invalid calibration or material configuration drift.
- A claim is **REJECTED** when the claim is demonstrated false or invalid for its declared scope.
- A claim is **SUPERSEDED** when a newer approved claim replaces it; it remains historically accessible.

No status is inferred merely from a missing record. The reason for the state must be recorded.

### 7.3 Critical unknowns and top-level decisions

A qualification or acceptance decision must list its critical claims and mandatory conditions. A critical UNKNOWN, CHALLENGED, SUSPENDED or REJECTED claim blocks an unconditional positive decision. A CONDITIONAL claim may be accepted only if its conditions are explicit, enforceable, monitored and accepted by the appropriate authority.

An approval cannot turn UNKNOWN into SUPPORTED. An authorised waiver can alter the decision's permitted scope or accept a specified deviation; it does not make the underlying evidence stronger.

### 7.4 No naive status inheritance

Parent claims are evaluated through their argument structure:
- AND claims require every necessary branch;
- OR claims require a valid branch and scrutiny of common dependencies;
- conditional claims require condition truth and continued monitoring;
- defeasible claims retain active defeaters and review triggers.

The model must not assign a parent status by simply copying the worst child label without examining logical necessity, nor assign SUPPORTED because one child is supported. Status propagation is an auditable evaluation activity with inputs, ruleset version and result.

## 8. Configuration baselines, change and versioning

### 8.1 Baseline concept

A baseline is a reviewed and approved collection of exact artifact revisions and configuration references, established for a stated purpose. It may be a design baseline, verification baseline, qualification baseline, operational baseline or post-incident reconstruction baseline.

Each baseline has an immutable identity, scope, owner, approval record, creation time, included revisions and exclusions.

### 8.2 Four version axes

Do not compress all evolution into one semantic version number:
1. **Artifact version:** source spell, module, interface, procedure or policy revision.
2. **Model version:** physical model, constitutive assumptions, parameterisation and numerical method.
3. **Calibration version:** instrument and reference calibration set.
4. **Configuration version:** complete assembly and operating context.

An interface may be semantically compatible while the physical model changes. A model may remain unchanged while calibration expires. A spell may remain identical while a dependency lock changes. Each event has different assurance consequences.

### 8.3 Configuration digest and manifest

Where technically feasible, canonicalise the manifest and calculate a digest. The manifest should contain exact references, not mutable labels such as latest, stable or a branch name.

The digest supports reproducible identity and tamper detection. It does not prove the manifest includes every relevant physical variable; the model is correct; the calibration is adequate; the source is trustworthy; the configuration is safe; or two configurations with different digests are physically different.

The manifest must state the canonicalisation procedure and version. If the procedure changes, the resulting digest is not directly comparable without recording that change.

### 8.4 Change-impact procedure

For every proposed change:
1. identify changed logical artifacts and revisions;
2. identify configurations and baselines containing them;
3. traverse typed dependency and assurance edges;
4. identify affected claims, hazards, contracts, tests, calibration and envelopes;
5. determine whether evidence is invalidated, narrowed, still applicable or requires review;
6. identify affected active executions and authority grants;
7. assign re-verification, re-validation or requalification work;
8. obtain independent review where required;
9. approve or reject the change;
10. publish a new baseline and preserve the old one.

A small textual change may have a large semantic impact; a large documentation-only change may have no physical effect. Impact is based on typed dependencies and meaning, not diff size.

### 8.5 Supersession and migration

Old records are never silently overwritten. A new revision references the prior revision and the change that created it. Migrations must record source schema version, destination schema version, migration procedure/version, records transformed, fields not recoverable, validation results and responsible agent.

If a field cannot be reconstructed, it remains UNKNOWN. A migration must not invent a historical value.

## 9. Governance, access and audit history

### 9.1 Separation of duties

The model distinguishes record creator, evidence producer, technical reviewer, independent challenger, configuration approver, operational authoriser, waiver authority, revocation authority and risk acceptor.

One person may hold more than one role only where policy permits and the combination is recorded. High-consequence approvals should define separation requirements rather than assume that authorship and approval are interchangeable.

### 9.2 Append-only history

The conceptual record history is append-only: corrections and state transitions add records; they do not erase prior decisions. Current state may be presented as a derived view, but the underlying events remain inspectable.

This does not require adopting event sourcing or a particular database architecture. It is a governance and auditability requirement. Storage, replication and retention remain implementation decisions.

### 9.3 Integrity versus trust

A signed or hashed record may demonstrate that the recorded bytes have not changed since a point in the chain, subject to cryptographic assumptions. It does not demonstrate that the author was competent, the instrument calibrated, the procedure correct or the conclusion honest. Trust requires identity, authority, method, review and context.

### 9.4 Capability grants and revocation

A grant record must bind exact subject, object scope, actions, conditions, validity and delegation. Revocation is an event with effective scope/time and reason. The model must distinguish authority revoked before execution, during active execution, after completion, and physical effects already produced.

Revocation prevents continued reliance on the grant according to policy; it does not reverse physical consequences. An active execution must reference its revocation/termination policy and produce post-operation evidence.

## 10. Lifecycle and event records

The execution lifecycle uses the state distinctions already established in WP-B4.20 and WP-B4.25:

REQUESTED → PREFLIGHT → AUTHORISED → ACTIVE → COMPLETED | INTERRUPTED | FAILED | UNKNOWN

Not every request reaches every state. A request can be denied before activation. A transition record contains execution_id, prior and new state, event time and observation time, actor/controller, guard/decision rule, evidence inputs, action taken, result and residual-state obligations.

Events should record at least:
- request created;
- configuration resolved;
- preflight performed;
- grant checked;
- operation authorised/denied;
- activation;
- module start/completion/failure;
- monitor alert;
- pause/pre-emption/cancellation;
- grant revocation;
- recovery initiation/completion;
- execution termination;
- post-operation verification;
- residual-risk disposition.

Distinguish event time from record-ingestion time where delayed reporting is possible. Clock quality and ordering uncertainty must be recorded if they matter.

## 11. Validation invariants and query catalogue

The data model should support the following queries before any runtime implementation is selected.

### 11.1 Identity and configuration
- Every revision references an existing logical artifact.
- Every configuration manifest resolves all mandatory references to immutable revisions.
- No operational baseline contains an unresolved mandatory dependency.
- Every execution references exactly one configuration identity.
- Every configuration's qualification scope includes the execution's declared target/environment scope.
- A configuration digest can be reproduced from its recorded manifest and canonicalisation procedure.
- No mutable alias is used as the only dependency identity.

### 11.2 Assurance graph
- Every top-level claim has a declared scope and owner.
- Every required subclaim is connected through a typed argument.
- No unsupported claim is represented as SUPPORTED.
- No support-dependency cycle exists in the assurance argument subgraph.
- Every material defeater has a disposition or remains visibly open.
- Every critical assumption has an owner and validation/review trigger.
- Every hazard has a linked loss, causal scenario or justified exclusion.
- Every safety constraint has an implementation/control and verification or justified disposition.
- Every requirement has a source/rationale and verification method.
- Every test result links to a test case and claim/requirement/hazard.

### 11.3 Evidence and provenance
- Every evidence item identifies producer, activity, method, inputs, scope and limitations.
- Every evidence item used by a claim is applicable to that claim's configuration and context.
- Every measurement has an instrument/method and calibration reference or an explicit UNKNOWN.
- Evidence derived from a common source is not counted as independent corroboration.
- Stale/invalid evidence cannot silently support a current claim.
- Contradictory evidence remains discoverable.
- Evidence whose source has been invalidated triggers claim re-evaluation.
- A proof or simulation is not labelled as physical validation unless the relevant validation step exists.

### 11.4 Governance and lifecycle
- Every approval has an authorised decision-maker and exact scope.
- Every waiver identifies the requirement, configuration, conditions and expiry/review trigger.
- A waiver does not mutate the underlying requirement.
- Every revocation identifies affected grants and active executions.
- Every interrupted/failed/unknown execution has a residual-state disposition or an explicit unresolved state.
- Every completed execution has post-operation verification obligations appropriate to its contract.
- Every state transition has actor, time, reason and supporting record.

### 11.5 Change impact
- Every changed artifact has an impact assessment.
- Every affected configuration is identified.
- Every affected claim/evidence item is either invalidated, revalidated, narrowed or justified as unaffected.
- No superseded record is treated as current without an explicit exception.
- No migration fills unrecoverable history with invented values.

## 12. Worked example: abstract thermal-maintenance operation

This example demonstrates record structure only. It does not assert a physical thermal mechanism, material law, spell syntax, mana cost, target response, numeric threshold or executable procedure.

### 12.1 Logical artefacts

- ART-SPELL-THERMAL-MAINT: abstract thermal-maintenance spell.
- ART-MOD-TARGET-REF: target-reference module.
- ART-CONTRACT-TEMP-BOUND: temperature-bound contract.
- ART-MODEL-THERMAL-ABSTRACT: abstract thermal interaction model.
- ART-ENVELOPE-THERMAL-CLASS-A: declared target/environment envelope.
- ART-RECOVERY-THERMAL: recovery procedure.
- ART-MONITOR-TEMP: monitoring definition.

Each has one or more immutable revisions.

### 12.2 Configuration

CFG-THERMAL-EXAMPLE-01 binds exact revisions of the root spell, modules, contracts, dependency lock, physical model, calibration set, target scope, envelope, authority policy, monitor and recovery procedure.

Its qualification state is initially UNQUALIFIED. The existence of a manifest is not a qualification decision.

### 12.3 Assurance claims

- CLM-01: the operation preserves the declared temperature constraint within the stated envelope.
- CLM-02: target reference resolves to the intended target scope.
- CLM-03: monitoring detects the declared out-of-envelope conditions with adequate validity.
- CLM-04: interruption and recovery leave a characterised residual state.
- CLM-05: the operation has authority to act on the declared target scope.

These are claims requiring evidence, not facts established by naming them.

### 12.4 Evidence and execution

A test plan defines relevant target/environment partitions and abnormal cases. A test execution records the exact configuration, calibration, environment, procedure, operator and observations. Its result generates evidence records, which may support or challenge the claims.

An actual operation creates a separate execution identity. It records preflight, grant, activation, runtime events, interruptions, termination and post-operation assessment. The execution does not inherit the test result as proof that its own outcome was successful. The test evidence may support configuration qualification; the execution evidence supports claims about that particular operation.

### 12.5 Change example

Suppose a calibration revision changes while the spell source remains identical. The configuration identity changes because the calibration set is a required manifest component. Evidence dependent on the old calibration is reviewed for applicability. The old configuration remains historically identifiable. No claim is automatically carried forward as supported until the impact assessment establishes which evidence remains valid.

## 13. WP-B4.25 adversarial scenario coverage

| Challenge | Required records/edges | Expected detection and response |
|---|---|---|
| A1 — Correct construction, wrong physical assumption | Physical model revision, assumption, claim, defeater, validation evidence | Model assumption is challenged; dependent physical claims become CHALLENGED or SUSPENDED; construction validity does not rescue the physical claim |
| A2 — Individually valid modules create global hazard | Module contracts, composition graph, shared-resource/runtime interaction edges, hazard scenario | Global interaction hazard has its own system-level claim/constraint and test; local module support cannot establish global safety |
| A3 — Stale but internally consistent evidence | Evidence freshness, calibration, method revision, configuration binding | Freshness query marks evidence STALE/REVIEW_DUE; dependent claims are re-evaluated |
| A4 — Hidden target heterogeneity | Target scope, context, environment, test partition and evidence scope | Evidence applicability fails for untested target class; claim narrowed or UNKNOWN/CONDITIONAL |
| A5 — Partial execution followed by cancellation | Execution events, partial effects, termination reason, recovery, residual-state assessment | Execution is not recorded as simply cancelled/rolled back; post-operation evidence and residual disposition required |
| A6 — Dependency revoked during active execution | Dependency lock, grant, revocation event, active execution, termination policy | Active executions depending on grant/dependency are identified; policy-specific termination/recovery and post-operation verification required |
| A7 — Concurrent resource contention | Runtime interaction graph, resource claims, schedules, monitor/test evidence | Shared-resource conflict and global envelope are visible; independent module evidence does not imply concurrent safety |
| A8 — Incomplete observability/false confidence | Monitor definitions, measurement provenance, uncertainty, coverage and claim assumptions | Unobserved state is represented as UNKNOWN; monitor coverage cannot be claimed beyond its measurement map |
| A9 — Logos-assisted action with unclear attribution | Agent identity/role, execution activity, controller transitions, authority and provenance | Attribution separates Akira, Logos and any combined control; unsupported claims of sole control remain challenged |
| A10 — Small change invalidates large assurance area | Change request, typed dependency graph, baseline, impact assessment, evidence/claim invalidation | Semantic/transitive impact is found despite small diff; affected claims re-open while unaffected evidence is retained with rationale |

This coverage demonstrates that the data model can represent the ten challenge types and define the records needed to detect them. It does not demonstrate that a future implementation will detect them correctly; that requires executable validation tests against the implemented model.

## 14. Minimum viable model and extensions

### 14.1 Minimum viable core

The first implementation, when authorised, should not attempt every possible record type. The minimum core is:
1. Artifact and immutable revision.
2. Configuration manifest and dependency lock.
3. Execution record and lifecycle events.
4. Evidence item and provenance.
5. Claim, argument and defeater.
6. Requirement, hazard and safety constraint.
7. Typed relationship/edge.
8. Assumption and context.
9. Change request and impact assessment.
10. Review/approval/waiver and audit event.
11. Validation queries and status evaluation rules.

This is sufficient to represent the core WP-B4.24/WP-B4.25 assurance obligations.

### 14.2 Optional extensions

Later extensions may add detailed risk quantification where supported; formal assurance-case exchange with SACM; PROV-compatible export; instrument and calibration registries; structured model validation; monitor coverage analytics; supply-chain attestations and signed dependency provenance; event-stream ingestion; automated change-impact calculation; multi-organisation trust and delegation; long-term archival and evidence retention.

Do not implement these before the core identity, scope and relation semantics are stable.

### 14.3 What must remain technology-neutral

This stage does not select relational, graph, document or hybrid database; JSON, RDF, XML, Protocol Buffers or another serialization; REST, event bus or local API; cloud or local deployment; hash/signature algorithm; formal theorem prover; or runtime monitoring implementation.

Those decisions depend on future requirements, scale, threat model, offline needs, data governance and actual implementation constraints.

## 15. Governance, access and audit history

The data model distinguishes record creator, evidence producer, technical reviewer, independent challenger, configuration approver, operational authoriser, waiver authority, revocation authority and risk acceptor. Role combination must be explicit and governed.

The conceptual record history is append-only: corrections and state transitions add records; they do not erase prior decisions. Current state may be presented as a derived view, but the underlying events remain inspectable. This does not require adopting event sourcing or a particular database architecture.

A signed or hashed record may demonstrate that recorded bytes have not changed, subject to cryptographic assumptions. It does not demonstrate competence, calibration, method correctness or honesty. Trust requires identity, authority, method, review and context.

A grant record binds exact subject, object scope, actions, conditions, validity and delegation. Revocation is an event with effective scope/time and reason. It does not reverse physical consequences already produced.

## 16. Cross-stage consistency audit

The model preserves earlier work:
- WP-B4.16: failure, degradation, safe-state and recovery records remain distinct.
- WP-B4.17: physical state, measurement, estimate and decision remain distinct; uncertainty and observability limits are explicit.
- WP-B4.18: practitioner skill, calibration and internalisation are not confused with configuration qualification.
- WP-B4.19: composition and concurrency are represented in the runtime interaction graph, not incorrectly forced into the assurance support graph.
- WP-B4.20: request, preflight, active execution, interruption, completion and post-operation verification remain separate.
- WP-B4.21: assumptions, preconditions, invariants, guarantees and postconditions remain explicit contract fields.
- WP-B4.22: module/interface revisions and compatibility remain independently versioned.
- WP-B4.23: dependency locks, scoped capability grants, revocation and deployment decisions remain distinct.
- WP-B4.24: hazard analysis, assurance claims, residual risk, qualification and acceptance remain distinct records.
- WP-B4.25: evidence freshness, traceability, change impact, adversarial scenarios and status propagation are directly represented.

No Construction stage order, Arcana syntax, mana ontology, physical law, target-consent rule or character ability is modified.

## 17. Limitations and open questions

The data model cannot settle questions that belong to the physical or linguistic research:
- What exactly constitutes the physical state of a mana field?
- Which physical quantities can be measured, and by what coupling?
- What are the correct units, uncertainty models and calibration standards?
- Which target properties are physically relevant to each spell family?
- What constitutes an adequate operating envelope for a real spell?
- Which Construction artefacts are needed to identify a complete physical configuration?
- Which authority policy is canonical in the fictional world?
- What are the actual consequences of interruption, revocation or recovery?
- Which observations can distinguish Akira's control from Logos-assisted control in-world?

These remain UNKNOWN until supported by physics, source material or owner decisions. The information model can record them without pretending to resolve them.

## 18. Validation programme for the model itself

Before implementation acceptance, construct model-level test fixtures for:
1. identity collision and duplicate logical names;
2. configuration manifest with one unresolved mandatory dependency;
3. evidence with mismatched configuration scope;
4. circular claim-support graph;
5. stale calibration with otherwise valid test result;
6. contradictory evidence from shared source data;
7. waiver that attempts to overwrite a requirement;
8. revoked grant during active execution;
9. partial execution without residual-state assessment;
10. change with transitive impact across multiple claims;
11. OR argument with a hidden common dependency;
12. migration with missing historical fields;
13. approval by an unauthorised role;
14. hash match with invalid physical model;
15. signed provenance with untrusted producer.

For each fixture, define input records, expected query result, expected state transition and failure oracle. The validation must test both positive and negative cases. A model that rejects every record would avoid false acceptance but would not be useful; completeness and usability also require testing.

No such executable tests were run in WP-B4.26. The programme is a specification for future validation.

## 19. Readiness assessment

### Established by this research
- Four identities are distinct and explicitly modelled.
- Core records and mandatory fields are defined.
- Assurance, provenance and runtime graphs are separated.
- Typed relations and directionality are specified.
- Evidence scope, uncertainty, freshness and contradiction are represented.
- Claim status, review, freshness and approval are independent dimensions.
- Configuration manifests bind exact revisions and context.
- Change-impact and audit-history requirements are defined.
- All ten WP-B4.25 challenge scenarios have a record-and-response mapping.
- The model remains technology-neutral and canon-neutral.

### Not established
- A concrete serialization or schema implementation.
- Runtime enforcement or automated status evaluation.
- Cryptographic trust or identity infrastructure.
- Complete physical-model configuration capture.
- Numerical risk/confidence scales.
- Any spell's physical feasibility, safety or qualification.
- Closure of mana-physics gates G1–G9.

### Gate disposition

G1–G9 remain open. G6 and G7 remain partially informed but open. This report does not close or promote any physical gate.

## 20. Conclusion and next work

WP-B4.26 converts the assurance framework from a collection of methodological recommendations into a defined information architecture. The most important result is the four-way separation of artifact, configuration, execution and evidence identity, supported by three distinct typed graphs.

This makes it possible to answer:
- Which exact spell and module revisions were assembled?
- Which physical model, calibration, target scope and authority policy were used?
- Which exact execution occurred?
- Which evidence came from that execution, and which evidence only qualified the configuration?
- Which claims rely on each evidence item?
- What changed, what became invalid, and why?
- Who reviewed and accepted the remaining uncertainty?

The next stage should be **WP-B4.27 — Assurance Schema Formalisation and Executable Conformance Fixtures**. It should translate the conceptual records into a versioned, machine-readable schema only after validating the field semantics, then build synthetic fixtures for the A1–A10 challenges and the additional data-model failure cases. That work can remain independent of any mana simulation or actual spell execution.

The project now has a coherent path from physical/operational requirements to evidence records and assurance decisions, without conflating a formally valid spell description with a physically safe operation.

## References

[1] W3C, *PROV-O: The PROV Ontology*, W3C Recommendation, 30 April 2013. https://www.w3.org/TR/prov-o/

[2] W3C, *PROV Model Primer*, W3C Working Group Note, 30 April 2013. https://www.w3.org/TR/prov-primer/

[3] Object Management Group, *Structured Assurance Case Metamodel (SACM), Version 2.3*, formal specification, October 2023. https://www.omg.org/spec/SACM/2.3

[4] Object Management Group, *Structured Assurance Case Metamodel (SACM), Version 2.4 Beta*, September 2026. https://www.omg.org/spec/SACM

[5] NASA, *NASA Systems Engineering Handbook*, §6.2 Requirements Management, bidirectional traceability and requirements-baseline change management. https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf

[6] NASA, *NASA Systems Engineering Handbook*, §6.5 Configuration Management, configuration status accounting and historical traceability. https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf
