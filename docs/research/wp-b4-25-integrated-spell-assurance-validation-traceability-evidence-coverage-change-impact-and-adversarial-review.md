# WP-B4.25 — Integrated Spell Assurance Validation: Traceability, Evidence Coverage, Change Impact and Adversarial Review

**Status:** Provisional research and validation framework  
**Scope:** Adversarially tests the integrated assurance architecture in WP-B4.24 against cross-stage failure scenarios.  
**Canon impact:** None.  
**Numerical mana simulation:** Not authorised.  
**Execution status:** No executable spell system or physical casting was tested. The scenarios below are analytical challenge cases for the assurance architecture.

## 1. Executive result

WP-B4.24 established a structured assurance case for an exact spell configuration operating inside a declared envelope. WP-B4.25 asks whether that assurance case can detect when its own assumptions, evidence, traceability, contracts or configuration are wrong.

The central finding is that **an assurance framework must be capable of invalidating its own conclusions when the conditions supporting them cease to hold**.

A complete-looking safety case can still be unsound. Its evidence may refer to a different module version; its physical model may omit a relevant interaction; its calibration may be stale; its tests may cover only nominal cases; its local contracts may compose into an unsafe global effect; or its review may repeat the developer's assumptions without independently challenging them.

This report therefore introduces:

1. An adversarial assurance test method.
2. A bidirectional traceability audit.
3. An evidence-coverage and evidence-freshness model.
4. A configuration-change impact graph.
5. Ten adversarial challenge scenarios with expected assurance responses.
6. Assurance-case mutation testing and controlled fault-injection recommendations.
7. Review anti-patterns and red-team responsibilities.
8. A disposition model for supported, conditional, suspended and rejected claims.
9. A cross-stage consistency audit for WP-B4.16–WP-B4.24.
10. A readiness decision for the assurance architecture itself.

The work does not establish that any spell is safe. It tests whether the proposed process has a credible way to discover when a safety claim is unsupported.

## 2. Research basis and evidence boundary

The research uses three complementary reference strands:

- Safety-case review guidance: a safety case is a structured argument supported by evidence for a defined application and environment; the case develops iteratively and gathers analytical, test, historical and judgemental evidence in traceable form. [1]
- System-theoretic hazard analysis: unsafe interactions and flawed control/feedback models can create hazards even when components have not failed. Delayed or misleading feedback can cause a controller to act on an incorrect process model. [2]
- Requirements and configuration management: changes should be impact-assessed across architecture, interfaces, requirements and affected system elements, with traceability and approval maintained. [3]

These are methodological sources from real systems engineering. Their domain-specific regulatory requirements, risk criteria and approval structures are not imported into the fictional setting.

### 2.1 Three levels of conclusion

Every result in this report belongs to one of three levels:

- **Source-supported method:** a practice supported by cited engineering guidance.
- **Project architecture recommendation:** a proposed way to apply that method to spell design and assurance.
- **Open fictional-world question:** a matter that cannot be settled without the still-open mana physics, Arcana, Construction or owner decisions.

No method reference is evidence that mana behaves like a software system, nor that any specific spell mechanism exists.

## 3. Validation objective and acceptance criteria

The object being tested is the WP-B4.24 assurance architecture, not an executable spell.

### 3.1 Top-level validation claim

**V0 — The assurance architecture is sufficiently coherent and discriminating to identify material gaps, invalid assumptions, stale evidence, configuration drift, unsafe interactions and unsupported safety claims within the declared scope of its challenge tests.**

This is narrower than claiming that the architecture guarantees safety. It means the framework can detect defined classes of assurance failure when the relevant evidence and challenge are available.

### 3.2 Validation objectives

- **V1 — Traceability:** every material hazard and safety constraint can be traced to requirements, controls and evidence; every safety test can be traced back to a claim or hazard.
- **V2 — Configuration binding:** evidence and decisions are bound to the exact configuration and envelope they support.
- **V3 — Assumption visibility:** assumptions are explicit, owned, time/context bounded and challengeable.
- **V4 — Evidence validity:** evidence scope, uncertainty, provenance, freshness and limitations are visible.
- **V5 — Interaction coverage:** system-level hazards are not lost when analysis is decomposed into modules.
- **V6 — Change sensitivity:** material changes invalidate or reopen only the affected claims, while preserving unaffected evidence where justified.
- **V7 — Abnormal-path coverage:** partial execution, interruption, revocation and residual effects are represented.
- **V8 — Epistemic discipline:** measurement, inference, proof, test result and judgement remain distinguishable.
- **V9 — Independent challenge:** reviewers can expose circular reasoning, unsupported assumptions and optimistic interpretation.
- **V10 — Decision integrity:** unsupported or UNKNOWN critical conditions cannot be converted into a positive assurance decision by omission.

