# WP-B4.21 — Spell Contracts, Preconditions, Postconditions, Invariants and Compositional Proof Obligations

**Status:** Provisional analytical framework; no canon change.  
**Workstream:** Foundational mana physics, spell architecture, execution assurance and formal composition.  
**Predecessors:** WP-B4.12–B4.20, especially target response, resource budgets, failure/recovery, observability, modular composition, execution lifecycle and verification.

## 1. Purpose and central result

WP-B4.20 established that a spell request, operation plan, physical process, controller lifecycle and verification result must remain distinct. WP-B4.21 defines the contracts that connect them.

The central result is:

**A spell contract is a conditional statement about what an operation may assume, what it promises to do, what must remain true while it operates, and what evidence is required to claim that it succeeded.**

A contract is not the spell itself, not its Arcana syntax, not a physical law and not proof that the world satisfies its assumptions.

This report develops:
- preconditions, postconditions and invariants;
- environmental assumptions and operation guarantees;
- contract satisfaction, refinement and compatibility;
- sequential and parallel composition obligations;
- resource, conservation, target, authority and termination obligations;
- uncertainty-aware verification;
- the distinction between proof of a model and evidence about the physical world;
- a contract template for future spells and reusable modules;
- an abstract example of a temperature-maintenance operation.

The framework is deliberately representation-agnostic. It does not select a Construction interface, Arcana syntax, physical field model, mana unit, resource law, numerical threshold, spell engine or canon rule.

## 2. Evidence and methodological foundations

### 2.1 Hoare logic: precondition, operation, postcondition

C. A. R. Hoare's axiomatic treatment of programming introduced a way to reason about a command through assertions before and after it. The familiar notation is:

\[
\{P\}\ C\ \{Q\}
\]

where \(P\) is a precondition, \(C\) is an operation and \(Q\) is a postcondition. Informally: if \(P\) holds before \(C\), then if \(C\) terminates according to the specified semantics, \(Q\) holds afterwards. The original framework is a foundation for deductive reasoning about program properties, not a claim about magical physics. [1]

A crucial distinction follows:
- **partial correctness:** if the operation terminates, the postcondition holds;
- **total correctness:** the postcondition holds and termination is also established.

For spell operations, completion cannot simply be presumed. WP-B4.16–B4.20 already require explicit failure, interruption, degradation, termination and recovery paths. A spell contract must therefore state whether it guarantees an outcome only if completion occurs, or also guarantees a bounded/defined terminal outcome under its assumptions.

### 2.2 Assume–guarantee contracts

Contract-based component design separates assumptions made about the environment from guarantees made by a component. Compositional reasoning is possible when the surrounding system supplies the assumptions that a component relies on, while the component supplies the guarantees required by its neighbours. Refinement proof systems make these compatibility obligations explicit. [2][3]

For a spell module, this suggests:

\[
\mathcal C_i = (A_i,G_i)
\]

where:
- \(A_i\): assumptions the module requires from its environment and connected modules;
- \(G_i\): guarantees the module promises while its contract conditions are met.

A module must not promise more than its implementation or physical model supports. A larger spell must not rely on assumptions that the surrounding spell fails to establish.

### 2.3 Runtime evidence and incomplete traces

Runtime verification evaluates observed execution traces against formal specifications. The trace itself may be incomplete, delayed, ambiguous or imprecise; in such cases a monitor may be unable to give a sound definitive verdict. [4]

This directly reinforces WP-B4.17 and WP-B4.20:
- lack of evidence is not proof of failure;
- lack of evidence is not proof of success;
- a monitor must preserve UNKNOWN where the observations do not justify a stronger conclusion.

### 2.4 Verification and validation

NASA's systems-engineering guidance distinguishes compliance with specified requirements from fulfilment of the intended purpose in the intended environment. It also recommends traceability between expectations, requirements, system elements and verification work products. [5][6]

For spell research:
- formal proof can establish a consequence of declared assumptions and equations;
- verification evidence can establish that declared postconditions were met under a test or observed execution;
- validation can establish that the achieved result actually served the intended purpose in its context.

These are different levels of claim.

## 3. The contract model

A useful general contract for an operation \(C\) is:

\[
\boxed{
\mathcal C(C)=
(A,\ P,\ I,\ G,\ Q,\ F,\ R,\ E)
}
\]

where:

