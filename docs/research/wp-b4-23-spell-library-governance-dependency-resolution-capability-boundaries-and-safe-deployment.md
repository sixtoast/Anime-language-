# WP-B4.23 — Spell Library Governance, Dependency Resolution, Capability Boundaries and Safe Deployment

**Status:** Provisional governance and security architecture; no canon change.  
**Workstream:** Foundational mana physics, reusable spell modules, authority, dependency integrity and operational assurance.  
**Predecessors:** WP-B4.19–WP-B4.22, especially modular composition, execution lifecycle, spell contracts, module interfaces and immutable versioning.

## 1. Purpose and central result

WP-B4.22 established how a reusable module is identified, described, versioned and connected. WP-B4.23 addresses how such modules are selected, trusted, authorised, deployed, restricted and withdrawn.

The central result is:

**A module's presence in a library, inclusion in a spell, or technical ability to perform an operation must never be treated as sufficient authority to perform that operation.**

The library must distinguish:
- discovery from selection;
- selection from trust;
- trust from authorisation;
- authorisation from physical capability;
- physical capability from operational readiness;
- invocation authority from continuing execution authority;
- module revocation from reversal of physical effects.

This report develops a proposed governance architecture covering:
- library ownership and approval roles;
- dependency resolution and exact version locking;
- provenance and supply-chain integrity;
- trust and evidence policy;
- capability-scoped authority;
- least privilege, fail-safe defaults and complete mediation;
- delegation and revocation;
- target/source/control permissions;
- module isolation and effect boundaries;
- conflict and risk resolution;
- deployment, monitoring, suspension and withdrawal;
- safe handling of active casts when a module is revoked;
- audit records and governance review.

The architecture is deliberately technology-neutral. It does not assert that mana itself implements software-like permissions, that Arcana has an access-control syntax, or that any character or spell currently possesses these mechanisms.

## 2. Methodological foundations

### 2.1 Least privilege and complete mediation

Saltzer and Schroeder's classic security design principles include least privilege, fail-safe defaults, complete mediation, separation of privilege, economy of mechanism and least common mechanism. Least privilege means a principal receives only the authority needed for its task. Fail-safe defaults deny access unless permission is established. Complete mediation requires access checks at the relevant points of use, rather than relying indefinitely on an earlier decision. Separation of privilege requires multiple independent conditions or authorities where a single grant would be insufficient. [1]

The transfer to spell architecture is direct at the level of governance:
- a module should receive only the permissions needed for its declared operation;
- a failed or unavailable authorisation check should not silently grant permission;
- a previous approval should not automatically authorise a materially different target, source, operation or environment;
- high-consequence actions may require independent approvals;
- shared authority should be minimised.

These principles do not prescribe how mana behaves. They help define how a future spell execution system should prevent unintended use of capabilities.

### 2.2 Attribute-based access control

NIST SP 800-162 defines attribute-based access control (ABAC) as evaluating attributes associated with the subject, object, requested operation and sometimes the environment against policy rules and relationships to decide whether an operation is allowed. [2]

This is a useful model because spell authorisation is unlikely to depend on the caster's identity alone.

Relevant attributes could include:
- subject: caster, authorised assistant, module executor or other principal;
- object: module, target, source, control channel or protected resource;
- action: read, measure, reserve, alter, sustain, release, terminate or delegate;
- environment: target state, location, time, hazard level, interference or operational context;
- evidence: identity assurance, calibration, module status, dependency integrity and policy validity.

These are candidate policy dimensions, not established Arcana terms or canon fields.

### 2.3 Capability-based authority

Saltzer and Schroeder describe a capability as an unforgeable authority-bearing reference to an object and the permissions available over it. The security value lies in holding a specific authority-bearing reference rather than relying on broad ambient access. [1]

For the spell system, a capability is a useful abstraction for a bounded grant:
- who or what may act;
- on which object or resource;
- for which operations;
- under what conditions;
- for how long;
- whether delegation is permitted.

A capability is not simply a statement that a module can perform an operation. It represents a controlled grant of authority to request that operation.

The report does not claim that such a mechanism exists in mana physics. It is a candidate architecture for a future execution/governance layer.

### 2.4 Provenance and supply-chain integrity

The SLSA Build Provenance specification describes verifiable information about where, when and how an artifact was produced, including the builder and build definition. Its purpose includes enabling consumers to verify whether an artifact was produced according to expectations. [3]

