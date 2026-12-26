# WP-B4.19 — Casting Composition, Concurrency, Interruption and Modular Spell Execution

**Status:** Provisional analytical framework; no canon change.  
**Workstream:** Foundational mana physics, casting architecture and execution semantics.  
**Predecessors:** WP-B4.12 through WP-B4.18, especially source/profile control, target response, resource budgets, failure/recovery, observability and practitioner skill.

## 1. Purpose and central result

This report investigates how multiple casting operations can be combined into larger spell behaviours, how they may overlap, and what happens when an operation is interrupted.

The central result is:

**A spell's logical structure, construction order, control schedule and physical evolution must be represented separately.**

A written or spoken description may list operations in an order. A construction procedure may require some operations to be completed before others. A control system may schedule independent operations concurrently. Meanwhile, physical fields and target responses evolve continuously and may overlap even after the caster has stopped consciously attending to their construction.

These are distinct questions. None should be inferred from the others without an explicit contract.

This report develops:
- a layered vocabulary for composition and concurrency;
- a dependency-graph model for spell operations;
- resource and shared-state constraints;
- reusable module contracts;
- interruption, cancellation, pre-emption and recovery semantics;
- the distinction between cognitive multitasking, control concurrency and physical superposition;
- implications for Akira, NULL Affinity and Logos;
- validation criteria for a future executable spell architecture.

No Arcana grammar, Construction interface, mana field representation, concurrency capacity, module library, or interruption rule is selected.

## 2. Evidence status and inherited project constraints

### 2.1 Existing project constraints

The preceding WP-B4 work establishes the following research baseline:

- Source generation, profile configuration, propagation, target interaction and feedback are distinct functional roles (WP-B4.12).
- Target response is conditional, may be nonlinear and may exhibit cross-talk (WP-B4.13).
- Mana, target, source and environment exchange energy and momentum reciprocally (WP-B4.14).
- Total energy, peak power, impulse, control demand, sustainment, recovery and concurrency are separate operational limits (WP-B4.15).
- Failure, degradation, termination and recovery are distinct and safe-state behaviour is context-dependent (WP-B4.16).
- Physical state, measurement, estimate and decision are distinct (WP-B4.17).
- Practice can internalise familiar control procedures without removing the physical operations or constraints (WP-B4.18).

### 2.2 Arcana and Construction boundary

The current project material distinguishes formal Arcana expressions, Incantation contracts, Mana Construction and spoken performance.

The recovered Construction-stage record contains six adjacent PRECEDES relationships. It does **not** establish data dependencies, input/output interfaces, mandatory cardinality, overlap, concurrency, omission, repetition or execution semantics.

Therefore this report does not infer that:
- a listed Construction stage must finish completely before another can begin;
- two adjacent stages can overlap;
- a stage's output is another stage's input;
- Arcana token order is the physical execution schedule;
- a reusable spell module is equivalent to an existing macro;
- a parsed expression is necessarily executable or physically feasible.

The existing evidence is insufficient to settle those questions. A future source-recovery or owner-approved specification must establish the actual interfaces.

## 3. Four different meanings of concurrency

The word *concurrent* is dangerously ambiguous. At least four distinct layers must be separated.

### 3.1 Cognitive concurrency

The practitioner consciously attends to, plans or monitors more than one task.

Human multitasking research identifies performance costs and interference associated with dual tasks and task switching. It also distinguishes processing bottlenecks, cognitive control and practice-related plasticity. This is useful as a conservative analogy for Akira, not a hard limit on fictional cognition. (Koch et al., 2018.)

### 3.2 Control concurrency

The caster or control architecture issues, updates or monitors multiple casting operations over overlapping intervals.

This depends on:
- the number and type of controllable degrees of freedom;
- control bandwidth and update latency;
- whether operations share command channels;
- whether their control objectives conflict;
- whether independent control loops are available;
- the accuracy and timing of feedback.

A caster may maintain an already established effect while consciously constructing another. That does not prove they can actively adjust both at arbitrary rates.

### 3.3 Field/process concurrency