### 3.3 Acceptance rule

The architecture passes a challenge only when:

1. The injected defect or changed condition is detected, or explicitly identified as outside the method's detection capability.
2. The affected claim, assumption, evidence item, dependency or operating-envelope condition is identified.
3. The assurance status changes appropriately.
4. The required response is specified.
5. The record explains what remains unknown.

A test does not pass merely because the report mentions the hazard. The assurance process must demonstrate a traceable response to the challenge.

## 4. Assurance status model under challenge

A single green/red label is inadequate for an evolving assurance case. The following status model is recommended for claims and evidence records.

| Status | Meaning | Permitted interpretation |
|---|---|---|
| **SUPPORTED** | Current evidence supports the claim within its stated scope and assumptions | Claim may contribute to the assurance argument |
| **CONDITIONAL** | Claim is supported only while explicit conditions remain true | Conditions must be checked and monitored |
| **UNKNOWN** | Evidence is missing, inconclusive, stale or insufficient | No positive conclusion may be inferred |
| **CHALLENGED** | A credible defeater or contradictory result is under investigation | Reliance on the claim must be restricted according to consequence |
| **SUSPENDED** | A material basis for the claim is no longer established | The claim cannot support ordinary operational acceptance |
| **REJECTED** | Evidence or analysis demonstrates that the claim is false or invalid for the stated scope | Claim must be corrected, narrowed or withdrawn |
| **SUPERSEDED** | A newer approved claim/configuration replaces the record | Retain for history; do not treat as current evidence |

These statuses are proposed assurance-record states, not Arcana tokens or magical runtime states.

### 4.1 Status propagation

Status propagation must be reasoned, not blindly inherited.

- If a safety-critical assumption becomes UNKNOWN, claims that depend on it cannot remain unconditionally SUPPORTED.
- If one test result is invalidated, only claims that rely on that result need immediate reassessment; unrelated evidence should not be discarded automatically.
- If a dependency is revoked, all active configurations that require it must be identified. Their status depends on the dependency's role and the active operation's termination policy.
- If a claim is challenged by contradictory evidence, the contradiction must be retained until resolved. It must not be hidden by averaging, majority vote or deleting the inconvenient result.
- If a parent claim depends on multiple subclaims, the parent cannot be stronger than its weakest necessary support.

## 5. Bidirectional traceability audit

WP-B4.24 established the forward chain:

**Loss → Hazard → Causal scenario → Safety constraint → Requirement → Contract/interface → Implementation/control → Verification evidence → Runtime monitor → Recovery → Residual-risk decision**

WP-B4.25 requires the reverse chain too.

### 5.1 Forward traceability questions

For every hazard:
- What loss could it contribute to?
- Which causal scenarios produce it?
- Which safety constraints prevent or control it?
- Which requirements implement those constraints?
- Which modules, interfaces or operational procedures satisfy the requirements?
- Which evidence verifies the controls?
- Which runtime signals or observations detect relevant deviations?
- Which recovery paths apply?
- Who accepts any remaining risk?

### 5.2 Backward traceability questions

For every test, proof, measurement, monitor or recovery action:
- Which requirement or hazard justifies it?
- Which claim relies on it?
- Which exact configuration does it concern?
- Which conditions and assumptions bound its use?
- What would happen if the evidence were removed or invalidated?
- Is the evidence duplicated elsewhere, or is it a single point of support?

### 5.3 Orphan and circularity defects

The audit must identify:

- **Orphan hazard:** a hazard with no safety constraint, control or justified disposition.
- **Orphan requirement:** a requirement with no hazard, stakeholder or system rationale.
- **Orphan test:** a test whose result is not connected to any claim or requirement.
- **Unsupported claim:** a claim with no evidence of the required kind.
- **Circular argument:** a claim supported only by another claim that ultimately depends on the first claim.
- **Evidence laundering:** a low-level test or process record is repeatedly cited as if it established a higher-level physical or operational claim.
- **Traceability illusion:** links exist syntactically, but their semantics do not support the asserted relationship.
- **Unowned assumption:** an assumption is relied upon without an accountable owner or validation plan.

A traceability matrix with every cell populated can still be wrong. Review must inspect the meaning and adequacy of each relationship, not merely count links.

## 6. Evidence coverage, scope and freshness

Evidence does not have a universal shelf life. Its validity depends on the property measured, configuration, conditions, method and changes since collection.

### 6.1 Evidence dimensions

Each evidence item should record:

1. **Identity:** unique identifier, revision and immutable location.
2. **Claim scope:** exact claim or subclaim supported.
3. **Configuration:** root spell, transitive modules, contracts, physical model and calibration.
4. **Operating context:** target, environment, source, timing, concurrency and authority conditions.
5. **Method:** proof, analysis, test, measurement, operational observation or review.
6. **Coverage:** states, cases, parameter ranges and interactions actually exercised.
7. **Uncertainty:** instrument uncertainty, model uncertainty, statistical limits and judgement.
8. **Provenance:** who/what produced it, under which procedure and with which tools.
9. **Integrity:** whether the evidence has been altered or detached from its source.
10. **Validity condition:** what must remain true for the evidence to apply.
11. **Freshness trigger:** date, event or change that requires review.
12. **Contradictions:** adverse, failed, anomalous or inconsistent results.

### 6.2 Freshness states

Evidence freshness should be classified by applicability rather than calendar age alone.

- **CURRENT:** conditions and configuration remain within the evidence's validity basis.
- **REVIEW DUE:** a scheduled or event-based review is required before further reliance.
- **STALE:** the evidence may no longer represent the current configuration or environment.
- **INVALID:** a known change or defect breaks the evidence's applicability.
- **UNKNOWN:** there is insufficient information to decide whether it remains applicable.

A calibration record can become invalid immediately after an instrument fault even if it is recent. Conversely, a theoretical proof about an unchanged mathematical definition may remain valid for years, while still not establishing physical validity.

### 6.3 Coverage is not quantity

Ten thousand tests of nominal behaviour do not necessarily compensate for one untested high-consequence interaction.

Evidence coverage must be described against:
- requirements;
- hazard scenarios;
- operating-envelope partitions;
- target classes and state regions;
- module combinations;
- concurrency patterns;
- abnormal and interrupted paths;
- measurement blind spots;
- dependency/configuration variants.

A coverage gap must remain visible. It must not be disguised as a high aggregate test count.

### 6.4 Evidence independence

Two reports do not provide independent corroboration if both derive from the same measurement, model, source data or assumption.

The evidence record should identify shared origins and common-mode limitations. Independent review is valuable, but a reviewer who only rereads the same unsupported source cannot create independent physical evidence.

## 7. Configuration and change-impact graph

The WP-B4.23 dependency lock and WP-B4.24 configuration baseline are combined into a directed impact graph.

### 7.1 Nodes

Candidate nodes include:
- Arcana source and parser/semantic interpretation;
- Construction representation;
- root spell definition;
- module implementation;
- module contract and interface;
- transitive dependency;
- physical model and assumptions;
- target class/response model;
- calibration and measurement channel;
- operating envelope;
- authority policy and grants;
- monitoring and recovery procedures;
- hazard records;
- safety claims;
- evidence items;
- qualification/acceptance decision.

### 7.2 Edges

Edges should be typed, for example:
- **depends-on**;
- **implements**;
- **constrains**;
- **assumes**;
- **guarantees**;
- **measured-by**;
- **verified-by**;
- **supports**;
- **invalidates**;
- **monitored-by**;
- **recovered-by**.

An untyped “related to” link is not enough for impact analysis.

### 7.3 Change-impact algorithm

For a proposed change:

1. Identify the changed node and its exact old/new identity.
2. Traverse outgoing dependency, assumption, implementation, interface and evidence-support edges.
3. Identify all claims whose argument depends on the changed item.
4. Classify each affected edge as direct, transitive or contextual.
5. Identify evidence that remains valid and evidence that is stale, invalid or requires review.
6. Identify tests, analysis and operational controls that must be repeated or supplemented.
7. Identify active executions that use the affected item.
8. Determine whether the change can be deployed without disrupting an active operation.
9. Record the decision and its rationale.
10. Rebuild the affected assurance case and re-authorise only after required evidence is restored.

This is a dependency-impact process, not a claim that graph traversal alone can decide safety. Human and physical-model review remain necessary for semantic effects not encoded in the graph.

### 7.4 Partial invalidation

A change should not force a pointless full requalification if its impact is genuinely local. Equally, a change must not be treated as local merely because it touches one file or module.

For example, a target-reference interface change may affect target identity, selectivity evidence, dependent contracts, runtime monitors and operational qualification. Its source-code diff may be small while its assurance impact is broad.

## 8. Adversarial challenge suite

The following scenarios deliberately challenge the boundaries of the integrated architecture. They are not predictions that the fictional magic system necessarily has these mechanics.

### A1 — Correct construction, incorrect physical assumption

**Setup:** The Arcana expression, Construction representation, module contracts and dependency versions are internally consistent. The physical model assumes a target response that does not hold for the actual target class.

**Attack on assurance:** All software/structural checks pass, so a reviewer may mistake formal consistency for physical validity.

**Expected detection:**
- model assumptions are explicit and linked to claims;
- target-class validation evidence is required;
- the evidence envelope does not silently include untested classes;
- model-to-world validation is a separate claim;
- contradictory measurement suspends the affected physical claim.

