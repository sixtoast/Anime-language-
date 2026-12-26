# WP-B4.24 — Integrated Spell Assurance: End-to-End Verification, Safety Cases, Hazard Analysis and Operational Qualification

**Status:** Provisional research framework  
**Scope:** Integrates WP-B4.16–WP-B4.23; defines an assurance architecture for a spell instance and its complete operational context.  
**Canon impact:** None.  
**Numerical mana simulation:** Not authorised.  
**Decision status:** Research recommendations only; no spell is certified, qualified or approved by this report.

## 1. Executive result

This stage integrates the preceding work on failure and recovery, observability, skill and calibration, operational budgets, target response, coupled backreaction, execution semantics, composition, contracts, interfaces and library governance.

The principal result is:

> A spell may be described as acceptably safe only as a bounded, defeasible claim about an exact configuration operating within a declared envelope, supported by evidence appropriate to each claim and maintained throughout its lifecycle.

Safety is not a Boolean property attached permanently to a spell name or module. It is conditional on at least:

- the exact Arcana interpretation and language version;
- the exact Construction and contract versions;
- the root spell and complete transitive dependency set;
- implementation versions and declared effects;
- the physical model and its assumptions;
- target class, target state and reference validity;
- source condition and resource availability;
- calibration and measurement validity;
- environment and boundary conditions;
- concurrent operations and shared resources;
- operator, Logos and other authority context;
- monitoring, interruption and recovery arrangements;
- the evidence bundle and its known limitations.

A proof that a formal model satisfies a property is not proof that the model correctly represents mana or the physical world. A module that passes its own tests is not thereby safe in a composition. A spell that reaches its nominal target state is not necessarily safe if it leaves hazardous residual fields, hidden target changes or an unaccounted resource transfer.

The assurance architecture therefore has to connect hazards, constraints, contracts, interfaces, implementation, evidence, runtime monitoring, recovery and operational decisions. It must also preserve uncertainty rather than converting missing evidence into an optimistic pass.

## 2. Research questions and method

The investigation addresses:

1. What exactly is being claimed when a spell is called safe?
2. How do assurance, verification, validation, qualification, certification, authorisation and operational acceptance differ?
3. Which hazard-analysis methods reveal which classes of spell-system risk?
4. How should hazards be traced into contracts, interfaces, tests, runtime monitors and recovery?
5. What can formal proof, simulation, measurement and operational evidence actually establish?
6. How should the assurance case treat uncertainty, defeaters, residual risk and evidence expiry?
7. How can local module assurances be composed without overlooking global interactions?
8. What must be checked before activation, during execution and after completion?
9. What changes invalidate previously accumulated evidence?
10. How do Akira, Logos and Witness fit into the evidence and attribution model without receiving unsupported capabilities?

Methodological transfer is drawn from system safety engineering, assurance-case practice, system-theoretic hazard analysis, configuration management and verification/validation. These methods are used as design tools; their industrial assumptions are not treated as laws of the fictional world.

## 3. The assurance vocabulary

These terms must not be used interchangeably.

| Term | Meaning in this framework | What it does not establish by itself |
|---|---|---|
| **Assurance** | A reasoned, evidence-backed basis for confidence in a stated property under stated conditions | Absolute certainty or absence of all risk |
| **Verification** | Evidence that a defined artefact satisfies its specified requirements or contract | That the requirements express the right purpose or that the physical model is true |
| **Validation** | Evidence that the system fulfils its intended purpose for the intended users, targets and environment | Universal validity outside the validated context |
| **Qualification** | A structured determination that a defined configuration has adequate evidence for a declared class or envelope of use | Permission to use it in every circumstance |
| **Certification** | A formal attestation by a designated authority against an identified scheme, standard or set of criteria | A universal guarantee or automatic legal/magical authority |
| **Authorisation** | A decision that a particular actor or process is permitted to perform a particular action in a particular context | Physical feasibility or safety |
| **Operational acceptance** | A responsible decision to place a qualified configuration into a specified operation, accepting its residual risks and controls | That all uncertainty has disappeared |
| **Monitoring** | Collection and assessment of runtime evidence about current conditions and behaviour | A guarantee that every hazard is observable |
| **Revalidation** | Reassessment that intended-use claims remain supported after a relevant change or new evidence | A requirement to repeat every historical test blindly |

The distinctions are important. A casting can be linguistically valid but physically impossible; physically feasible but unauthorised; authorised but outside its qualified envelope; verified against a flawed specification; or successfully executed without sufficient evidence that the intended outcome was achieved.

The NASA Systems Engineering Handbook distinguishes verification—compliance with requirements—from validation—meeting intended purpose in the intended environment. It also distinguishes validation from qualification testing, which concerns worst-case loads and environmental requirements within an expected operating envelope. This is a useful methodological distinction, not a fictional-world standard. [1]

## 4. The top-level assurance claim

A proposed top-level claim is:

**G0 — For the exact spell configuration C, execution within operational envelope E is acceptably safe for the identified stakeholders and targets, provided the stated assumptions, controls, monitoring and recovery conditions remain valid.**

The claim is deliberately bounded. It is not “this spell is safe” without qualification.

### 4.1 Context that must accompany G0