Two or more physical mana configurations or their propagating disturbances coexist in time and space.

This is a physical statement, not a statement about how many spells the caster can consciously construct. It depends on field dynamics, source interactions, superposition or nonlinear combination rules, boundaries and stability.

### 3.4 Target-effect concurrency

Two or more target responses overlap in time.

Even if two source operations are separately controllable, their target effects may interact through a shared object, environment or coupled degrees of freedom. Conversely, two target responses may continue after the initiating control operations have ended.

These four capacities must not be collapsed into a single “number of spells at once” statistic.

## 4. Spell composition as a dependency structure

### 4.1 Operations and relations

For research purposes, represent a composite spell using a directed labelled graph:

\[
G=(V,E_D,E_R,E_S,E_C).
\]

Where:

- \(V\): operation nodes, each with a defined purpose and execution contract;
- \(E_D\): dependency relations, including required data or completed preconditions;
- \(E_R\): resource-conflict relations, where operations compete for an exclusive or bounded resource;
- \(E_S\): synchronisation relations, where operations must meet a shared condition or timing point;
- \(E_C\): shared-state/coupling relations, where operations influence the same physical state or target.

This is a proposed analytical representation, not a canonical Arcana graph.

A dependency edge should state *what* is required. It must not be treated as a generic arrow meaning “do this first” unless the contract explicitly says so.

### 4.2 Dependency is not always total ordering

Suppose operation B requires a value produced by operation A. B cannot use that value before it is available. But if A produces a usable stream or partial result, B might begin before A has completely finished.

Therefore distinguish:
- **start dependency:** B cannot start until A starts;
- **data-availability dependency:** B can proceed when the required portion of A's output exists;
- **completion dependency:** B requires A to finish;
- **state dependency:** B requires a specified physical state to have been reached;
- **synchronisation dependency:** B must align with another operation at a defined event or condition.

Only a completion dependency imposes a full finish-before-start rule.

### 4.3 Partial ordering

A dependency graph usually defines a partial order, not one universal sequence. Independent operations may be scheduled in different orders or overlap, provided all dependencies and resource constraints are satisfied.

A legal execution schedule \(\sigma\) assigns an execution interval to each operation while respecting:
- required dependencies;
- available resources;
- mutual exclusion;
- timing windows;
- physical state constraints;
- safety and termination conditions.

The graph describes what is permitted; the schedule describes one way to carry it out.

This distinction is standard in dependency-graph and dataflow approaches to parallel computation. The graph's edges constrain ordering, while independent nodes may be executed in parallel when resources and side effects permit it. (Voss & Reinders, 2025.)

## 5. Composition patterns

These are candidate structural patterns, not established spell categories.

### 5.1 Sequential composition

Operation B begins only after A satisfies a completion or postcondition.

Useful where:
- B needs a fully established result from A;
- A changes the state on which B depends;
- overlap would produce an invalid or unstable intermediate state.

### 5.2 Independent parallel composition

A and B operate concurrently with no dependency and no harmful shared-resource or shared-state interaction.

This is the cleanest case, but it must be demonstrated. Different names or different targets do not prove independence.

### 5.3 Fork–join composition

A shared prerequisite enables A and B to proceed independently. A later operation C waits until both satisfy their required postconditions.

This can reduce total elapsed time relative to a fully sequential schedule, but only if the branches have sufficient independent resources and their outputs can be synchronised.

### 5.4 Pipeline composition

A later operation begins processing an earlier operation's partial output while the earlier operation continues.

This requires a streaming or incremental interface. A simple PRECEDES relationship does not prove that such an interface exists.

### 5.5 Feedback composition

An operation's output is measured and fed back into its own or another operation's control.

Feedback introduces latency, stability and observability constraints. A loop may improve tracking or destabilise the coupled system, depending on its gain, delay and physical response.

### 5.6 Shared-state composition

Two operations influence the same target, field configuration, environment or physical degree of freedom.

They may reinforce, oppose, redirect or otherwise alter one another. This is not necessarily a conflict; it is a coupled physical system requiring joint analysis.

### 5.7 Exclusive composition

