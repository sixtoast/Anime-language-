# WP-B4.15 — Operational Casting Budgets, Source Capacity and Sustainable Repetition

**Status:** Operational resource and capacity framework developed; no mana unit or numerical budget selected  
**Date:** 2026-12-27  
**Inputs:** WP-B4.12 source/profile/control architecture; WP-B4.13 target calibration/selectivity; WP-B4.14 reciprocal backreaction, stability and resource accounting  
**Canon effect:** NONE · **Source architecture selected:** NO · **Mana-cost formula selected:** NO · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.14 established that a complete casting model must account for reciprocal energy and momentum exchange. WP-B4.15 turns that requirement into an operational budget: what a source can deliver, how quickly it can deliver it, how long it can sustain an effect, what repeated use does to its state, and what must happen before another cast is sustainable.

The central result is that a spell's operational demand is not one scalar quantity. At minimum, it has distinct dimensions:

1. **Total energy demand** — the integrated energy transfer over the event.
2. **Peak power demand** — the greatest rate at which energy must be supplied.
3. **Impulse/torque demand** — the momentum or angular momentum transfer required.
4. **Control demand** — the rate, precision, bandwidth and feedback effort needed to shape the effect.
5. **Sustained-load demand** — the ability to maintain the effect over time.
6. **Recovery demand** — the time and process required to restore source/control capability.
7. **Concurrent-load demand** — the burden created by overlapping effects and shared resources.
8. **Stability margin** — how far the operation remains from saturation, runaway or loss of control.

A source can have adequate stored energy but insufficient peak delivery capacity. It can deliver one cast but not sustain it. It can perform one cast successfully but fail under rapid repetition because recharge, cooling, state recovery or control reset is too slow. A caster can possess sufficient source capacity but lack the control precision to use it efficiently.

This report defines an operational framework and symbolic constraints. It does not invent numerical values, universal mana points, a biological fatigue mechanism or a single source architecture.

## 2. Scope and evidence status

### 2.1 Retained project framework

The following remain working research constraints, not newly selected canon:
- mana is treated as an independently existing physical field in the current research baseline;
- source/profile configuration, propagation, target interaction and measurement/control are distinct stages;
- mana and target backreaction must be accounted for reciprocally;
- total energy and momentum are conserved for a properly isolated complete system;
- target response may be nonlinear, state-dependent and history-dependent;
- the six interaction families remain mechanical, thermal, electromagnetic, chemical, biological and informational;
- the previously completed thermal pathway is preserved and not reopened.

### 2.2 Methodological grounding

Engineering practice distinguishes stored energy from power delivery and evaluates equipment against time-varying loads and duty cycles. Physical actuators also have amplitude and rate limits; ignoring these limits can degrade performance or destabilise feedback systems. These are useful analogies for a casting source/control architecture, not evidence that mana behaves like a battery, motor or electronic actuator.

### 2.3 No source model selected

The word **source** is deliberately generic. It could eventually be a mana-generating organ, an internal reservoir, an external device, a field-coupled process, a distributed biological system or something else. None is selected here.

## 3. The operational demand vector

Represent the demand of a casting operation \(c\) by a vector rather than a single cost:

\[
\mathbf D_c=
\left(
E_c,\,
P_{c,\max},\,
\mathbf J_c,\,
\boldsymbol\tau_c,\,
B_c,\,
T_c,\,
R_c,\,
M_c
\right).
\]

Where:
- \(E_c\): total energy transferred or required under a declared boundary;
- \(P_{c,\max}\): peak source power demand;
- \(\mathbf J_c\): required linear impulse transfer;
- \(\boldsymbol\tau_c\): angular impulse/torque demand;
- \(B_c\): control bandwidth/precision demand descriptor;
- \(T_c\): operating duration;
- \(R_c\): recovery requirement/state;
- \(M_c\): stability and operating margin descriptor.