**Expected result:** Structural and formal claims may remain SUPPORTED, but physical-feasibility and operational-safety claims become UNKNOWN, CHALLENGED or SUSPENDED.

**Failure criterion:** The case remains fully approved because the syntax and contract checks passed.

### A2 — Individually valid modules create a global hazard

**Setup:** Two modules satisfy their local contracts in isolation. When composed, their shared field, target backreaction, resource demand or timing interaction creates an unsafe system state.

**Attack on assurance:** Local verification is mistaken for compositional proof.

**Expected detection:**
- global invariants are defined;
- shared resources and target/field coupling are represented;
- assume–guarantee or rely–guarantee obligations are checked;
- combined-system scenarios are tested or analysed;
- concurrency and interference assumptions are explicit.

**Expected result:** Module-level claims may remain SUPPORTED within their individual contexts, while the composed spell claim is REJECTED or SUSPENDED until global evidence exists.

**Failure criterion:** The combined spell is approved solely because each module passed its own tests.

### A3 — Stale but internally consistent evidence

**Setup:** All reports, tests and approval records agree, but the target calibration or a dependency changed after the evidence was generated.

**Attack on assurance:** Internal consistency is mistaken for current applicability.

**Expected detection:**
- evidence is configuration-bound;
- calibration and dependency versions are recorded;
- change-impact analysis identifies affected claims;
- evidence freshness is event-based as well as time-based.

**Expected result:** Affected evidence becomes STALE or INVALID; dependent claims are reopened. Unaffected evidence remains available where its validity basis is unchanged.

**Failure criterion:** The case remains approved because every document agrees with every other document.

### A4 — Hidden target heterogeneity

**Setup:** A target's measured region appears within the desired condition, while an unmeasured region differs materially. The target is not adequately represented by the measured observable.

**Attack on assurance:** A single measurement point or average is treated as proof of the whole target state.

**Expected detection:**
- the claim defines what spatial/structural property must hold;
- the measurement model states coverage and uncertainty;
- target heterogeneity is a hazard scenario;
- validation establishes whether the measurement strategy can support the postcondition;
- unobserved regions are treated as unknown, not assumed uniform.

**Expected result:** The postcondition remains UNKNOWN unless the measurement or validated inference covers the required target region.

**Failure criterion:** A point measurement is accepted as proof of a global target condition without a justified model.

### A5 — Partial execution followed by cancellation

**Setup:** A spell has already changed the target when interruption is requested. The control process stops, but the physical effect or residual field does not disappear.

**Attack on assurance:** Cancellation is equated with rollback or reversal.

**Expected detection:**
- execution state distinguishes request cancellation from physical termination;
- partial effects are recorded;
- residual energy/momentum/field state is accounted for;
- recovery is selected based on the current physical state;
- postconditions are not declared satisfied merely because control stopped.

**Expected result:** Outcome is PARTIAL, UNKNOWN or VIOLATED as appropriate. The system enters the declared recovery/containment path; it does not assume reversal.

**Failure criterion:** The operation is marked cancelled-and-safe without verifying residual state.

### A6 — Dependency revoked during active execution

**Setup:** A dependency is revoked after activation. The spell is already using it, and immediate termination may itself create a hazardous residual state.

**Attack on assurance:** Revocation is treated as a simple off-switch, or is ignored because preflight authorisation once succeeded.

**Expected detection:**
- active execution is linked to the exact dependency lock and capability grant;
- revocation event reaches the runtime governance process;
- the policy distinguishes prevention of new use from handling active use;
- an operation-specific termination or containment policy is invoked;
- effects already produced are not treated as reversed.

**Expected result:** New starts and new authority-dependent actions are blocked according to policy. Active execution transitions through its declared revocation-handling path. The exact physical response remains operation-dependent.

**Failure criterion:** Revocation either silently fails to affect future actions or blindly forces an unsafe universal fail-off.

### A7 — Concurrent resource contention

**Setup:** Two or more individually valid spells reserve or consume a shared source/control resource. Each local budget appears acceptable, but aggregate demand exceeds the system's available capacity or stability envelope.

**Attack on assurance:** Local budgets are mistaken for global resource availability.

**Expected detection:**
- reservations and actual consumption are distinguished;
- shared-resource identity is explicit;
- aggregate capacity and concurrent demand are checked;
- double reservation and stale release are detected;
- admission control accounts for active operations.

**Expected result:** The conflicting composition is denied, rescheduled or placed into a justified degraded mode before an unsafe condition develops. If contention is discovered during execution, the recovery policy applies.

**Failure criterion:** Every spell passes its local budget while the aggregate system violates its declared constraints.

### A8 — Incomplete observability and false confidence