- **C — Configuration:** immutable identity of the root spell, language/semantic interpretation, Construction, contracts, implementations, dependencies, physical-model assumptions, calibration and evidence bundle.
- **E — Operational envelope:** permitted target classes/states, source conditions, environmental conditions, timing, concurrency, operator/authority conditions, measurement validity and resource bounds.
- **L — Loss set:** the unacceptable outcomes the assurance case is intended to prevent or control.
- **S — Stakeholders:** people, creatures, objects, environments, operators and other systems that may be affected.
- **A — Assumptions:** explicit conditions not established by the spell itself.
- **R — Residual risk:** remaining uncertainty and risk after controls, including risks that cannot be quantified reliably.
- **D — Decision authority:** the entity or responsible decision process permitted to accept the residual risk for this operation.

A claim without a clear configuration, envelope, stakeholder set and loss definition is too vague to be meaningfully assessed.

### 4.2 Subclaims

G0 decomposes into at least these claims:

- **G1 — System definition:** the spell, targets, sources, environment, interfaces and boundaries are sufficiently identified.
- **G2 — Hazard completeness:** credible hazards and loss scenarios have been systematically identified for the intended envelope.
- **G3 — Hazard control:** safety constraints and controls address the identified hazards, including interactions and abnormal states.
- **G4 — Contract integrity:** module and system contracts are mutually compatible and preserve global invariants.
- **G5 — Configuration integrity:** exact dependencies, versions, provenance and authority decisions are known and controlled.
- **G6 — Physical-model adequacy:** the physical model is suitable for the claims made, and its limitations and uncertainties are explicit.
- **G7 — Evidence adequacy:** verification, analysis, tests and measurements support the specific claims attributed to them.
- **G8 — Operational readiness:** preconditions, resources, calibration, target state, permissions and environment are valid at the point of execution.
- **G9 — Runtime control:** monitoring and control actions can detect or constrain relevant deviations within justified limits.
- **G10 — Termination and recovery:** completion, interruption, failure and residual states are handled under declared policies.
- **G11 — Residual-risk decision:** remaining risks, uncertainties, limitations and defeaters have been reviewed by the appropriate decision authority.

These are claims, not checkboxes whose mere presence proves anything. Each requires an argument and relevant evidence.

## 5. Assurance-case structure: claims, arguments and evidence

An assurance case is a structured argument connecting claims to supporting reasoning and evidence. ISO/IEC/IEEE 15026-2:2022 specifies requirements for assurance-case structure and terminology and applies to developing and maintaining assurance cases. It does not prescribe one mandatory diagram notation. [2]

Goal Structuring Notation (GSN) and claim-tree approaches are suitable candidate representations. The UK Ministry of Defence ASEMS guidance warns that a polished claim tree can create an unrealistic impression of rigour if claims, context or evidence relationships are weak. A simple top-level claim such as “the system is safe” is less useful than one bounded by a stated operating concept. [3]

### 5.1 Minimum argument record

Each material claim should record:

- stable claim identifier;
- exact claim wording;
- scope and configuration;
- context and definitions;
- assumptions and their owners;
- argument strategy;
- supporting subclaims;
- evidence references and versions;
- evidence limitations and validity conditions;
- counterarguments and defeaters;
- unresolved issues;
- review/approval status;
- date or condition for reassessment.

A claim should never be marked supported merely because a related document exists. The reviewer must establish that the evidence actually supports the claim at the required scope.

### 5.2 Defeaters and rebuttals

A defeater is information or a plausible condition that undermines an argument or its evidence. Examples include:

- calibration expired or drifted;
- target class differs from the validated class;
- dependency substituted or revoked;
- an interface contract changed;
- environmental conditions outside the validated envelope;
- an unmodelled shared field or target interaction;
- measurement channel cannot distinguish the required states;
- a near miss reveals an omitted causal scenario;
- the physical model's assumptions do not apply;
- an operator or Logos action bypasses a declared control;
- a test result is not reproducible or its provenance is uncertain.

Defeaters must be recorded and dispositioned. A counterargument is not “resolved” merely because the original design team disagrees with it.

### 5.3 Example claim skeleton

| Element | Example |
|---|---|
| Claim | The exact thermal-maintenance configuration is acceptably safe inside envelope E |
| Context | Qualified target class, declared initial temperature range, defined environment and duration |
| Strategy | Argue from hazard controls, contract composition, physical evidence, preflight readiness, runtime monitoring and recovery |
| Evidence | Contract review, model analysis, controlled measurements, calibration records, test logs, independent review |
| Assumptions | Target reference remains valid; environmental disturbances remain inside stated bounds |
| Defeater | Unobserved local hot spot or cross-talk into an adjacent target |
| Residual risk | Uncertainty in target heterogeneity and measurement coverage |
| Decision | Conditional acceptance only if all specified controls and evidence remain valid |

This is an assurance-case structure example, not a declaration that a thermal spell exists or is physically validated.

## 6. Hazard, fault, error, failure, unsafe control action and loss

The terms identify different things and should remain distinct.

