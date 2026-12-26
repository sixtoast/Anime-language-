# WP-B4.20 — Casting Execution Semantics, State Machines, Lifecycle Contracts and Spell Verification

**Status:** Provisional analytical and execution-architecture research; no canon change.  
**Workstream:** Foundational mana physics, spell execution semantics and verification architecture.  
**Predecessors:** WP-B4.12–B4.19, especially control architecture, target response, resource budgets, failure/recovery, observability, practitioner skill, composition and concurrency.

## 1. Purpose and central result

WP-B4.20 consolidates the preceding casting research into a rigorous account of what it would mean for a spell to move from a description to an attempted physical operation, and from an attempted operation to a verified result.

The central result is:

**A spell being syntactically valid, structurally complete, physically feasible, operationally safe, successfully executed and outcome-verified are separate claims.**

A spell execution architecture must not collapse these claims into one Boolean called "valid" or "cast".

This report proposes:
- distinct validation and assurance layers;
- a lifecycle model for a spell request and its execution;
- state-machine semantics with explicit transitions, guards, events and invariants;
- resource reservation and pre-activation revalidation;
- runtime monitoring, termination and recovery contracts;
- postcondition verification with explicit uncertainty and unknown outcomes;
- traceability from an intended effect to evidence that supports the result;
- a careful boundary between Arcana, Incantation contracts, Mana Construction and physical field evolution.

It does not implement a parser, choose an execution engine, invent Construction interfaces, select a mana field model, add canon or authorise numerical mana simulation.

## 2. Evidence status and inherited project constraints

### 2.1 Current research baseline

The preceding WP-B4 reports establish the following analytical constraints:

- Source generation, profile configuration, propagation, target interaction and feedback are distinct roles (WP-B4.12).
- Target response depends on target state and environment; it can be nonlinear and can exhibit cross-talk (WP-B4.13).
- Mana, target, source/control and environment exchange energy and momentum reciprocally (WP-B4.14).
- Total energy, peak power, impulse/torque, control precision, sustainment, recovery and concurrency are separate resource dimensions (WP-B4.15).
- Fault, error, failure, hazard, degradation, safe state and recovery are distinct (WP-B4.16).
- Physical state, measurement, estimate and decision are separate; observability and diagnosability are conditional (WP-B4.17).
- Practice can internalise procedures without deleting their physical requirements (WP-B4.18).
- Logical composition, construction order, control scheduling and physical evolution are separate (WP-B4.19).

### 2.2 Arcana evidence boundary

The project distinguishes:
1. Formal Arcana expressions.
2. Incantation contracts.
3. Mana Construction.
4. Spoken syntax and performance.

The recovered Construction-stage record contains six adjacent PRECEDES relationships, but does not establish data dependencies, input/output interfaces, mandatory cardinality, execution semantics, concurrency or physical feasibility.

The existing parser work also establishes separate linguistic, Construction and physical/casting readiness questions. A parser's acceptance of an expression does not prove that the Construction is complete, well-typed, physically realisable or safe.

WP-B4.20 preserves these boundaries. It does not:
- assign new semantics to Arcana tokens;
- infer stage interfaces from PRECEDES edges;
- define a Construction compiler or runtime;
- treat an AST as a physical field configuration;
- equate spoken order with execution order;
- promote proposed module contracts into canonical Incantation syntax.

### 2.3 Methodological evidence

Systems engineering distinguishes **verification** (evidence that requirements are met) from **validation** (evidence that the system fulfils its intended purpose in the intended environment). NASA also emphasises bidirectional traceability between expectations, requirements, system elements and verification work products. These are useful assurance principles for spell design, not claims that magic is software. [1][2]

State-machine specifications provide a formal vocabulary for states, events, guards, transitions and invariants. UML's run-to-completion event-processing model processes events at stable state configurations; it does not mean that physical activities or other orthogonal regions cannot be concurrent, nor does it mean an implementation thread cannot be pre-empted. [3]

Formal-methods research emphasises that semi-formal diagrams alone are not necessarily mathematically precise specifications. The semantics and properties to be verified must be made explicit. [4]