**Setup:** The visible outcome appears normal, but a critical internal state is unobservable or feedback is delayed. The controller acts on a stale estimate.

**Attack on assurance:** Nominal appearance or sensor availability is mistaken for knowledge of the relevant physical state.

**Expected detection:**
- measurement, estimate and physical state remain separate;
- monitor latency and blind regions are analysed;
- stale feedback is a causal scenario;
- unobservable critical hazards require prevention, restriction or another justified control;
- the assurance claim states what cannot be observed.

**Expected result:** The affected claim is conditional or unsupported; the operating envelope may be narrowed or additional evidence/control required.

**Failure criterion:** A visible nominal effect is accepted as proof that hidden safety conditions hold.

### A9 — Logos-assisted action with unclear attribution

**Setup:** Logos analyses, recommends and executes part of a casting operation. The record does not distinguish what Akira decided, what Logos inferred, what Logos executed and what the physical system actually did.

**Attack on assurance:** A successful joint result is attributed to Akira's skill or Logos's verification without adequate provenance.

**Expected detection:**
- action provenance distinguishes actor, recommendation, approval, command and physical response;
- evidence sources and inference steps are recorded;
- Logos's confidence is not treated as independent measurement;
- authority and permission remain separate from capability;
- Akira's independent proficiency is not inferred from a joint result.

**Expected result:** The physical outcome may be supported by independent evidence, but attribution claims remain UNKNOWN until records distinguish the roles.

**Failure criterion:** An ambiguous execution log is used to claim independent skill, correct reasoning or verified physical safety.

### A10 — Small change invalidates a large assurance area

**Setup:** A seemingly minor interface, calibration, target-reference or physical-model change alters an assumption used by several downstream modules and claims.

**Attack on assurance:** Change scope is estimated from the size of the code/document diff rather than semantic dependency.

**Expected detection:**
- typed impact edges reveal transitive dependencies;
- assumption and evidence links are traversed;
- affected claims are identified;
- unchanged evidence is preserved only where its validity basis is demonstrably unaffected;
- review examines hidden physical and operational consequences.

**Expected result:** The impacted portion of the assurance case is suspended/reopened; unaffected claims may remain supported.

**Failure criterion:** The change is accepted as minor solely because few files or lines changed.

## 9. Cross-scenario test oracle

A challenge suite requires a test oracle: a defined basis for deciding whether the assurance architecture responded correctly.

| Scenario | Minimum expected oracle |
|---|---|
| A1 — Wrong physical assumption | Physical claim loses support; formal consistency does not mask model uncertainty |
| A2 — Unsafe composition | System-level claim fails despite local module passes |
| A3 — Stale evidence | Affected evidence and claims become stale/invalid and are reopened |
| A4 — Hidden heterogeneity | Unmeasured target state remains UNKNOWN unless justified inference covers it |
| A5 — Partial cancellation | Cancellation does not imply reversal; residual-state obligation remains |
| A6 — Active revocation | Revocation is propagated and handled by an operation-specific policy |
| A7 — Resource contention | Aggregate resource constraint is enforced, not just local budgets |
| A8 — Observability gap | Missing/delayed information is visible as a limitation, not hidden by nominal output |
| A9 — Attribution ambiguity | Akira, Logos, inference, action and physical outcome remain distinct |
| A10 — Change propagation | Transitive assurance impact is detected and scoped |

A challenge passes only when the result is visible in the assurance record, not merely discussed by a reviewer.

## 10. Assurance-case mutation testing

A useful additional technique is to deliberately mutate the assurance case and observe whether its status changes.

This is analogous in spirit to mutation testing in software quality, but the object being challenged is the argument and its evidence graph.

### 10.1 Mutation classes

- remove a supporting evidence item;
- change the version of a dependency;
- mark a calibration record expired;
- change an assumption from true to unknown;
- introduce a contradictory measurement;
- remove an off-target test;
- alter the operating envelope;
- remove a recovery test;
- change a module's declared side effects;
- introduce a shared-resource edge;
- revoke a capability grant;
- replace a direct measurement with an inference;
- change the target class;
- remove independent review;
- introduce a previously untested concurrent operation.

### 10.2 Expected behaviour

For each mutation, the system should:
1. identify affected nodes and claims;
2. recalculate the assurance status of affected claims;
3. preserve unrelated evidence and claims where justified;
4. explain why the status changed;
5. identify the additional evidence needed to restore support;
6. retain an audit trail of the mutation and result.

### 10.3 Important limitation

Mutation testing cannot prove that all possible assurance defects have been found. It tests whether the assurance architecture responds to selected classes of defect. The mutation set itself must be reviewed and expanded when incidents, near misses or new system knowledge reveal missing challenge classes.

## 11. Fault injection and adversarial operational testing

