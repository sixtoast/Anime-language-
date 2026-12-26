# WP-B4.17 — Casting Observability, Diagnostics, Feedback and Reliability Contracts

**Status:** Provisional analytical research; no canon change.  
**Workstream:** Foundational mana physics, WP-B4.17.  
**Predecessors:** WP-B4.12 (source/profile/control/addressing), WP-B4.13 (target response/selectivity), WP-B4.14 (coupled backreaction/resource accounting), WP-B4.15 (operational budgets), WP-B4.16 (faults, safe states and recovery).

## 1. Purpose

This report establishes a rigorous distinction between the physical state of a spell and the information available to the caster or casting system about that state.

A spell can have an actual internal state that is only partly measurable. Measurements may be noisy, delayed, indirect or ambiguous. A caster may perceive a visible effect without knowing its cause, estimate a field configuration without measuring it directly, or know that a spell has deviated without knowing which subsystem caused the deviation.

The report develops:
- a state–measurement–estimate–decision separation;
- observability and identifiability requirements;
- direct perception versus inference;
- sensor/readout and feedback architecture;
- delay, noise, uncertainty and calibration treatment;
- reliability contracts for casting;
- boundaries between ordinary casting, Witness and Logos.

This is a methodology framework, not a selection of mana sensors, senses, abilities, numerical limits or canon. Engineering/control-theory sources support the methods only; they do not establish how fictional mana is perceived.

## 2. Evidence status and inherited constraints

### 2.1 Inherited project baseline

The project currently treats mana as a fundamental physical field with finite propagation and contemplated interaction domains. Its mathematical representation, constitutive law, detailed source interface, coupling operators, units and exact speed-bound interpretation remain unresolved.

Previous work establishes that:
- requested, reachable, achieved and measured mana profiles are distinct (WP-B4.12);
- target response is conditional, potentially nonlinear and imperfectly selective (WP-B4.13);
- mana, target, source and environment require reciprocal energy/momentum accounting (WP-B4.14);
- energy, peak power, control, precision, sustainment, recovery and concurrency are separate constraints (WP-B4.15);
- faults, detection, diagnosis, safe-state and recovery must be treated separately (WP-B4.16).

### 2.2 New proposals

The following are proposed analysis structures:
- physical state vector and observation map;
- direct/derived/estimated/unknown information classes;
- observability and identifiability tests;
- feedback and diagnostic confidence contracts;
- minimum reliability and telemetry records.

They are not existing Arcana syntax or canon abilities.

## 3. The four-layer epistemic separation

A reliable casting model must not collapse these four objects:

1. **Actual physical state** \(x(t)\): the true state of the mana field, source, target, control interface and relevant environment.
2. **Measurement** \(y(t)\): a physical readout produced by an actual sensing or interaction process.
3. **Estimate** \(\hat{x}(t)\): a model-based inference from available measurements, inputs and prior estimates.
4. **Decision** \(u(t)\): a control action chosen using the estimate, operating contract and risk policy.

The generic observation/control model is:

\[
\dot{x}=f(x,u,w),\qquad y=h(x)+v,
\]

where \(w\) represents unmodelled disturbances and \(v\) measurement error/noise. This is a general state-space notation, not a selected mana equation.

The crucial distinction is:

\[
y(t)\ne x(t),\qquad \hat{x}(t)\ne x(t)\ \text{in general}.
\]

Even an accurate measurement usually samples only selected observables. It does not automatically expose every hidden degree of freedom.

A successful spell effect is also not a complete measurement of the spell's internal state. An object moving in the intended direction does not, by itself, reveal the mana profile, source reserve, residual field, coupling efficiency or stability margin.

## 4. Directly sensed, measured, inferred and unknown

Use four information classes in documentation:

- **Directly sensed:** information made available through a defined physical sensing channel. The channel may be bodily, instrument-mediated or part of a specialised ability, but its mechanism must be stated.
- **Measured:** an instrument or physical readout produces a value with a defined observable, calibration, resolution, bandwidth and uncertainty.
- **Inferred/estimated:** a conclusion computed from measurements, a model and assumptions. It should carry uncertainty and validity conditions.
- **Unknown/unobservable:** the available channel and model do not determine the requested property.

