# WP-B4.12 — Scalar Source, Profile-Control and Target-Addressing Architecture

**Status:** Conditional source/control architecture developed; no physical model selected  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.5–B4.11; source, propagation, response and conservation requirements  
**Canon effect:** NONE · **Mana representation selected:** NO · **Source law selected:** NO · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.11 found that a scalar mana field can encode spatial direction through its gradients, but that this does not automatically give a caster arbitrary steering, precise target selection or feedback. WP-B4.12 develops the missing source and control architecture.

The central result is that a controlled magical effect should be treated as a **field-control problem coupled to a target-response problem**, not as a direct translation of intention into an outcome.

A minimal causal architecture is:

\[
\text{caster/interface}
\rightarrow \text{source or initial/boundary control}
\rightarrow \text{mana profile}
\rightarrow \text{propagation}
\rightarrow \text{target coupling}
\rightarrow \text{target response}
\rightarrow \text{measurement and feedback}.
\]

This is a dependency diagram, not a claim that every spell must contain seven separately implemented stages. Some stages may be integrated into one physical mechanism; the interfaces between them must nevertheless be accounted for.

The report distinguishes:
- **field generation** from shaping an already existing field;
- **source control** from direct control over every point in space;
- **field transport** from force applied to a target;
- **directional influence** from target identity/addressing;
- **open-loop casting** from feedback-controlled casting;
- **a mathematical field profile** from a physically realisable profile.

A scalar source can in principle create localised disturbances, gradients, interference patterns and standing configurations under suitable equations and boundary conditions. Those configurations are not freely selectable. The source has finite authority, the field propagates causally, profiles can disperse or interfere, and target response depends on actual coupling and material state.

No particular caster organ, biological mechanism, Arcana operator, mana-generation law, field speed, energy cost, range or spell capability is selected.

## 2. Evidence hierarchy and scope

### 2.1 Retained project baseline

The working project baseline remains:
- mana is an independently existing physical field;
- it normally exists throughout space near an equilibrium;
- organised excitations are associated with meaningful magical configurations;
- mana may carry energy but is not energy itself;
- propagation is finite, with the current recorded bound \(v_M\leq c\);
- physical control patterns, rather than semantic intent alone, govern field response;
- closed systems conserve total energy and momentum.

These statements are retained as project baseline, not derived by this work package.

### 2.2 Not selected

The following remain open:
- scalar versus vector, tensor, spinor or multiplet ontology;
- the exact free-field equation and constitutive law;
- source/interface degrees of freedom and how a caster couples to them;
- the meaning of the speed bound;
- source efficiency, range, resolution, bandwidth and power;
- the mana-to-target coupling and target-side response;
- the partition of energy and momentum;
- units and normalisation.

The scalar equations in this report are conditional diagnostics. They do not establish that mana is scalar.

### 2.3 Why source control is a separate question

A field equation describes how a field evolves once its state, sources and boundary conditions are specified. It does not automatically explain how a caster can prepare arbitrary initial data or command arbitrary source functions.

The caster/interface must therefore have a physically specified control channel. It may influence:
- a source term;
- initial field data;
- boundary conditions;
- a coupled internal actuator or reservoir;
- or some combination.

The project has not yet chosen among these.

## 3. The five-layer control architecture

### Layer 1 — Generation or excitation

The system supplies energy and prepares a mana disturbance or changes an existing mana configuration.

Possible abstract routes:
- a local source coupled to mana;
- a controlled change in initial field data;
- a boundary/interface excitation;
- release or redistribution of previously stored field energy.

These are distinguishable physical descriptions, not established alternatives in canon. They may not be interchangeable in a complete model.

### Layer 2 — Profile configuration

The source/interface influences the spatial and temporal shape of the field. The desired profile may involve amplitude, spatial gradient, temporal frequency content, phase, spatial extent, duration and, where the equation permits, multiple modes.

A caster's control variables need not correspond one-to-one with these field properties. A control mechanism may have a limited set of actuators and a restricted reachable set of profiles.

### Layer 3 — Propagation

The field disturbance evolves under its own dynamics and the influence of sources, boundaries and targets. Propagation determines arrival time, attenuation or dispersion, spreading, interference, scattering and the causal region that can be affected.

A field profile is not assumed to appear instantaneously at a remote target.

### Layer 4 — Target interaction and response

The field interacts with a target through a permitted coupling operator. The target's material, state and environment determine its response. The target interaction can also change the mana field through backreaction.

A field reaching a target does not guarantee a target effect: the relevant coupling may be absent, suppressed, too weak, or symmetry-forbidden.

### Layer 5 — Measurement and feedback