This is a bookkeeping vector, not a claim that all entries have the same units or can be added together. Some are physical quantities; others are performance requirements or state descriptors. A practical model must define each component for the selected spell family.

A spell may be low-energy but high-peak-power, high-precision or high-bandwidth. Another may be high-energy but slow and easy to control. A sustained barrier may have modest instantaneous demand but substantial integrated demand and recovery consequences.

## 4. Energy and power are different constraints

### 4.1 Total energy

For a source supplying power \(P_s(t)\) over an interval:

\[
E_{\mathrm{supplied}}=\int_{t_0}^{t_1}P_s(t)\,dt.
\]

This expression defines integrated energy transfer for the selected source boundary. The relevant power may be positive or negative depending on sign convention; returned energy should be recorded rather than silently discarded.

A spell's total energy demand depends on the physical effect, field storage, target work, environmental transfers and losses established in WP-B4.14.

### 4.2 Peak power

The peak delivery requirement is:

\[
P_{\max}=\max_{t\in[t_0,t_1]}|P_s(t)|.
\]

Two operations can require equal total energy but different peak power. If one delivers its energy in a shorter interval, it generally requires a greater average delivery rate over that interval.

Therefore:
- sufficient total source energy does not prove the source can initiate the spell;
- sufficient peak power does not prove the source can sustain it;
- sufficient energy and power do not prove the control system can shape it.

### 4.3 Power profile

The time profile matters, not only the maximum. A pulse, ramp, steady load and burst sequence can impose different constraints on source dynamics and control.

The source model must eventually specify:
- maximum deliverable power;
- permitted rate of change of output;
- response delay;
- efficiency as a function of load/state;
- and whether it can absorb returned energy.

No numerical values are assigned.

## 5. Source capacity model

### 5.1 State variables

Let \(x_s(t)\) denote the source's operational state. It may include stored energy, internal configuration, temperature, recovery state or other variables appropriate to the eventual source ontology.

A generic resource balance is:

\[
\dot E_s(t)=P_{\mathrm{recharge}}(t)
-P_{\mathrm{draw}}(t)
-P_{\mathrm{internal\,loss}}(t)
+P_{\mathrm{return}}(t).
\]

This is an abstract balance, not a selected mana-source law. Each term needs a physical definition. Returned energy is included only if the source can actually receive and store it.

The source state is constrained by a feasible operating region:

\[
x_s(t)\in\mathcal X_s.
\]

The boundary of \(\mathcal X_s\) may encode maximum stored capacity, discharge rate, temperature, structural integrity, stability or other limits. The actual state variables and bounds remain open.

### 5.2 Capacity dimensions

At least five capacity questions must be kept distinct:

1. **Storage capacity:** how much energy can be retained in the source/reservoir?
2. **Discharge capacity:** how quickly can energy be supplied?
3. **Sustained capacity:** what load can be maintained without leaving the allowed operating region?
4. **Recharge/recovery capacity:** how quickly can the source restore its usable state?
5. **Control capacity:** how rapidly and accurately can the source output be configured?

A single “maximum mana” statistic would conceal these distinctions unless explicitly defined as a simplified interface measure.

### 5.3 Source impedance and load interaction

A real source may not deliver the same output under every load. Its output can depend on the target interaction, field configuration, operating state and control conditions.

The eventual model should therefore avoid assuming an ideal source that supplies any requested profile without reaction. WP-B4.14 requires the source/controller to participate in the reciprocal accounting whenever its physical state is affected.

A source may droop, change efficiency, saturate, become unstable or require a different operating mode under heavy demand. These are candidate behaviours to test, not rules selected for mana.

## 6. Initiation, sustainment, termination and recovery

A casting operation should be divided into operational phases:

1. **Preparation:** source and control system move towards a casting-ready state.
2. **Initiation:** a field configuration is generated or excited.
3. **Shaping:** spatial, temporal and interaction profile is brought to the desired state.
4. **Operation:** effect is sustained or allowed to evolve.
5. **Termination:** source input is reduced, redirected or disconnected under the selected dynamics.
6. **Residual management:** outgoing disturbances and stored target/field energy are accounted for.
7. **Recovery:** source and control variables return to an allowed operating region.