A fifth useful label is **reported or interpreted**: a signal has been converted into a semantic judgement, classification or instruction. Interpretation is not identical to measurement and may introduce model or classification error.

Examples:
- Seeing a flame is direct visual perception of emitted light, not direct measurement of mana energy.
- Feeling warmth is a sensory response to thermal interaction, not a complete temperature map.
- Observing a target move provides evidence of motion; it does not uniquely identify the force or field configuration responsible.
- A control system estimating remaining source capacity is reporting an estimate, not direct access to a metaphysical “mana bar”.

No ordinary caster is granted any of these channels merely because the research model contains a variable for it.

## 5. Observability: can the hidden state be reconstructed?

In control theory, observability asks whether the internal state of a specified dynamical model can be reconstructed from its outputs over time.

For a linear time-invariant illustrative system:

\[
\dot{x}=Ax+Bu,\qquad y=Cx,
\]

the observability matrix is:

\[
\mathcal O=
\begin{bmatrix}
C\\CA\\CA^2\\\vdots\\CA^{n-1}
\end{bmatrix}.
\]

The complete state is observable in this finite-dimensional linear model if \(\mathcal O\) has full column rank. This condition belongs to the specified model and its measurement map; it is not a universal statement about all nonlinear or distributed systems.

For mana research, the conceptual lesson is more important than the linear test:

**A physical variable can exist and influence a spell without being observable to the caster.**

Observability depends on:
- which state variables the model contains;
- which observables the sensing channel couples to;
- the dynamics that connect hidden variables to measured outputs;
- measurement duration and sampling;
- sensor noise and model uncertainty;
- whether distinct states produce distinguishable output histories.

If two distinct internal states always produce the same available measurements under the permitted inputs, the caster cannot distinguish them from that channel alone.

This is not a lack of intelligence. It is an information limitation.

## 6. Observability is not identifiability

These concepts must be separated.

- **State observability:** can the current/dynamic internal state be reconstructed?
- **Parameter identifiability:** can unknown model parameters be uniquely determined from available input/output data?
- **Fault diagnosability:** can different fault classes be distinguished from the available measurements?
- **Target discrimination:** can two candidate targets be distinguished by the physical interaction/readout?
- **Semantic interpretation:** can the system correctly classify what the estimated state means for the requested operation?

A system may be observable for a chosen parameter set while a coupling coefficient remains unidentified. A target may be physically distinguishable but the controller may lack a validated classifier. Two faults may produce identical outputs and therefore be diagnostically indistinguishable.

No universal “mana sense” follows from any one of these properties.

## 7. Measurement channels and their physical obligations

A proposed sensing channel must identify:

1. the physical quantity or observable;
2. the coupling that makes it accessible;
3. spatial coverage and resolution;
4. temporal bandwidth and latency;
5. sensitivity, dynamic range and saturation;
6. noise, bias and uncertainty;
7. calibration procedure and reference;
8. disturbance or back-action introduced by measurement;
9. what remains unmeasured;
10. the conditions under which the measurement is valid.

Potential channel classes for later research:
- ordinary external senses (light, sound, heat, pressure, movement);
- proprioceptive/body-state feedback;
- instrument-mediated physical measurements;
- mana-specific readout channels, if a physical coupling is eventually established;
- target-response feedback;
- model-based estimates using source command and observed outcomes.

The existence of a possible channel in this list does not establish that the world contains it. In particular, a mana-specific readout requires an explicit physical interaction and measurement mechanism.

## 8. Feedback architecture

A closed-loop casting controller can be represented abstractly as:

\[
\text{desired state}
\rightarrow
\text{controller}
\rightarrow
\text{source/field/target}
\rightarrow
\text{measurement}
\rightarrow
\text{state estimator}
\rightarrow
\text{controller}.
\]