The caster or another receiver obtains information about the field or target response. It may then adjust subsequent source commands.

Feedback is not omniscience. It is limited by the physical sensing mechanism, signal propagation, bandwidth, noise, resolution, processing delay and disturbance/back-action.

An open-loop spell can act without measuring its outcome continuously. A feedback-controlled spell requires a causal measurement and correction path.

## 4. Conditional scalar source model

### 4.1 Diagnostic equation

For a simple illustrative scalar model in a chosen reference frame:

\[
K_t\partial_t^2\phi_M
-K_s\nabla^2\phi_M
+V'(\phi_M)
=J_M(x,t)+S_{\mathrm{back}}(x,t).
\]

Here \(\phi_M\) is the scalar mana variable; \(K_t,K_s\) are illustrative kinetic/gradient coefficients; \(V\) is a candidate self-interaction potential; \(J_M\) represents controlled source input; and \(S_{\mathrm{back}}\) represents target and other coupled-system backreaction.

This is not the selected mana equation. It assumes a simple isotropic second-order diagnostic form and must not be mistaken for a result about the final theory.

Linearising around a stable background \(\phi_0\), with \(\phi_M=\phi_0+\delta\phi\), gives:

\[
K_t\partial_t^2\delta\phi
-K_s\nabla^2\delta\phi
+m_{\mathrm{eff}}^2\delta\phi
=J_{\mathrm{eff}}(x,t),
\]

where \(m_{\mathrm{eff}}^2=V''(\phi_0)\) in this simplified uncoupled example. Coupled targets can shift the effective operator and source.

For this diagnostic equation, the characteristic speed is \(v_{\mathrm{char}}=\sqrt{K_s/K_t}\), assuming \(K_t,K_s>0\). This does not settle the project's interpretation of \(v_M\leq c\).

### 4.2 Source-to-profile map

In a linear regime, the field response can be represented using a retarded Green function:

\[
\delta\phi(x,t)
=\delta\phi_{\mathrm{hom}}(x,t)
+\int dt'\,d^3x'\,
G_{\mathrm{ret}}(x,t;x',t')J_{\mathrm{eff}}(x',t').
\]

The homogeneous term represents evolution from prepared initial data. The retarded Green function represents the causal response to the source.

This expression exposes the actual control problem:
- the caster controls only source variables or initial/boundary data made available by the interface;
- the Green function and field dynamics determine how those inputs produce a profile;
- the source cannot independently prescribe every value of \(\phi_M\) at every spacetime point;
- different source commands can produce similar profiles, and some mathematically imagined profiles may be unreachable;
- target backreaction changes the profile and therefore changes the control problem.

For nonlinear dynamics, the Green-function expression is at most a linearised approximation. It cannot be used as an exact superposition rule.

## 5. Candidate field configurations

These are configuration classes to test, not spell categories or canonically available techniques.

### 5.1 Localised pulse or wave packet

A localised pulse concentrates a disturbance in a finite spatial region and time interval.

Potential uses in a model include delivering a transient interaction to a region, creating a moving disturbance, producing a finite-duration target response, or probing a target through a controlled signal.

Constraints:
- a finite-bandwidth source cannot produce an arbitrarily sharp profile;
- propagation may spread or disperse the packet;
- the packet carries energy and potentially momentum;
- the source must supply or release the relevant energy;
- target backreaction can distort the packet;
- finite propagation limits arrival time.

A localised pulse is not automatically a point-like beam, projectile or force. Those require a target coupling and a derived response.

### 5.2 Sustained or quasi-static profile

A sustained profile is maintained over a duration by continuing source control or by a sufficiently stable configuration.

Potential uses include maintaining a field gradient, holding a target in a modified response regime, supporting continuous sensing, or maintaining a boundary/interface condition.

Constraints:
- the source may need continuous power;
- losses and radiation may require replenishment;
- target backreaction can change the required source;
- stable static solutions depend on the field equation and boundary conditions;
- a finite-energy isolated system may not support an arbitrary static profile over unlimited space.

A sustained configuration is not necessarily a standing wave. “Static”, “stationary” and “standing-wave” are different mathematical conditions.

### 5.3 Gradient configuration

A gradient configuration has spatial variation that can define a preferred local direction.

For a scalar-dependent target potential \(U(\phi_M)\):

\[
\mathbf F_{\mathrm{eff}}
=-\nabla U(\phi_M)
=-U'(\phi_M)\nabla\phi_M.
\]

This is a conditional conservative-force example. The actual target force must be derived from the selected interaction and target action.

The gradient direction is determined by the field profile. Caster-controlled steering therefore requires control over the source/profile map, not merely an intention to push in a chosen direction.