- **Hazard:** a system state or set of conditions that, together with a particular environment, could lead to a loss.
- **Loss:** an unacceptable outcome affecting people, assets, the environment, mission objectives or other protected interests.
- **Accident / harmful event:** an event or sequence in which a loss occurs. The exact use of “accident” may vary by discipline; this report uses it for an actual harmful outcome rather than a potential condition.
- **Fault:** a defect, abnormal condition or failure mechanism in an element, model, interface, source, sensor or process.
- **Error:** an incorrect internal state, value, estimate, decision or action. An error may exist without producing a failure.
- **Failure:** inability of an element or system to perform a required function within its specified conditions.
- **Unsafe control action (UCA):** a control action that is unsafe because it is provided when it should not be, not provided when needed, provided too early/late or in the wrong order, or applied for too long/too briefly.
- **Failure mode:** a particular way an element can fail.
- **Causal scenario:** a plausible sequence or condition explaining how a hazard could arise or how a control could be ineffective.

A hazard can arise without a component fault. Two individually functioning modules can interact unsafely. Conversely, a fault can occur without creating a hazard if it is detected and contained.

This distinction is central to WP-B4.16 and to STPA. The MIT STPA Handbook explains that unsafe interactions can cause losses even when individual components have not failed, and that analysis should examine control actions and their causal scenarios rather than relying only on component failure. [4]

## 7. Hazard-analysis methods and their appropriate roles

No single technique is sufficient for every spell. Method selection should follow system complexity, available evidence, consequence severity and the kinds of hazards that matter.

| Method | Main question | Strength | Limitation / best use |
|---|---|---|---|
| **STPA** | How can control actions and system interactions create hazards? | Captures unsafe interactions, feedback, software/automation and organisational control | Requires a useful control structure and careful scenario analysis |
| **FMEA** | How can each element fail, and what are the effects? | Systematic component/interface failure inventory | Can miss hazards arising from correct components interacting in unsafe ways |
| **FMECA** | Which failure modes deserve criticality attention? | Adds prioritisation/criticality to FMEA | Criticality depends on sound severity/frequency assumptions; numerical scoring can imply false precision |
| **Fault Tree Analysis (FTA)** | What combinations of causes can produce a defined top event? | Strong for deductive decomposition of a specific hazard or loss scenario | Depends on a clearly bounded top event and adequate causal model; may be weak for emergent interactions |
| **HAZOP** | How can intended process variables or operating conditions deviate from design intent? | Structured guideword-based exploration of deviations | Needs sufficiently defined process variables and design intent |
| **Bow-tie analysis** | What threats lead to a central event, and what consequences follow? | Communicates preventive and mitigative barriers clearly | Can oversimplify dynamic feedback and interdependent controls |
| **Interface / interaction analysis** | What can pass between coupled elements, and what happens when assumptions differ? | Useful for shared mana fields, targets, sources, measurements and concurrent spells | Must include physical and temporal coupling, not just data interfaces |

The FAA Safety Risk Management guidance describes FMEA/FMECA as reliability and safety tools and notes that hazard analyses consider failures, procedures, human factors and transient conditions. It treats FMECA and broader hazard analysis as complementary rather than interchangeable. [5]

### 7.1 Recommended combination for this project

A practical starting combination is:

1. **STPA at system level** for unsafe control actions, feedback, authority, timing, operator/Logos involvement and emergent interactions.
2. **FMEA/FMECA at element and interface level** for source, control, sensing, module, dependency and termination failure modes.
3. **FTA for selected high-consequence hazards** where a deductive causal model is useful.
4. **HAZOP for defined process-like operations** where target properties, source conditions or environmental variables have clear intended ranges.
5. **Bow-tie summaries for communication** where preventive and mitigative barriers need to be reviewed together.

This is a recommended toolbox, not a mandatory five-method certification ritual. Avoid duplicated paperwork that does not improve hazard coverage.

## 8. Spell-system hazard inventory

The following is an initial hazard taxonomy to be expanded for each concrete spell. It is not a claim that every listed hazard necessarily occurs.

### 8.1 Source, field and physical coupling

- source overload, depletion or unstable delivery;
- unexpected field propagation, reflection, concentration or boundary interaction;
- coupling to unintended matter, energy or other domains;
- target backreaction that changes field behaviour;
- field overlap or interference between concurrent spells;
- stored or residual field energy after nominal completion;
- unaccounted energy, momentum, impulse or dissipation pathway;
- operation under a physical model that does not apply to the actual configuration.

### 8.2 Target and addressing

- wrong target selected;
- ambiguous, stale or reused target reference;
- target changes state between qualification and activation;
- target heterogeneity or hidden internal state;
- intended target responds differently from its calibrated class;
- neighbouring or linked targets receive unintended effects;
- target response changes during execution;
- target is damaged or altered in a way not captured by the nominal property measurement.

### 8.3 Spatial, temporal and reference integrity

- incorrect coordinate frame, origin, orientation or vector sign;
- reference-frame mismatch between modules;
- timing mismatch or stale timestamps;
- propagation delay ignored in feedback/control;
- target or source motion invalidates preflight assumptions;
- sequence/order violation;
- synchronisation loss between concurrent components.

### 8.4 Measurement and observability

- unobservable hazardous state;
- sensor or readout calibration error;
- inference presented as direct measurement;
- uncertainty omitted or understated;
- measurement back-action changes the target;
- feedback arrives too late to prevent a hazard;
- sensor saturation, blind region or target ambiguity;
- false confidence from a nominally successful visible effect.

### 8.5 Control and execution

- control action issued when prohibited;
- required action omitted;
- action issued too early, too late, in the wrong order or for the wrong duration;
- unstable or excessive feedback gain;
- controller acts on stale state;
- pause or cancellation leaves uncontrolled residual effects;
- termination event is declared before physical completion;
- retry repeats an operation whose first attempt partially changed the target.