The controller compares the desired operation with measured/estimated state and applies corrections. Open-loop casting instead applies a prepared command without using ongoing output feedback.

### 8.1 Open-loop operation

Advantages:
- lower sensing and computation requirements;
- can be fast and simple;
- avoids feedback instability caused by a poorly designed loop.

Limitations:
- cannot automatically correct disturbances;
- depends on calibration and model accuracy;
- errors can accumulate during long operations;
- unexpected target or environmental changes may go unnoticed.

### 8.2 Closed-loop operation

Advantages:
- can correct observable deviations;
- can adapt to target/environment changes;
- supports sustained regulation and fault detection.

Limitations:
- requires a usable measurement channel;
- is limited by bandwidth, latency, noise and actuator authority;
- may oscillate or become unstable if gain/delay are poorly managed;
- can confidently correct the wrong variable if the model or sensor is biased.

Feedback is therefore not automatically superior. It must be designed for the dynamics and sensing channel actually available.

## 9. Delay, bandwidth and uncertainty

A feedback loop cannot respond before information reaches it.

The total delay can include:
- physical mana propagation;
- target response time;
- sensor acquisition;
- signal transmission;
- estimation and interpretation;
- decision and control actuation.

These delays are not interchangeable. Mana propagation is constrained by the field's physical propagation law; sensing and computation introduce additional latencies. The exact mana speed-bound interpretation remains open.

A useful symbolic error record is:

\[
e(t)=r(t)-\hat{x}(t),
\]

where \(r(t)\) is the desired state and \(\hat{x}(t)\) the estimated state. This error is only as meaningful as the selected variables, calibration and estimator validity.

A confidence record should include:
- estimate and units (once defined);
- uncertainty or interval;
- measurement timestamp and age;
- calibration status;
- model version and assumptions;
- sensor health;
- known unobservable modes;
- decision threshold provenance.

A stale, biased or low-confidence estimate must not be presented as exact knowledge.

## 10. Measurement back-action and non-neutral sensing

Measurement may itself alter the system being measured. This is familiar in many physical measurement settings and is not restricted to quantum mechanics.

For mana, possible back-action would depend on the eventual sensing coupling. A sensor might:
- absorb or scatter part of the field;
- perturb the target;
- load the source;
- change a local boundary condition;
- introduce an additional field configuration.

Alternatively, a sufficiently weak or effectively passive measurement may have negligible back-action in a particular operating regime.

Neither case is selected. The research contract is simply: **do not assume sensing is free of physical consequences without establishing that approximation.**

## 11. Diagnostic reliability and false confidence

A reliable system must distinguish:
- true positive: fault exists and is detected;
- false positive: warning occurs without the fault;
- true negative: no fault and no warning;
- false negative: fault exists but is missed.

The relative cost of these outcomes depends on the spell. A false alarm may waste resources; a missed fault may cause an uncontrolled effect. No universal threshold or risk preference is selected.

Diagnostic output should be graded:
- confirmed;
- probable;
- possible;
- ambiguous;
- unknown;
- sensor unavailable.

A diagnosis must not be more specific than the evidence permits. If several fault hypotheses are consistent with the same data, the output should preserve that ambiguity.

## 12. Minimum reliability contract for a spell

A spell intended for repeatable operation should eventually define:

| Contract field | Required definition |
|---|---|
| Desired outcome | Physical postcondition, not just intent wording |
| Relevant state | Variables that determine success and safety |
| Available measurements | Actual channels and their observables |
| Unobservable state | Important variables the caster cannot directly know |
| Estimator | Model and assumptions used to infer hidden state |
| Calibration | Reference, range, uncertainty and validity |
| Feedback | Open/closed loop, update rate and control authority |
| Delay budget | Propagation, response, sensing, processing and actuation |
| Fault detection | Which faults are detectable and which are not |
| Decision policy | What happens at each confidence/severity level |
| Safe-state contract | Valid hold, derate, termination or isolation action |
| Completion evidence | Measurement that establishes the postcondition |
| Residual check | Evidence that post-cast effects have settled or are controlled |