The in-toto framework describes a supply-chain layout with authorised functionaries, defined steps, materials and products, and evidence linking the steps into a verifiable chain. [4]

The useful analogy is that a module should not be trusted solely because it appears in a library. Its origin, release process, dependencies, modifications, validation and approval history should be traceable.

Provenance does not prove that a module is benign or physically safe. It helps establish what the module is and how it reached the library.

### 2.5 Configuration governance

NASA's configuration-management guidance treats change control as a disciplined proposal, justification, impact evaluation, approval, incorporation and verification process. Changes affecting external interfaces require coordination with affected stakeholders. [5]

A spell library should similarly preserve approved baselines, assess transitive dependency impact and verify that deployed configurations match their recorded definitions.

## 3. The governance objects

The architecture needs to distinguish several entities.

| Object | Meaning |
|---|---|
| Principal | An entity that can request or perform an operation |
| Module | A reusable operation with a contract and interfaces |
| Spell instance | A configured composition of modules for a particular task |
| Resource | A source, target, control channel, field region or other protected object |
| Policy | Rules governing which principals may perform which actions |
| Capability grant | A bounded authorisation for specified actions on specified objects |
| Dependency | A required module, service, model or artefact |
| Release | An immutable versioned module or configuration |
| Attestation | Evidence about origin, review, tests or validation |
| Execution context | The current target, environment, source state and operational conditions |
| Approval record | An auditable decision to permit a release, deployment or high-consequence operation |

A module is an object that can be governed. It is not automatically a principal with authority over every object it references.

## 4. Governance roles and separation of responsibility

A mature library should not make one role responsible for every stage.

Candidate roles:

1. **Author:** proposes a module or change.
2. **Contract reviewer:** checks interfaces, preconditions, guarantees, effects and recovery obligations.
3. **Model reviewer:** checks consistency with the declared physical model.
4. **Safety reviewer:** assesses hazards, limits, failure modes and operating envelope.
5. **Release authority:** approves a particular immutable release.
6. **Library curator:** manages indexing, metadata, deprecation and dependency policy.
7. **Operator/caster:** requests an execution within granted authority.
8. **Execution controller:** enforces preflight, resource and runtime constraints.
9. **Auditor:** inspects records and verifies compliance independently.

These roles may be combined for low-risk work, but high-consequence operations should not rely on a single person or process to author, approve, deploy and certify its own result.

The roles are governance proposals, not canon character ranks.

## 5. Discovery, selection, trust and authorisation are separate

A module-selection pipeline should keep at least six decisions distinct:

1. **Discovery:** Is a module known to the library?
2. **Eligibility:** Does its interface and contract fit the requested task?
3. **Trust:** Is its provenance and evidence acceptable?
4. **Dependency resolution:** Can a complete compatible dependency set be constructed?
5. **Authorisation:** Is this principal permitted to invoke it on these objects under current conditions?
6. **Readiness:** Are physical, resource, timing, target and lifecycle preconditions satisfied now?

Passing one stage does not imply passing the next.

For example, a library may contain a module that can alter a target's temperature. That does not mean every caster may invoke it on every target, that its dependencies are available, or that the current target/environment is suitable.

## 6. Dependency resolution

### 6.1 Dependency graph

A spell instance depends on a graph of modules and services.

Let:

\[
G=(V,E)
\]

where each vertex \(v\in V\) is an exact module/service release and each directed edge \(u\rightarrow v\) means that \(u\) requires \(v\).

The graph may include:
- required dependencies;
- optional dependencies;
- conditionally selected dependencies;
- interface-only dependencies;
- model/calibration dependencies;
- runtime services;
- authority or measurement services.

These categories must be explicit. An optional dependency must not silently become required during execution without revalidation.

### 6.2 Resolution constraints

A resolver must find a set of exact releases satisfying:
- interface compatibility;
- contract compatibility;
- version constraints;
- model/calibration compatibility;
- trust policy;
- availability;
- authority requirements;
- resource/effect compatibility;
- dependency-cycle rules.

A syntactically satisfiable version graph may still be physically or operationally invalid.

### 6.3 Deterministic resolution and lockfiles

Design-time version ranges can express acceptable choices, but the selected release set should be recorded exactly before execution.

A lock record should identify:
- root spell release;
- every transitive module release;
- dependency edge and version constraint;
- content digest or equivalent immutable identity;
- contract and interface versions;
- physical-model and calibration releases;
- provenance and approval status;
- resolver version and resolution result.