- \(A\): environmental and interface assumptions;
- \(P\): operation preconditions;
- \(I\): invariants that must remain true during the operation;
- \(G\): guarantees provided by the operation;
- \(Q\): postconditions required at the declared completion point;
- \(F\): failure, interruption, termination and recovery obligations;
- \(R\): resource and physical-balance obligations;
- \(E\): evidence and verification requirements.

This is a proposed contract schema, not an established Incantation format. A future implementation may encode these elements differently, but it should preserve their logical distinctions.

### 3.1 Assumptions are not guarantees

An assumption is something the module requires from outside itself. A guarantee is something the module undertakes to provide if its assumptions and preconditions hold.

Example:
- Assumption: the target remains within a specified operating region during the operation.
- Guarantee: the module drives an observable target property into a declared acceptance region, provided its model and resource conditions hold.

The module cannot guarantee that the environment remains unchanged unless it has the authority and physical capacity to enforce that condition.

### 3.2 Preconditions are not assumptions

These are related but not identical.

- **Assumption:** a condition the operation expects its environment or caller to provide.
- **Precondition:** a condition that must hold at the point the operation is authorised to start.

An environmental assumption may be checked and turned into a precondition at activation. Some assumptions, such as bounded external disturbances over an interval, cannot be fully verified at the instant of activation; they must remain monitored runtime obligations.

### 3.3 Guarantees are not postconditions

A guarantee can be temporal or ongoing. A postcondition is evaluated at a declared completion point or over a declared interval.

For example:
- Guarantee: while active, the controller keeps the estimated target temperature inside a permitted envelope, subject to measurement validity.
- Postcondition: at completion, the target temperature is within a declared acceptance band.
- Temporal postcondition: throughout a specified interval after activation, the target temperature remained within the required band.

A single final measurement cannot establish a property that was required to hold continuously throughout an interval.

## 4. Preconditions

Preconditions specify what must be true before an operation may begin.

A spell's precondition set may contain several categories.

### 4.1 Semantic preconditions

- the request has a defined interpretation;
- all required references resolve;
- argument and property types are compatible;
- hard constraints are mutually consistent;
- the requested effect and its acceptance criteria are defined.

These are language and contract properties, not physical facts.

### 4.2 Construction preconditions

- the required Construction representation exists;
- all mandatory interfaces are resolved;
- module dependencies are satisfied;
- the operation's required inputs are supplied;
- the selected Construction version is compatible with the plan.

WP-B4.19 established that stage ordering does not prove data dependencies or interface contracts. These preconditions cannot be checked until those interfaces are actually recovered or designed.

### 4.3 Physical preconditions

- a physical model is selected for the claimed effect;
- target and environment lie within the model's stated domain;
- source and target coupling assumptions are met;
- required initial/boundary conditions are sufficiently specified;
- no known physical constraint makes the requested operation infeasible.

A model-relative feasibility proof is conditional on these assumptions. It is not a universal proof that the fictional world's actual physics has been fully captured.

### 4.4 Operational preconditions

- required resources are available or validly reserved;
- required controls and measurement channels are available;
- the target reference is current enough for the operation;
- authority and permissions are valid;
- no conflicting operation invalidates the required conditions;
- termination and recovery paths are defined.

### 4.5 Preconditions with validity intervals

A precondition may be true at one instant and false later.

Each time-sensitive precondition should therefore state:
- the condition being checked;
- the time or state snapshot at which it was checked;
- its maximum permitted age, if known;
- the event or change that invalidates it;
- whether it must be continuously monitored;
- whether failure requires blocking, pausing, derating or termination.

No universal expiry interval is selected. It must follow from the relevant physical and operational dynamics.

## 5. Postconditions

Postconditions specify what must be true if an operation is to claim its declared completion.

### 5.1 Outcome postconditions

These describe the intended target effect:
- target property lies in an acceptance set;
- target state has changed in a specified way;
- requested spatial region or set of targets has the required response;
- unintended effects remain within declared limits.

The acceptance set must be defined in terms of physical observables or defensible estimates, not merely the caster's intention.

### 5.2 Temporal postconditions

Some effects are defined over time rather than at a single instant.

A maintenance spell might require:

\[
O(t)\in\mathcal A
\quad \forall t\in[t_0,t_1]
\]

where \(O(t)\) is the relevant observable and \(\mathcal A\) is its accepted region.