### 8.6 Resource and concurrency

- total energy budget exceeded;
- peak power or impulse limit exceeded;
- sustainable duty cycle exceeded;
- control bandwidth exhausted;
- two modules reserve the same resource;
- resource release is recorded before physical release;
- deadlock, starvation, priority inversion or livelock;
- concurrent spells interfere through shared sources, fields, targets or measurement channels;
- local budgets appear valid while aggregate demand is not.

### 8.7 Software, module and governance

- dependency mismatch or silent substitution;
- incompatible contract versions;
- untrusted or unverified module;
- undeclared side effect;
- capability grant broader than required;
- stale authority decision;
- revocation not propagated to active execution;
- logical isolation assumed to imply physical isolation;
- emergency override bypasses a safety invariant;
- deployment changes a module while a dependent spell remains active.

### 8.8 Human, AI and attribution

- operator misunderstands the target or outcome;
- automation/Logos is trusted beyond its evidence;
- operator assumes Logos has verified a physical fact when it has only inferred it;
- actions by Akira and Logos cannot be distinguished in the execution record;
- a human override conflicts with an automated control policy;
- responsibility for accepting residual risk is unclear;
- an ability such as Witness is treated as an infallible safety instrument without a defined mechanism and validation.

## 9. From hazards to constraints and testable obligations

A hazard inventory is only useful when it changes the design and operation.

Each hazard should produce one or more safety constraints. Constraints then flow into contracts, interfaces, implementation, verification, monitoring and recovery.

### 9.1 Traceability chain

**Loss → Hazard → Causal scenario → Safety constraint → System requirement → Module contract/interface → Implementation control → Verification evidence → Runtime monitor → Recovery action → Residual-risk decision**

The chain must be bidirectional. Reviewers should be able to start from a hazard and find its controls and evidence, and start from a control/test and identify which hazard or requirement justifies it.

NASA guidance recommends capturing verification procedures, results, assumptions, anomalies and configuration identity, and recording traceability between requirements and verification work products. [1]

### 9.2 Example generic constraints

These are architecture-level requirements, not canon or physical laws:

- A spell must not activate with an unresolved or ambiguous target reference.
- A spell must not activate when required dependencies are missing, revoked or incompatible.
- A spell must not claim physical feasibility solely from linguistic or contract validity.
- A control loop must not rely on measurements whose calibration or validity conditions have expired.
- A concurrent composition must account for shared resources and coupled physical effects.
- A spell must not declare completion while required postconditions or residual-state obligations remain unknown.
- A cancellation request must enter a declared interruption/recovery protocol; it must not imply instantaneous physical erasure.
- A module must not acquire authority merely because it is present in a library or dependency graph.
- A safety claim must be suspended or re-evaluated when a material assumption or configuration item changes.
- An UNKNOWN result for a safety-critical precondition must not be treated as SATISFIED.

### 9.3 Requirement quality

A safety requirement should be:

- specific enough to verify;
- linked to one or more hazards or stakeholder needs;
- assigned to an accountable component or process;
- compatible with the system's other constraints;
- measurable or otherwise objectively assessable;
- accompanied by a verification method;
- clear about timing and validity;
- explicit about failure and abnormal paths.

Avoid requirements such as “the spell must be safe”, “the target must be correct” or “the mana flow must be stable” unless these are decomposed into operational definitions and evidence obligations.

## 10. Evidence: what each method can and cannot prove

Evidence must be matched to the claim. A document, proof, test or measurement does not support every claim merely because it concerns the same spell.

| Evidence class | Can support | Cannot establish alone |
|---|---|---|
| **Formal proof** | A mathematical property of a specified abstract model under stated assumptions | That the model matches actual mana physics or that assumptions hold in operation |
| **Model checking** | Exhaustive or bounded exploration of declared state-space properties within the model and bounds | Correctness of omitted states, environment or physical semantics |
| **Simulation** | Behaviour of an implemented model over tested scenarios and parameters | Real-world validity without model validation and suitable empirical comparison |
| **Software/contract tests** | Implementation conformance to defined interfaces and contracts over covered cases | Unmodelled physical effects or all possible executions |
| **Controlled physical measurements** | Physical response under measured conditions, instruments and calibration | Behaviour outside the measured domain or unobservable internal properties |
| **Operational trials** | Evidence in representative use contexts and environments | Universal safety or every rare/extreme condition |
| **Independent review** | Challenge to assumptions, reasoning, completeness and interpretation | A substitute for missing physical data or actual tests |
| **Incident/near-miss evidence** | Evidence about failure pathways, hidden assumptions and control weakness | A complete statistical estimate from sparse events |

### 10.1 The model-to-world gap

A formal proof can establish:

“If assumptions A and model M are correct, then property P follows.”

It cannot independently establish:

“Assumptions A and model M correctly describe the mana field, target and environment.”

That second claim requires empirical, theoretical and model-validation evidence. WP-B4.17's separation of physical state, measurement, estimate and decision remains essential here.

### 10.2 Evidence quality dimensions

For every evidence item, record:

- claim supported;
- method and procedure;
- exact artefact/configuration tested;
- environment and operating conditions;
- instruments, tools and versions;
- calibration and measurement uncertainty;
- sample and coverage limitations;
- results, anomalies and deviations;
- analyst/reviewer identity or role;
- provenance and integrity;
- date and validity/expiry conditions;
- known counterevidence.

