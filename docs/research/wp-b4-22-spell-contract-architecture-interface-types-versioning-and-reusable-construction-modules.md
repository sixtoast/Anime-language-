# WP-B4.22 — Spell Contract Architecture, Interface Types, Versioning and Reusable Construction Modules

**Status:** Provisional architecture research; no canon change.  
**Workstream:** Foundational mana physics, spell architecture, module interfaces and configuration assurance.  
**Predecessors:** WP-B4.12–WP-B4.21, particularly composition, execution lifecycle, spell contracts and proof obligations.

## 1. Purpose and central result

WP-B4.21 established what an operation must assume, preserve, guarantee and verify. WP-B4.22 asks how those obligations become stable interfaces between reusable operations.

The central result is:

**A reusable spell module must be identified by an immutable definition, expose explicit provided and required interfaces, declare typed inputs and outputs, preserve a versioned contract, and carry evidence appropriate to the strength of the claims made about it.**

A module is not merely a sequence of words, a Construction Foot, a memorised gesture or a convenient fragment of an incantation. It is an architectural unit whose externally visible behaviour and obligations are defined well enough that another operation can depend on it.

This report develops:
- module identity and immutable versioning;
- provided and required interfaces;
- typed ports and values;
- physical quantity and unit discipline;
- target-reference and authority interfaces;
- effects, resource and lifecycle declarations;
- compatibility and safe substitution;
- adapters and interface evolution;
- separate version axes for language, contract, Construction, physical model, implementation and evidence;
- module-library maturity and provenance;
- the distinction between a reusable abstract operation and a physically validated spell.

The proposal is deliberately representation-agnostic. It does not recover missing Construction dataflow, define an Arcana syntax, invent module signatures, choose mana units, select a physical model or make any canon change.

## 2. Methodological foundations

### 2.1 Interfaces are contracts, not implementation descriptions

The OMG Unified Modeling Language (UML) specification describes interfaces as declarations of public features and obligations that form a coherent service. These obligations may include constraints such as preconditions and postconditions, and protocol specifications that constrain interaction ordering. A realising component must fulfil the interface contract. Components expose services they provide and declare services they require from their environment. [1]

The useful transfer is architectural:
- a module exposes what callers may rely upon;
- it declares what it needs from callers or the environment;
- its internal construction is not automatically part of the public interface;
- different implementations may realise the same interface if they genuinely satisfy its obligations.

This does not mean UML itself is a magic-system specification. It provides a mature vocabulary for modularity and interface contracts.

### 2.2 Interface management is an engineering activity

NASA's Systems Engineering Handbook treats interface management as a continuing process: identify internal and external interfaces, document their functional/physical/performance requirements, maintain interface records, manage changes and verify compatibility during integration. It also links interface documentation to configuration management and verification. [2]

This matters because an interface is not just a list of names and types. It includes:
- what crosses the boundary;
- which side produces or consumes it;
- the physical or logical conditions under which it is valid;
- the performance and timing requirements;
- what happens when the interface changes.

### 2.3 Versioning communicates compatibility only when the public contract is clear

Semantic Versioning 2.0.0 assigns major versions to incompatible public API changes, minor versions to backward-compatible additions and patch versions to backward-compatible fixes. It explicitly depends on first defining a clear public API. [3]

For spell modules, this is a useful starting discipline but not a complete rule. A change that preserves an abstract input/output signature may still alter physical side effects, resource demand, target selectivity or failure behaviour. Those are compatibility changes even if the token sequence remains unchanged.

Therefore spell versioning must be multidimensional and contract-aware.

### 2.4 Configuration management preserves identity and history

NASA's configuration-management guidance emphasises configuration identification, change control, status accounting and verification. It aims to keep the known product configuration consistent with the documentation and to make changes traceable. [4]

For the spell library, this implies that a recorded cast must identify the exact module and dependency versions used. A name such as "thermal maintenance" is not enough if its contract or physical implementation has changed over time.

## 3. What counts as a module?

A module is a bounded unit of operation that:
1. has a stable identity;
2. has an explicit purpose and scope;
3. declares required inputs and dependencies;
4. declares the interfaces it provides;
5. has a contract;
6. declares its effects and resource obligations;
7. defines lifecycle and failure behaviour;
8. identifies its dependencies and compatible versions;
9. carries evidence and maturity status.