A repeatable resolver should produce the same result for the same inputs, policy and repository state. If the policy or repository state changes, the result must be treated as a new resolution.

### 6.4 No silent substitution

If a dependency disappears, becomes revoked, fails trust policy or is no longer compatible, the system must not silently substitute a similarly named module.

It should return a structured failure:
- dependency missing;
- version conflict;
- contract incompatibility;
- trust failure;
- approval withdrawn;
- model mismatch;
- authority denied;
- resource unavailable;
- resolution indeterminate.

A replacement requires explicit re-resolution and a fresh compatibility/readiness assessment.

### 6.5 Dependency cycles

Cycles may be:
- forbidden;
- permitted only for declared mutually recursive interfaces;
- permitted only when a fixed-point or lifecycle model justifies them.

No universal cycle policy is selected. An unanalysed cycle should fail closed rather than be treated as an ordinary dependency chain.

### 6.6 Dependency minimisation

A spell should depend only on modules and services it actually needs.

Unnecessary dependencies:
- enlarge the trusted computing/operation base;
- increase version conflict opportunities;
- introduce additional side effects;
- complicate auditing;
- expand the authority surface.

This is the spell-library analogue of least privilege and least common mechanism.

## 7. Provenance, integrity and trust

### 7.1 Provenance record

A release should carry a provenance record including:
- stable module identity and exact release;
- author and source authority;
- source revision/content digest;
- build or compilation process, if any;
- dependency releases;
- changes from predecessor;
- reviewers and approvals;
- tests, proofs and measurements;
- known limitations and unresolved assumptions;
- release timestamp and supersession status.

### 7.2 Integrity is not trustworthiness

Three questions must be separated:

1. **Integrity:** Is this the exact artefact that was approved?
2. **Provenance:** Can its origin and change history be traced?
3. **Trustworthiness:** Is its behaviour and evidence acceptable for this use?

A cryptographic signature or authenticated provenance can support integrity and origin. It cannot prove that the design is correct, that the author is competent, or that the module is physically safe.

### 7.3 Trust policy

Trust should be contextual and claim-specific.

A module may be trusted:
- for a low-risk logical planning operation;
- but not for direct target alteration;
- for one physical model;
- but not for another;
- for a bounded target class;
- but not for arbitrary targets;
- for experimental use;
- but not for operational deployment.

A global trusted/untrusted label is too coarse for a system with different effect classes and operating envelopes.

### 7.4 Untrusted modules

Untrusted or experimental modules may be:
- discoverable;
- inspectable;
- analysed offline;
- tested in an isolated non-physical model;
- used in a controlled experimental environment if separately authorised.

They should not inherit operational trust simply because a trusted module depends on them.

Trust does not automatically propagate transitively through dependency edges.

## 8. Capability-scoped authority

### 8.1 Proposed capability structure

A bounded capability grant can be represented abstractly as:

\[
C =
(S,O,A,K,T,D,R)
\]

where:
- \(S\): subject/principal receiving authority;
- \(O\): object or resource scope;
- \(A\): permitted action set;
- \(K\): conditions and constraints;
- \(T\): validity interval or expiry;
- \(D\): delegation rule;
- \(R\): revocation and renewal policy.

This is a conceptual schema, not a canon data structure or Arcana syntax.

Examples of action classes could include:
- inspect module metadata;
- resolve target reference;
- measure target state;
- reserve a resource;
- initiate an operation;
- adjust active control;
- maintain a configuration;
- terminate an operation;
- request recovery;
- delegate a bounded sub-authority.

The actual action vocabulary remains open.

### 8.2 Authority is scoped to objects and actions

Permission to use a module should not imply:
- permission to select any target;
- permission to access every source;
- permission to control every field region;
- permission to read private state;
- permission to delegate all authority;
- permission to alter the module library;
- permission to override safety constraints.

Each authority should be explicit.

### 8.3 Authority does not imply physical capability

A caster may be authorised to request an operation but lack the source capacity, control precision or physical coupling to perform it.

Conversely, a caster may physically be capable of causing an effect but lack authority to do so.

These are separate predicates:

\[
\operatorname{Allowed}(s,a,o,c)
\not\Rightarrow
\operatorname{Feasible}(a,o,c)
\]

and

\[
\operatorname{Feasible}(a,o,c)
\not\Rightarrow
\operatorname{Allowed}(s,a,o,c)
\]