Evidence without configuration identity is difficult to apply reliably to a later release.

## 11. Risk evaluation without false precision

Risk is not simply “probability times severity” unless probability and severity are meaningfully defined for the system and decision.

A spell risk record should consider:

- severity of the potential loss;
- likelihood or plausibility, where defensible;
- exposure frequency and duration;
- number and vulnerability of affected entities;
- uncertainty in the causal model and evidence;
- detectability before harm;
- time available to respond;
- reversibility of the physical effect;
- residual energy, momentum or field state;
- propagation to other targets or systems;
- common-cause and cascading effects;
- confidence that the controls actually work.

### 11.1 Unknown probability is not zero probability

Where there is insufficient data to estimate frequency, record the uncertainty explicitly. Do not assign a reassuring low number merely to complete a matrix.

Likewise, “not observed in testing” is not equivalent to “cannot occur”.

### 11.2 Reversibility and residual state

A reversible target change and an irreversible target change may have very different risk implications even when their peak effects appear similar.

The risk record should identify whether the operation can be:
- stopped before producing the effect;
- interrupted after partial effect;
- physically reversed;
- compensated by a different operation;
- safely left in a degraded state;
- or only monitored and contained.

Rollback of a software definition is not physical reversal of a completed spell.

### 11.3 People and bystanders

Risk analysis must include people and entities who did not initiate the spell: nearby individuals, occupants, bystanders, maintainers, other spell users and dependent systems. The intended target is not the only stakeholder.

HSE risk-management guidance similarly directs assessors to identify who might be harmed and how, implement controls, record findings and review controls when conditions change or incidents occur. [6]

No universal numeric risk matrix, probability threshold or severity scale is selected in this report.

## 12. Operational envelope and qualification

A qualification claim must specify the envelope in which it applies.

The envelope is a multidimensional set, not just a maximum range or power value.

Candidate dimensions include:

- target class, geometry, state and permitted identity/reference conditions;
- source class and source condition;
- initial target-state region;
- environmental temperature, pressure, medium, boundaries and disturbances where relevant;
- spatial frame, target motion and source/target separation;
- allowed duration and timing;
- permitted concurrency and shared-resource limits;
- control bandwidth and feedback latency;
- measurement channels, calibration and uncertainty;
- module and dependency versions;
- authority grants and operator qualifications;
- permitted interruption and recovery modes;
- postcondition and residual-state requirements.

### 12.1 Inside, outside and unknown

The preflight process should classify each relevant envelope condition as:

- **INSIDE:** evidence supports that the condition is within the qualified envelope;
- **OUTSIDE:** evidence shows that the condition is outside the envelope;
- **UNKNOWN:** evidence is insufficient, stale or ambiguous.

For safety-critical conditions, OUTSIDE or UNKNOWN should prevent ordinary activation unless a separately defined and justified degraded/emergency policy applies. An emergency policy is not a generic bypass.

### 12.2 Qualification is not permission

Qualification says that a configuration has adequate evidence for a declared envelope. Authorisation says that a particular action is permitted. Operational acceptance says that the responsible decision-maker accepts the residual risk for the actual operation.

These are independent gates. A qualified spell may be unauthorised for a particular target; an authorised user may still lack a qualified configuration.

## 13. End-to-end assurance lifecycle

Assurance is continuous across the operation, not a one-time review at design completion.

### Gate A — Design assurance

Before any operational trial:
- define system boundary, intended use, stakeholders and loss set;
- identify hazards and unsafe control actions;
- establish safety constraints and traceability;
- define contracts, interfaces and resource/effect declarations;
- pin dependency and model versions;
- identify evidence gaps and assumptions;
- review global interactions and recovery design.

### Gate B — Pre-activation assurance

Immediately before activation:
- resolve and qualify target references;
- confirm source and resource condition;
- verify exact configuration and dependencies;
- confirm authority and policy;
- check calibration and measurement validity;
- confirm environment and operating envelope;
- verify no conflicting concurrent operation;
- refresh any state estimate that may have become stale;
- confirm monitoring and recovery readiness;
- ensure no critical safety precondition is UNKNOWN.

### Gate C — Runtime assurance

During execution:
- monitor relevant state, control actions, resources and target response;
- check that assumptions remain valid;
- detect deviations and loss of observability;
- detect control instability and resource overcommitment;
- monitor coupled effects and cross-talk;
- record events and actual configuration;
- transition to a declared degraded or recovery path when necessary.

Monitoring must not assume that every hazardous state is directly observable. An unobservable hazard requires design prevention, conservative operating restrictions or another justified control.

### Gate D — Completion assurance

At nominal completion:
- distinguish execution completion from physical postcondition satisfaction;
- verify required postconditions using suitable evidence;
- check residual fields, stored energy, momentum and target state;
- reconcile source/resource ledgers;
- confirm no required termination or recovery action remains;
- record UNKNOWN or PARTIAL outcomes honestly.

### Gate E — Post-operation review

After execution:
- preserve execution logs and configuration identity;
- review anomalies, near misses and unexpected effects;
- update hazard scenarios and evidence;
- investigate calibration drift and model discrepancy;
- decide whether the qualification remains valid;
- identify any affected modules, dependants or future spell instances.

A spell should not be marked “successful” merely because the intended visible effect occurred.