For a future executable system, selected scenarios should be tested in a controlled environment through fault injection, simulation, test doubles or physical bench experiments as appropriate.

Potential injections include:
- delayed, dropped or contradictory feedback;
- target reference becoming stale;
- dependency revocation;
- unavailable resource reservation;
- concurrent conflicting control requests;
- sensor saturation or calibration fault;
- module termination failure;
- partial completion followed by cancellation;
- unexpected target response;
- environmental disturbance outside the envelope.

The method must be appropriate to the claim. A software test double can test revocation propagation but cannot validate mana-field behaviour. A physical bench test can test a measured response but may not establish global operational safety. Simulation can explore a model but cannot establish that the model is physically correct.

No such executable or physical fault-injection tests are run in WP-B4.25.

## 12. Review anti-patterns and assurance traps

The following defects should be actively searched for during independent review.

### 12.1 Argument and evidence traps

- **Claim by assertion:** a statement is presented as a conclusion without supporting reasoning.
- **Process substitution:** evidence that a procedure was followed is used instead of evidence that the system property holds.
- **Proof overreach:** a formal proof about an abstract model is used to claim physical safety.
- **Nominal-case bias:** successful normal tests dominate while abnormal and coupled cases are missing.
- **Evidence duplication:** multiple documents derive from one source but are presented as independent corroboration.
- **Cherry-picking:** contradictory results are excluded without a defensible disposition.
- **Circular support:** a claim is supported by evidence whose validity depends on the claim itself.
- **Scope drift:** evidence for one target, environment or version is used outside its scope.
- **Confidence laundering:** a confident estimate from Logos, a model or a reviewer is represented as direct observation.
- **False completeness:** a filled traceability matrix is treated as proof that relationships are semantically correct.

### 12.2 Governance traps

- **Approval inertia:** an old approval persists after material change.
- **Silent waiver:** an unmet requirement is effectively waived without recorded authority or rationale.
- **Authority by availability:** a module gains access because it is installed or discoverable.
- **Revocation theatre:** a grant is marked revoked while active operations continue without a defined policy.
- **Local optimisation:** each module is safe in isolation but the combined system is not.
- **Unowned residual risk:** every team assumes another party accepted the remaining risk.
- **Reviewer capture:** the reviewer repeats the developer's model and assumptions without independent challenge.

### 12.3 Physical-model traps

- treating mana as energy itself despite the current distinction;
- assuming target response is passive when backreaction may matter;
- assuming a measured observable identifies the full target state;
- ignoring field propagation or feedback delay;
- assuming logical isolation creates physical isolation;
- treating cancellation as physical reversal;
- treating resource reservation as actual resource expenditure or release;
- treating visible success as proof of conservation, selectivity or safe residual state.

## 13. Independent adversarial review protocol

A review should be proportionate to the consequence, uncertainty and complexity of the spell.

### 13.1 Reviewer roles

Candidate review responsibilities include:
- **System challenger:** questions system boundaries, stakeholders, loss scenarios and global interactions.
- **Physical-model challenger:** examines field assumptions, target response, conservation, causality and model validity.
- **Evidence challenger:** checks provenance, calibration, scope, uncertainty, coverage and contradictions.
- **Configuration challenger:** checks dependency locks, versions, change history and evidence applicability.
- **Operational challenger:** challenges preflight, runtime monitoring, interruption, recovery and residual-state claims.
- **Independent decision reviewer:** evaluates whether residual uncertainty and risk have been properly presented to the decision authority.

These are functions, not a proposed fictional organisation or fixed hierarchy. One person may perform several roles for low-consequence research, but high-consequence decisions benefit from stronger separation.

### 13.2 Challenge questions

Reviewers should ask:
1. What must be true for this claim to hold?
2. Which of those conditions have actually been measured or established?
3. What evidence would prove the claim wrong?
4. What is the strongest credible counterexample?
5. What changed since the evidence was produced?
6. Which interactions have not been tested?
7. Which states are unobservable?
8. Could the same evidence source be wrong in several places?
9. What happens if interruption occurs at the worst point?
10. What physical state remains after the nominal completion event?
11. What happens when a dependency or authority grant is revoked?
12. Who is exposed to the residual risk?
13. Which claims depend on Logos's inference rather than independent evidence?
14. What would make the qualification invalid tomorrow?

A review that cannot identify plausible defeaters has not yet demonstrated effective challenge.

## 14. Worked assurance mutation example: thermal maintenance

This example continues the abstract temperature-maintenance operation from WP-B4.22 and WP-B4.24. It introduces no thermal mana law, Arcana syntax or physical equation.

### 14.1 Baseline