Operational readiness requires both, plus the other WP-B4.20 conditions.

### 8.4 Least authority

A module should receive only the permissions needed for its declared task.

A measurement module should not automatically receive target-alteration authority. A target qualification module should not automatically receive source-control authority. A verification module should not be able to change the state it is supposed to verify unless a separate declared function and permission justify that behaviour.

This separation reduces accidental effects and makes audits more meaningful.

### 8.5 No ambient authority

A module should not gain broad access merely because it executes in a context where the caster has broad access.

Instead, the execution controller should pass it explicit, scoped authority for the operation.

This prevents a helper module from inheriting every permission held by the parent spell or practitioner.

## 9. Delegation and authority attenuation

A module may need to invoke a submodule. Delegation must not silently expand authority.

A delegated capability should be no broader than the authority from which it was derived.

For a parent grant \(C_p\) and delegated grant \(C_d\), require:

\[
\operatorname{Scope}(C_d)\subseteq \operatorname{Scope}(C_p)
\]

The delegated grant must not:
- add new target classes;
- add new action categories;
- extend its validity beyond the parent grant;
- remove parent conditions;
- permit further delegation unless explicitly allowed;
- survive parent revocation unless a separate policy permits it.

This is authority attenuation.

A module that needs more authority must request a new grant from the relevant authority. It cannot manufacture additional permissions by composing modules.

## 10. Revocation, expiry and dynamic context

### 10.1 Revocation is not physical reversal

Revoking permission prevents future or continued authorised actions according to policy. It does not undo a physical effect that has already occurred.

This distinction is essential:
- revoke invocation authority;
- stop further control updates;
- terminate a module under its declared termination contract;
- recover or compensate where physically possible;
- verify residual state.

Revocation is a governance/control event, not a time-reversal operation.

### 10.2 Revocation policy for active executions

A module may be revoked while a spell is active. The system must distinguish:

1. **Block new invocation:** no new spell may start using the release.
2. **Block new delegation:** existing grants cannot create further grants.
3. **Freeze configuration:** no dependency or policy changes are accepted for the active instance.
4. **Controlled termination:** active execution transitions through its termination contract.
5. **Allow bounded completion:** only if the hazard and policy analysis supports completion.
6. **Emergency intervention:** a separately authorised procedure may override normal execution to address a severe hazard.

There is no universal rule that revocation should instantly turn every module off. An abrupt stop could be more dangerous than controlled termination.

### 10.3 Time-of-check/time-of-use

A permission check made during spell preparation may become stale before activation.

Recheck at meaningful transition points:
- before resource reservation;
- immediately before activation;
- before a new target is bound;
- before a material increase in effect or scope;
- after a policy/authority change;
- when an execution enters a new risk state.

Do not repeatedly re-evaluate every condition at arbitrary high frequency if doing so creates instability or is physically meaningless. The enforcement points must be specified by the operation's lifecycle and risk analysis.

### 10.4 Expiry and renewal

A grant may expire by time, event, resource state, target change, environmental change or completion.

Renewal must be explicit and must re-evaluate the conditions that justified the original grant. Expiry must not be silently extended because the module is still running.

## 11. Isolation and effect boundaries

### 11.1 Logical isolation

A module should only access its declared interfaces and capabilities.

It should not be able to:
- inspect unrelated module internals;
- modify its dependency graph;
- rewrite its own approval status;
- access unrelated target references;
- obtain source/control channels not granted to it;
- bypass the execution controller.

### 11.2 Physical isolation is a different question

Logical isolation does not guarantee physical isolation.

Two modules may be logically separate yet interact through:
- overlapping mana fields;
- shared targets;
- environmental changes;
- common sources;
- momentum transfer;
- measurement back-action;
- nonlinear response.

WP-B4.13, WP-B4.14 and WP-B4.19 remain controlling constraints. A permission boundary does not create a physical boundary.

### 11.3 Effect containment

A module's effect contract should define the intended physical scope and off-target envelope. Monitoring should detect effects outside that declared envelope where adequate measurement exists.

If a module cannot guarantee isolation from a coupled physical pathway, the interface must disclose that limitation. It must not claim containment based only on logical separation.

### 11.4 Least common mechanism

Shared control services and common resources should be minimised where possible. A common mechanism used by many unrelated modules can become a single point of failure or a broad authority channel.

Shared services require their own:
- interface;
- authority model;
- resource contract;
- failure analysis;
- isolation policy;
- monitoring and recovery obligations.