This is stronger than checking \(O(t_1)\in\mathcal A\). A target might leave the acceptable region and return before the final measurement.

### 5.3 Spatial postconditions

A spatially distributed effect may need:
- a specified region of coverage;
- an allowed spatial deviation;
- a maximum off-target response;
- a resolution or uniformity criterion;
- boundary behaviour.

A point measurement cannot prove a whole-region condition without an appropriate model or sufficient spatial coverage.

### 5.4 Resource and residual-state postconditions

A completed operation should account for:
- resources consumed;
- resources released or recovered;
- source state after the operation;
- remaining field configuration;
- target state changes;
- momentum transfer and recoil;
- residual effects requiring continued monitoring.

A postcondition must not claim that a physical disturbance has vanished merely because the controller stopped issuing commands.

### 5.5 Verification obligation per postcondition

Every postcondition should be paired with:
- the observable or evidence source;
- the method of measurement or inference;
- spatial and temporal coverage;
- calibration and uncertainty;
- the evidence validity interval;
- the decision rule;
- the status when evidence is missing or ambiguous.

This extends NASA's practice of defining verification methods and recording objective evidence against each requirement. [5][6]

## 6. Invariants

An invariant is a property that must remain true throughout a specified operation or system state.

It is not simply another postcondition.

### 6.1 Physical invariants

Potential invariant classes include:
- total energy accounting for the closed system;
- total momentum accounting for the closed system;
- permitted propagation/causality constraints;
- constitutive stability conditions;
- bounded field or target state variables, where the physical model defines such bounds.

The project has established the general closed-system conservation requirement, but has not selected the mana stress-energy tensor, constitutive law, coupling operators or subsystem partition. Therefore, WP-B4.21 can identify conservation as a proof obligation without inventing the equations that discharge it.

### 6.2 Operational invariants

Examples:
- an exclusive resource is not simultaneously allocated to incompatible operations;
- a module does not use an input after its validity condition has expired;
- an operation does not continue after a mandatory safety condition is known to be violated;
- an active operation retains a valid termination/recovery path;
- a downstream module does not consume an upstream output before its completion contract is satisfied.

### 6.3 Control invariants

Examples:
- control commands remain within declared authority bounds;
- required feedback remains available at the declared quality;
- a control loop does not exceed a model-supported operating envelope;
- a stale or invalid estimate is not treated as a current exact state.

### 6.4 Invariant proof obligations

For a discrete transition model, an invariant \(I\) normally requires:

1. **Initialisation:** every permitted initial state satisfies \(I\).
2. **Preservation:** if \(I\) holds before a permitted transition, it holds after that transition.
3. **Coverage:** all permitted transitions, including fault/interruption transitions, are included.

For continuous physical evolution, the corresponding proof must cover the specified differential equations, boundary conditions, admissible disturbances and any mode switches. A discrete controller proof alone cannot establish continuous physical invariance.

## 7. A compact formal contract notation

For a deterministic abstract operation, the familiar Hoare-style notation is:

\[
\{P\}\ C\ \{Q\}.
\]

For a contract with environmental assumptions:

\[
A \land P
\quad\Longrightarrow\quad
\left(
C\ \text{preserves}\ I
\ \land\
\text{completion}(C)\Rightarrow Q
\right).
\]

This is schematic. It does not by itself specify time, nondeterminism, measurement uncertainty, concurrent interference or termination.

A more complete trace-oriented formulation is:

\[
\mathcal C =
(A,\ P,\ I,\ G,\ Q,\ T,\ F,\ E),
\]

where \(T\) states temporal/termination obligations and \(F\) covers abnormal paths.

The contract must identify whether each guarantee is:
- unconditional;
- conditional on an assumption;
- conditional on a model;
- conditional on resource availability;
- conditional on a valid measurement channel;
- probabilistic, if and only if a justified probability model exists.

No probability distribution should be invented merely to make a spell contract look quantitative.

## 8. Contract satisfaction and uncertainty

A contract checker should not force every obligation into true or false when the evidence does not justify that choice.

Proposed result vocabulary:

| Result | Meaning |
|---|---|
| SATISFIED | The obligation is supported by the available proof or evidence under its declared assumptions. |
| VIOLATED | Available proof or evidence establishes that the obligation was not met. |
| UNKNOWN | Available information is insufficient to decide. |
| CONDITIONAL | The obligation holds only if one or more explicit assumptions remain true. |
| NOT APPLICABLE | The obligation does not apply to this operation, with rationale recorded. |
| WAIVED | An authorised decision explicitly accepts a deviation; this is not the same as satisfaction. |