## 3. The seven claims that must remain separate

A future casting system should report at least these distinct assurance claims.

### 3.1 Linguistic / syntactic validity

The expression can be tokenised and parsed according to a specified language version and grammar.

This says nothing yet about whether its terms have valid types, whether the requested spell is meaningful, or whether it can be performed.

### 3.2 Semantic validity

The expression has a coherent interpretation under the applicable language and Incantation contract rules.

Questions include:
- Are the referenced concepts defined?
- Are the argument roles and types compatible?
- Are constraints internally consistent?
- Are required conditions and outcomes stated?
- Are ambiguous or unresolved meanings rejected or explicitly marked?

A syntactically valid expression may be semantically invalid.

### 3.3 Construction completeness

The interpreted request has a complete and well-formed Construction representation under a known Construction specification.

This requires actual interface and data-dependency definitions. It cannot be inferred merely because a sequence of Construction stages has been named.

### 3.4 Physical feasibility

A specified physical model indicates that the requested operation is achievable under the declared source, control, target and environmental conditions.

Feasibility requires:
- a selected physical model;
- defined source and target coupling;
- adequate resource capacity;
- compatible boundary and initial conditions;
- acceptable stability and propagation properties;
- no known violated physical constraint.

An unknown physical law is not evidence of feasibility. Conversely, an unmodelled possibility is not automatically impossible.

### 3.5 Operational readiness and safety

The current operating state permits the attempt to begin under its declared policy.

A spell can be physically feasible in principle but not ready now because:
- source capacity is insufficient or unavailable;
- a target is not in the required state;
- the environment has changed;
- a necessary control/measurement channel is unavailable;
- a resource is already reserved;
- a safety condition or authority requirement is not met.

### 3.6 Execution outcome

The operation may complete, fail, abort, degrade or remain unresolved. Execution status is not inferred from the initial validity checks.

### 3.7 Outcome verification and task validation

Evidence must support the declared postconditions. A spell can complete its control procedure without producing the requested physical result.

Verification asks whether the defined conditions were met. Validation asks whether the result actually served the intended purpose in the relevant context. The distinction follows the systems-engineering treatment in NASA's Systems Engineering Handbook. [1]

## 4. Layered readiness model

A proposed readiness record is:

| Layer | Question | Possible result |
|---|---|---|
| L — Language | Can this version of Arcana parse and interpret the expression? | PASS / FAIL / UNKNOWN |
| S — Semantics | Is the interpreted request coherent and contract-valid? | PASS / FAIL / UNKNOWN |
| C — Construction | Is a complete, typed Construction available? | PASS / FAIL / UNKNOWN |
| P — Physics | Is the requested effect supported by the selected physical model? | FEASIBLE / INFEASIBLE / UNKNOWN |
| O — Operations | Are resources, target, environment and controls ready now? | READY / BLOCKED / UNKNOWN |
| X — Execution | What happened during the attempt? | COMPLETED / FAILED / ABORTED / DEGRADED / INCOMPLETE |
| V — Verification | What evidence supports the postconditions? | VERIFIED / NOT MET / UNKNOWN / PARTIAL |

The labels are proposed research vocabulary. They do not replace the project's existing Gate L, Gate C and Gate P parser/readiness audit; rather, they expand the bridge from those gates into execution and evidence.

A result of UNKNOWN must not be silently converted to PASS. Whether UNKNOWN blocks an attempt depends on the declared risk policy and the specific obligation. For a safety-critical invariant, UNKNOWN should normally block activation or trigger a conservative mode. For a non-critical descriptive property, UNKNOWN may instead be recorded as an explicit limitation.

A single summary status may be presented to the user, but the underlying layer results must remain inspectable.

## 5. Spell request, operation plan and physical process

Three objects should be kept distinct.

### 5.1 Spell request

The request states what effect is intended and the conditions or constraints the caster declares.

It may originate from a formal Arcana expression or another authorised interface. It is not itself a physical operation.

### 5.2 Operation plan

The plan is a proposed, typed and dependency-aware account of the operations needed to attempt the request.