### 5.4 Standing or resonant configuration

A standing configuration can arise from superposition of compatible modes, often with boundary conditions or counter-propagating components. A resonant response additionally requires a target or system with suitable mode structure.

Constraints:
- the system must support the relevant modes;
- boundaries and geometry matter;
- damping and leakage affect persistence;
- the source must establish the required phase and frequency relationships;
- resonance can increase response but does not create energy;
- high response may trigger nonlinearities or instability.

Standing patterns are not automatically stationary in every physical quantity, nor do they imply a stable mana reservoir.

### 5.5 Multiple-source superposition

In a linear regime, fields sourced by separate inputs can be added:

\[
\delta\phi=\delta\phi_1+\delta\phi_2+\cdots.
\]

This can create constructive and destructive interference, steer a profile, or shape a spatial pattern.

The superposition principle is conditional on linearity. Nonlinear potentials, strong target coupling and source saturation invalidate exact addition. Even in a linear model, the sources need phase, timing and position control, and each source contributes to the total energy/momentum ledger.

Interference can suppress a field in one region while enhancing it in another, but this does not imply arbitrary independent control of all regions.

## 6. Field transport, target force and target selection

Three operations must remain separate.

### 6.1 Field transport

A mana disturbance propagates from a source or prepared initial configuration. It transports field energy and may transport momentum. This describes what the field does, not necessarily what matter does.

### 6.2 Target force or state change

A target responds only through its coupling. A force, heating, chemical transition, biological response or detector signal must be derived from the target-side equations.

A disturbance can pass through a region without appreciably affecting a particular material if its relevant coupling is absent or too weak.

### 6.3 Target selection/addressing

Addressing is the problem of making one target or target region experience a different field or interaction from others.

Potential physical addressing mechanisms include geometric localisation; line-of-sight or path shaping; material selectivity; state selectivity; resonant selectivity; physical marker/tag; or receiver-mediated addressing. No single mechanism is assumed to work for all target classes.

### 6.4 Identical-target limit

If two targets have identical relevant physical states, identical couplings and equivalent environments, and the field profile at their locations is identical, a local deterministic interaction law predicts equivalent responses.

To select one over the other, the system must introduce a physical difference: different field values at their locations, a unique target state, a physical tag, a different environment or boundary, or an independently modelled nonlocal mechanism.

The caster's semantic designation alone is not a physical discriminator.

## 7. Spatial resolution, range, latency and cross-talk

These should become measurable model outputs, not assumed magical properties.

### 7.1 Spatial resolution

Spatial resolution is the smallest separation between target regions for which the control system can produce reliably distinguishable field/response patterns under stated conditions.

It depends on source size and geometry, available control modes, field dispersion and propagation, bandwidth, target coupling and response, noise and environmental disturbance, and the required contrast between selected and unselected regions.

There is no universal scalar-field resolution formula without a specified equation, source and operating regime.

### 7.2 Range

Range is not simply the distance at which the field exists. Distinguish:
- **field reach:** where a disturbance has propagated;
- **effective interaction range:** where target coupling produces a response above a defined threshold;
- **control range:** where the caster/interface can create a sufficiently precise profile;
- **sensing range:** where a response can be measured with adequate signal-to-noise.

These can differ substantially.

### 7.3 Latency

A minimum causal latency can be accounted for as:

\[
\tau_{\mathrm{total}}
=\tau_{\mathrm{prepare}}
+\tau_{\mathrm{propagate}}
+\tau_{\mathrm{target}}
+\tau_{\mathrm{measure}}
+\tau_{\mathrm{control}}.
\]

This is a bookkeeping decomposition; some intervals can overlap, and propagation time depends on the path and actual characteristic speeds. It is not a universal additive law for every implementation.

The finite propagation constraint rules out instantaneous remote feedback. Even if a field effect is fast, sensing the result and correcting it requires a causal return path or another receiver.

### 7.4 Cross-talk

Cross-talk is an unintended response in a non-selected target or region. It can arise from profile spread, sidelobes or interference, shared material susceptibility, indirect coupling through supports or media, target-to-target interactions, feedback errors, or broad spectral content exciting unintended modes.

A spell's selectivity should therefore be described by both intended response and off-target response, not by intended effect alone.

## 8. Feedback and control authority

### 8.1 Open-loop control

Open-loop casting specifies source commands without measuring the actual target outcome during execution.

Advantages include a simpler control path, no continuous return signal, and potentially lower processing/sensing demands.

Limitations include accumulating disturbances and imperfect initial conditions, no correction for target variation during execution, no knowledge of achieved result without separate measurement, and degraded precision when the model is inaccurate.