## 12. Conflict resolution and risk policy

Conflicts can arise between:
- a caster's request and library policy;
- a module's requirements and target permissions;
- two modules competing for a resource;
- a newer release and a pinned older dependency;
- a local rule and a higher-level safety constraint;
- a delegation and a revoked parent capability;
- an active spell and an emergency stop condition.

A proposed decision order is:

1. **Hard safety constraints:** cannot be overridden by ordinary module selection.
2. **Authority constraints:** deny actions without valid permission.
3. **Physical feasibility:** reject actions outside the validated operating envelope.
4. **Contract compatibility:** reject unresolved interface or dependency conflicts.
5. **Resource feasibility:** reject unsafe or overcommitted allocations.
6. **Operational priority:** arbitrate among otherwise valid competing requests.
7. **User/caster preference:** select among permitted equivalent options.

This is an ordering for analysis, not a final policy hierarchy. The project owner must decide the fictional authority structure and any exceptions.

### 12.1 Deny, defer or request clarification

A policy engine should distinguish:
- DENIED: a known rule prohibits the action;
- DEFERRED: a required condition may become true later;
- UNKNOWN: required evidence or policy input is unavailable;
- INCOMPATIBLE: interfaces/contracts cannot be reconciled;
- UNAVAILABLE: dependency or resource missing;
- REQUIRES-APPROVAL: additional authority is needed.

UNKNOWN must not be silently converted into ALLOWED.

## 13. Deployment and release lifecycle

A proposed module deployment lifecycle:

1. **Submitted:** author provides an immutable candidate release.
2. **Quarantined:** candidate is not operationally trusted.
3. **Reviewed:** contract, dependencies, provenance and risks assessed.
4. **Analysed:** logical/model checks performed within stated scope.
5. **Qualified:** evidence meets the intended operating class.
6. **Approved:** release authority records an explicit approval.
7. **Staged:** release made available to a limited environment or test population.
8. **Monitored:** actual behaviour and deviations reviewed.
9. **Released:** available under declared policy and scope.
10. **Suspended:** new invocations blocked pending investigation.
11. **Deprecated:** replacement exists; old release retained for traceability.
12. **Withdrawn:** disallowed for new use; history retained.

A release may skip stages only when its risk class and evidence requirements justify the path. A logical-only module need not undergo physical qualification; a module that alters targets cannot claim operational qualification based only on parser tests.

### 13.1 Safe rollout

A change should not be deployed to every spell instance simultaneously by default.

Candidate rollout controls:
- isolated test instance;
- bounded test target class;
- limited resource envelope;
- explicit approval;
- monitoring and abort conditions;
- comparison against prior release;
- defined stop/rollback criteria.

A canary rollout is not necessarily safe for physical spells. The test environment must be appropriate to the potential effects.

### 13.2 Rollback

Rollback means restoring a prior approved library/configuration release for future use.

It does not reverse physical changes caused by spells already executed. Active instances need their own termination/recovery assessment.

A rollback must verify:
- the previous release is still safe and supported;
- its dependencies remain available;
- policy and calibration assumptions remain valid;
- affected spell instances can be reconstructed;
- no incompatible active operation is left in progress.

## 14. Monitoring, audit and incident response

Every execution should generate an auditable record sufficient to reconstruct:
- who or what requested the operation;
- which exact spell/module releases were used;
- which dependency graph was resolved;
- which policy decision authorised it;
- which capability grants were used;
- which target/source/control resources were bound;
- what preflight and readiness evidence was checked;
- what resources were reserved and consumed;
- which lifecycle transitions occurred;
- what effects and deviations were observed;
- how termination and recovery were handled;
- what final verification concluded.

Logs should distinguish attempted, authorised, denied, started, completed, failed and recovered operations.

### 14.1 Incident response

When a module is suspected of being defective or compromised:
1. preserve evidence and identify the exact release;
2. identify all transitive dependants and spell instances;
3. suspend new use where justified;
4. determine whether active instances should continue, terminate or enter a controlled state;
5. assess physical residual effects;
6. notify affected release owners/operators;
7. create a corrected release or withdraw the module;
8. verify remediation and dependency updates;
9. retain the incident history.

Do not erase or rewrite old records to make them appear as though the corrected release was used.

## 15. Worked example: a temperature-maintenance spell

This is an abstract governance example, not an executable spell or a validated mana–thermal mechanism.