The module boundary should be chosen where an operation can be meaningfully specified and reused without hiding essential assumptions or physical side effects.

A module can be:
- a logical planning operation;
- a target-resolution operation;
- a Construction sub-operation;
- a control procedure;
- a physical field-generation or configuration operation;
- a measurement/verification operation;
- a higher-level composite spell.

These are architectural categories, not claims that all such modules already exist in Arcana or mana physics.

### 3.1 Module versus macro versus Construction Foot

These must remain distinct.

| Concept | Role | What must not be assumed |
|---|---|---|
| Module | Reusable bounded operation with interfaces and a contract | That it is a word, token or one Construction Foot |
| Macro | A named or compressed expression/operation pattern, if its rules are recovered | That expansion and execution semantics are known |
| Construction Foot | A component of the current provisional Construction morphology | That it independently forms a complete executable module |
| Arcana expression | Formal expression describing a request or operation | That it fully specifies Construction or physical feasibility |
| Spell instance | A particular configured invocation of one or more modules | That its result is guaranteed merely by module identity |

The existing alias families TRAK, KREN, FREM, SHREN, BRAN and VARE remain lexical/operational proposals with unresolved signatures and mappings. WP-B4.22 does not convert them into module interfaces or assign them typed ports.

## 4. Module identity and immutable definitions

A module needs an identity that does not change when its implementation is revised.

A proposed identity record is:

\[
\operatorname{ModuleID} =
(\text{namespace},\ \text{name},\ \text{stable-id})
\]

The human-readable name can change; the stable identifier should not be recycled for a different operation.

A specific release is a separate immutable object:

\[
\operatorname{ModuleRelease} =
(\operatorname{ModuleID},\ \text{release-id},\ \text{contract-version},\ \text{dependency-set})
\]

A release must identify the exact artefacts and assumptions required to interpret it.

### 4.1 Immutable release rule

Once a module release has been used by a spell instance, its meaning must not silently change in place.

A correction creates a new release or a formally recorded superseding revision. Historical executions continue to refer to the exact release used at the time.

This prevents a dangerous ambiguity: an old cast record must not appear to have used a newer, safer or more capable module simply because the library entry was edited later.

### 4.2 Identity is not evidence of capability

A module's name, identifier or release number does not prove that it:
- is physically feasible;
- is safe;
- has been tested;
- works for every target;
- is compatible with every environment;
- has the claimed performance.

Identity answers "which artefact?" Evidence answers "what do we know about it?"

## 5. Provided and required interfaces

Each module should declare two interface sets.

### 5.1 Provided interfaces

A provided interface describes services or outputs the module offers to its caller.

It may expose:
- a resulting state or configuration;
- a target-state change;
- a control capability;
- a measurement result;
- a completion event;
- a resource-release event;
- a verification result.

The provided interface includes the conditions under which the output is valid and the guarantee attached to it.

### 5.2 Required interfaces

A required interface describes services or inputs the module needs from its environment.

It may require:
- a resolved target reference;
- a source or resource provider;
- a physical-model definition;
- an environment description;
- a control channel;
- a measurement channel;
- authority or permission;
- another module's output;
- a clock or synchronisation service.

A module is not ready merely because its provided interface is well-defined. Its required interfaces must also be satisfied.

### 5.3 Ports

A port is a named boundary through which a group of related interactions occurs.

A module might expose conceptually distinct ports for:
- target input;
- source/resource input;
- control input;
- measurement input;
- result output;
- fault/termination events.

These are illustrative port roles only. No canonical port names, cardinalities or Construction fields are chosen.

A port should specify direction, multiplicity, protocol, timing, validity, authority and failure behaviour where relevant.

## 6. Typed interface values

Names alone are insufficient. A module must know what kind of value it receives and what operations are meaningful for that value.

A proposed type descriptor is:

\[
T =
(\text{kind},\ \text{domain},\ \text{dimension},\ \text{constraints},\ \text{provenance})
\]