## 14. Runtime monitoring and safe-state policy

WP-B4.16 established that there is no universal safe state and no universal fail-off rule. This stage retains that conclusion.

A monitoring and response policy should state:

- which variables are monitored;
- which states are estimated rather than directly measured;
- uncertainty and freshness limits;
- what deviations trigger warning, degraded operation, interruption or termination;
- which control actions are allowed in each state;
- how authority revocation affects active operations;
- what physical residuals may remain after control stops;
- what evidence is required before recovery or reactivation.

The safe response depends on the physical process. Abruptly removing a sustaining control may be safer for one operation and dangerous for another. Therefore, “stop everything” cannot be the default recovery law.

### 14.1 Monitoring gaps

A system can be unsafe because a critical variable cannot be observed in time, even when no sensor has technically failed.

If a claim depends on continuous knowledge of a variable, the assurance case must justify:
- the measurement channel;
- the sampling and response rate;
- the uncertainty;
- the calibration;
- the relation between measurement and actual physical state;
- the consequences of missing or delayed data.

## 15. Compositional assurance and global hazards

WP-B4.19–B4.22 developed concurrency, contracts, interfaces and module composition. WP-B4.23 added dependency and authority governance. This report adds a critical limitation:

**Local module assurance does not automatically compose into global spell assurance.**

A module can satisfy its contract in isolation while the complete spell violates a global invariant because of:
- shared mana fields;
- target backreaction;
- common source limits;
- measurement interference;
- time ordering and latency;
- shared control bandwidth;
- aggregate resource exhaustion;
- authority conflicts;
- common environmental disturbances;
- unexpected interactions among individually valid effects.

### 15.1 Assume–guarantee and rely–guarantee

A module's guarantee is conditional on its assumptions. Composition is justified only when the surrounding system establishes those assumptions and the combined guarantees preserve the global properties.

For concurrent modules, rely–guarantee reasoning is useful: each module states what it assumes about other concurrently executing modules and what it guarantees in return.

### 15.2 Global invariants

Candidate global invariants include:
- total resource accounting remains consistent across modules;
- no module exceeds its capability grant;
- target identity remains valid for the effect being applied;
- coupled field/target interactions remain within justified limits;
- termination and residual-state obligations remain visible;
- no module's local completion declaration hides an unresolved global postcondition.

These are assurance obligations, not selected physical laws.

### 15.3 Independence and separation of duties

For high-consequence operations, the person or process that develops a spell should not be the sole reviewer of its safety case. Independent review should challenge:
- hazard completeness;
- physical assumptions;
- test coverage;
- evidence interpretation;
- configuration identity;
- residual-risk acceptance.

The required degree of independence should scale with consequence and uncertainty. This report does not define a fictional regulatory institution or mandatory authority hierarchy.

## 16. Configuration identity, evidence validity and requalification triggers

An assurance case applies to a configuration, not just a name.

The immutable assurance baseline should identify:
- Arcana source and language version;
- semantic interpretation;
- Construction representation and version;
- spell and module contract versions;
- exact implementation versions;
- full dependency lock;
- physical model and parameter set;
- calibration/evidence versions;
- target and environment envelope;
- authority policy and grants;
- monitoring and recovery procedures.

### 16.1 Change-impact triggers

Reassessment is required when a material change occurs, including:
- module implementation or dependency change;
- contract/interface or Arcana semantic change;
- Construction change;
- physical-model change;
- target class or target-response evidence change;
- calibration expiry or drift;
- altered operating envelope;
- new concurrency pattern;
- authority policy or revocation behaviour change;
- monitoring or recovery procedure change;
- incident, near miss or contradictory measurement;
- evidence becoming stale or invalid.

Not every change requires repeating every test. The impact analysis should identify which claims are affected and what evidence is necessary to restore them.

### 16.2 Assurance debt

Unresolved assumptions, incomplete evidence, untested interactions and deferred hazard controls accumulate assurance debt. This debt should be visible and owned, not hidden in a general “provisional” label.

A configuration with high assurance debt may remain a research prototype but should not be described as operationally qualified.

## 17. Akira, Logos and Witness: attribution and evidence limits

This section applies the architecture cautiously to established story elements. It adds no new character mechanics.

### 17.1 Akira and Logos

Akira and Logos must remain separately attributable in the execution record where the distinction matters.

A record may need to distinguish:
- Akira's declared intent and decisions;
- Logos's observations, inferences and recommendations;
- Logos-generated control or casting actions;
- Akira-approved or overridden actions;
- the physical system's actual response;
- the evidence used to verify the outcome.

Logos's internal assistance does not itself establish that an operation is safe. Its confidence is not physical evidence. Its ability to execute an action does not grant permission or prove that the action is feasible.

Akira's growing skill remains distinct from Logos's assistance. A successful joint operation should not automatically be recorded as proof of Akira's independent proficiency.

### 17.2 Witness

The established description of Witness is that it allows the user to see everything about anything and floods them with information. Its precise mechanism, scope, interpretation and limitations remain unresolved.

For assurance purposes, **information access is not the same as validated knowledge**. Even an extraordinary information source would still require:
- correct interpretation;
- discrimination between relevant and irrelevant data;
- temporal validity;
- provenance and confidence;
- a way to establish that the information answers the specific safety question.