A spell can be linguistically valid and physically executable while still lacking enough observability to guarantee a complex postcondition. This extends the separation between linguistic validity, Construction completeness and physical feasibility already established in the Arcana work.

## 13. Ordinary casting, Witness and Logos

This report must not silently grant ordinary casters extraordinary knowledge.

### 13.1 Ordinary casting

Ordinary casting should be modelled only with the sensing and inference channels actually established for ordinary casters. The present mana research does not yet establish a universal mana-sensing ability.

A caster may learn to recognise repeatable cues, estimate likely outcomes and improve calibration through practice. That is not equivalent to directly perceiving every internal state.

### 13.2 Witness

The story definition supplied for Witness is an ability that reveals everything about anything and floods the user with information.

That is a separate exceptional capability. WP-B4.17 does not derive it from ordinary observability. If developed later, Witness needs its own account of:
- what counts as “everything”;
- whether it reveals state, history, causal structure, hidden variables or all of these;
- how information is acquired and represented;
- whether the flood is finite, selective or filtered;
- how information is distinguished from interpretation;
- how the user handles overload and contradictory descriptions.

These are open design questions, not restrictions imposed by the ordinary casting model.

### 13.3 Logos

Logos is a distinct internal agent/AI-like system in the story. It may analyse information available to it, maintain internal models and control the body or casting interface according to its established capabilities.

However, an intelligent estimator cannot recover information that no input channel supplies. Logos may reason more efficiently than the protagonist, but its knowledge remains constrained by available data, model assumptions and access rights unless its fictional architecture explicitly establishes additional channels.

The project should therefore distinguish:
- information acquisition;
- information storage;
- inference/reasoning;
- decision;
- motor/casting control.

This preserves the possibility that Logos is highly capable without making it omniscient or making the protagonist's own learning irrelevant.

## 14. Validation programme

No mana simulation is authorised. Once a physical model and measurement channels are selected, validation should proceed in stages:

1. **State/measurement map:** list every state variable and the channel that measures it.
2. **Observability analysis:** determine which state combinations can be reconstructed.
3. **Identifiability analysis:** test whether parameters can be uniquely estimated.
4. **Noise and bias study:** evaluate uncertainty and sensor faults.
5. **Latency study:** include field propagation, target response, acquisition and computation.
6. **Feedback stability:** test the coupled plant/controller/estimator rather than the controller alone.
7. **Fault diagnosability:** determine which faults have distinguishable signatures.
8. **Back-action test:** compare system response with sensing active and inactive.
9. **Blind validation:** test estimates and diagnoses against withheld states/faults.
10. **Operational acceptance:** confirm that the measured evidence is sufficient for the declared spell postcondition and safe-state contract.

Mathematical observability does not prove practical measurement quality. Simulation does not prove empirical sensing performance. Neither establishes fictional canon.

## 15. Failure and limitation matrix

| Limitation | What the caster may observe | What remains uncertain |
|---|---|---|
| No sensor channel | target outcome only | internal mana/source state |
| Low spatial resolution | broad region response | local hotspots or off-target coupling |
| Low bandwidth | slow average trend | rapid oscillation/transient |
| High latency | delayed deviation | current state during the delay |
| Sensor bias | consistent but wrong reading | true offset |
| Model mismatch | residual prediction error | correct underlying cause |
| Unobservable mode | no unique output signature | hidden state distinction |
| Ambiguous fault signature | generic abnormality | which subsystem failed |
| Measurement back-action | changed readout/system | unperturbed state |

## 16. Gate audit

| Gate | WP-B4.17 contribution | Status |
|---|---|---|
| G1 — Field ontology | Measurement channels require a field model; no ontology selected | OPEN |
| G2 — Symmetry/vacuum | No symmetry or vacuum decision | OPEN |
| G3 — Spacetime symmetry | Separates field propagation from sensing/computation latency; no symmetry decision | OPEN |
| G4 — Speed-bound interpretation | Observability depends on finite information arrival; exact mana speed criterion unresolved | OPEN |
| G5 — Constitutive law | State evolution and measurement maps await constitutive law | OPEN |
| G6 — Matter coupling | A mana-specific sensor requires an explicit coupling; none selected | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Measurement back-action and residual exchanges remain in total ledger | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No state units or sensor scales selected | OPEN |
| G9 — Numerical purpose | Observability/identifiability/latency validation plan defined; no simulation authorised | OPEN |