where:
- **kind** identifies the broad category (scalar, vector, state, reference, event, profile, measurement, etc.);
- **domain** identifies the relevant physical or semantic domain;
- **dimension** records physical dimensionality where applicable;
- **constraints** define admissible values and validity conditions;
- **provenance** records how the value was obtained.

This is a type architecture, not an Arcana type system already recovered.

### 6.1 Logical types versus physical types

A module interface may contain both:
- logical values, such as a target reference, requested operation, policy or branch condition;
- physical values, such as temperature, position, momentum, energy, field profile or measured state.

These must not be confused.

A target reference is not the target itself. A requested temperature is not a measurement. A profile identifier is not proof that the physical field has achieved that profile.

### 6.2 Dimensional discipline

If a physical quantity is used, its dimensions and units must be explicit or inherited from a rigorously defined type system.

A type checker should reject or flag:
- adding quantities with incompatible dimensions;
- comparing values whose dimensions differ;
- treating a dimensionless parameter as a physical unit;
- mixing coordinate frames without transformation;
- confusing a requested value with a measured value;
- using a value outside its declared domain.

The mana field's units and normalisation remain open at G8. This report does not define a mana unit, mana density, mana charge or universal conversion factor.

### 6.3 Frames and reference domains

Position, direction, orientation and vector-like values are incomplete without a reference frame.

A typed spatial value may need:
- frame identity;
- origin;
- orientation;
- handedness;
- coordinate convention;
- time/reference epoch;
- transformation provenance.

A module that accepts a direction in one frame must not silently interpret it in another.

No particular coordinate convention is selected beyond existing source-backed Arcana axis evidence; no new physical coordinate or Construction semantics are introduced here.

## 7. Target-reference interfaces

Target addressing is a major source of hidden ambiguity.

A target input should distinguish:

1. **Reference:** the identifier or query used to refer to a candidate target.
2. **Resolution:** the method that maps the reference to a physical candidate.
3. **Discriminator:** the physical information that distinguishes the candidate from alternatives.
4. **Qualification:** evidence that the resolved target satisfies the module's required target conditions.
5. **Validity:** the interval or event conditions under which the resolution remains valid.

A reference cannot guarantee identity if the physical targeting mechanism lacks a sufficient discriminator. This preserves WP-B4.13's indistinguishability and cross-talk constraints.

A module must declare whether it accepts:
- one target;
- a set of targets;
- a region;
- a class of targets;
- a target selected by a specified physical predicate.

No cardinality or universal identity-targeting capability is assumed.

### 7.1 Target handles are not permanent truth

A resolved target handle can become stale if:
- the target moves;
- the reference frame changes;
- the target divides, merges or changes state;
- another operation changes the relevant discriminator;
- the environment changes;
- the resolution evidence expires.

A module must state when target resolution is rechecked and what invalidates it.

## 8. Effects, resources and side-effect declarations

A module's public interface must disclose more than its intended output.

It should declare:
- target properties it may change;
- environmental state it may affect;
- source state it may consume or alter;
- field regions it may influence;
- momentum/impulse pathways;
- measurements it may perturb;
- concurrent operations it may interfere with;
- residual states after completion or failure.

This is an **effect contract**.

### 8.1 Effect categories

Candidate categories:
- read-only observation;
- logical/control-state change;
- source/resource change;
- field-state change;
- target-state change;
- environmental change;
- measurement back-action;
- authority or permission transition.

These labels classify possible side effects; they do not assert that every category is physically available.

### 8.2 Resource declarations

Resource interfaces must preserve WP-B4.15's separate resource dimensions:
- total energy;
- peak power;
- impulse/torque;
- control bandwidth;
- sustainment;
- recovery;
- concurrency;
- stability.

Each demand should state whether it is:
- an estimate;
- a bound;
- a reservation;
- a hard limit;
- a measured consumption;
- a model-derived quantity.

Reservation is not consumption. A declared budget is not proof that the requested target effect is achievable.

### 8.3 Read-only does not always mean physically passive

A module may not intentionally alter the target but its measurement process may have back-action. The interface must disclose relevant measurement effects where the physical model supports them.

The word "read-only" should describe the logical contract, not hide physical interaction.

## 9. Lifecycle and protocol interfaces

A module interface must specify not only what can be called, but how the interaction proceeds.