UNKNOWN must not silently become SATISFIED.

A missing sensor reading may make a target postcondition unknown. It does not necessarily mean the target failed to reach the requested state. Likewise, a model prediction may establish conditional feasibility without providing evidence that a real execution achieved the predicted result.

### 8.1 Uncertainty is not a universal percentage

The contract should record the form of uncertainty that the relevant evidence supports:
- interval bounds;
- measurement resolution;
- known sensor bias;
- calibration error;
- model discrepancy;
- incomplete spatial or temporal coverage;
- unresolved alternative explanations.

Probabilistic confidence is appropriate only when a defensible statistical model, sampling basis and calibration procedure exist.

### 8.2 Conservative decisions are policy, not physics

A safety policy may block activation when a critical obligation is UNKNOWN. This is a reasonable conservative design rule for certain high-consequence operations.

It is not a universal law of magic. A low-risk exploratory spell might be allowed to proceed under a clearly recorded conditional contract, while a high-risk operation might require all critical assumptions to be verified.

The operation's risk policy must state which UNKNOWN conditions block, degrade or permit execution.

## 9. Compositional contracts

A complex spell is composed of modules. Each module should expose a contract so that the larger spell can reason about it without re-deriving every internal detail.

### 9.1 Sequential composition

Suppose operation \(C_1\) has:

\[
\{P_1\}\ C_1\ \{Q_1\}
\]

and operation \(C_2\) has:

\[
\{P_2\}\ C_2\ \{Q_2\}.
\]

The simplest sequential composition obligation is:

\[
Q_1 \Rightarrow P_2.
\]

If the first operation's postcondition establishes the second operation's precondition, then the two may be composed under the stated model and transition semantics.

If \(Q_1\) does not imply \(P_2\), the composition is not justified as written. It may require:
- an adapter or transformation;
- an additional validation step;
- a stronger first-operation guarantee;
- a weaker second-operation precondition;
- a conditional branch;
- a different ordering.

This is a logical compatibility test, not evidence that the operations are physically compatible in every environment.

### 9.2 Parallel composition

Parallel composition requires more than two individually valid modules.

The proof must consider:
- shared resources;
- shared targets;
- overlapping field regions;
- environmental coupling;
- control and measurement interference;
- synchronisation;
- ordering constraints;
- interference with each module's assumptions.

Two modules may be individually correct but incompatible when run together.

### 9.3 Assume–guarantee compatibility

For modules \(C_1,\ldots,C_n\), a compositional argument needs to show:

1. The environment and other modules collectively establish each module's assumptions.
2. Each module's guarantees satisfy the obligations expected by its neighbours.
3. Shared-state interference does not invalidate the guarantees.
4. The composed system preserves its global invariants.
5. The composed system satisfies the global postconditions.

This is the core idea of assume–guarantee reasoning in component-based formal methods. [2][3]

### 9.4 Refinement and substitution

A module implementation refines a contract when it satisfies at least the guarantees promised under assumptions no stronger than those permitted by the contract.

A replacement module must not:
- demand stronger environmental assumptions without changing the parent contract;
- weaken a required guarantee;
- introduce undocumented side effects;
- change resource or termination behaviour in a way that invalidates dependants.

This is what makes reusable spell modules safe to substitute rather than merely convenient to copy.

## 10. Rely–guarantee reasoning for shared state

Assume–guarantee contracts are not sufficient by themselves when concurrent modules can modify shared state.

A useful extension is to state:
- **rely condition:** what interference a module assumes other concurrent modules will not exceed;
- **guarantee condition:** how the module itself may change shared state.

For example, a module may rely on another module not changing a target's reference frame while it operates. In return, it guarantees that it will not modify that reference frame itself.

The exact formalism can vary. The architectural requirement is to make interference explicit rather than assume modules are isolated when WP-B4.19 has already established shared resources, shared fields and shared targets as possible coordination concerns.

If no valid rely condition can be established, the operation may need exclusive access, synchronisation, a redesigned interface or a different composition.

## 11. Resource and conservation contracts

WP-B4.15 and WP-B4.14 established that resource use is multidimensional and that physical exchange must be accounted for across the coupled system.

