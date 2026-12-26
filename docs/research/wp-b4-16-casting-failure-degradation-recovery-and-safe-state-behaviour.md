# WP-B4.16 — Casting Failure, Degradation, Recovery and Safe-State Behaviour

**Status:** Provisional analytical research; no canon change.  
**Workstream:** Foundational mana physics, WP-B4.16.  
**Predecessors:** WP-B4.12 (source/profile/control/addressing), WP-B4.13 (target response/selectivity), WP-B4.14 (coupled backreaction/conservation), WP-B4.15 (operational budgets/repetition).

## 1. Purpose and scope

This report develops a failure-management framework for casting operations. It asks what can go wrong, how faults propagate, what can be observed, how an operation can degrade or terminate, and what conditions permit recovery.

The central rule is that **failure is not one physical event**. Source depletion, peak-output saturation, control error, target saturation, propagation delay, unstable coupled feedback and residual field energy are distinct mechanisms. They can produce similar visible symptoms while requiring different responses.

This is a model-independent engineering framework. It does not select mana ontology, source anatomy, a caster physiology, spell failure behaviour, injury rules, numerical thresholds or any canon rule. Engineering sources cited below provide methods for fault detection, isolation, recovery and graceful degradation; they do not establish that mana behaves like an engineered machine.

## 2. Evidence status and inherited constraints

### 2.1 Established project constraints

The current project baseline treats mana as a fundamental physical field with finite propagation and multiple contemplated interaction domains. Its mathematical type, constitutive law, source mechanism, matter couplings, units and detailed speed-bound interpretation remain unresolved.

The preceding research stages establish:
- field profiles and requested/achieved/measured states must be distinguished (WP-B4.12);
- target response may be nonlinear, selective, state-dependent and subject to cross-talk (WP-B4.13);
- target and mana dynamics are reciprocal, with energy/momentum exchanges and environmental reservoirs accounted for (WP-B4.14);
- energy, peak power, control bandwidth, precision, sustainment, recovery, concurrency and stability are separate operational constraints (WP-B4.15).

### 2.2 New proposals in this report

The following are proposed analytical categories, not canon:
- fault classes and fault-propagation paths;
- detection, isolation, accommodation, termination and recovery stages;
- context-dependent safe operating regions;
- degradation modes and residual-state management;
- fault logs, diagnostic confidence and recovery criteria.

## 3. Definitions: fault, error, failure, hazard and safe state

These terms must not be used interchangeably.

- **Fault:** an underlying abnormal condition or defect in a component, model assumption, source, control process, coupling or environment.
- **Error:** a deviation in an internal state, estimate, command or measured quantity from its correct or intended value.
- **Failure:** loss or unacceptable degradation of a required function.
- **Off-nominal condition:** operation outside the declared normal envelope; it may be recoverable and need not constitute failure.
- **Hazard:** a physical condition with the potential to cause harm or uncontrolled consequences.
- **Safe state:** a specified state or trajectory that prevents unacceptable escalation for the particular operation and environment.
- **Degraded state:** a reduced-function mode that remains within declared stability and safety constraints.
- **Recovery:** a demonstrated return to an allowed operating region, not merely disappearance of a warning.

A safe state is not universally equivalent to zero mana, immediate shutdown or cessation of all forces. Abruptly removing a sustaining interaction could itself be unsafe if it leaves a load unsupported, releases stored field energy, or creates a damaging transient. The safe response must be derived for the specific spell and physical context.

## 4. Failure taxonomy

### 4.1 Source and supply faults

1. **Stored-resource depletion:** usable source state falls below the level needed for the requested operation.
2. **Peak-output saturation:** the source cannot deliver the required instantaneous output.
3. **Sustained-load droop:** output declines during extended operation.
4. **Source instability:** source state develops an oscillation, runaway or other unacceptable trajectory.
5. **Recharge/recovery failure:** the source does not return to the required readiness region.
6. **Source-state estimation error:** the controller believes capacity is available when it is not.

These faults need not cause bodily exhaustion. A source-side limitation may simply prevent initiation, reduce amplitude or require a pause.

### 4.2 Control and interface faults

1. **Command error:** the requested profile differs from the intended profile.
2. **Profile-tracking error:** achieved mana configuration departs from the requested one.
3. **Bandwidth/rate saturation:** control cannot follow rapid changes.
4. **Precision loss:** spatial, temporal or target selectivity deteriorates.
5. **Feedback delay:** correction arrives too late to prevent overshoot or instability.
6. **Sensor/readout fault:** measured state is biased, noisy, unavailable or inconsistent.
7. **Interface decoupling:** the source cannot reliably follow the caster/control input.