Open-loop casting is a plausible control regime, not an assumed default for all spells.

### 8.2 Closed-loop control

Closed-loop casting measures a field or target response and adjusts later source commands.

A generic discrete control cycle is:

\[
u_{n+1}=u_n+\mathcal C(r_n-y_n),
\]

where \(u_n\) is a source command, \(y_n\) is a measured output, \(r_n\) is a desired output and \(\mathcal C\) is a controller. This is only a control-theory placeholder; no particular algorithm or Arcana operation is selected.

A physically valid loop needs a sensor/receiver, defined measured quantity, causal signal path, controller/decision process, actuator/source interface, and stability against delay, noise and excessive gain.

Feedback cannot correct an effect before the relevant information returns. It can also destabilise a system if corrections are delayed or too aggressive.

### 8.3 Control authority and reachable profiles

A useful formal distinction is:
- **Desired profile:** the field configuration the caster would like.
- **Reachable profile:** a configuration the source/interface can actually produce under the field equations and constraints.
- **Achieved profile:** the configuration that results after propagation, target backreaction and disturbances.
- **Measured profile:** the part of the achieved configuration that the sensing system can observe.

These sets need not be identical. A control system is not omnipotent simply because a desired profile can be written mathematically.

## 9. Energy, momentum and resource accounting

Any source/profile-control architecture must include the source and caster/interface in the physical system.

The total accounting must include, as applicable: caster/interface internal energy; stored mana or source reservoir energy; mana field energy and momentum; target energy and momentum; interaction energy; emitted disturbances/radiation; environmental media; supports and boundaries; and losses/reservoirs in an open-system approximation.

A target receiving momentum must have a compensating momentum transfer elsewhere in the closed system. A source that creates a travelling profile may recoil or transfer momentum to its support, the field, another body or an external reservoir.

Dissipation cannot be erased by calling it “mana cost”. If a process is irreversible, the model needs a reservoir or an explicit open-system description.

This report does not assign numerical costs, efficiencies or conservation partitions.

## 10. Operational failure modes

| Failure mode | Physical meaning | Observable consequence | Candidate mitigation (not canon) |
|---|---|---|---|
| Insufficient source authority | Interface cannot produce desired profile | Spell shape cannot be achieved | More actuators, changed profile or reduced target demand |
| Profile spreading | Disturbance expands during propagation | Reduced localisation and increased cross-talk | Shorter range, better source shaping or different operating mode |
| Dispersion | Frequency components propagate differently | Pulse broadening and timing distortion | Bandwidth/profile adjustment |
| Interference error | Multiple components combine unexpectedly | Nulls, hot spots or unintended target response | Phase/timing calibration |
| Target backreaction | Target changes the field | Distorted profile or unstable response | Feedback and coupled-model prediction |
| Material mismatch | Target susceptibility differs from assumed value | Under-response or over-response | Calibration and state estimation |
| Sensor limitation | Receiver cannot resolve actual outcome | Poor correction or false confidence | Improved sensing; accept lower precision |
| Feedback delay | Measurement returns too late | Overshoot or stale correction | Lower control bandwidth or predictive open-loop segment |
| Source depletion/overheating | Finite reservoir or actuator capacity reached | Weakening, shutdown or damage | Resource limits and recovery |
| Boundary leakage | Profile escapes intended region | Environmental effects and energy loss | Boundary design or containment, if physically available |
| Nonlinear instability | Coupled response leaves stable regime | Runaway, collapse or abrupt transition | Operating envelope and fail-safe shutdown |

The listed mitigations are design possibilities, not established techniques.

## 11. Implications for the six interaction families

| Family | Source/profile-control requirement | Target-addressing challenge |
|---|---|---|
| Mechanical | Create a profile whose derived target force has the intended direction and duration | Avoid unintended forces on nearby bodies; include recoil/support transfer |
| Thermal | Deliver the already-developed thermal interaction profile without reopening its completed derivation | Distinguish target material/state and account for heat flow to surroundings |
| Electromagnetic | Establish a profile that couples to a permitted gauge-consistent observable | Separate actual EM response from mere spatial overlap |
| Chemical | Control the interaction at the relevant molecular/reaction region and state | Select reaction pathway/state without bypassing energy accounting |
| Biological | Control spatial scale and target state with strict response bounds | Distinguish tissues/cells and avoid off-target response |
| Informational | Deliver a physical signal to a sensor/receiver and obtain a return signal if feedback is required | Separate sensing from interpretation; finite resolution and bandwidth remain |

The completed thermal pathway is retained. This table concerns its place in the broader source/control architecture only.