No gate is closed.

## 17. Conclusions

1. Physical state, measurement, estimate and decision are distinct.
2. A spell's visible outcome does not reveal its complete internal state.
3. Observability is a property of a specified model and measurement map, not an automatic ability of the caster.
4. Observability, parameter identifiability, fault diagnosability, target discrimination and semantic interpretation are separate.
5. Direct sensing, instrument measurement and model-based inference must be labelled distinctly.
6. A mana-specific sensing ability requires a physical coupling/readout mechanism; none is selected here.
7. Open-loop and closed-loop casting have different advantages and failure modes; neither is universally superior.
8. Feedback is limited by propagation, target response, sensing, computation and actuation delays.
9. Estimates require uncertainty, calibration, timestamp and validity information.
10. Measurement may have back-action; its magnitude depends on the eventual physical mechanism.
11. Ordinary casting is not granted universal mana perception.
12. Witness remains an exceptional story ability and is not derived from ordinary observability.
13. Logos can improve inference and control without being omniscient or bypassing missing information.
14. No canon changes, sensing ability, sensor design, numerical threshold or simulation is selected.

## 18. Recommended next stage — WP-B4.18

Proceed to **Casting Skill, Calibration, Learning and Internalisation**.

This should connect the physical/control architecture to practitioner development:
- how a caster learns the response of a spell;
- how calibration improves repeatability;
- how error correction becomes faster with practice;
- how conscious construction can become more efficient without disappearing;
- how procedural skill differs from raw source capacity;
- how internalised techniques remain constrained by physical observability and control authority;
- how expert performance can be faster without being instantaneous or infallible;
- and how specialised assistance such as Logos differs from the caster's own acquired skill.

This is the natural bridge from foundational mana physics into believable casting progression, while preserving the distinction between technical capability and canon-approved character abilities.

## 19. Canon and simulation boundary

**No canon changes are made.** No ordinary mana sense, sensor, universal self-diagnosis, Witness mechanism, Logos omniscience, caster perception range or feedback ability is selected.

**No numerical mana simulation is authorised.** The report provides a model-independent observability and reliability framework. Numerical work remains gated on the field ontology, constitutive equations, coupling operators, units, source model, measurement channel, initial/boundary conditions and a specific test purpose.

## 20. Method references

These references support control-theory and estimation methods only:

- University of Illinois Urbana-Champaign, ECE 486, “State Estimation and Observer”: state estimation, observability matrix and observer-based feedback. https://courses.grainger.illinois.edu/ece486/sp2026/documentation/handbook/lec22.html
- Richard M. Murray, Zexiang Li and S. Shankar Sastry, *A Mathematical Introduction to Robotic Manipulation*, Chapter 7 “Output Feedback”: observability, state estimation and observer/controller separation. https://www.cds.caltech.edu/~murray/books/AM08/pdf/am08-complete_28Sep12.pdf
- Harvard University, *Optimal Control and Estimation*, Appendix C: linear-system observability, observability Gramian and equivalent tests. https://hankyang.seas.harvard.edu/OptimalControlEstimation/app-lti-system-theory.html
- Lund University, *Lecture 9: Kalman Filtering*: observability and unobservable state directions. https://www.control.lth.se/fileadmin/control/Education/EngineeringProgram/FRTF05/engforel.pdf
- University of Toronto, *Recursive Estimation and Kalman Filtering*: observability matrix and controllability/observability duality. https://www.control.utoronto.ca/people/profs/kwong/ece1639/20089/notes/chap3.pdf

The transfer is methodological. Mana's actual state variables, sensing channels and practitioner capabilities remain to be established by the project.