### 11.1 Resource contract

Each module should declare:
- resource categories required;
- demand or permitted demand range, once defined;
- peak versus sustained demand;
- reservation requirements;
- sharing/exclusivity constraints;
- release conditions;
- recovery requirements;
- effects on concurrent operations.

The contract must distinguish:
- planned demand;
- reserved capacity;
- physically committed resource;
- actual consumption;
- returned/recovered resource;
- unresolved residual state.

Reservation is not consumption.

### 11.2 Conservation across module boundaries

A module's local energy or momentum balance may include exchange through its interfaces. It is not required that each module conserve energy or momentum independently if it exchanges them with another module, the source, the target or the environment.

For a closed composed system, the global accounting must include every relevant subsystem and exchange pathway.

This leads to a critical composition rule:

**Internal transfers must cancel or be consistently represented when module ledgers are combined; external transfers and reservoir terms must remain visible.**

A module must not count energy leaving its boundary as both consumed and still available to a neighbour. Nor may the parent spell count the same source capacity twice.

The exact mana energy/momentum variables and fluxes remain unresolved by the open physical-model gates. This is an accounting obligation, not a completed physical derivation.

### 11.3 Resource guarantee is not a physical outcome guarantee

A module can guarantee that it will not request more than a declared resource budget under its assumptions. It cannot thereby guarantee the target effect unless the coupling, dynamics and response model establish that implication.

## 12. Target and effect contracts

Target selection, physical response and semantic intent must remain separate.

A target contract should specify:
- target reference and its resolution method;
- relevant physical state variables;
- spatial extent and boundaries;
- environment and interfering objects;
- desired response variables;
- allowed off-target response;
- response validity range;
- measurement/readout requirements;
- target changes that must be preserved or avoided.

A target identity claim must not exceed the physical discriminator available. If two candidate targets are indistinguishable to the available targeting mechanism, a contract cannot promise perfect selection merely because the Arcana expression names one of them.

The target-response and cross-talk constraints from WP-B4.13 remain applicable. A successful local response does not automatically prove that unintended neighbouring targets were unaffected.

## 13. Failure, termination and recovery contracts

Every module must specify what it does when its normal contract cannot continue to hold.

The abnormal-path contract should identify:
- fault conditions it can detect;
- conditions it cannot distinguish;
- whether it can pause, degrade, isolate, terminate or request help;
- resource behaviour on each path;
- residual field and target effects;
- recovery preconditions;
- what evidence is needed before restart;
- whether retry is safe or may duplicate a physical effect.

### 13.1 No assumed rollback

A software transaction may sometimes restore a prior logical state. A physical spell cannot be assumed to reverse the world merely because its controller rolls back a plan.

Physical compensation is a new physical operation with its own preconditions, resource demands, risks and postconditions.

Therefore:
- **rollback** restores a previous logical/controller state, where possible;
- **compensation** attempts to counteract a physical effect;
- **recovery** establishes an acceptable state after an abnormal event;
- **reversal** is a physical inverse operation, only if the model supports one.

These terms must not be conflated.

### 13.2 Retry safety

A retry may duplicate an effect if the first attempt partially succeeded but the evidence is incomplete.

A retry contract must establish:
- whether the operation is idempotent under its physical semantics;
- whether partial effects can be detected;
- whether resources were already consumed;
- whether the target is still in an admissible state;
- whether residual fields or target changes remain;
- whether compensation is required before retry.

No general rule says a failed cast can simply be repeated without consequence.

## 14. Proof obligations for a complete spell

A complete spell design should eventually discharge the following proof obligations.

| ID | Obligation | Core question |
|---|---|---|
| PO-1 | Well-formedness | Is the request and contract structurally valid? |
| PO-2 | Semantic consistency | Are the requirements mutually coherent? |
| PO-3 | Precondition establishment | Are all required start conditions established? |
| PO-4 | Construction completeness | Does the operation plan satisfy its interfaces and dependencies? |
| PO-5 | Physical model adequacy | Are the model and its assumptions appropriate for the claimed effect? |
| PO-6 | Feasibility | Does the model permit the requested outcome under the declared constraints? |
| PO-7 | Invariant preservation | Do all normal and abnormal transitions preserve required invariants? |
| PO-8 | Resource feasibility | Are source, control, measurement and concurrency budgets compatible? |
| PO-9 | Composition compatibility | Do module assumptions and guarantees fit together? |
| PO-10 | Termination/recovery | Does every relevant path have a defined terminal or recovery contract? |
| PO-11 | Observability | Can required postconditions be measured or defensibly inferred? |
| PO-12 | Verification coverage | Is each postcondition paired with adequate evidence? |
| PO-13 | Conservation/accounting | Are all relevant exchanges and residuals included without double-counting? |
| PO-14 | Authority | Is the initiator and any delegated controller authorised for the operation? |
| PO-15 | Version consistency | Are language, contract, Construction, model and module versions compatible? |