The protocol may define:
- preparation;
- validation;
- reservation;
- activation;
- active control;
- completion;
- termination;
- abort;
- recovery;
- verification.

This links directly to WP-B4.20.

A protocol interface should define:
- permitted call order;
- required acknowledgements;
- event meanings;
- timeout semantics, if physically justified;
- whether operations are cancellable or suspendable;
- what states permit retry;
- what outputs remain valid after partial completion;
- which party has termination authority.

A module that accepts "cancel" as an input must declare what cancellation means physically. It cannot imply instantaneous erasure.

## 10. Interface compatibility

Two interfaces are compatible only if the connection preserves the obligations of both sides.

Compatibility has several layers:

| Layer | Question |
|---|---|
| Structural | Do names, ports, directions, cardinalities and protocol shapes match? |
| Type | Are input/output types and dimensions compatible? |
| Semantic | Do the values mean the same thing? |
| Contract | Do preconditions, guarantees, invariants and postconditions fit? |
| Physical | Are the coupling, target and environmental assumptions compatible? |
| Resource | Can the combined demands be met without double allocation? |
| Temporal | Do timing, validity intervals and event ordering fit? |
| Authority | Are the relevant actions permitted? |
| Evidence | Is the supporting evidence sufficient for the claim being made? |

A structural match does not establish semantic or physical compatibility.

For example, two ports might both accept a scalar, but one could mean temperature and the other a dimensionless control gain. Their data shapes match; their types do not.

Likewise, two modules might both claim to produce a "stable target state" but define different stability intervals or disturbance envelopes. Their labels match; their contracts do not.

## 11. Safe substitution and refinement

A module can be replaced only if the replacement preserves the promises relied upon by its callers.

A candidate replacement should be checked for:

1. **Input compatibility:** it accepts every input the old contract allowed, or a documented adapter makes the difference safe.
2. **Preconditions:** it does not silently demand stronger assumptions from the caller.
3. **Guarantees:** it provides at least the required guarantees.
4. **Postconditions:** it does not weaken required outcomes.
5. **Invariants:** it preserves the global invariants expected by dependants.
6. **Effects:** it does not introduce unacceptable side effects.
7. **Resources:** its demands remain within the parent's accepted budget.
8. **Timing:** its latency, duration and validity behaviour meet the interface.
9. **Failure:** its abnormal paths remain compatible with the parent recovery plan.
10. **Evidence:** its maturity and validation status are adequate for the use.

This is a contract-refinement principle. It is stronger than "the replacement has the same name and inputs."

### 11.1 Behavioural substitutability

The Liskov substitution principle is a useful software-design analogy: replacing an implementation should not break properties expected by clients. For this project, the principle must be extended to physical effects and resource obligations.

A replacement that produces the same nominal output but consumes far more source capacity, damages a target, changes off-target response or cannot terminate safely is not equivalent for the parent spell.

### 11.2 Stronger guarantees can still be incompatible

A replacement that offers a stronger outcome may appear harmless, but it may have different side effects, resource costs, target interactions or timing. Stronger is not automatically safer.

The complete contract must be compared.

## 12. Adapters and interface evolution

An adapter translates between interfaces. It may transform units, frames, value representations, protocols or target-reference formats.

An adapter is itself a module with a contract.

It must specify:
- accepted input interface/version;
- produced output interface/version;
- transformation semantics;
- loss of precision or information;
- latency;
- resource demand;
- side effects;
- failure behaviour;
- evidence that the transformation is valid.

An adapter cannot repair a fundamental physical incompatibility merely by renaming values.

### 12.1 Lossless and lossy adapters

- **Lossless adapter:** preserves all information relevant to the downstream contract under declared conditions.
- **Lossy adapter:** discards or approximates information and must expose the resulting uncertainty or limitations.
- **Physical adapter:** performs a real physical conversion or coupling and therefore requires its own physical model and resource/effect contract.

No adapter is assumed to be free, exact or physically neutral.

### 12.2 Interface deprecation

A versioned interface may be deprecated before removal. Deprecation should identify:
- the replacement interface;
- the affected modules;
- migration requirements;
- compatibility adapters;
- a removal/review condition;
- whether existing spell instances remain executable under the old release.