It may include:
- target references;
- preconditions;
- Construction elements;
- operation dependencies;
- source/control requirements;
- resource claims;
- timing and synchronisation;
- monitoring and termination plans;
- postconditions and verification obligations.

The plan must be traceable to the request. It is not proof that the physical operation will work.

### 5.3 Physical process

The physical process consists of the actual mana-field evolution, source activity, propagation, target interaction, backreaction and environmental response.

The plan may request a profile; the physical system produces an achieved profile. The difference remains measurable only to the extent that suitable observables and measurement channels exist (WP-B4.12 and WP-B4.17).

The plan is not the field, and the field is not the spell's linguistic description.

## 6. Proposed lifecycle architecture

A spell lifecycle should be modelled as a hierarchy rather than one enormous flat state machine.

### 6.1 Request/preparation lifecycle

Candidate states:

1. **Draft** — request is being assembled.
2. **Parsed** — a language-version-specific parse exists.
3. **Semantically checked** — interpretation and contract checks have run.
4. **Construction pending** — required Construction representation is missing or unresolved.
5. **Construction ready** — required Construction representation has been validated.
6. **Physically assessed** — physical feasibility has been evaluated against an identified model.
7. **Operational preflight** — current target, source, environment and control conditions are checked.
8. **Ready for reservation** — required checks pass, with no unresolved blocking condition.
9. **Rejected / blocked** — one or more required checks fail or remain unknown under the applicable policy.

These are lifecycle labels for the request/plan, not canonical spell states.

### 6.2 Execution lifecycle

Candidate states:

1. **Unreserved** — no operational resources are held.
2. **Reserved** — required resources are held under a declared reservation contract.
3. **Armed** — final activation conditions have been rechecked.
4. **Active** — the physical operation is being initiated or controlled.
5. **Effect pending** — command issuance may have ended, but propagation or target response is still evolving.
6. **Settling** — the operation is no longer actively driven, but a defined physical settling condition is being awaited.
7. **Verifying** — postconditions are being evaluated against evidence.
8. **Completed** — the required completion criteria are satisfied.
9. **Degraded** — some declared outcome is achieved but one or more obligations are unmet.
10. **Aborted** — deliberate termination was requested and its termination contract completed.
11. **Failed** — an execution fault prevented the declared completion path.
12. **Unknown / unresolved** — available evidence cannot establish which outcome occurred.
13. **Recovery required** — a residual or unsafe state needs further handling.

These states are not all mutually exclusive in the physical world. For example, an operation controller can be in a verification phase while a target continues a slow physical relaxation. The implementation may therefore need separate state dimensions for controller lifecycle, field/effect lifecycle and evidence lifecycle.

### 6.3 Why hierarchical and orthogonal state is preferable

A flat state machine combining every possible request, resource, field, target, controller and verification state would create a combinatorial explosion.

A more manageable architecture has:
- a request/plan state machine;
- an execution-controller state machine;
- one or more operation/module state machines;
- a physical-effect status model;
- a verification/evidence status model;
- a recovery manager.

These models communicate through explicit events and contracts. Their independence is architectural, not an assertion that the underlying physics is uncoupled.

## 7. State transitions, events, guards and actions

Every transition should specify four things.

1. **Trigger/event:** what occurrence requests or enables the transition.
2. **Guard:** what conditions must be true at the moment the transition is considered.
3. **Action:** what the controller does as part of the transition.
4. **Postcondition:** what must be true after the transition completes.

For example:

| Transition | Trigger | Guard | Required result |
|---|---|---|---|
| Parsed → Semantically checked | parse completed | grammar/version identified | semantic checks initiated |
| Construction pending → Construction ready | Construction supplied | required interfaces and types validated | complete Construction record exists |
| Preflight → Ready for reservation | checks completed | all blocking readiness conditions pass | readiness evidence recorded |
| Reserved → Armed | reservation confirmed | reservation valid; preconditions rechecked | activation permission granted |
| Armed → Active | activation event | guards still hold; authority valid | execution begins |
| Active → Effect pending | control phase ends | defined control-completion condition met | residual physical effect tracked |
| Effect pending → Verifying | settling/measurement event | required evidence available or timeout policy invoked | verification begins |
| Verifying → Completed | verification result | all required postconditions supported | completion recorded |
| Any eligible active state → Terminating | abort/fault/safety event | transition policy selected | termination procedure begins |