Two operations require the same resource in a way that prevents simultaneous use. They must be serialised, arbitrated or assigned to distinct resources.

The conflict may concern a control channel, source, spatial region, target interface or another resource. The actual resource inventory remains open.

## 6. Logical composition does not imply physical superposition

A composite spell can be represented as a collection of logical operations. That does not mean the corresponding physical effects add linearly.

If the underlying field equations and couplings are linear in the relevant regime, a superposition principle may apply under the appropriate boundary and source conditions. If the field dynamics or target response are nonlinear, the combined result may not equal the sum of isolated results.

In general:

\[
\mathcal R(A+B)\ne \mathcal R(A)+\mathcal R(B)
\]

unless the selected physical model justifies that equality for the regime in question.

Possible interaction effects include:
- constructive or destructive interference;
- cross-talk;
- saturation;
- threshold activation;
- altered target susceptibility;
- mode conversion;
- instability or runaway feedback;
- changes to the environment that affect both operations.

WP-B4.13 and WP-B4.14 already establish why target response and backreaction cannot be assumed independent. A composite spell must therefore be validated as a coupled operation whenever its components share a physical pathway.

## 7. Resource-constrained execution

Concurrency is limited by more than total available mana or energy.

For each resource \(r\), define a symbolic demand \(d_{ir}(t)\) for operation \(i\) and an available capacity \(C_r(t)\). A necessary resource-feasibility condition is:

\[
\sum_{i\in A(t)}d_{ir}(t)\leq C_r(t),
\]

where \(A(t)\) is the set of operations active at time \(t\).

This is a generic scheduling constraint, not a selected mana law. Some resources may be shareable, some may be exclusive, and some may have state-dependent limits. The capacities and demand functions are unknown.

Relevant resource classes inherited from WP-B4.15 include:
- total energy / available source state;
- peak power;
- impulse or torque capacity;
- control bandwidth and precision;
- sustainment capacity;
- recovery capacity;
- stability margin;
- concurrent source and target loading.

Additional architectural constraints may include:
- exclusive control channels;
- spatially overlapping field regions;
- shared target interfaces;
- memory or procedural coordination;
- feedback and measurement bandwidth.

### 7.1 Concurrency does not multiply capacity

Two simultaneous spells do not create additional source capacity. If both draw from a common source, their combined demand must fit the available resource envelope.

Likewise, splitting a task into modules does not make its total physical work vanish. Modularity may improve scheduling, reuse or control, but it is not a free-energy mechanism.

### 7.2 Latency and critical path

The elapsed time of a composite operation is not necessarily the sum of every node's duration. It depends on the dependency structure, available resources, synchronisation and physical propagation.

The longest dependency-constrained path gives a lower bound on completion time in a simple acyclic task model. Resource contention, communication/propagation delay, feedback and physical coupling may increase the actual time.

This is why a more sophisticated spell can be faster than a naïvely sequential construction without becoming instantaneous.

## 8. Reusable modules and composition contracts

A reusable spell module should be treated as a bounded operation with a declared contract, not as a magical word or a memorised gesture alone.

A future module specification should define:

1. **Identity/version:** which module definition is being invoked.
2. **Purpose:** what operation it is intended to perform.
3. **Preconditions:** what must already be true.
4. **Inputs:** what information, target references or physical state it requires.
5. **Outputs/postconditions:** what it guarantees if successful.
6. **Resource claims:** what source, control or other resources it requires.
7. **Timing:** whether it has deadlines, durations or synchronisation points.
8. **Shared-state effects:** what physical state it may alter or depend upon.
9. **Observability:** how success, deviation or failure can be detected.
10. **Failure contract:** what partial states can remain if it fails.
11. **Termination contract:** how it stops and what residual state remains.
12. **Composition constraints:** which other modules it can safely precede, follow or overlap.

These are proposed fields for a future technical specification. They do not define current Arcana signatures, token syntax, Construction Feet or macro expansions.

### 8.1 Preconditions and postconditions

A module that succeeds should establish a declared postcondition. A downstream module may rely on that postcondition only if the interface is explicit and the condition remains valid.