A deprecated module should not silently change its behaviour.

## 13. Multidimensional versioning

A single version number is insufficient because a spell's meaning and physical implementation depend on several independently changing artefacts.

A proposed release manifest records:

| Version axis | What it identifies |
|---|---|
| Arcana language version | The grammar and semantic rules used to interpret the expression |
| Contract version | The assumptions, guarantees, preconditions, postconditions and effects |
| Construction version | The structural/physical construction representation |
| Module implementation version | The actual realisation of the module |
| Physical-model version | Field, coupling, target and environmental assumptions/equations |
| Calibration version | Measurement, parameter-estimation and calibration basis |
| Dependency-set version | Exact versions of required modules and interfaces |
| Evidence-bundle version | Tests, proofs, validation records and known limitations |

These axes must not be collapsed.

A spell may keep the same Arcana expression while its Construction changes. The Construction may remain unchanged while the physical model changes. The module implementation may change while its external contract remains compatible. Each case needs its own impact analysis.

### 13.1 Version pinning

A spell instance should record exact immutable versions of all components it depends on.

Version ranges may be used during design-time dependency resolution, but an executed spell record should resolve to an exact dependency set.

This makes the execution reproducible in the limited sense that its declared artefacts and assumptions can be reconstructed. It does not guarantee that every environmental condition can be recreated.

### 13.2 Semantic versioning as a candidate convention

A MAJOR/MINOR/PATCH convention may be useful for a particular public interface:
- MAJOR: incompatible contract/interface change;
- MINOR: backward-compatible addition;
- PATCH: correction that does not alter the promised contract.

However, physical-model changes may require a major compatibility review even if the abstract port signature is unchanged. SemVer should therefore be used only after the public contract is clearly defined and its scope is stated. [3]

### 13.3 Reproducibility manifest

A cast record should be able to identify:
- spell instance ID;
- exact Arcana source and language version;
- contract version;
- Construction release;
- module releases;
- dependency versions;
- physical-model release;
- calibration/evidence versions;
- parameter values and initial-state records;
- operator/authority context;
- relevant environment description;
- actual execution and verification logs.

Sensitive or private information may require access controls, but it must not be silently conflated with the technical identity of the artefact.

## 14. Module library maturity and evidence status

A library must not imply that every entry is equally trustworthy.

Proposed maturity statuses:

| Status | Meaning |
|---|---|
| CONCEPT | A proposed operation or module boundary; no complete contract |
| SPECIFIED | Identity, interfaces and contract are sufficiently defined |
| CONTRACT-CHECKED | Internal contract consistency and interface compatibility reviewed |
| MODEL-ANALYSED | Relevant behaviour analysed under an explicit physical model |
| MODEL-TESTED | Implementation/model tested over declared cases |
| PHYSICALLY-CHARACTERISED | Physical response and limits supported by appropriate measurements |
| OPERATIONALLY-QUALIFIED | Intended operating envelope and recovery behaviour validated |
| DEPRECATED | Superseded or no longer recommended; history retained |
| WITHDRAWN | Disallowed for new use due to a recorded defect or risk; historical records retained |

These statuses are a proposal. They should not be treated as a universal linear ladder in which every module must pass identical tests. Some modules may be logical-only; others may interact with physical systems.

A module can be specified but not physically validated. It can be model-analysed but lack actual execution evidence. The status must make this visible.

### 14.1 Evidence is claim-specific

Evidence should be attached to the claim it supports:
- parser evidence supports language interpretation;
- contract checks support logical consistency;
- model proofs support conditional mathematical claims;
- simulation supports tested model behaviour;
- measurements support physical characterisation;
- operational trials support an operating envelope.

A single "tested" badge must not conceal these distinctions.

## 15. Construction evidence boundary

This report does not recover Construction dataflow.

The known Construction stage sequence remains:
1. reference;
2. spatial-role/vector;
3. Construction Feet;
4. couplings;
5. quantity;
6. control;
7. release.

The six adjacent PRECEDES edges establish a sequence relation only. They do not establish:
- producer/consumer dataflow;
- interface types;
- required inputs or outputs;
- data dependencies;
- optionality or cardinality;
- physical feasibility;
- module boundaries;
- runtime protocol.