Not every obligation is a theorem. Some are evidence requirements, some are model adequacy reviews, and some are runtime checks. The proof ledger must label the kind of assurance being supplied.

## 15. A proof/evidence ladder

The word "proof" is often used too loosely. The following levels should be distinguished.

| Level | Claim | What it establishes |
|---|---|---|
| E0 — Well-formed | Artefact is syntactically/structurally valid | It can be interpreted under a specified format |
| E1 — Contract-consistent | Preconditions, assumptions, guarantees and postconditions are logically compatible | No identified contract contradiction |
| E2 — Composition-checked | Module contracts compose and required interfaces match | Abstract architecture is contract-compatible |
| E3 — Model-proved | The result follows from a specified mathematical model and assumptions | Conditional mathematical guarantee |
| E4 — Model-tested | Numerical or experimental model tests support expected behaviour in tested cases | Evidence limited to test coverage and model fidelity |
| E5 — Execution-observed | Measurements from an actual spell support the outcome | Evidence about that execution and measurement channel |
| E6 — Context-validated | The outcome served the intended purpose in its operating context | Evidence of practical suitability |

E3 is not E5. A proof that the equations imply a target response does not prove the fictional physical system follows those equations.

E4 is not automatically E5. A simulation is only as representative as its model and implementation.

E5 is not automatically E6. A spell can meet its literal contract but fail the actual purpose because the contract omitted a relevant stakeholder need or context condition.

This hierarchy extends WP-B4.20's distinction between plan correctness, execution outcome and validation.

## 16. Worked abstract example: temperature maintenance

This example is an abstract contract demonstration only. It does not validate the candidate Arcana temperature expression, define a thermal Construction interface or select a mana–thermal coupling law.

Suppose a spell request intends to bring a target into a temperature acceptance band and keep it there over a defined interval.

### 16.1 Parent contract

**Assumptions**
- The target reference resolves to the intended physical object.
- The target remains within the declared operating domain.
- The selected thermal response model applies.
- Environmental disturbances remain within the modelled envelope.
- Required measurement coverage is available.

**Preconditions**
- The requested temperature band and maintenance interval are well-defined.
- The Construction and target interfaces are complete.
- Source, control and measurement resources are available.
- No conflicting operation invalidates the target or resource assumptions.

**Invariants**
- Global energy and momentum accounting remains complete.
- The target remains within any declared safety envelope.
- Control commands remain within the permitted authority envelope.
- Measurement validity is monitored.
- Resource claims are not double-allocated.

**Guarantees**
- The operation attempts the requested thermal trajectory within its model and resource limits.
- It reports deviations and enters the declared degraded or termination path if required conditions fail.

**Postconditions**
- The target observable lies within the acceptance band for the required interval.
- Off-target response remains within its declared bound.
- Residual state and resource accounting are recorded.
- Evidence supports each required postcondition.

**Failure/recovery**
- If the target reference becomes invalid, the operation does not continue as if the target were unchanged.
- If measurement becomes inadequate, the contract does not claim verified maintenance.
- If the source becomes unavailable, the operation follows its declared degradation/termination path.
- Any physical compensation requires a separate contract.

### 16.2 Composition into modules

A possible abstract decomposition is:

1. Resolve and qualify the target.
2. Establish a baseline measurement.
3. Drive the target towards the acceptance region.
4. Verify entry into the region.
5. Maintain the target within the region.
6. Verify the required interval.
7. Terminate and account for residual state.

The interfaces must be real contracts, not merely a list of stages.

For example, the drive module's postcondition must establish the maintenance module's precondition. "Control procedure ended" is not enough; the target must actually be in a state from which the maintenance module can safely take over.

The maintenance module must not claim a temporal postcondition from one final measurement. It needs evidence over the required interval at adequate temporal and spatial coverage.