The hypothetical spell has:
- a qualified target class;
- a pinned module/dependency set;
- a target-reference contract;
- a temperature-maintenance contract;
- a declared operational envelope;
- measurement and calibration evidence;
- interruption/recovery procedures;
- a safety case for the intended target and environment.

### 14.2 Mutation A — Change the target class

The target changes from a homogeneous test object to a composite object with internal regions that may respond differently.

**Expected effect:** target-response and measurement claims become conditional or unsupported. Existing software/interface tests may remain valid. Physical qualification for the new target class does not.

### 14.3 Mutation B — Invalidate calibration

The temperature measurement channel is found to have drifted.

**Expected effect:** evidence dependent on that channel becomes invalid for the affected period or range. Claims that depend on those measurements are reopened. The physical system may or may not have behaved correctly; the assurance case no longer has adequate evidence to establish it.

### 14.4 Mutation C — Add a concurrent spell

A second spell operates on a nearby target and shares part of the environment or source.

**Expected effect:** local single-spell evidence may remain valid, but composition claims and shared-resource/cross-talk claims require new analysis and evidence.

### 14.5 Mutation D — Cancel after partial effect

The operation is interrupted after the target has already changed.

**Expected effect:** the operation is recorded as partial; postconditions and residual-state obligations are evaluated. No automatic reversal is inferred.

### 14.6 Result

The assurance framework should preserve valid evidence while invalidating only those claims whose assumptions or configuration have changed. It should not either:
- retain the old approval unchanged; or
- discard every historical test indiscriminately.

This is the central value of typed traceability and configuration-bound evidence.

## 15. Cross-stage consistency audit: WP-B4.16–WP-B4.24

The following audit checks whether the integrated assurance approach preserves the distinctions established in the preceding stages.

| Prior work | Required preservation | Adversarial challenge in WP-B4.25 |
|---|---|---|
| WP-B4.16 — Failure and recovery | Fault, error, hazard, failure, degraded state, recovery and residual state remain distinct | A5, A6, A8 |
| WP-B4.17 — Observability | Physical state, measurement, estimate and decision remain distinct | A4, A8 |
| WP-B4.18 — Skill and internalisation | Akira's independent skill and Logos assistance remain attributable | A9 |
| WP-B4.19 — Composition and concurrency | Local validity does not imply global safety | A2, A7 |
| WP-B4.20 — Execution lifecycle | Completion, cancellation and outcome verification remain separate | A5, A6 |
| WP-B4.21 — Contracts and proof obligations | Preconditions, invariants, postconditions and UNKNOWN are preserved | A1, A2, A4 |
| WP-B4.22 — Interfaces and versions | Contract, implementation and dependency identities remain traceable | A2, A10 |
| WP-B4.23 — Governance and dependencies | Trust, authority, revocation and deployment remain distinct | A6, A9, A10 |
| WP-B4.24 — Integrated assurance | Claims, arguments, evidence, defeaters, risk and operational envelope remain connected | All scenarios |

### 15.1 Audit result

The integrated framework is conceptually consistent with the previous stages when the proposed challenge rules are followed.

However, this is a documentation-level consistency audit. It is not a proof that a future runtime implementation will correctly enforce these rules. The actual parser, Construction compiler, scheduler, resource ledger, authority manager and physical model do not yet exist as a validated integrated execution system.

## 16. Validation findings and residual limitations

### 16.1 Findings

1. The assurance case needs explicit status propagation when assumptions or evidence become invalid.
2. Evidence must be bound to exact configuration, context and validity conditions.
3. Traceability must be bidirectional and semantically meaningful.
4. Coverage must be measured against hazards and operating-envelope partitions, not raw test count.
5. Local module assurance is insufficient for coupled or concurrent operations.
6. Change impact must follow semantic dependencies, not source-code diff size.
7. Cancellation, revocation and termination require operation-specific physical handling.
8. Measurement gaps and target heterogeneity must remain visible as uncertainty.
9. Akira/Logos attribution is part of evidence provenance where responsibility or skill claims matter.
10. Adversarial mutation testing can reveal weaknesses in the assurance argument, but cannot prove the challenge set is exhaustive.

### 16.2 Residual limitations

The framework cannot currently establish:
- the correct mana field ontology or equations;
- the actual matter-coupling law;
- physical target-response behaviour;
- mana units, capacity or numerical resource thresholds;
- a universal safe state;
- actual spell runtime enforcement;
- completeness of the hazard universe;
- the existence or adequacy of future measurement channels;
- the truth of any unvalidated physical-model assumption.

These are not defects that can be repaired by adding more paperwork. They require the missing physical theory, implementation, measurements and owner decisions.

## 17. Gate audit