The Construction interface architecture described here is a future design target. It must be populated only when source evidence or an explicit owner-approved design supplies the missing semantics.

Likewise, the Formal Arcana AST, Incantation contracts, Construction representation and spoken performance remain distinct layers. A module library must not silently merge them.

## 16. Abstract example: a temperature-maintenance module family

This example illustrates interface design only. It does not validate the candidate temperature expression or define a mana–thermal coupling.

A future family might contain:

### 16.1 Target qualification module

**Required interfaces**
- target reference;
- target-resolution service;
- measurement/observation service;
- target qualification policy.

**Provided interface**
- qualified target handle;
- qualification evidence;
- validity conditions and expiry triggers.

**Effects**
- observation and possible measurement back-action, as defined by the measurement mechanism.

**Failure**
- ambiguous or stale target resolution returns UNKNOWN/UNQUALIFIED, not a guessed identity.

### 16.2 Baseline measurement module

**Required interfaces**
- qualified target handle;
- measurement channel;
- calibration release;
- time/frame reference.

**Provided interface**
- measured target property;
- uncertainty and validity metadata;
- measurement provenance.

**Contract**
- distinguishes measurement from requested value and model estimate.

### 16.3 Drive module

**Required interfaces**
- qualified target;
- desired target-state region;
- source/resource provider;
- control interface;
- physical-model release.

**Provided interface**
- drive-completion event;
- achieved/estimated target state;
- residual-state and resource report.

**Contract**
- must not claim that the target entered the acceptance region unless its evidence supports that claim.

### 16.4 Maintenance module

**Required interfaces**
- target already in an admissible state;
- control/source interfaces;
- feedback/measurement interface;
- disturbance/model assumptions.

**Provided interface**
- maintenance execution status;
- time-indexed achieved/estimated profile;
- termination and residual-state record.

**Contract**
- temporal postconditions require adequate observation coverage over the full interval.

### 16.5 Verification module

**Required interfaces**
- target reference;
- postcondition definition;
- evidence sources;
- calibration and uncertainty model.

**Provided interface**
- SATISFIED, VIOLATED, UNKNOWN or another contract verdict;
- supporting evidence and limitations.

The composition must prove that:
- qualification output establishes baseline-measurement input;
- baseline evidence establishes the drive module's preconditions;
- drive output establishes the maintenance module's preconditions;
- maintenance evidence is adequate for the verification module;
- all shared resource, target and physical-effect obligations compose.

The modules are not validated merely because this decomposition is sensible.

## 17. Validation programme

No numerical mana simulation is authorised. When the relevant models and interfaces are sufficiently specified, test:

1. **Identity integrity:** identifiers are stable and releases immutable.
2. **Interface completeness:** every provided/required interface is declared.
3. **Type safety:** values, dimensions, frames, cardinalities and validity metadata are compatible.
4. **Semantic compatibility:** same-shaped values do not silently carry different meanings.
5. **Contract compatibility:** producer guarantees establish consumer preconditions.
6. **Effect completeness:** target, source, field, environment and measurement side effects are declared.
7. **Resource compatibility:** shared demands are not double allocated.
8. **Protocol conformance:** lifecycle events and permitted orderings are respected.
9. **Substitution tests:** replacement modules preserve the caller's required obligations.
10. **Adapter validation:** conversions preserve or expose information loss and physical cost.
11. **Version impact analysis:** changes identify affected dependants and spell instances.
12. **Dependency reproducibility:** a historical cast resolves to its exact dependency set.
13. **Evidence traceability:** each maturity claim points to evidence of the appropriate kind.
14. **Construction boundary audit:** no unproven stage dependency or interface is inferred from ordering alone.
15. **Failure compatibility:** module failures and residual states fit the parent recovery contract.

## 18. Gate audit

| Gate | WP-B4.22 contribution | Status |
|---|---|---|
| G1 — Field ontology | Interfaces do not depend on a selected field representation | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Typed frame/time interfaces identified; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Protocol timing must respect propagation; exact bound remains unresolved | OPEN |
| G5 — Constitutive law | Physical module guarantees remain conditional on a selected model | OPEN |
| G6 — Matter coupling | Physical effects and target interfaces require explicit coupling; none selected | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Effect/resource interfaces require global exchange accounting; partition unresolved | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Dimensional typing required in principle; mana units remain undefined | OPEN |
| G9 — Numerical purpose | Validation programme defined; no mana simulation authorised | OPEN |