A command can be syntactically valid while physically unreachable. The system must distinguish command validity from achievable operation.

### 4.3 Field and propagation faults

1. **Profile distortion:** propagation or interaction changes the field configuration beyond tolerance.
2. **Propagation delay:** the field response arrives too late for the intended control sequence.
3. **Residual excitation:** a field disturbance remains after the command ends.
4. **Interference/cross-talk:** overlapping configurations cause unintended responses.
5. **Boundary/interface mismatch:** reflection, scattering or coupling at a boundary invalidates the assumed profile.
6. **Field instability:** the mana configuration leaves its stable operating domain.

These categories are conditional on the eventual field equations and medium model. They must not be treated as established mana phenomena.

### 4.4 Target and environment faults

1. **Target saturation:** response no longer scales as expected.
2. **Target-state change:** the target's properties move outside the calibrated range.
3. **Unintended target coupling:** off-target systems respond.
4. **Environmental loading:** surrounding matter or media absorb, scatter or redirect part of the interaction.
5. **Target damage or irreversible transition:** the operation changes the target beyond the intended reversible response.
6. **Shared-environment coupling:** one target's response changes conditions experienced by another.

Target response failure does not automatically imply source failure. A spell can deliver its intended mana profile correctly while the target fails to respond as predicted.

### 4.5 Coupled-system faults

The most important faults can arise from interactions among otherwise functional subsystems:
- target response changes mana susceptibility and increases feedback gain;
- source droop changes profile shape, which changes target response;
- delayed feedback destabilises an otherwise stable open-loop configuration;
- multiple spells compete for a shared field or control channel;
- a target transition changes the coupling regime during operation.

The fault analysis must therefore cover the complete coupled system, not just isolated components.

## 5. Faults across the casting lifecycle

| Lifecycle phase | Representative fault | Observable symptom | Candidate response |
|---|---|---|---|
| Preparation | source/control state not ready | readiness check fails | defer initiation; diagnose |
| Initiation | peak demand exceeds source envelope | no start, weak start or transient | limit request; abort safely |
| Shaping | profile tracking error | wrong geometry, timing or direction | correct if stable; otherwise degrade/terminate |
| Propagation | distortion or delay | remote profile differs from request | reduce complexity; compensate only if validated |
| Target interaction | saturation or cross-talk | unintended or nonlinear response | limit coupling; isolate or terminate |
| Sustainment | source droop or feedback instability | weakening, oscillation or drift | controlled derating or transition |
| Termination | stored energy/residual field remains | continuing force or delayed response | controlled discharge/absorption/propagation |
| Recovery | state fails to return to readiness | repeated warnings or degraded capability | lockout, wait, inspect and retest |

The table is a diagnostic map, not a fixed sequence. Some spells have no sustained phase; others may be interrupted at any point.

## 6. Graceful degradation versus abrupt failure

### 6.1 Graceful degradation

Graceful degradation means reducing the requested function while remaining within a declared safe operating region.

Possible abstract strategies:
- reduce amplitude or rate;
- reduce spatial extent or number of targets;
- preserve a critical sub-effect while dropping optional ones;
- switch from precise shaping to a simpler stable profile;
- shorten the operating interval;
- prevent initiation of additional concurrent effects.

Degradation is only safe if the reduced operation remains physically acceptable. A partially maintained barrier, support or containment effect may be more dangerous than a controlled full termination.

### 6.2 Abrupt failure

Abrupt failure is a rapid loss of required function or transition outside the allowed envelope. It may result from a discontinuous target transition, source cutoff, unstable mode, severe profile error or external disturbance.

Abrupt failure is not synonymous with explosion, recoil, injury or magical backlash. Those are specific physical outcomes that would require a model and energy/momentum pathway.

### 6.3 Why the distinction matters

A system can fail functionally without becoming hazardous; conversely, a system can still perform its nominal function while approaching a hazardous state. Function monitoring and safety monitoring therefore need separate criteria.

## 7. Detection, diagnosis and isolation

A robust fault-management architecture separates five activities:

1. **Detection:** determine that an observable has departed from its expected range or model.
2. **Diagnosis:** estimate the likely fault class, location and severity.
3. **Isolation:** prevent a faulty channel, target or operation from contaminating unaffected operations, where physical separation is possible.
4. **Accommodation:** modify the operating command or configuration to retain acceptable function.
5. **Recovery:** return to a verified readiness region after the initiating condition is removed.