These phases are not necessarily discrete or present in every spell. They are an audit structure for identifying where the demand occurs.

### 6.1 Initiation cost versus sustainment cost

A spell can have a high initiation demand and a low sustainment demand, or the reverse.

A useful symbolic decomposition is:

\[
E_{\mathrm{event}}=
E_{\mathrm{init}}+
E_{\mathrm{shape}}+
E_{\mathrm{sustain}}+
E_{\mathrm{terminate}}+
E_{\mathrm{residual/recovery}},
\]

provided each term is defined as a non-overlapping part of the total ledger. This is a proposed accounting partition, not a universal law; interaction and stored field energy must not be counted twice.

### 6.2 Termination is physical

Stopping the command does not necessarily instantaneously remove the field configuration or undo the target's changed state. Termination may require a controlled ramp-down, release, absorption, dissipation or outgoing propagation.

The termination pathway must be included in both energy accounting and safety/stability analysis.

## 7. Repetition and sustainable operation

### 7.1 Single-cast feasibility versus repeated-cast feasibility

A single cast is feasible if the source and control system can satisfy its transient constraints from the given initial state.

A repeated sequence is feasible only if the system can return to a suitable state between operations or operate continuously without leaving its allowed region.

Thus:

\[
\text{single-cast feasible}
\centernot\implies
\text{repetition sustainable}.
\]

### 7.2 Average balance

For a repeating schedule with period \(T\), sustainable operation requires the source's net state not to drift beyond its allowed operating region over successive cycles.

A simple energy-balance condition is:

\[
\int_0^T
\left(
P_{\mathrm{recharge}}+
P_{\mathrm{return}}-
P_{\mathrm{draw}}-
P_{\mathrm{internal\,loss}}
\right)dt
\geq 0
\]

for a repeating steady operating cycle, if the source is to return to at least its initial stored-energy state. This condition is necessary for that energy-storage variable but not sufficient for full sustainability: temperature, structural state, control state, field residuals and other variables must also remain bounded and recover.

If the integral is negative on every cycle, stored energy declines over repeated cycles until the source reaches a limit, unless the operating schedule changes.

### 7.3 Recovery time

Define \(T_{\mathrm{rec}}\) as the time required for a declared source/control state to return to a specified readiness region after a casting event.

This is not necessarily one universal recovery time. Different state variables can recover at different rates:
- stored energy;
- thermal state;
- internal configuration;
- control stability;
- biological/physiological state, if the eventual interface requires it;
- residual field disturbance.

A source may be ready for a low-demand spell before it is ready for a high-demand one. Readiness should therefore be operation-dependent.

### 7.4 Duty cycle

For a periodic operation, the conventional duty fraction is:

\[
D=\frac{T_{\mathrm{on}}}{T_{\mathrm{period}}}.
\]

This is useful when a source has a meaningful on/off or loaded/unloaded mode. It is not enough for spells with varying load, multiple stages or continuous modulation. In those cases, retain the full time-dependent load profile and state trajectory.

A low duty fraction does not automatically guarantee safe operation: a single pulse may exceed peak capacity, or the recovery interval may be insufficient for a slow state variable.

### 7.5 Repetition classes

Use operational categories without numerical thresholds:

- **Isolated:** one event from a specified initial state.
- **Burst:** several events separated by short intervals.
- **Periodic:** events repeated at a regular cadence.
- **Sustained:** continuous or near-continuous operation.
- **Concurrent:** multiple active effects overlap.
- **Cumulative:** events create residual changes that persist across the sequence.

Each class stresses different constraints.

## 8. Control bandwidth, precision and efficiency

### 8.1 Control is not energy

A control command specifies the desired output profile; it does not by itself supply the physical energy required to realise that profile.