The table is illustrative. No specific transition is a canon rule.

### 7.1 Guards must be evaluated against current conditions

A preflight check can become stale.

For example, a target may move after it is checked, a shared resource may be claimed by another operation, or a boundary condition may change before activation.

This is a version of the time-of-check/time-of-use problem in computing and control systems.

Therefore:
- checks should record the state snapshot and its timestamp/version;
- critical conditions should be rechecked immediately before activation;
- reservations should have validity conditions or expiry;
- any relevant change should invalidate the readiness decision;
- the system should return to preflight rather than activate on stale evidence.

### 7.2 Run-to-completion is not a physical freeze

State-machine event processing may be specified so that one event is processed to a stable controller state before another event is dispatched. That helps avoid inconsistent controller transitions.

It does not mean:
- the physical field stops evolving;
- the target is frozen;
- other independent state machines cannot run;
- the controller cannot be pre-empted by its execution environment;
- a spell's active physical process is atomic.

The OMG UML 2.5.1 specification distinguishes event-processing run-to-completion from thread pre-emption and describes orthogonal regions. This is a useful implementation analogy, not a selected Arcana runtime. [3]

## 8. Resource reservation and activation

Resource feasibility must be checked at the time of execution, not only when a plan is first created.

### 8.1 Resource claim

A plan should declare the resources it expects to require, such as:
- source energy or capacity;
- peak power;
- impulse/torque capacity;
- control bandwidth;
- measurement/feedback channels;
- exclusive interfaces;
- target access or authority;
- concurrent operation capacity.

The actual resource categories and capacities remain model-dependent.

### 8.2 Reservation

A reservation records that a resource has been committed or protected for an operation.

A reservation contract should state:
- resource identity and amount or symbolic demand;
- ownership/claimant;
- start and expiry/validity;
- whether the claim is exclusive, shareable or pre-emptible;
- release conditions;
- behaviour if the operation never activates;
- behaviour if the operation fails during activation.

A reservation is not energy expenditure. It is an allocation/availability claim. Actual energy transfer and momentum exchange must still be physically accounted for.

### 8.3 Atomicity is not assumed

In software, a multi-resource reservation may be implemented transactionally. In the fictional physical system, the actual reservation mechanism is unknown.

The safe design principle is simply that activation must not proceed on a partially satisfied set of required resource claims unless the operation explicitly supports partial/degraded execution.

### 8.4 Activation barrier

Immediately before activation:
- verify reservation validity;
- re-evaluate critical preconditions;
- verify target/environment state freshness;
- confirm that the plan version is the one approved;
- check safety invariants;
- verify that authority remains valid.

If any blocking guard fails or becomes unknown, activation is withheld and the plan returns to a safe preparation/preflight state.

## 9. Safety invariants and liveness properties

A robust execution specification needs both.

### 9.1 Safety invariant

A safety invariant states something that must never happen.

Candidate invariant classes:
- do not activate without required authority;
- do not activate if a mandatory resource claim is unsatisfied;
- do not execute an operation whose required Construction is incomplete;
- do not continue a control path after a required safety guard is known to be violated;
- do not release a resource while a dependent operation still requires it;
- do not report VERIFIED without supporting evidence;
- do not erase or ignore residual physical energy, momentum or target state.

These are proposed invariant classes. Exact conditions depend on the spell and physical model.

### 9.2 Liveness property

A liveness property states that something desirable eventually happens.

Candidate properties:
- every accepted request eventually reaches a terminal outcome or an explicit unresolved state;
- every reservation is eventually consumed, released or escalated for recovery;
- every active operation has a defined completion, termination or fault-handling path;
- every detected blocking fault eventually triggers an appropriate response;
- every operation that enters recovery has an explicit recovery owner and exit condition.

A system can be safe but useless if it waits forever. Conversely, a system can always make progress by violating safety. Both classes must be checked.