This is not a nerf or new limitation imposed on Witness. It is a statement that the current description does not yet define a validated safety-instrument mechanism. Witness must not be silently treated as an infallible substitute for measurement, verification or independent review.

## 18. Worked abstract example: temperature maintenance

This example reuses the abstract temperature-maintenance module family from WP-B4.22. It does not validate the candidate Arcana expression, define thermal mana coupling or select any physical equation.

### 18.1 Bounded claim

A hypothetical temperature-maintenance configuration is intended to maintain a qualified target within a specified temperature region for a declared duration under a defined environment.

The assurance case must first identify:
- what the target is;
- what “temperature” means for the target and measurement location;
- whether the target is uniform or heterogeneous;
- which region and duration are required;
- which environmental disturbances are included;
- what neighbouring objects may be affected;
- what residual state is acceptable.

### 18.2 Candidate hazards

- wrong object referenced;
- local hot or cold region not represented by the measurement;
- adjacent target receives unintended thermal effect;
- feedback uses stale temperature data;
- target changes during operation;
- sustaining control is interrupted while a hazardous gradient remains;
- shared source demand exceeds the available operational budget;
- module reports completion although the target is still outside the required region;
- residual field or target-state change remains after termination.

### 18.3 Candidate constraints

- target identity and measurement location must be qualified before activation;
- measurement uncertainty and spatial coverage must be sufficient for the postcondition;
- the control plan must account for environmental disturbances within the envelope;
- off-target effects must be bounded by evidence;
- interruption behaviour must account for residual target and field state;
- completion must be based on verified postconditions, not merely a completed control schedule.

### 18.4 Evidence plan

- contract/interface review for the module chain;
- model analysis for the declared physical assumptions;
- controlled target-response measurements;
- calibration and uncertainty records;
- cross-talk tests using relevant neighbouring targets;
- dynamic tests under representative disturbances;
- interruption and recovery tests;
- independent review of the assurance argument;
- operational trial restricted to the qualified envelope.

A successful model test alone cannot establish the physical response. A successful single-target bench test cannot establish multi-target selectivity. A correct target temperature at one measurement point cannot prove that the entire target is within the required region unless the measurement strategy supports that inference.

### 18.5 Outcome states

At completion, the result should distinguish:
- **SATISFIED:** evidence supports all required postconditions;
- **VIOLATED:** evidence shows one or more postconditions failed;
- **PARTIAL:** some required effects occurred but the full contract was not achieved;
- **UNKNOWN:** evidence is insufficient to determine the outcome.

The exact status vocabulary should remain aligned with the contract framework rather than being replaced by a generic success/failure flag.

## 19. Integrated validation programme

The assurance architecture itself must be tested for contradictions and omissions before it is used as a basis for any executable spell system.

### 19.1 Structural consistency

1. Every top-level claim has a defined scope, configuration and envelope.
2. Every safety claim has a stated argument and evidence relationship.
3. Every material assumption has an owner and a validity condition.
4. Every defeater has a disposition or remains visibly unresolved.
5. Every hazard traces to a constraint or a reasoned acceptance.
6. Every constraint traces to implementation/control and verification evidence.
7. Every safety-critical requirement has a verification method.
8. Every evidence item identifies the configuration and conditions to which it applies.
9. Every residual risk has an identified decision authority.
10. No UNKNOWN safety-critical precondition is silently promoted to SATISFIED.

### 19.2 Cross-stage consistency

11. WP-B4.16 failure, degradation and recovery states are represented.
12. WP-B4.17 observability, inference and calibration limits are preserved.
13. WP-B4.18 skill and Logos assistance remain separately attributable.
14. WP-B4.19 concurrency and interruption hazards are represented.
15. WP-B4.20 lifecycle states and postcondition evidence remain distinct.
16. WP-B4.21 contract proof obligations and UNKNOWN states are preserved.
17. WP-B4.22 interfaces, effects and version identities are represented.
18. WP-B4.23 dependency, trust, capability and revocation controls are represented.
19. Local contract satisfaction is not treated as proof of global safety.
20. Revocation and cancellation do not imply reversal of physical effects.

### 19.3 Evidence and operational tests

21. Formal proof claims are limited to the formal model.
22. Model tests state their parameter and state-space coverage.
23. Physical measurements state calibration, uncertainty and scope.
24. Operational evidence is restricted to the tested envelope.
25. Runtime monitoring is assessed for latency, observability and failure.
26. Interruption, recovery and residual-state tests are included where relevant.
27. Change-impact analysis identifies which assurance claims become stale.
28. Near misses and contradictory evidence reopen affected claims.
29. Independent review is proportionate to consequence and uncertainty.
30. The assurance case does not imply standards compliance or certification that has not occurred.

No numerical mana simulation is performed or authorised by this report.

## 20. Gate audit

| Gate | WP-B4.24 contribution | Status |
|---|---|---|
| G1 — Field ontology | Assurance claims are model- and configuration-specific; no ontology selected | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Frames, timing and propagation appear as assurance conditions; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Runtime timing and feedback must respect actual propagation; exact bound interpretation unresolved | OPEN |
| G5 — Constitutive law | Physical-model adequacy is a prerequisite for physical claims; no law selected | OPEN |
| G6 — Matter coupling | Hazard and evidence architecture requires explicit coupling model; none selected | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Residual impulse and global resource accounting remain assurance obligations; partition unresolved | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Evidence and budgets require dimensional validity; mana units remain undefined | OPEN |
| G9 — Numerical purpose | Validation programme defined; no numerical mana simulation authorised | OPEN |