Suppose a composite operation uses:
- target qualification;
- baseline measurement;
- thermal drive;
- maintenance feedback;
- final verification.

### 15.1 Authority allocation

| Module | Example minimum authority |
|---|---|
| Target qualification | Resolve and inspect the specified target reference |
| Baseline measurement | Measure declared properties of the qualified target |
| Thermal drive | Request the approved target-state change within a bounded envelope |
| Maintenance | Sustain the approved state within the specified interval and limits |
| Verification | Read the required evidence and issue a verdict |

The measurement module does not receive target-alteration authority. The verification module does not receive control authority merely because it is part of the same spell.

### 15.2 Dependency resolution

Before execution, the resolver locks:
- exact module releases;
- interface and contract versions;
- physical-model assumptions;
- calibration release;
- measurement service;
- dependency provenance;
- policy and approval records.

If the thermal drive module's required model version is unavailable, the resolver does not substitute another module with a similar name. It returns a dependency/model mismatch.

### 15.3 Authorisation

The controller evaluates:
- principal identity and authority;
- module release approval;
- target permission;
- requested action and effect envelope;
- source/resource permission;
- current environmental conditions;
- validity of the capability grant.

Only the required bounded permissions are passed to each module.

### 15.4 Revocation during maintenance

If the thermal drive release is withdrawn during active maintenance:
- new invocations are blocked;
- new delegations are blocked;
- the active instance is identified;
- the declared termination/recovery policy is evaluated;
- controlled termination or bounded completion is selected only if supported;
- residual target and field states are verified.

The library update does not magically reverse the target's current temperature.

## 16. Validation programme

No numerical mana simulation is authorised. A future governance/execution implementation should test:

1. **Default denial:** missing or malformed authorisation never grants access.
2. **Complete mediation:** required operations cannot bypass enforcement points.
3. **Least privilege:** each module receives only declared permissions.
4. **No ambient authority:** parent or caller permissions do not silently propagate.
5. **Delegation attenuation:** delegated authority is no broader than its parent.
6. **Revocation:** new actions are blocked according to policy and active operations follow safe termination rules.
7. **Dependency determinism:** the same lock inputs resolve to the same exact releases.
8. **No silent substitution:** missing/revoked/incompatible dependencies fail explicitly.
9. **Transitive dependency audit:** every dependency is recorded and trust-checked.
10. **Provenance integrity:** release identity and attestations are verified.
11. **Trust-policy separation:** provenance validity is not mistaken for physical qualification.
12. **Target scope:** permissions cannot be reused for an unapproved target.
13. **Effect isolation:** logical boundaries do not conceal physical cross-talk.
14. **Resource conflict:** simultaneous modules cannot over-reserve shared resources.
15. **Policy change:** active execution responds at declared revalidation points.
16. **Rollback:** old releases are restored only after dependency and safety revalidation.
17. **Incident traceability:** every affected dependent and spell instance can be identified.
18. **Audit integrity:** execution and authorisation records are append-only or otherwise tamper-evident.
19. **Unknown handling:** missing policy/evidence returns UNKNOWN or DENIED, never implicit approval.
20. **Physical boundary:** governance approval does not bypass model feasibility or validation.

## 17. Open design questions

The following require future evidence or explicit owner decisions:

- Who is the ultimate authority for the spell library in the fictional world?
- Are permissions granted by the caster, an external institution, the target, a source, a god, or some combination?
- Can a target refuse or constrain an operation?
- Are some physical interactions inherently impossible to authorise or control?
- Can authority be delegated to Logos or another agent, and under what limits?
- Are permissions social/legal, magical/physical, technical, or multiple independent layers?
- Can a god override ordinary constraints, and if so, which constraints are physical laws rather than permissions?
- What happens when an authority source is destroyed, absent or compromised?
- Are there emergency exceptions, and who may invoke them?
- How are experimental modules distinguished from prohibited modules?

These are not answered by software-security literature. The research provides useful architectural patterns, not fictional constitutional or metaphysical decisions.

## 18. Gate audit

| Gate | WP-B4.23 contribution | Status |
|---|---|---|
| G1 — Field ontology | Governance is independent of field representation | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Policy may use context/time but no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Governance cannot override finite propagation | OPEN |
| G5 — Constitutive law | Authorisation cannot establish physical feasibility | OPEN |
| G6 — Matter coupling | Permissions and physical couplings remain distinct | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Governance does not alter conservation accounting | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No mana units or permission thresholds assigned | OPEN |
| G9 — Numerical purpose | Governance tests proposed; no mana simulation authorised | OPEN |