### 9.3 No universal timeout

Timeouts may be useful for bounded operations, but a single global timeout is not appropriate for every spell. A sustained field, delayed target response and instantaneous control transition have different temporal contracts.

Timeouts should be operation-specific and derived from declared physical or operational requirements once those are known.

## 10. Verification layers and evidence

Verification must be planned before activation. A spell should not invent its success criterion after observing the outcome.

### 10.1 Static verification

Before attempting the spell:
- grammar and version checks;
- semantic and type checks;
- reference resolution;
- Construction completeness;
- dependency/schedule validity;
- resource-contract consistency;
- proof that required safety and termination paths are specified.

Static verification can identify structural problems. It cannot prove a changing physical environment will remain suitable.

### 10.2 Preflight verification

Immediately before activation:
- source availability;
- target identity/reference validity, to the extent physically established;
- target and environmental conditions;
- reservation validity;
- measurement/control channel availability;
- current safety guards.

### 10.3 Runtime monitoring

During execution:
- track available observable state variables;
- compare measured/estimated behaviour against declared envelopes;
- monitor uncertainty and stale measurements;
- detect faults and deviations;
- trigger hold, controlled termination, degraded operation or recovery according to the operation contract.

A monitor cannot verify a variable that has no available measurement or defensible inference channel. WP-B4.17 remains binding.

### 10.4 Postcondition verification

After execution:
- evaluate each required postcondition;
- identify the evidence source and time window;
- record uncertainty and measurement coverage;
- distinguish target outcome from controller completion;
- record residual field/target/environment state;
- preserve failures and partial outcomes rather than overwriting them as success.

### 10.5 Verification versus validation

Verification asks: did the operation satisfy the declared specification?

Validation asks: did that result accomplish the intended purpose in the intended circumstances?

A spell might satisfy its literal specification but fail its actual purpose because the specification was incomplete or the target/context was misunderstood. NASA's distinction between requirements compliance and intended-purpose performance provides the methodological basis for keeping these separate. [1]

## 11. Outcome semantics: success is not one bit

A future result record should distinguish at least:

- **COMPLETED:** execution lifecycle reached its declared completion condition.
- **VERIFIED:** evidence supports every required postcondition.
- **PARTIAL:** some but not all postconditions are supported.
- **DEGRADED:** a declared fallback or reduced outcome occurred.
- **FAILED:** an execution or physical requirement failed.
- **ABORTED:** deliberate termination completed according to contract.
- **UNKNOWN:** evidence is insufficient to classify the physical outcome.
- **RECOVERY_REQUIRED:** a residual state or hazard still requires handling.

COMPLETED and VERIFIED are not synonyms. An operation can complete control execution but fail outcome verification.

Likewise, UNKNOWN is not the same as FAILED. If a sensor is unavailable, the target may have reached the requested state, but the system cannot responsibly claim that it did.

A user-facing interface may simplify these statuses, but the internal record must retain the distinction.

## 12. Traceability and provenance

Each significant claim should be traceable in both directions.

For a spell, a traceability chain might be:

\[
\text{intent}
\rightarrow
\text{formal request}
\rightarrow
\text{semantic contract}
\rightarrow
\text{Construction}
\rightarrow
\text{physical requirements}
\rightarrow
\text{execution plan}
\rightarrow
\text{measurements}
\rightarrow
\text{postconditions}.
\]

Every arrow requires an explicit mapping or contract. It must not be assumed merely because the artefacts appear in that order.

A record should retain:
- language/version;
- expression and parse identity;
- semantic interpretation version;
- Construction version;
- physical model/version;
- target/environment assumptions;
- plan and module versions;
- reservation record;
- event/transition log;
- measurement provenance and uncertainty;
- verification result;
- deviations, overrides and recovery actions.

NASA's requirements-management guidance recommends bidirectional traceability between expectations, requirements, system components and verification work products. This is a suitable documentation discipline for the spell architecture. [2]

## 13. Example: a temperature-maintenance request

The existing project has a provisional temperature-control reference case, but its complete Arcana semantics and physical mapping are not all canonically resolved. This example therefore uses abstract labels and does not claim a validated incantation.