The system must distinguish:
- requested profile;
- achievable profile under source limits;
- actual field profile;
- measured profile;
- correction command.

This preserves WP-B4.12's distinction between desired, reachable, achieved and measured profiles.

### 8.2 Bandwidth and rate limits

A source/control interface may have finite response speed and a limited rate of change. A fast-changing command may not be reproduced faithfully even if the total energy budget is adequate.

Control bandwidth is therefore separate from:
- stored energy;
- peak power;
- propagation speed;
- target response bandwidth;
- and spatial selectivity.

A casting system can be energy-rich but slow to control. It can also be fast but imprecise or unstable.

### 8.3 Precision and waste

A poor control profile may create:
- excess field excitation;
- off-target response;
- unnecessary environmental transfer;
- repeated correction cycles;
- overshoot and settling time;
- residual disturbances that need management.

A more skilled caster could improve efficiency by reducing these avoidable demands. This does not require changing the underlying mana ontology or making the field intrinsically more powerful.

### 8.4 Control efficiency is not one universal percentage

Possible measures include:
- ratio of useful target work to source energy drawn;
- off-target energy or response fraction;
- overshoot;
- settling time;
- control effort;
- profile error;
- repeatability;
- stability margin.

These measures describe different performance dimensions. Do not combine them into a single efficiency score without a defined purpose and weighting.

## 9. Multiple and concurrent casting

### 9.1 Shared capacity

If multiple spells use a common source, their demands may overlap:

\[
P_{\mathrm{total}}(t)=\sum_i P_i(t)
\]

only when the source outputs are independently additive under the chosen model. Coupling, interference, shared field configuration and nonlinear source response may invalidate simple addition.

The actual combined load must be derived from the coupled system.

### 9.2 Feasibility under concurrency

Concurrent operations require that:
- the source can meet the combined peak and time-varying load;
- the control system can address each profile with sufficient precision and bandwidth;
- the shared mana field remains in its valid/stable domain;
- target cross-talk remains within declared limits;
- energy and momentum ledgers close;
- and termination/recovery remain manageable.

### 9.3 Resource allocation

A future casting controller may need to prioritise operations when combined demand exceeds available capacity. Possible policies include:
- preserve a safety-critical effect;
- reduce lower-priority amplitudes;
- delay a new cast;
- terminate a less important effect;
- redistribute source demand where physically allowed.

These are control-policy options, not current canon. The policy must not be mistaken for an inherent property of mana.

### 9.4 Interference and cross-talk

Two spells can compete through more than source energy. They may interfere spatially, alter one another's target susceptibility, share sensors, or require incompatible field profiles. WP-B4.13's cross-talk and calibration metrics remain relevant.

## 10. Limitation taxonomy

A casting failure should be classified by the limiting subsystem rather than described generically as “out of mana”.

| Limitation | What runs out or fails | Typical symptom to investigate |
|---|---|---|
| Energy-storage limit | Usable stored energy | Source state declines despite acceptable peak load |
| Peak-power limit | Instantaneous delivery capability | Effect cannot initiate or reaches lower amplitude |
| Sustained-load limit | Continuous source capacity | Effect weakens or source state drifts during operation |
| Recharge/recovery limit | Restoration rate | Repeated casts become progressively unavailable |
| Control-bandwidth limit | Rate of command/profile adjustment | Lag, smearing, inability to track rapid changes |
| Precision limit | Spatial/temporal accuracy | Overshoot, leakage or poor selectivity |
| Target-response limit | Target's allowed response range | Target saturates, changes state or fails to respond |
| Propagation limit | Field transport and causal delay | Remote effect arrives late or cannot be shaped in time |
| Stability limit | Coupled system's stable operating region | Oscillation, runaway or loss of controlled response |
| Thermal/environmental limit | Heat, stress or other accumulated environmental state | Performance changes after repeated use |
| Interface limit | Caster/control coupling capacity | Command or feedback cannot be maintained |
| Concurrent-load limit | Shared source/field/control capacity | Individual spells work alone but fail together |