A module's postcondition might be invalidated by:
- another operation modifying the same target;
- environmental change;
- loss of a supporting field configuration;
- expiry or degradation of an established state;
- a fault or interruption.

Therefore module outputs may need validity conditions or lifetimes.

### 8.2 Composition compatibility

Two modules are not safely composable merely because each works alone.

Composition requires checking:
- output/input compatibility;
- shared resource availability;
- shared-state interference;
- timing compatibility;
- authority and target permissions;
- fault propagation;
- termination and residual-state compatibility.

A module library without such contracts risks producing combinations that are individually valid but collectively unstable or impossible.

## 9. Interruption, pre-emption and cancellation

Interruption is not one event with one universal result.

### 9.1 Pause or suspension

The operation stops advancing temporarily while its relevant state is retained.

This is only possible if:
- the physical configuration can remain stable while inactive;
- necessary resources can be reserved or safely released;
- the target/environment does not evolve beyond the permitted envelope;
- resumption can verify that preconditions still hold.

A paused spell is not necessarily frozen in physical time.

### 9.2 Pre-emption

A higher-priority operation temporarily takes control resources from a lower-priority one.

Pre-emption requires a defined policy:
- which operations may be interrupted;
- which resources are released or retained;
- whether the interrupted operation can resume;
- how priority conflicts are resolved;
- what happens if resumption is no longer safe.

An operation that cannot be paused safely may require a protected critical interval or a controlled termination procedure.

### 9.3 Cancellation / abort

Cancellation requests that an operation cease. It does not imply that all effects instantly disappear.

The system may need to:
- stop further source input;
- execute a termination transition;
- allow a propagating disturbance to pass or dissipate;
- reverse or compensate a target change, if physically possible;
- stabilise a residual field;
- account for remaining energy and momentum;
- verify the final state.

Cancellation is therefore an operation with its own physical and control contract.

### 9.4 Failure

A fault may cause an operation to stop without completing its intended termination sequence. This is different from a deliberate abort.

The remaining state may be unknown, degraded or hazardous. WP-B4.16's detection, diagnosis, isolation, accommodation and recovery distinctions continue to apply.

### 9.5 Completion

A module may have finished issuing control while its field disturbance or target response is still evolving. Completion of the control procedure must not be confused with completion of the physical effect.

This distinction is essential when measuring spell duration and deciding whether another operation can safely begin.

## 10. Safe interruption and residual-state accounting

A future executable spell system should define interruption states explicitly.

Candidate abstract states include:
- prepared but not started;
- active;
- waiting for dependency;
- suspended;
- terminating;
- completed;
- failed;
- degraded;
- recovery required.

These labels are a proposed state model, not current canon.

A transition between states should specify:
- its trigger;
- required observations or conditions;
- resource release/reservation behaviour;
- physical side effects;
- allowed next states;
- recovery obligations.

No universal fail-off rule is proposed. A spell may be safer when its source is removed, when a stabilising control remains active, or when a controlled release is completed. The correct response depends on the spell's physical mechanism.

Any residual field energy, target energy, momentum, stored configuration or environmental effect must remain in the physical ledger. An interruption cannot erase it by declaration.

## 11. Deadlock, starvation and priority hazards

Complex spell compositions may encounter coordination failures analogous to those in concurrent computing.

- **Deadlock:** two or more operations wait indefinitely for conditions/resources held by one another.
- **Starvation:** an operation remains ready but is repeatedly denied required resources.
- **Priority inversion:** a high-priority operation is blocked by a lower-priority operation holding a shared resource.
- **Livelock:** operations keep changing state or retrying without making useful progress.
- **Resource exhaustion:** concurrent operations consume or reserve more capacity than the system can sustain.
- **Synchronization failure:** branches fail to meet a required shared condition or timing window.

These are useful failure categories for designing spell coordination. They are not assumed to occur in every magical system.

Formal concurrency models such as Petri nets are useful because they represent states, transitions, resource tokens and synchronisation, and can expose deadlocks or unsafe reachable states. Dependency/flow graphs separately express causal ordering and parallel opportunities. (Petri & Reisig, 2008; Voss & Reinders, 2025.)