Suppose a request intends to bring a target to a desired temperature and maintain it within a stated bound for a period.

A robust lifecycle would require:

1. Parse the request under a declared language version.
2. Resolve the target reference and temperature property.
3. Verify that the requested bounds and duration are semantically well-formed.
4. Confirm that the Construction is complete under a recovered interface contract.
5. Assess whether the selected thermal coupling model can achieve the request.
6. Identify the relevant source/sink, target and environmental conditions.
7. Check the target's initial state and measurement coverage.
8. Reserve required source/control/measurement resources.
9. Recheck critical preconditions and activate.
10. Monitor the approach to the target condition.
11. Verify the target has entered the acceptance region.
12. Transfer to a maintenance operation only if the hand-off contract is satisfied.
13. Continue monitoring the required temporal and spatial coverage.
14. Terminate or recover if the bound is violated or monitoring becomes inadequate.
15. Verify the final interval and record any unknown or partial evidence.

This shows why "the spell was cast" is not enough. The system must know what was requested, what physical operation was attempted, whether the target reached the condition, whether it remained there, and what evidence supports that claim.

No new thermal mechanism, token meaning, numerical tolerance, or Construction interface is introduced here.

## 14. Akira, NULL Affinity, Logos and Witness

### 14.1 Akira

The lifecycle model gives Akira's explicit-construction path meaningful consequences.

Early on, he may need to consciously prepare more of the request, inspect the operation plan, resolve missing Construction details and supervise activation. As he gains skill (WP-B4.18), familiar checks and procedures may become internalised.

That does not mean he bypasses validation. It means he can perform known preparation and control routines more fluently.

His NULL Affinity remains a separate access/compatibility question. This report does not redefine it or grant it an execution privilege.

### 14.2 Logos

Logos may assist with:
- parsing or organising information it can access;
- checking declared contracts;
- tracking state-machine status;
- comparing resource claims;
- monitoring available measurements;
- identifying invalid transitions;
- maintaining traceability and event history.

But Logos cannot certify an unobservable physical state, conjure missing measurements, make an infeasible operation feasible, or convert an unresolved physical law into a known one merely by calculation.

Logos-assisted execution remains distinct from Akira's independent skill.

### 14.3 Witness

Witness remains extraordinary and separate. Its information flood does not remove the need to define the execution contract, and this report does not use Witness to make every spell perfectly observable.

## 15. Validation and formal-analysis programme

No numerical mana simulation is authorised. Once the physical model and interfaces are defined, the execution architecture should be tested using:

1. **State-transition coverage:** every permitted transition and guard outcome is exercised.
2. **Invalid-transition rejection:** forbidden state changes are rejected.
3. **Invariant checking:** safety properties hold across all reachable model states.
4. **Liveness checking:** no required lifecycle can remain indefinitely unresolved without an explicit policy.
5. **Resource-reservation testing:** partial reservation, expiry, contention, release and recovery are covered.
6. **Stale-preflight testing:** changes between preflight and activation invalidate readiness.
7. **Interruption testing:** abort/fault/pre-emption at each meaningful lifecycle state.
8. **Concurrent-operation testing:** shared resources and orthogonal controllers do not violate invariants.
9. **Observability testing:** missing, delayed, biased or uncertain measurements produce honest UNKNOWN/DEGRADED outcomes.
10. **Postcondition testing:** controller completion is not mistaken for physical success.
11. **Traceability audit:** each required postcondition maps to evidence and each measurement maps back to a declared requirement.
12. **Version compatibility:** expression, Construction, physical model and execution plan versions are mutually compatible.

Formal state-machine or model-checking tools may later help establish reachability, invariant preservation and deadlock properties. A diagram alone is not a proof; the model's semantics, assumptions and properties must be explicit. [4]

## 16. Gate audit