No gate is closed.

## 19. Conclusions

1. A reusable module is a bounded operation with stable identity, provided/required interfaces, typed values, contract, effect/resource declarations, lifecycle and evidence.
2. Modules, macros, Construction Feet, Arcana expressions and spell instances are distinct concepts.
3. Interfaces describe externally visible services and obligations, not hidden implementation details.
4. Required interfaces are as important as provided interfaces.
5. Type compatibility must include semantic meaning, dimensions, frames, validity and provenance—not just matching data shapes.
6. Target references require explicit resolution, discrimination, qualification and validity semantics.
7. Effects and resource obligations must be declared, including residual states and measurement back-action where relevant.
8. Protocol interfaces must define lifecycle ordering, events, termination and failure behaviour.
9. Structural interface matching is not proof of semantic, contract, physical, resource, temporal or authority compatibility.
10. Safe substitution requires preserving caller-visible guarantees, assumptions, effects, resources and recovery behaviour.
11. Adapters are modules with their own contracts; they are not free or automatically lossless.
12. Versioning must cover independent Arcana, contract, Construction, implementation, physical-model, calibration, dependency and evidence axes.
13. Historical cast records should pin exact immutable releases.
14. Module maturity must distinguish specification, contract checking, model analysis, physical characterisation and operational qualification.
15. Existing Construction stage ordering does not establish dataflow or interface semantics.
16. No Arcana syntax, Construction interface, module signature, physical law, mana unit, canon change or numerical mana simulation is selected.

## 20. Recommended next stage — WP-B4.23

Proceed to **Spell Library Governance, Dependency Resolution, Capability Boundaries and Safe Deployment**.

The next stage should investigate:
- how modules are discovered and selected;
- dependency resolution and version constraints;
- trust, provenance and permission policies;
- capability-based access to source, target and control interfaces;
- isolation and conflict handling;
- library approval, deprecation and withdrawal;
- safe rollout and rollback of logical definitions;
- how physical side effects limit dynamic substitution;
- how to prevent a spell from acquiring authority merely because a module is present in a library.

This will complete the architecture around reusable modules before any executable spell engine is considered.

## 21. Canon and simulation boundary

**No canon changes are made.** No Arcana grammar, module signature, Construction port, interface cardinality, type system, module library, versioning convention, permission law, physical field model or new capability is selected.

**No numerical mana simulation is authorised.** This report defines architectural requirements and future validation work only. Numerical work remains gated on the physical model, constitutive and coupling laws, units, source/target interfaces, initial/boundary conditions, measurement channels and an approved numerical purpose.

## 22. Method references

These sources support interface, versioning and configuration-management methodology. They do not establish that fictional mana behaves like software.

1. Object Management Group, *OMG Unified Modeling Language (OMG UML), Version 2.5.1* (December 2017), official specification landing page and normative PDF: https://www.omg.org/spec/UML/2.5.1. In particular, interface contracts, provided/required interfaces, ports and replaceable components. The official OMG landing page identifies the normative specification and machine-readable metamodel. 
2. NASA, *Systems Engineering Handbook*, NASA/SP-2016-6105 Rev. 2 (2016), §6.3 Interface Management and §6.5 Configuration Management: https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf. Covers interface identification, interface-control documentation, change management, integration compatibility and configuration baselines.
3. Tom Preston-Werner, *Semantic Versioning 2.0.0*: https://semver.org/. Defines public-API-based major/minor/patch compatibility signalling. Used here as a candidate convention, not a complete physical-module versioning scheme.
4. NASA, *Systems Engineering Handbook*, §6.5 Configuration Management (same handbook as [2]). Configuration identification, change control, status accounting and verification preserve known product configurations and historical traceability.

The transfer is methodological: explicit interfaces and configuration identity help make modular systems inspectable and maintainable. They do not prescribe the Arcana language, the Construction representation or the mana field equations.