No gate is closed.

## 21. Conclusions

1. Spell safety is a bounded claim about an exact configuration, operating envelope, stakeholders and loss set—not a permanent property of a spell name.
2. Assurance, verification, validation, qualification, certification, authorisation and operational acceptance are distinct.
3. A structured assurance case should connect claims, context, assumptions, arguments, evidence, defeaters and residual risk.
4. Hazard analysis must include unsafe interactions and control failures, not only component faults.
5. STPA, FMEA/FMECA, FTA, HAZOP and bow-tie methods are complementary tools with different strengths and limits.
6. Hazards must trace into constraints, requirements, contracts, implementation, evidence, runtime monitoring and recovery.
7. Formal proof establishes properties of a model under assumptions; it does not establish that the model represents the physical world.
8. Evidence must be claim-specific, configuration-specific and accompanied by validity limits.
9. Risk analysis must preserve uncertainty and avoid false numerical precision.
10. Qualification is restricted to a declared operational envelope; UNKNOWN and OUTSIDE conditions cannot silently pass.
11. Assurance spans design, pre-activation, runtime, completion and post-operation review.
12. There is no universal safe-state or fail-off policy.
13. Local module assurance does not establish global safety in a coupled, concurrent spell.
14. Configuration changes, calibration drift, new hazards and contradictory evidence trigger impact assessment and possible requalification.
15. Akira's actions, Logos's assistance and physical outcomes should remain separately attributable.
16. Witness's information access is not yet a defined, validated safety-instrument mechanism.
17. No spell is certified, qualified or approved by this research stage.
18. No Arcana syntax, Construction dataflow, authority hierarchy, physical law, numerical threshold, canon change or numerical mana simulation is selected.

## 22. Recommended next stage — WP-B4.25

Proceed to **Integrated Spell Assurance Validation: Traceability, Evidence Coverage, Change Impact and Adversarial Review**.

WP-B4.25 should stress-test the assurance architecture against deliberately difficult cases:
- apparently valid spells with incorrect physical assumptions;
- correct modules whose composition creates global hazards;
- stale but internally consistent evidence;
- hidden target heterogeneity;
- partial execution followed by cancellation;
- revoked dependencies during active operation;
- concurrent resource contention;
- false confidence from incomplete observability;
- Logos-assisted actions with unclear attribution;
- changes that invalidate only part of a safety case.

The next stage should determine whether the proposed assurance case can detect missing evidence, invalid assumptions, stale qualification and misleading success claims before any executable spell engine is considered.

## 23. Canon and simulation boundary

**No canon changes are made.** No safety law, universal risk scale, qualification institution, mandatory certification authority, target-consent mechanism, Logos authority, Witness mechanism, Arcana syntax, Construction interface or physical coupling is selected.

**No numerical mana simulation is authorised.** This is a safety and assurance architecture study. The physical field model, constitutive law, matter coupling, units, source/target interfaces, calibration and numerical purpose remain gated by the existing G1–G9 audit.

## 24. Method references

These sources support the assurance, hazard-analysis and systems-engineering methods used in this report. They do not establish that fictional mana behaves like software or any particular engineered physical system.

1. NASA, *Systems Engineering Handbook*, NASA/SP-2016-6105 Rev. 2 (2016), especially §2.4 (verification and validation), §5.3 (product verification) and §5.4 (product validation). Official PDF: https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf. Supports the distinction between requirement compliance and intended-use validation, plus configuration-aware evidence capture.
2. ISO/IEC/IEEE 15026-2:2022, *Systems and software engineering — Systems and software assurance — Part 2: Assurance case*. Official standard page: https://www.iso.org/standard/80625.html. Specifies assurance-case structure and terminology and applies to developing and maintaining assurance cases.
3. UK Ministry of Defence, Acquisition Safety and Environmental Management System (ASEMS), “Goal Structuring Notation and Claim Trees”: https://www.asems.mod.uk/toolkit/goal-structuring-notation-and-claim-trees. Discusses claim-tree usefulness and cautions against apparent rigour from weak or oversimplified arguments.
4. Nancy G. Leveson and John P. Thomas, *STPA Handbook*, MIT-STAMP-001 (March 2018): https://psas.mit.edu/get_file.php?name=STPA_Handbook.pdf. Explains STPA, unsafe control actions, system interactions, control structures and causal scenarios.
5. Federal Aviation Administration, *Safety Risk Management Guidance* (June 2024): https://www.faa.gov/media/80661. Describes FMEA/FMECA and their relationship to broader hazard analysis.
6. UK Health and Safety Executive, “Managing risks and risk assessment at work — Steps needed to manage risk”, updated 16 October 2026: https://www.hse.gov.uk/simple-health-safety/risk/steps-needed-to-manage-risk.htm. Describes hazard identification, risk assessment, controls, recording and review.
7. NASA, *Systems Engineering Handbook*, §6.5 Configuration Management, official NASA reference: https://www.nasa.gov/reference/6-5-configuration-management/. Supports configuration baselines, controlled changes and impact assessment.

The transfer is methodological: complex systems need explicit safety claims, traceable controls, evidence matched to claims, configuration identity and continuous review. The fictional world's physical laws and institutions remain open.