| Gate | WP-B4.20 contribution | Status |
|---|---|---|
| G1 — Field ontology | Execution lifecycle does not select field representation | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Separates controller state from physical evolution; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Lifecycle timing does not alter propagation bound | OPEN |
| G5 — Constitutive law | Physical feasibility remains conditional on selected law | OPEN |
| G6 — Matter coupling | Preflight and postconditions require known coupling/target model | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Termination and residual-state records preserve momentum accounting | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No new units or resource quantities selected | OPEN |
| G9 — Numerical purpose | Verification programme defined; no mana simulation authorised | OPEN |

No gate is closed.

## 17. Conclusions

1. A spell's syntactic validity, semantic validity, Construction completeness, physical feasibility, operational readiness, execution outcome and verification are separate claims.
2. A parser accepting an expression does not prove that the spell can be executed.
3. The request, operation plan and physical process are distinct objects.
4. A hierarchical lifecycle is preferable to one enormous flat state machine.
5. State transitions require explicit events, guards, actions and postconditions.
6. Preflight checks can become stale; critical guards must be revalidated before activation.
7. Resource reservation is an allocation contract, not energy expenditure.
8. Safety invariants and liveness properties must both be specified.
9. Runtime monitoring is limited by actual observability and measurement uncertainty.
10. Controller completion does not prove physical success.
11. VERIFIED, PARTIAL, DEGRADED, FAILED, ABORTED, UNKNOWN and RECOVERY_REQUIRED must remain distinguishable.
12. Verification and validation answer different questions.
13. Bidirectional traceability should connect intent, formal request, Construction, physical requirements, execution and evidence.
14. Akira's skill, Logos assistance and Witness remain distinct.
15. No execution engine, state-machine semantics, Arcana syntax, Construction interface, physical law, canon change or numerical simulation is selected.

## 18. Recommended next stage — WP-B4.21

Proceed to **Spell Contracts, Preconditions, Postconditions, Invariants and Compositional Proof Obligations**.

WP-B4.20 has established the lifecycle. The next stage should define the contracts that make each lifecycle transition legitimate:
- how preconditions are represented;
- how postconditions are expressed and verified;
- which invariants must remain true during execution;
- how module contracts compose;
- how a downstream operation may rely on an upstream result;
- how uncertainty and incomplete evidence affect contract satisfaction;
- how physical conservation, resource and safety obligations become proof obligations;
- how to distinguish a proof about the abstract plan from evidence about the actual physical outcome.

This will create the formal contract layer between spell plans and execution, while preserving the unresolved physical and linguistic interfaces.

## 19. Canon and simulation boundary

**No canon changes are made.** No state-machine implementation, execution engine, Arcana syntax, Construction interface, resource reservation mechanism, universal timeout, sensor ability, success rule or Logos capability is selected.

**No numerical mana simulation is authorised.** This report defines execution semantics and assurance obligations only. Numerical work remains gated on the physical model, source and target couplings, units, measurement channels and an approved test purpose.

## 20. Method references

These references support the formal systems-engineering and state-machine methodology. They do not establish that fictional mana behaves like software.

1. NASA, *Systems Engineering Handbook*, §2.4, “Distinctions between Product Verification and Product Validation”: https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/ — distinguishes requirements compliance from intended-purpose performance in the operating environment.
2. NASA, *Systems Engineering Handbook*, §6.2, “Requirements Management”: https://www.nasa.gov/reference/6-2-requirements-management/ — bidirectional traceability, requirement baselines, change control and links to verification/validation.
3. Object Management Group, *OMG Unified Modeling Language (OMG UML), Version 2.5.1*, §14.2.3.9.1 and related state-machine semantics, December 2017: https://www.omg.org/spec/UML/2.5.1/PDF — events, guards, transitions, run-to-completion, orthogonal regions and the distinction between controller event processing and thread pre-emption.
4. M. H. ter Beek, “Models for formal methods and tools: the case of railway systems”, *Software and Systems Modeling* 24, 1935–1954 (2025), DOI: https://doi.org/10.1007/s10270-025-01276-3 — precise semantics, formal models and verification in safety-critical systems; notes the gap between semi-formal diagrams and mathematically precise specifications.

The transfer is methodological. The report borrows assurance, state-machine and traceability techniques; it does not turn magic into software or settle the underlying physical theory.