## 12. Practitioner skill and internalised modules

WP-B4.18 established that practice can make familiar procedures more coordinated and less cognitively demanding without deleting the underlying physical operations.

WP-B4.19 extends this to composite casting.

A practitioner may learn:
- a reliable module;
- the conditions under which it is valid;
- how to combine it with another module;
- when two modules can safely overlap;
- how to monitor shared-state interactions;
- how to terminate or recover a partial composition.

Internalised modules can reduce conscious planning overhead, but they do not automatically provide:
- extra control channels;
- extra source capacity;
- independent field sources;
- better observability;
- immunity to interference;
- safe interruption;
- physical compatibility with every other module.

A skilled caster may become better at scheduling and coordinating operations, not simply at initiating more of them.

## 13. Akira, NULL Affinity and Logos

### 13.1 Akira

This framework gives Akira a credible progression beyond individual spell mastery.

At an early stage, he may need to consciously assemble and supervise each operation. With experience, he can develop:
- reusable procedural modules;
- reliable dependency planning;
- calibrated transitions between modules;
- better recognition of resource conflicts;
- efficient execution of familiar compositions;
- the judgement to serialise, simplify or abort a composition when overlap is unsafe.

His NULL Affinity can remain meaningful because internalised skill does not automatically supply an affinity-dependent access route or remove a compatibility constraint. The exact nature of that limitation remains a canon decision.

### 13.2 Logos

Logos may be modelled as a distinct planning and coordination agent, subject to its actual information and control channels.

Potential contributions include:
- maintaining a dependency graph;
- checking module preconditions and resource claims;
- scheduling compatible operations;
- monitoring accessible state estimates;
- identifying conflicts, deadlocks and timing risks;
- coordinating control updates;
- proposing interruption or recovery actions.

These are potential roles, not newly granted abilities. Logos cannot bypass unknown physical laws, missing measurements, insufficient source capacity or unavailable control authority merely by calculating faster.

The story should preserve three separate attribution categories:
1. Akira's independent composition skill;
2. Logos-assisted planning/control;
3. joint performance.

Akira should still be capable of developing and demonstrating his own mastery.

### 13.3 Witness

Witness remains separate. Its extraordinary information access is not a general-purpose concurrency scheduler and is not used to grant ordinary spell modules perfect state knowledge.

## 14. A proposed validation programme

No numerical mana simulation is authorised. Once the physical model and interfaces are defined, validation should cover:

1. **Dependency correctness:** verify that every operation's required inputs and preconditions are available.
2. **Schedule legality:** verify that all dependency and resource constraints are respected.
3. **Resource feasibility:** confirm that concurrent demand remains within defined capacities.
4. **Composition compatibility:** test modules individually and in declared combinations.
5. **Nonlinear interaction:** compare combined behaviour with isolated behaviour without presuming additivity.
6. **Shared-target cross-talk:** test operations acting on the same target or environment.
7. **Timing robustness:** vary delays and synchronisation conditions.
8. **Interruption injection:** pause, pre-empt, cancel and fault operations at different execution states.
9. **Residual-state audit:** verify energy, momentum and physical postconditions after termination.
10. **Deadlock and starvation analysis:** inspect reachable coordination states.
11. **Recovery validation:** confirm that recovery procedures work after partial completion.
12. **Skill/assistance attribution:** distinguish independent practitioner performance from Logos-assisted execution.

Testing must distinguish a logically valid composition from a physically feasible and safe one.

## 15. Gate audit

| Gate | WP-B4.19 contribution | Status |
|---|---|---|
| G1 — Field ontology | Composition model is representation-independent | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Distinguishes schedule order from physical propagation; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Concurrency does not imply instantaneous propagation | OPEN |
| G5 — Constitutive law | Linear superposition is conditional; no constitutive law selected | OPEN |
| G6 — Matter coupling | Shared-target composition requires coupled response analysis | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Interruption and composition preserve residual momentum accounting | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No capacities or mana units assigned | OPEN |
| G9 — Numerical purpose | Validation programme proposed; no simulation authorised | OPEN |