A single event may encounter several limits simultaneously. The diagnosis must identify the binding constraint(s).

## 11. Skill progression without arbitrary power inflation

This framework supports a useful distinction between raw capacity and operational proficiency.

A caster's improvement may appear in one or more independent dimensions:

1. **Lower initiation overhead:** less unnecessary field excitation during spell formation.
2. **Better profile shaping:** closer match between desired and achieved field configurations.
3. **Reduced overshoot:** less corrective work and less off-target response.
4. **Improved timing:** better control of initiation, sustainment and termination.
5. **Better load scheduling:** fewer avoidable conflicts between simultaneous operations.
6. **Improved recovery management:** better pacing and avoidance of unstable residual states.
7. **Better calibration:** more reliable target response with fewer failed attempts.
8. **Greater stability margin:** operation remains controlled under a wider range of disturbances.

These improvements do not imply that skill creates energy or automatically raises the source's physical capacity. A novice and expert may have the same maximum source capacity yet achieve very different results because the expert uses it more effectively.

This is also compatible with Akira's NULL Affinity progression: conscious construction can become increasingly internalised and efficient through practice, while the underlying absence of an automatic affinity component remains meaningful. This is a possible application of the framework, not a character-mechanics decision made by this report.

## 12. Sustainable-casting contract

Before declaring a spell repeatable or sustainable, its model should state:

1. **Initial state:** source, field, target and environment conditions.
2. **Demand profile:** energy, power, impulse/torque, duration and control requirements.
3. **Source envelope:** storage, discharge, sustained and recharge constraints.
4. **Control envelope:** bandwidth, rate, precision, latency and feedback constraints.
5. **Target envelope:** response range, saturation, state change and recovery.
6. **Field envelope:** propagation, stability, residual disturbance and cross-talk.
7. **Operating schedule:** isolated, burst, periodic, sustained, concurrent or cumulative.
8. **Termination:** how the effect is ended and residual energy managed.
9. **Recovery criterion:** the state region that counts as ready for the next operation.
10. **Accounting closure:** energy and momentum ledgers with uncertainty.
11. **Failure criterion:** what observable event means the operation is no longer feasible or safe.
12. **Evidence level:** symbolic derivation, controlled test, numerical validation or fictional canon decision.

A spell is **repeatable** only under a declared schedule and initial-state range. It is not enough to demonstrate one successful cast.

A spell is **sustainable** only if the complete relevant state remains within its allowed operating region under the declared continuous or repeated load.

## 13. Suggested measurement and validation programme

No numerical mana simulation is authorised. When the model is sufficiently specified, a staged validation programme could be:

1. **Static capacity characterisation:** determine source-state bounds and the relationship between requested and achievable output.
2. **Pulse test:** characterise initiation, peak output, delay, overshoot and termination.
3. **Duration sweep:** test how output and source state evolve during sustained operation.
4. **Recovery sweep:** measure return to declared readiness regions after different loads.
5. **Repetition test:** compare isolated, burst and periodic schedules.
6. **Concurrent-load test:** compare spells alone and in combination.
7. **Control-bandwidth test:** measure tracking error under increasingly rapid profile changes.
8. **Disturbance test:** test response to target/environment changes and feedback delay.
9. **Residual-state test:** quantify remaining field/target/environment excitation after termination.
10. **Blind repeatability test:** evaluate performance across repeated trials and varied initial conditions.

Acceptance thresholds must be specified only after the actual physical variables, units, measurement uncertainty and intended use are known.

## 14. Gate status