This decomposition follows established fault-management practice. NASA's software engineering handbook describes detection, isolation and recovery as distinct parts of fault handling, with graceful degradation and containment as design considerations. [NASA fault recovery guidance](https://swehb.nasa.gov/spaces/SWEHBVD/pages/171508207/HR-37%2B-%2B-%2BFault%2BRecovery).

### 7.1 Observable indicators

Candidate observables include:
- requested-versus-achieved profile error;
- source-state estimate and its uncertainty;
- output amplitude and rate;
- target response and off-target response;
- field residual after termination;
- oscillation, overshoot or growing deviation;
- temperature, stress or other environmental variables where relevant;
- feedback latency and sensor consistency.

No one indicator is sufficient for all fault classes. A source estimate alone cannot diagnose target saturation; a target response alone cannot establish source depletion.

### 7.2 Diagnostic uncertainty

The system should distinguish:
- confirmed fault;
- suspected fault;
- unknown cause;
- sensor/readout failure;
- contradictory evidence.

If diagnostic confidence is low, aggressive compensation may make matters worse. A conservative response can be to stop increasing demand, preserve a stable configuration and request additional measurement.

### 7.3 Isolation limits

Isolation is not always possible. A localised source or independent channel may be isolatable; a single shared mana field or inseparable coupled mode may not be. The architecture must not promise fault containment before the underlying field and coupling structure are known.

## 8. Safe-state design

A safe-state requirement should be specified as a condition on the complete physical system, not a generic command such as “turn mana off”.

For a particular operation, define an allowed region:

\[
\mathcal S_{\mathrm{safe}}
=
\{X:\ g_j(X)\leq 0,\ j=1,\ldots,m\},
\]

where \(X\) contains the relevant source, mana, target, control and environment state variables. The functions \(g_j\) represent constraints to be defined once the physical model and hazard criteria exist. This notation is an abstract contract only; no functions, units or thresholds are selected.

A safe response may involve:
- holding a stable state temporarily;
- reducing amplitude gradually;
- transferring load to another validated support;
- releasing a target in a controlled manner;
- allowing a disturbance to propagate away;
- absorbing or dissipating stored energy through a defined reservoir;
- isolating a failed interaction channel;
- terminating new commands while preserving an already-safe sustained effect.

The choice depends on the spell's purpose and physical context.

### 8.1 Fail-safe is not always fail-off

A fail-off strategy assumes that removing input produces a safe outcome. That assumption is invalid for systems where the active effect is itself preventing harm. The report therefore adopts **safe-state first**, with shutdown only as one candidate action.

### 8.2 Safe termination contract

A termination plan must state:
1. what input is removed or reduced;
2. whether the field configuration can persist without continued input;
3. where stored field and interaction energy goes;
4. what happens to target momentum, position and internal state;
5. whether a residual disturbance propagates;
6. whether other targets or concurrent spells are affected;
7. what observable condition confirms termination;
8. what conditions permit restart.

This extends the energy and momentum ledger in WP-B4.14.

## 9. Recovery, lockout and degradation persistence

Recovery is not merely waiting a fixed duration. It is a state-dependent verification problem.

### 9.1 Recovery states

Proposed operational states:
- **Active:** operation is within its normal envelope.
- **Derated:** operation continues with a reduced validated demand.
- **Held:** a stable state is maintained while further action is suspended.
- **Terminating:** controlled transition towards a defined terminal condition.
- **Isolated:** a faulty or suspect channel is prevented from participating.
- **Recovering:** source/control/field/target/environment variables are returning towards readiness.
- **Locked out:** new operations are prohibited until explicit recovery conditions are met.
- **Unavailable:** the system cannot safely resume under current conditions.

These are software/control labels for analysis, not Arcana terms or canon states.

### 9.2 Recovery criteria

A restart should require evidence that:
- the initiating fault has cleared or is understood;
- source state is inside its allowed operating region;
- field residuals are within declared bounds;
- target and environment are in a calibrated or otherwise accepted state;
- control/readout channels are trustworthy;
- the intended operation remains feasible;
- the previous fault will not immediately recur under the same demand.

Different variables may recover at different rates. A source can regain stored energy while its control state remains unstable, or the field may settle while the target remains altered.

### 9.3 Temporary limitation versus damage