### 16.3 What can and cannot be claimed

A mathematical proof might establish that a proposed controller keeps the modelled target state within the acceptance band if its disturbance bound and coupling assumptions hold.

That does not prove:
- that the fictional target obeys the model;
- that the mana coupling is correct;
- that the sensor measures the relevant state accurately;
- that the target reference identifies the intended object;
- that the actual cast satisfied the interval condition.

Those require separate physical and execution evidence.

## 17. Akira, NULL Affinity, Logos and Witness

### 17.1 Akira

Contracts give Akira's development a meaningful technical progression.

Early in his development, he may need to construct and inspect many conditions explicitly. With practice, he can internalise familiar contract checks and module patterns.

Internalisation may reduce the time and attention needed to:
- recognise a known operation;
- check familiar preconditions;
- retrieve a proven construction pattern;
- notice a violated assumption;
- select an established termination response.

It does not remove the underlying obligations. Akira can become faster and more fluent without gaining permission to ignore target state, physical feasibility, resource budgets or verification.

NULL Affinity remains untouched. This report does not assign it a contract privilege or alter its established story role.

### 17.2 Logos

Logos could assist by:
- tracking assumptions and guarantees;
- checking contract compatibility;
- monitoring invariants;
- detecting stale preconditions;
- maintaining resource ledgers;
- tracking evidence and uncertainty;
- identifying which proof obligations remain unresolved.

Logos cannot turn a false physical assumption into a true one, make missing observations appear, or prove that a model matches reality without evidence.

Its analysis, control contribution and Akira's independent capability must remain separately attributable.

### 17.3 Witness

Witness remains a distinct extraordinary ability. The contract framework does not derive universal knowledge from ordinary spell verification, nor does it define Witness as a proof engine.

Even an information-rich ability would still need a distinction between raw information, interpreted claims, formal guarantees and decisions about what to do.

## 18. Validation and formal-analysis programme

No numerical mana simulation is authorised by this report.

Once the physical model, interfaces and measurement channels are sufficiently defined, the following programme becomes appropriate:

1. **Contract schema validation:** every required field has a defined meaning and type.
2. **Precondition consistency:** detect contradictory, circular or uncheckable preconditions.
3. **Postcondition adequacy:** confirm that every intended outcome has a precise acceptance criterion.
4. **Invariant induction:** verify initial-state satisfaction and preservation across every transition.
5. **Sequential composition:** verify that upstream guarantees establish downstream preconditions.
6. **Parallel composition:** test shared-state interference, resource contention and synchronisation.
7. **Assume–guarantee refinement:** verify that module assumptions are supplied by the environment and guarantees meet parent obligations.
8. **Resource accounting:** detect double allocation, missing flows and unaccounted residuals.
9. **Fault-path completeness:** verify interruption, abort, partial completion, retry and recovery contracts.
10. **Uncertainty testing:** inject missing, delayed, biased and ambiguous evidence; ensure UNKNOWN is not reported as SATISFIED.
11. **Target selectivity:** verify intended and off-target postconditions over the declared spatial domain.
12. **Version/refinement checking:** ensure a revised module does not silently invalidate dependants.
13. **Evidence traceability:** map every postcondition to its evidence source, method, validity and uncertainty.
14. **Context validation:** assess whether the verified result meets the original purpose under realistic operating conditions.

Formal proofs must state their assumptions and model boundary. Simulation or testing must state its coverage and fidelity. Physical execution evidence must state the limitations of the measurement channel.

## 19. Gate audit

| Gate | WP-B4.21 contribution | Status |
|---|---|---|
| G1 — Field ontology | Contracts remain independent of field representation | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Temporal and causal obligations are explicit; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Contract timing depends on propagation, but the exact bound remains unresolved | OPEN |
| G5 — Constitutive law | Physical guarantees remain conditional on a selected constitutive model | OPEN |
| G6 — Matter coupling | Target guarantees require explicit coupling; no coupling selected | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Global conservation and interface accounting are proof obligations; partition unresolved | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No resource units or normalisation selected | OPEN |
| G9 — Numerical purpose | Contract-verification programme defined; no mana simulation authorised | OPEN |

No gate is closed.

## 20. Conclusions