## 12. Implications for casting progression

This report does not define Arcana syntax, Construction stages or spell-specific training rules. It identifies a physically meaningful progression axis that future casting research can use.

A learner might improve along separate dimensions: more reliable generation of a repeatable source disturbance; better control over profile amplitude and duration; improved shaping of spatial gradients; better timing and phase control; reduced unintended cross-talk; improved estimation of target response; more effective feedback correction; and greater efficiency in energy/momentum management.

These dimensions need not improve at the same rate. A caster could generate a powerful disturbance but have poor spatial precision, or achieve excellent targeting at low power but lack the source authority for large effects.

This is a possible training/engineering framework, not a claim about any character's established abilities.

## 13. Gate status

| Gate | WP-B4.12 contribution | Status |
|---|---|---|
| G1 — Field ontology | Scalar source/control architecture tested conditionally only | OPEN |
| G2 — Symmetry/vacuum | Source and profile modes depend on unselected field symmetry and vacuum | OPEN |
| G3 — Spacetime symmetry | Diagnostic source equation uses a chosen frame/form for analysis only | OPEN |
| G4 — Speed-bound interpretation | Retarded response and latency requirements clarified; exact speed criterion unresolved | OPEN |
| G5 — Constitutive law | Source-to-profile map identified; actual field equation and control law unresolved | OPEN |
| G6 — Matter coupling | Target addressing and response interfaces decomposed; actual coupling remains open | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Caster/interface, source, field, target, supports and reservoirs included in ledger requirements | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No source units, energy scale, amplitude or cost assigned | OPEN |
| G9 — Numerical purpose | Measurable outputs and failure modes identified; no simulation approved | OPEN |

No gate is closed by this report.

## 14. Conclusions

1. A field's existence and propagation do not explain how a caster controls it.
2. Source generation, profile shaping, propagation, target coupling and feedback are distinct physical dependencies.
3. A scalar field can conditionally support pulses, sustained profiles, gradients, standing configurations and linear-regime superposition; none is automatically reachable or stable.
4. A caster controls source/interface variables, not arbitrary values of the field at every point in spacetime.
5. Field transport, target force and target addressing must not be conflated.
6. Spatial resolution, effective range, control range, sensing range, latency and cross-talk are separate measurable quantities.
7. Feedback is causal and limited by sensing, bandwidth, noise, delay and control authority.
8. Source, caster/interface, field, target, environment and supports must appear in energy/momentum accounting.
9. This architecture does not force an upgrade from scalar mana to a vector, tensor or multiplet. Such an upgrade requires a demonstrated failure of the scalar source/control model, not merely a desire for more convenient steering.

## 15. Recommended next stage — WP-B4.13

Proceed to **Target-Response Calibration, Selectivity and Cross-Talk Bounds**.

The next stage should examine the target side in greater detail: define target classes and measurable state variables without assuming universal material categories; distinguish material selectivity, state selectivity, spatial selectivity and identity/addressing; formulate response functions and susceptibility matrices for multiple target channels; define intended-response and off-target-response metrics; derive qualitative bounds on contrast, saturation, noise and calibration error; examine how target variation and environmental coupling affect repeatability; retain causal propagation, backreaction and conservation; and avoid assigning numerical coefficients without a selected model.

This is the natural continuation: WP-B4.12 describes how a field profile can be made and controlled; WP-B4.13 should describe how reliably that profile produces the intended response in one target while leaving other targets unaffected.

## 16. Canon and simulation boundary

**No canon changes are made.** No caster anatomy, mana-generation mechanism, Arcana syntax, spell capability, range, precision, energy cost or field ontology is selected.

**No numerical mana simulation is authorised.** The diagnostic equation is not a final model. Numerical work still requires an approved field equation, source/interface model, target coupling, units/normalisation, boundary and initial conditions, and a specific test objective.

## 17. Method references

These sources support general field-theory, causal-response and control-theory methods. They are not evidence for mana.

- David Tong, *Quantum Field Theory*, University of Cambridge: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- MIT OpenCourseWare, Hong Liu, *Symmetries and Conservation Laws*: https://www.youtube.com/watch?v=a2mMA4M-V9M
- MIT OpenCourseWare, *Introduction to Control System Design*: https://ocw.mit.edu/courses/2-151-advanced-system-dynamics-and-control-fall-2005/
- Åström and Murray, *Feedback Systems: An Introduction for Scientists and Engineers*: https://fbsbook.org/
- Gerald B. Folland, *Introduction to Partial Differential Equations*: https://www.math.washington.edu/~folland/Math504/ (general PDE reference; edition/material availability may vary).