Do not collapse these categories:
- **depletion:** a recoverable resource variable has declined;
- **overload:** a variable exceeded its operating envelope;
- **temporary incapacity:** the system cannot currently perform a class of operation;
- **persistent degradation:** capability remains reduced after ordinary recovery;
- **damage:** a physical state change has impaired function;
- **irreversible failure:** the required function cannot be restored without repair or replacement.

A caster's body may or may not be part of the source/control system. Until that interface is established, physiological exhaustion, pain, unconsciousness and injury remain unselected possibilities, not default consequences.

## 10. Residual energy and post-cast hazards

A command ending does not prove that all physical consequences have ended.

Potential residuals include:
- energy stored in a mana configuration;
- energy stored in the target;
- target momentum or altered position;
- interaction energy;
- energy transferred to environmental reservoirs;
- outgoing field disturbances;
- persistent chemical, biological or structural changes.

The complete post-cast ledger must avoid double-counting interaction energy and must include flux across the chosen system boundary. A safe-state check must include residuals, not just source input.

## 11. Fault propagation and causal analysis

A useful fault analysis records causal chains rather than assigning a single vague label.

Example conditional chain:

\[
\text{feedback delay}
\rightarrow
\text{late correction}
\rightarrow
\text{profile overshoot}
\rightarrow
\text{target over-response}
\rightarrow
\text{changed susceptibility}
\rightarrow
\text{stronger coupled response}.
\]

This chain is possible only if the eventual coupling and response laws support each link. It is not an asserted mana phenomenon.

A second chain:

\[
\text{source droop}
\rightarrow
\text{profile distortion}
\rightarrow
\text{reduced selectivity}
\rightarrow
\text{off-target response}.
\]

The same visible symptom (off-target response) can therefore originate in control, source, propagation or target dynamics. Diagnosis should seek the upstream cause before applying compensation.

## 12. Failure analysis record

For each spell or spell family, a future failure-mode record should include:

| Field | Required content |
|---|---|
| Operation and phase | What function is being performed and when |
| Fault condition | The underlying abnormal condition |
| Local effect | What changes in the affected subsystem |
| System effect | How the fault propagates through coupled subsystems |
| Observable evidence | What can actually be measured or inferred |
| Diagnostic confidence | Confirmed, suspected, ambiguous or unknown |
| Severity basis | Consequence and exposure, not an invented score |
| Detection latency | Whether detection occurs before or after the critical transition |
| Containment | What can be isolated and what cannot |
| Safe response | Hold, derate, transfer, terminate, isolate or other justified action |
| Residual management | Remaining field, target and environmental energy/state |
| Recovery condition | Measurable return-to-readiness criterion |
| Evidence status | Derived, tested, simulated, hypothesised or canon-approved |

A numeric risk-priority score should not be assigned before occurrence, severity and detectability scales are defined. Even then, a single score must not conceal catastrophic low-frequency outcomes or uncertain dependencies.

## 13. Failure-family cross-check

| Interaction family | Faults to examine | Special caution |
|---|---|---|
| Mechanical | force/impulse overshoot, load release, recoil, support failure | Abrupt removal of support can be more hazardous than controlled hold |
| Thermal | overheating, delayed heat transfer, residual gradients | Thermal pathway is already completed and is not reopened here |
| Electromagnetic | unintended induction, interference, field coupling | Gauge and coupling consistency remain unresolved |
| Chemical | runaway reaction, incomplete reaction, stored chemical energy | Stopping the mana input may not stop an initiated reaction |
| Biological | physiological response, delayed effects, loss of regulation | No biological injury or healing rule is selected |
| Informational | corrupted sensing, false readout, stale feedback, misclassification | Information acquisition is not equivalent to correct interpretation |

The table extends existing family coverage but does not select family-specific laws or capabilities.

## 14. Validation programme and test separation

No mana simulation is authorised. Once the field, coupling, source and unit model is selected, a staged programme should separate:

1. **Fault injection in a mathematical model:** introduce a defined fault and verify the expected diagnostic response.
2. **Detection coverage:** test whether each declared fault is observable under the available measurements.
3. **Isolation tests:** confirm whether the suspected channel can be isolated without destabilising the rest.
4. **Safe-state reachability:** determine whether a safe state can be reached from the specified off-nominal states.
5. **Termination tests:** verify stored-energy and momentum accounting during controlled shutdown.
6. **Recovery tests:** confirm readiness criteria rather than relying on elapsed time alone.
7. **Concurrent-fault tests:** assess interacting failures and shared-field effects.
8. **Uncertainty tests:** vary measurement error, model mismatch and feedback delay.
9. **Blind validation:** evaluate performance on fault cases not used to tune the diagnostic model.