No gate is closed.

## 16. Conclusions

1. Logical structure, construction order, control schedule and physical evolution are separate.
2. Concurrency must be separated into cognitive, control, field/process and target-effect layers.
3. Dependency graphs define partial ordering; they do not require a single universal execution sequence.
4. Sequential, independent-parallel, fork–join, pipeline, feedback, shared-state and exclusive compositions are distinct patterns.
5. Composition does not imply physical linear superposition.
6. Shared resources, control bandwidth, field overlap, target response, timing and stability constrain concurrency.
7. Reusable modules require explicit preconditions, inputs, postconditions, resource claims, side effects, failure and termination contracts.
8. Cancellation is not instantaneous erasure; residual fields and target changes require physical accounting.
9. Pause, pre-emption, cancellation, failure and completion must have distinct semantics.
10. Deadlock, starvation, priority inversion, livelock and resource exhaustion are useful coordination failure categories.
11. Practice can improve module retrieval and coordination without granting unlimited concurrency.
12. Akira's skill, Logos assistance and joint performance remain separately attributable.
13. No Arcana syntax, Construction dataflow, module library, concurrency limit, interruption law or canon change is selected.

## 17. Recommended next stage — WP-B4.20

Proceed to **Casting Execution Semantics, State Machines, Lifecycle Contracts and Spell Verification**.

The next stage should consolidate the preceding work into an operation lifecycle:
- preparation and validation;
- resource reservation;
- activation;
- active control and feedback;
- completion;
- termination;
- interruption and recovery;
- postcondition verification.

It should define what a spell execution engine would need to know before a spell could be considered executable, while keeping the formal Arcana expression, Construction representation and physical field evolution separate.

The purpose is to establish a rigorous bridge from a spell being well-described to a spell being safely and physically executable—without prematurely implementing a parser or choosing the mana field model.

## 18. Canon and simulation boundary

**No canon changes are made.** No universal concurrency capacity, module system, interruption law, automatic cancellation, parallel casting ability, Logos expansion, Arcana syntax or Construction interface is selected.

**No numerical mana simulation is authorised.** The report defines analytical contracts and validation requirements only. Numerical work remains gated on the field model, couplings, units, measurement channels and an approved test purpose.

## 19. Method references

These sources support the formal modelling and multitasking methodology. They do not establish that fictional mana behaves like software or human cognition.

- Carl Adam Petri and Wolfgang Reisig, “Petri net”, *Scholarpedia* 3(4):6477 (2008), DOI: https://doi.org/10.4249/scholarpedia.6477 — formal model of concurrent processes, states, transitions, synchronisation and resource exclusion.
- Michael J. Voss and James R. Reinders, “Flow Graphs: The Basics”, in *Pro TBB* (Springer, first online 3 April 2025), https://link.springer.com/chapter/10.1007/979-8-8688-1270-5_4 — dependency graphs, partial ordering, task/pipeline/data parallelism and asynchronous scheduling.
- Iring Koch, Edita Poljac, Hermann Müller and Andrea Kiesel, “Cognitive structure, flexibility, and plasticity in human multitasking—An integrative review of dual-task and task-switching research”, *Psychological Bulletin* 144(6), 557–583 (2018), DOI: https://doi.org/10.1037/bul0000144 — cognitive bottlenecks, task switching, control and practice-related changes.
- “Optimization of resource-aware parallel and distributed computing: a review”, *The Journal of Supercomputing* (2025), DOI: https://doi.org/10.1007/s11227-025-07295-7 — resource-aware task scheduling and dependency constraints.
- W. Ahmad, Robert de Groote, P. K. Holzenspies, Mariëlle Stoelinga and Jan van de Pol, “Resource-Constrained Optimal Scheduling of Synchronous Dataflow Graphs via Timed Automata” — resource-constrained scheduling and formal verification of concurrent dataflow tasks.

The analogy is structural: graphs, contracts and resource scheduling help specify complex operations. They do not prescribe Arcana grammar, the mana field equations or the fictional brain's architecture.