| Gate | WP-B4.25 contribution | Status |
|---|---|---|
| G1 — Field ontology | Adversarial claims require an explicit model identity; ontology remains unselected | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Timing and reference-frame evidence can be challenged; symmetry remains unresolved | OPEN |
| G4 — Speed-bound interpretation | Delayed feedback and propagation assumptions are challenge targets; bound interpretation unresolved | OPEN |
| G5 — Constitutive law | Incorrect physical assumptions are explicitly challenged; no law selected | OPEN |
| G6 — Matter coupling | Target heterogeneity/backreaction and off-target effects remain unvalidated | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Partial execution and residual impulse are included; partition unresolved | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Resource contention and evidence dimensionality are challenged; units remain undefined | OPEN |
| G9 — Numerical purpose | No numerical simulation or quantitative thresholds selected | OPEN |

No gate is closed.

## 18. Recommended assurance readiness criteria

Before an executable spell system is treated as operationally credible, its assurance architecture should demonstrate at least:

- traceability from hazards to requirements, controls and evidence;
- exact configuration identity for every supported claim;
- explicit assumptions, uncertainty and defeaters;
- a working change-impact process;
- evidence freshness and invalidation handling;
- compositional and concurrency analysis;
- explicit interruption, revocation and residual-state policies;
- evidence that distinguishes model proof from physical validation;
- adversarial challenge cases with observable test oracles;
- independent review proportionate to consequence;
- no silent promotion of UNKNOWN to SUPPORTED;
- retained records of contradictory and adverse evidence.

These are architecture readiness criteria, not a declaration of qualification or certification.

## 19. Recommended next stage — WP-B4.26

Proceed to **Spell Assurance Data Model: Evidence Records, Claim Graphs, Traceability Schemas, Configuration Baselines and Review States**.

The next stage should translate the conceptual assurance framework into a technology-neutral information model. It should define the records and relationships required to represent:
- claims, subclaims, arguments and defeaters;
- hazards, losses, causal scenarios and constraints;
- assumptions, requirements and contracts;
- modules, interfaces, dependencies and grants;
- configurations and operating envelopes;
- tests, proofs, measurements and calibration records;
- evidence scope, provenance, uncertainty and freshness;
- review findings, waivers, decisions and residual risks;
- active execution links and post-operation records.

It should also define consistency rules and validation queries for detecting orphan hazards, unsupported claims, stale evidence, broken configuration references and invalid status propagation.

This is the next logical step because the assurance architecture is now conceptually developed and adversarially challenged; it needs a disciplined data representation before any runtime enforcement or automation is considered.

## 20. Canon and simulation boundary

**No canon changes are made.** No new magical law, Arcana token, Construction dataflow, physical mechanism, target law, authority hierarchy, Logos capability, Witness mechanism or qualification institution is selected.

**No numerical mana simulation is authorised.** No executable spell, physical field experiment or runtime fault-injection test was performed. The challenge cases are analytical tests of the proposed assurance architecture only.

## 21. Method references

These sources support the assurance and validation methods. They do not establish fictional mana physics.

1. UK Ministry of Defence, Acquisition Safety and Environmental Management System (ASEMS), *SMP12 — Safety Case and Safety Case Report*, document version 4.6, effective 8 July 2024. https://www.asems.mod.uk/guidance/posms/smp12. Defines a safety case as a structured argument supported by evidence for a given application and environment; describes iterative development and traceable safety evidence.
2. Nancy G. Leveson and John P. Thomas, *STPA Handbook*, MIT-STAMP-001 (March 2018). https://psas.mit.edu/get_file1.php?name=STPA_handbook.pdf. Explains unsafe control actions, flawed process models, feedback delay, component interaction and causal scenarios.
3. NASA, *6.2 Requirements Management*, NASA Systems Engineering Handbook reference. https://www.nasa.gov/reference/6-2-requirements-management/. Requires changes to be impact-assessed across architecture, interfaces and higher/lower-level requirements, with review, approval and traceability.
4. NASA, *Systems Engineering Handbook*, §2.4, “Distinctions between Product Verification and Product Validation”. https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf. Distinguishes requirement compliance from intended-purpose validation in the intended environment.
5. Zenzic, HORIBA MIRA, TRL and WMG, *Safety Case Framework: The Guidance Edition for Reviewers* (2021). https://zenzic.io/wp-content/uploads/2021/02/Zenzic_Safety_Case_Report_Reviewers_240221.pdf. Provides reviewer-oriented safety-case guidance, including change-control implications and preserving the validity of evidence and assumptions.
6. MIT Partnership for Systems Approaches to Safety and Security, *Handbooks and Books*. https://psas.mit.edu/handbooks. Provides the STPA and CAST handbooks as reference material for prospective hazard analysis and post-incident causal learning.

The transfer is methodological: assurance must remain falsifiable, configuration-aware, evidence-led and open to challenge. It does not decide the fictional world's physical laws or institutions.