A mathematically verified controller is not empirical validation. A numerical simulation is not fictional canon evidence. These evidence classes must remain separate.

## 15. Gate audit

| Gate | WP-B4.16 contribution | Status |
|---|---|---|
| G1 — Field ontology | Fault framework remains representation-independent | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | No spacetime symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Propagation delay distinguished from control/diagnostic latency; exact mana speed criterion unresolved | OPEN |
| G5 — Constitutive law | Safe-state reachability awaits constitutive equations | OPEN |
| G6 — Matter coupling | Target/environment fault paths identified conditionally; couplings unresolved | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Residual impulse, support and termination accounting retained | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Abstract state constraints only; no units selected | OPEN |
| G9 — Numerical purpose | Fault-injection and reachability tests proposed; no simulation authorised | OPEN |

No gate is closed.

## 16. Conclusions

1. Casting failure is a family of distinct source, control, field, target, environment and coupled-system faults.
2. Fault, error, off-nominal condition, failure, hazard and damage are different concepts.
3. Graceful degradation can preserve a reduced function, but only when the degraded state itself is safe.
4. A safe state is context-dependent; zero input or immediate shutdown is not universally safe.
5. Detection, diagnosis, isolation, accommodation, termination and recovery are separate activities.
6. Fault diagnosis must account for sensor uncertainty and shared-field coupling; similar symptoms can have different upstream causes.
7. Termination must account for residual mana, target energy and momentum, environmental reservoirs and outgoing disturbances.
8. Recovery is state-based and operation-dependent, not a universal timer.
9. Depletion, overload, temporary incapacity, persistent degradation and physical damage must remain distinct.
10. No automatic backlash, bodily injury, unconsciousness, fixed exhaustion period or universal failure behaviour is introduced.
11. No canon changes, numerical thresholds, source architecture or spell-specific safe-state rule is selected.

## 17. Recommended next stage — WP-B4.17

Proceed to **Casting Observability, Diagnostics, Feedback and Reliability Contracts**.

The next stage should determine what a caster or casting system can actually know about an ongoing spell:
- which internal and external states are observable;
- what can be inferred directly versus estimated;
- how much information is available to a caster without Witness or Logos;
- how feedback delay and uncertainty affect control;
- what a spell can monitor about its target and environment;
- whether fault detection is passive, active or requires a specialised interface;
- how confidence, calibration and false alarms should be represented;
- and what minimum telemetry is needed for reliable repeatable casting.

This should not assume omniscience. Witness and Logos remain separate story/ability questions and must not be smuggled into the ordinary casting model.

## 18. Canon and simulation boundary

**No canon changes are made.** No failure consequence, backlash mechanism, injury rule, source anatomy, safe-state law, recovery duration, warning signal or diagnostic ability is selected.

**No numerical mana simulation is authorised.** The report is a symbolic failure-management framework. Numerical work remains gated on field ontology, constitutive equations, couplings, units, source model, initial/boundary conditions and a specific test purpose.

## 19. Method references

These sources support engineering fault-management methods only:

- NASA Software Engineering Handbook, “HR-37 — Fault Recovery”: detection, isolation, recovery, containment and degraded-but-stable operation. https://swehb.nasa.gov/spaces/SWEHBVD/pages/171508207/HR-37%2B-%2B%2BFault%2BRecovery
- NASA Software Engineering Handbook, “9.07 Fault Detection and Response”: off-nominal condition analysis and system-specific fault responses. https://swehb.nasa.gov/spaces/SWEHBVC/pages/85426326/9.07%2BFault%2BDetection%2Band%2BResponse
- NASA, *NASA Systems Engineering Handbook*, fault management discussion and recovery strategies. https://ntrs.nasa.gov/api/citations/20170007239/downloads/20170007239.pdf
- IEC, *Functional Safety FAQ*: safety-related systems and the need to specify safe-state behaviour for the actual application. https://www.iec.ch/functional-safety/faq
- IEEE Technology Navigator, “Fault Tolerant Control”: passive and active fault-tolerant control concepts. https://technav.ieee.org/topic/fault-tolerant-control/
- “A Survey on Active Fault-Tolerant Control Systems”, *Electronics* 9(9), 1513 (2020): fault detection, diagnosis and active reconfiguration survey. https://www.mdpi.com/2079-9292/9/9/1513

The engineering transfer is methodological. Mana remains a fictional physical system whose actual fault mechanisms must be derived from its own model.