| Gate | WP-B4.15 contribution | Status |
|---|---|---|
| G1 — Field ontology | Source-capacity model remains representation-independent | OPEN |
| G2 — Symmetry/vacuum | No new symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | No new spacetime symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Control bandwidth distinguished from propagation speed; exact mana speed criterion unresolved | OPEN |
| G5 — Constitutive law | Operational source envelope described symbolically; no constitutive law selected | OPEN |
| G6 — Matter coupling | Target/source load and response remain dependent on unselected couplings | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Impulse and torque retained as separate operational demands | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Energy/power dimensions identified; no mana unit or normalisation selected | OPEN |
| G9 — Numerical purpose | Validation programme proposed; no numerical test authorised | OPEN |

No gate is closed by this report.

## 15. Conclusions

1. A casting budget is multidimensional; one scalar cost cannot represent every operational limitation without deliberate abstraction.
2. Total energy and peak power are distinct. Source storage and delivery capacity must also be distinct.
3. Initiation, shaping, sustainment, termination and recovery can impose different demands.
4. Single-cast feasibility does not imply burst, periodic, sustained or concurrent feasibility.
5. Sustainable repetition requires source-state recovery and bounded behaviour across all relevant state variables, not merely a nonnegative energy balance.
6. Control bandwidth, precision, latency and stability are distinct from energy capacity and mana propagation speed.
7. Multiple simultaneous effects may compete for source, control and shared-field capacity; simple additive cost is not guaranteed.
8. Skill can improve efficiency, precision, scheduling and stability without creating energy or making raw source capacity arbitrarily larger.
9. A universal mana bar or numerical cost formula is premature until the source, units, field equations and coupling laws are selected.
10. No canon changes, numerical parameters, source architecture or caster fatigue rules are introduced.

## 16. Recommended next stage — WP-B4.16

Proceed to **Casting Failure, Degradation, Recovery and Safe-State Behaviour**.

The next stage should classify what happens when an operation approaches or exceeds its limits:
- graceful degradation versus abrupt failure;
- amplitude loss, profile distortion, delayed response and target cross-talk;
- overload and unstable feedback;
- safe termination versus uncontrolled release;
- residual mana/target/environment states;
- source recovery and lockout conditions;
- interruption during initiation, sustainment or termination;
- fault detection, warning signals and uncertainty;
- differences between recoverable depletion, temporary incapacity and permanent damage.

This should remain a physical/control-system analysis. It must not prematurely decide that every overload causes caster injury, unconsciousness or a fixed exhaustion period.

## 17. Canon and simulation boundary

**No canon changes are made.** No mana point system, energy unit, source anatomy, source capacity, recovery duration, caster fatigue mechanism, skill coefficient or numerical spell budget is selected.

**No numerical mana simulation is authorised.** The report provides a symbolic operational framework and proposed validation sequence only. The field ontology, constitutive equations, couplings, units, source model, initial/boundary conditions and numerical purpose remain unresolved.

## 18. Method references

These sources support engineering methods and analogies; they do not validate mana.

- U.S. Department of Energy, *Improving Motor and Drive System Performance: A Sourcebook for Industry*, discussion of load duty cycles and efficiency: https://www1.eere.energy.gov/manufacturing/tech_assistance/pdfs/motor.pdf
- National Research Council, *Meeting the Energy Needs of Future Warriors* (2004), Chapter 3, source/sink matching and duty-cycle-dependent power-source performance: https://www.ncbi.nlm.nih.gov/books/NBK207790/
- Tingshu Hu and Zongli Lin, *Control Systems with Actuator Saturation: Analysis and Design* (2001), Springer: https://link.springer.com/book/10.1007/978-1-4612-0205-9
- S. Wang, “Saturated sliding mode control with limited magnitude and rate”, *IET Control Theory & Applications* (2018): https://doi.org/10.1049/iet-cta.2017.1081
- T. Nguyen and F. Jabbari, “Output feedback controllers for disturbance attenuation with actuator amplitude and rate saturation”, *Automatica* 36(9), 1339–1346 (2000): https://doi.org/10.1016/S0005-1098(00)00051-0

The engineering analogy is limited: it motivates separating capacity, rate, duty cycle and control constraints. The fictional mana source may have a different physical implementation.