No gate is closed.

## 19. Conclusions

1. Library presence, selection, trust, authorisation, physical capability and operational readiness are separate.
2. Modules should receive explicit, scoped authority rather than inheriting broad ambient access.
3. A capability grant should specify subject, object scope, actions, conditions, validity, delegation and revocation.
4. Delegated authority must not exceed its parent grant.
5. Permission to request an operation does not prove physical feasibility; physical feasibility does not imply permission.
6. Dependency resolution must be deterministic, complete, trust-aware and recorded as an exact lock.
7. Missing, revoked or incompatible dependencies must not be silently substituted.
8. Provenance supports origin and integrity claims but does not prove benign behaviour or physical safety.
9. Trust is contextual and claim-specific; it must not automatically propagate through dependency graphs.
10. Logical isolation does not guarantee physical isolation; shared fields, targets, sources and environments still require coupled analysis.
11. Revocation prevents authorised use according to policy; it does not reverse physical effects already produced.
12. Active spell revocation requires explicit termination/recovery policy rather than a universal fail-off rule.
13. Deployment requires review, qualification, approval, staged release, monitoring and controlled withdrawal.
14. Audit records must preserve exact releases, dependency graphs, authorisation decisions, execution events and residual-state verification.
15. No Arcana syntax, module signature, magical permission law, institutional authority, physical law, canon change or numerical mana simulation is selected.

## 20. Recommended next stage — WP-B4.24

Proceed to **Integrated Spell Assurance: End-to-End Verification, Safety Cases, Hazard Analysis and Operational Qualification**.

The next stage should consolidate WP-B4.16–WP-B4.23 into a single assurance case:
- what can go wrong;
- which hazards matter;
- how claims are supported by arguments and evidence;
- what must be proven before execution;
- what must be monitored during execution;
- what evidence is needed after completion;
- how residual uncertainty affects approval;
- what conditions justify operational qualification.

It should also test whether the proposed module, contract, interface, dependency and authority frameworks fit together without hidden assumptions or contradictory states.

## 21. Canon and simulation boundary

**No canon changes are made.** No magical access-control mechanism, authority hierarchy, target-consent law, permission token, Logos delegation capability, module registry, deployment engine, emergency override or governance institution is selected.

**No numerical mana simulation is authorised.** This report defines a governance and assurance architecture only. Physical feasibility, field dynamics, matter coupling, units, source capacity and measurement validity remain subject to the open physical-model gates.

## 22. Method references

These sources support governance, access-control and provenance methodology. They do not establish that fictional mana behaves like software.

1. Jerome H. Saltzer and Michael D. Schroeder, “The Protection of Information in Computer Systems,” *Proceedings of the IEEE* 63(9) (1975), 1278–1308. https://doi.org/10.1109/PROC.1975.9939. Foundational design principles including least privilege, fail-safe defaults, complete mediation, separation of privilege and least common mechanism. A readable copy is available from the University of Virginia: https://www.cs.virginia.edu/~evans/cs551/saltzer/.
2. Vincent C. Hu, David Ferraiolo, Richard Kuhn, Adam Schnitzer, Kenneth Sandlin, Robert Miller and Karen Scarfone, *Guide to Attribute Based Access Control (ABAC) Definition and Considerations*, NIST SP 800-162, updated 2 August 2019. https://doi.org/10.6028/NIST.SP.800-162. Defines authorisation decisions using subject, object, action and environmental attributes.
3. SLSA, *Build Provenance, Version 1.2*, approved specification. https://slsa.dev/spec/v1.2/build-provenance. Defines verifiable information about artifact origin and production process.
4. in-toto, *Getting Started* and supply-chain layout documentation. https://in-toto.io/docs/getting-started/. Describes authorised supply-chain steps, materials/products, attestations and verification.
5. NASA, *Systems Engineering Handbook*, §6.5 Configuration Management, and NASA reference page “6.5 Configuration Management.” https://www.nasa.gov/reference/6-5-configuration-management/. Describes configuration baselines, controlled changes, impact evaluation, approval and verification.

The transfer is architectural: authority, provenance and controlled change make complex modular systems governable. They do not prescribe Arcana grammar, Construction dataflow, mana physics or the fictional world's political structure.