1. A spell contract states assumptions, preconditions, invariants, guarantees, postconditions, abnormal-path obligations, resource obligations and evidence requirements.
2. Assumptions are conditions expected from the environment; preconditions are conditions required at the operation's start.
3. Guarantees may apply throughout execution; postconditions are evaluated at declared completion points or intervals.
4. Invariants must hold across all relevant normal and abnormal transitions.
5. A module's postconditions must establish the preconditions of its dependants before sequential composition is justified.
6. Parallel composition requires explicit treatment of shared resources, targets, fields, control, measurements and interference.
7. Assume–guarantee and rely–guarantee reasoning provide useful ways to reason about modular and concurrent spells.
8. Resource and conservation ledgers must compose without double-counting internal exchanges or hiding external/residual flows.
9. Contract satisfaction must preserve UNKNOWN, CONDITIONAL and WAIVED as distinct outcomes.
10. A retry is not automatically safe after partial physical completion.
11. Rollback, compensation, recovery and physical reversal are different operations.
12. Formal proof about a model is not evidence that the model fully describes the world's physics.
13. Model testing, actual execution evidence and context validation remain separate assurance levels.
14. Akira's learning and Logos assistance can improve contract handling without bypassing physical constraints.
15. No Arcana syntax, Construction interface, physical law, numerical threshold, spell engine, canon change or numerical mana simulation is selected.

## 21. Recommended next stage — WP-B4.22

Proceed to **Spell Contract Architecture, Interface Types, Versioning and Reusable Construction Modules**.

WP-B4.21 establishes the logical contract. The next stage should investigate how those contracts become stable, reusable interfaces:
- operation and module identity;
- input/output and target-reference typing;
- interface compatibility and adapters;
- module versioning and contract refinement;
- side-effect and resource declarations;
- dependency and lifecycle interface semantics;
- safe module substitution and library governance;
- the distinction between a reusable abstract operation and a physically validated spell implementation.

This is the next bridge towards a robust modular casting architecture, but it must still avoid inferring missing Construction dataflow or promoting provisional aliases into canonical syntax.

## 22. Canon and simulation boundary

**No canon changes are made.** No precondition grammar, postcondition syntax, invariant notation, contract token, Construction interface, module signature, resource law, execution engine or new Akira/Logos/Witness capability is selected.

**No numerical mana simulation is authorised.** This report defines proof and evidence obligations only. Numerical work remains gated on the physical model, constitutive and coupling laws, units, source/target interfaces, initial/boundary conditions, measurement channels and an approved test purpose.

## 23. Method references

These sources support formal-contract and assurance methodology. They do not establish that fictional mana behaves like software.

1. C. A. R. Hoare, “An Axiomatic Basis for Computer Programming”, *Communications of the ACM* 12(10), 576–580, 583 (1969). DOI: https://doi.org/10.1145/363235.363259. Foundational precondition/operation/postcondition reasoning. The original paper's formalism must be extended for physical dynamics, concurrency and uncertainty.
2. Alessandro Cimatti and Stefano Tonetta, “Contracts-refinement proof system for component-based embedded systems”, *Science of Computer Programming* 97, Part 3 (2015), 333–348. DOI: https://doi.org/10.1016/j.scico.2014.06.011. Assumptions, guarantees, refinement and compositional proof obligations.
3. Chris Chilton, Bengt Jonsson and Marta Kwiatkowska, “Compositional assume–guarantee reasoning for input/output component theories”, *Science of Computer Programming* 91, Part A (2014), 115–137. DOI: https://doi.org/10.1016/j.scico.2013.12.010. Parallel composition, safety and progress reasoning for component contracts.
4. Rania Taleb, Sylvain Hallé and Raphaël Khoury, “Uncertainty in runtime verification: A survey”, *Computer Science Review* 50 (2023), Article 100594. DOI: https://doi.org/10.1016/j.cosrev.2023.100594. Incomplete/imprecise execution traces and limits on sound runtime verdicts.
5. NASA, *Systems Engineering Handbook*, §5.3 Product Verification and §5.4 Product Validation: https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf. Requirement compliance, objective evidence, verification plans and intended-environment validation.
6. NASA, *Systems Engineering Handbook*, §6.2 Requirements Management: https://www.nasa.gov/reference/6-2-requirements-management/. Bidirectional traceability, allocation and control of requirement baselines.

The transfer is methodological. Contract logic helps structure what a spell claims and what would justify that claim; it does not settle the mana field theory or turn a formal guarantee into a physical fact.
