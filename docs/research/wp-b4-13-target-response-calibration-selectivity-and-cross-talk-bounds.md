# WP-B4.13 — Target-Response Calibration, Selectivity and Cross-Talk Bounds

**Status:** Conditional target-response and calibration framework developed; no mana coupling model selected  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.5–B4.12; linear response, susceptibility, calibration and measurement methodology  
**Canon effect:** NONE · **Target ontology selected:** NO · **Mana coupling selected:** NO · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.12 established that a caster can control source/interface variables and field profiles, but cannot assume that field arrival guarantees a particular target response. WP-B4.13 develops the target-side framework required to assess whether an effect is selective, calibrated, repeatable and safe against unintended responses.

The central result is:

**Target selectivity is a measurable difference in physical response under specified conditions. It is not a magical property of the caster's intention.**

A useful target-response model must specify:
- the applied mana-side influence or effective drive;
- the target observable being affected;
- the target's material and state variables;
- the response function, including time dependence;
- the intended target response;
- the response of relevant off-target systems;
- calibration conditions and uncertainty;
- operating limits, saturation and recovery;
- and the reciprocal energy/momentum consequences.

A target's response may differ because its composition, geometry, internal state, boundary conditions, environment or coupling coefficients differ. A unique individual can only be selected if some physical variable distinguishes it or the applied field is spatially localised to it. A semantic name or mental pointer alone is not a physical selector.

This work introduces:
1. a target-state and target-class description;
2. a multi-channel susceptibility/response matrix;
3. intended-response and off-target-response metrics;
4. calibration and validation protocols;
5. threshold, saturation and recovery distinctions;
6. uncertainty and repeatability requirements;
7. explicit limits on identity-level addressing.

No particular target ontology, universal material taxonomy, coupling coefficient, mana field representation, response magnitude, safe threshold or numerical parameter is selected.

## 2. Scope and evidence hierarchy

### 2.1 Retained project baseline

The following project constraints remain in force:
- mana is being investigated as an independently existing physical field;
- it can propagate causally;
- it can couple to selected physical degrees of freedom;
- target response must be reciprocal with the mana/source system;
- closed systems conserve total energy and momentum;
- the six interaction families remain mechanical, thermal, electromagnetic, chemical, biological and informational;
- the thermal pathway has already been developed and is not reopened here.

### 2.2 What this report adds

This report adds a framework for describing and testing target response. It does not establish that real materials respond to mana, because mana is fictional and no empirical mana data exist. Physical response theory is used as a mathematical design method, not as evidence that the fictional field exists.

### 2.3 Independent axes

Do not conflate:
- **field ontology:** what mana is mathematically;
- **source/control architecture:** how a field profile is prepared;
- **target ontology:** what physical variables describe the target;
- **coupling law:** how mana influences those variables;
- **response law:** how the target evolves;
- **addressing:** how one target is distinguished from others;
- **measurement:** how the achieved response is observed.

A target-response framework can be developed conditionally before the mana field representation is chosen.

## 3. Target description: class, state and environment

### 3.1 Target is a physical system, not just a name

Represent a target by a state description:

\[
\mathcal T_i(t)=
\big(q_i(t),\dot q_i(t),\xi_i(t),\mathcal B_i,\mathcal E_i\big).
\]

Here:
- \(q_i\) denotes the target degrees of freedom relevant to the effect;
- \(\dot q_i\) denotes their rates of change where applicable;
- \(\xi_i\) denotes internal state variables, composition or response parameters;
- \(\mathcal B_i\) denotes geometry and boundary conditions;
- \(\mathcal E_i\) denotes relevant environmental conditions.

This is a bookkeeping schema, not a claim that every target needs the same state variables. The correct variables depend on the physical effect.

Examples:
- mechanical: position, velocity, mass distribution, constraints and contact conditions;
- thermal: temperature field, heat capacity, conductivity, phase and surrounding thermal reservoirs;
- electromagnetic: charge/current distributions, polarisation or other gauge-consistent observables;
- chemical: composition, molecular configuration, reaction coordinates and available reactants;
- biological: tissue/cell state, viability, metabolic condition and coupled physiological environment;
- informational: sensor state, encoded signal, storage state, noise and readout variables.

These examples do not imply one universal target model or reopen the completed thermal derivation.

### 3.2 Target classes

A target class groups systems that are sufficiently similar with respect to a specified response question.

Class membership is therefore **effect-relative**. Two objects may belong to the same class for one interaction and different classes for another.

A useful class definition must state:
- which variables determine membership;
- acceptable variation within the class;
- which differences are ignored;
- which differences are expected to change response;
- the environment and operating range in which the classification is valid.

“Metal”, “living tissue” or “water” may be useful broad labels, but they are not automatically adequate physical response classes. Composition, phase, geometry, temperature, microstructure and state may matter.

### 3.3 State dependence

The same target can respond differently at different times because its state changes.

Thus the response is generally a function of the target state:

\[
R_i=R_i[\phi_M;\mathcal T_i,\mathcal E_i].
\]

A target's class label alone is not enough to predict its response. A response model calibrated for one state may fail when the target changes state.

## 4. General target-response formalism

### 4.1 Effective drive and observable

Let \(h_a(x,t)\) denote a mana-induced effective drive acting on target channel \(a\). Let \(O_i(x,t)\) denote a target observable or response variable.

The index \(a\) labels input/coupling channels; \(i\) labels measured target outputs. They are not assumed to have the same count.

For sufficiently weak perturbations around a specified operating state, a general linear-response form is:

\[
\delta O_i(x,t)
=\sum_a\int d^3x'\int_{-\infty}^{t}dt'\,
\chi_{ia}(x,t;x',t'\mid\mathcal T_0,\mathcal E_0)
h_a(x',t').
\]

The response kernel \(\chi_{ia}\) depends on the unperturbed target state and environment. Its retarded time support encodes causality. This expression is conditional on a linearised regime and a well-defined drive/observable pairing.

For a spatially uniform, stationary target in a time-translation-invariant regime, the expression may simplify to a convolution. In frequency space:

\[
\delta O_i(\omega)=\sum_a\chi_{ia}(\omega)h_a(\omega).
\]

This is a susceptibility matrix. Its entries may be frequency-dependent and complex in frequency representation; the phase encodes timing/lag as well as amplitude response.

### 4.2 What susceptibility does and does not mean

A susceptibility is not automatically:
- a probability of being affected;
- a universal material constant;
- a target identity detector;
- a measure of magical strength;
- a positive number;
- or a guarantee of a useful effect.

It is a response descriptor defined relative to a specified input, output, state, geometry, frequency/time regime and normalisation.

A target may have:
- strong response in one channel and weak response in another;
- a response only in a limited frequency range;
- state-dependent response;
- cross-response between nominally different channels;
- nonlinear response at larger drive;
- hysteresis or memory if the underlying target model supports it.

### 4.3 Static and dynamic response

A static susceptibility describes an appropriate low-frequency or equilibrium response limit, when that limit exists. It does not describe all time-dependent effects.

Dynamic response requires a time-dependent kernel or frequency-dependent susceptibility. The response may lag behind the drive, oscillate, decay, resonate or retain history.

Causality requires that the target does not respond before the relevant perturbation reaches and interacts with it. In standard linear-response theory, retarded response kernels encode this condition; the Kramers–Kronig relations require additional regularity/stationarity assumptions and should not be invoked without checking them.

### 4.4 Nonlinear response

When the drive is not sufficiently weak, a first-order response may be inadequate. A schematic expansion is:

\[
\delta O_i
=\sum_a\chi^{(1)}_{ia}h_a
+\sum_{a,b}\chi^{(2)}_{iab}h_ah_b
+\cdots.
\]

For time-dependent or spatially varying fields, higher-order terms involve integrations over multiple spacetime arguments. This compact expression only signals the existence of nonlinear corrections; it is not a complete nonlinear mana law.

Nonlinearity can produce:
- response saturation;
- threshold-like transitions;
- harmonics and frequency mixing;
- cross-channel effects;
- hysteresis;
- abrupt transitions or instability.

The presence and form of these behaviours must be derived from a target model, not assumed because they are narratively convenient.

## 5. A multi-target response matrix

### 5.1 Target-channel matrix

For a finite set of calibrated target classes and input channels, define a response matrix:

\[
M_{ij}=
\frac{\partial y_i}{\partial u_j}
\bigg|_{\mathcal T_0,\mathcal E_0,u_0}.
\]

Here \(u_j\) is a controlled input/profile parameter and \(y_i\) is a measured output for target \(i\). The derivative is local to the specified calibration point and operating regime.

- Diagonal-like entries may represent intended responses when input \(j\) is designed for target \(j\).
- Off-diagonal entries represent cross-responses in other measured targets.
- Entries can depend on state, environment, source geometry, frequency and calibration conditions.

The matrix is not necessarily square. There may be more target classes than input channels, or more output observables than target classes.

### 5.2 Cross-channel response

A nominally targeted effect may alter more than one target observable. For example, a target-side change could affect mechanical stability and temperature, or a chemical transition could alter an informational sensor readout.

The matrix therefore helps identify unintended secondary responses. It does not mean every cross-response is harmful; some may be expected consequences. The intended and acceptable response set must be defined for each application.

### 5.3 Coupling sparsity

Some response channels may be absent or negligibly small under a given model and regime. A sparse matrix can represent approximate channel separation.

However:
- a zero entry must be justified by symmetry, mechanism or measured bound;
- a small measured entry is not proof of exact zero;
- changing target state can activate a previously negligible channel;
- changing drive amplitude can invalidate a linearised zero/small-response conclusion.

Do not turn an experimentally unresolved coupling into a canonically impossible interaction.

## 6. Selectivity: what can physically distinguish targets?

### 6.1 Four distinct forms of selectivity

1. **Spatial selectivity:** the field profile differs at the locations of the intended and unintended targets.
2. **Material selectivity:** targets have different response coefficients because their composition or structure differs.
3. **State selectivity:** targets of the same broad material class respond differently because their current states differ.
4. **Identity-level selectivity:** one particular individual is selected despite otherwise equivalent physical conditions.

These mechanisms may combine, but they are not interchangeable.

### 6.2 Physical basis for identity-level selectivity

Identity-level selectivity requires an identity-correlated physical discriminator available to the interaction system. Candidate examples include:
- a deliberately applied physical marker;
- a measurable unique internal state;
- a unique spatial coordinate resolved by the field profile;
- a receiver/relay that detects a physical identifier;
- a distinct coupling structure that is itself part of the physical model.

A name, mental image or abstract reference is not sufficient unless the casting/interface has a physical process that converts it into a discriminating signal.

If two targets are equivalent in all variables available to a local interaction and experience equivalent field configurations, a deterministic local response law cannot distinguish them merely because the caster intends different outcomes.

### 6.3 The identical-target limit

For targets \(A\) and \(B\), if:
- all response-relevant state variables are equivalent;
- their coupling laws and boundary conditions are equivalent;
- their environments are equivalent for the interaction;
- and the applied mana drive is equivalent at their respective locations;

then the model predicts equivalent responses, subject to the same stochastic distribution if the theory is probabilistic.

Breaking this equivalence requires a physical asymmetry. This is a strong design constraint and prevents target selection from becoming unexplained omniscience.

## 7. Quantifying intended response and off-target response

### 7.1 Define the response before measuring it

A selectivity metric is meaningless until the output is defined. The target response \(y_i\) must specify:
- observable;
- units or normalisation;
- measurement location/region;
- measurement time or time window;
- baseline subtraction;
- sign convention;
- acceptable uncertainty;
- and intended response interval.

For outputs with different units, raw magnitudes cannot be compared directly. Normalise against a defined threshold, scale or task-specific tolerance.

### 7.2 Target response and off-target leakage

For a chosen input \(u_j\), define a normalised response:

\[
\rho_i=\frac{|y_i-y_{i,0}|}{s_i},
\]

where \(y_{i,0}\) is the baseline and \(s_i\) is a declared reference scale or acceptance threshold for target \(i\).

For intended target \(t\), define the worst-case off-target response over a declared comparison set \(\mathcal O\):

\[
\rho_{\mathrm{off,max}}=\max_{i\in\mathcal O}\rho_i.
\]

A task-specific selectivity contrast can then be defined:

\[
C_t=\frac{\rho_t}{\rho_{\mathrm{off,max}}+\epsilon},
\]

where \(\epsilon\) is a declared noise/floor regulariser. It must not be chosen to make a poor result appear selective.

This ratio is useful only when the normalisation scales and comparison set are meaningful. It is not a universal physical constant.

### 7.3 Leakage fraction

Where responses are commensurate and additive, an off-target leakage fraction may be defined:

\[
L=\frac{\sum_{i\in\mathcal O}w_i\,|\Delta y_i|}
{w_t|\Delta y_t|+\sum_{i\in\mathcal O}w_i\,|\Delta y_i|},
\]

with declared weights \(w_i\) that encode task relevance or normalisation.

The metric is unsuitable when outputs have incompatible units unless first normalised. It can also conceal a dangerous single off-target response if many small responses dominate the sum. Therefore report the maximum individual off-target response as well as any aggregate leakage metric.

### 7.4 Matrix-based selectivity

For a calibrated input-output matrix, define a normalised matrix \(\widetilde M\) after specifying row and column scales. Off-diagonal magnitude relative to intended diagonal response gives a local cross-talk measure.

For target \(j\), a simple local ratio is:

\[
X_j=
\frac{\max_{i\ne j}|\widetilde M_{ij}|}
{|\widetilde M_{jj}|+\epsilon}.
\]

This is a small-signal, local calibration measure. It does not bound large-signal nonlinear effects or untested target states.

### 7.5 No universal “safe selectivity number”

No numeric threshold is assigned here. Acceptable leakage depends on the target and effect:
- a small off-target mechanical force may be harmless in one context and dangerous in another;
- a small biological response may be unacceptable;
- informational cross-talk may corrupt a sensor even when energy transfer is negligible;
- chemical side reactions may accumulate over time.

Acceptance criteria must be established per target family and application, not by a universal mana constant.

## 8. Calibration architecture

Calibration must be separated from validation. Calibration estimates the relationship between controlled inputs and measured outputs under stated conditions. Validation tests whether that relationship predicts performance in conditions not used to fit it.

### 8.1 Minimum calibration record

Every calibrated target interaction should record:
1. target class and state variables;
2. environment and boundary conditions;
3. mana profile/source configuration used;
4. input channel and controlled amplitude/time/frequency parameters;
5. measured target observable and baseline;
6. off-target observables and comparison set;
7. repetitions and trial ordering;
8. sensor resolution, noise and calibration status;
9. estimated response function or matrix;
10. uncertainty and validity domain;
11. recovery/after-effect measurements;
12. model version and provenance.

No numerical data should be invented where none exist.

### 8.2 Calibration sequence

A defensible conceptual sequence is:

**A. Baseline measurement.** Measure target and environment before the mana drive. Establish drift and background variability.

**B. Control/blank trial.** Run the measurement and source apparatus without the active mana interaction, where a meaningful blank can be defined. This identifies apparatus and environmental artefacts.

**C. Isolated target trial.** Apply a controlled profile to one target under documented conditions. Estimate the primary response.

**D. Amplitude sweep.** Vary input strength within a declared operating envelope. Test whether response remains linear and identify onset of nonlinearity or saturation.

**E. Temporal/frequency sweep.** Vary pulse duration, repetition or frequency content where the source and target model permit. Identify lag, resonance and recovery behaviour.

**F. Off-target/interferent trial.** Expose representative non-target classes and states to the same profile. Measure cross-response rather than assuming it is zero.

**G. Mixed-target trial.** Test intended and off-target targets together. This can reveal competition, shielding, shared-medium effects or target-to-target coupling absent in isolated trials.

**H. Recovery and persistence trial.** Measure whether the target returns to baseline, retains a state change, or accumulates effects.

**I. Blind validation.** Test predictions on target states or arrangements not used to fit the calibration. This tests transferability rather than mere curve fitting.

This is a proposed validation architecture, not an instruction to conduct real experiments with an unestablished mana mechanism.

### 8.3 Calibration transfer

A calibration may be transferred to another target only if the response-relevant variables are sufficiently equivalent and the transfer uncertainty is bounded.

Do not assume:
- same material label means same response;
- same species means same biological response;
- same nominal spell profile means same field at the target;
- same target response in isolation and in a mixed environment;
- a calibration remains valid after a target state transition.

## 9. Thresholds, saturation, hysteresis and recovery

### 9.1 Thresholds

A threshold is a drive or state boundary at which the target response changes qualitatively or a defined response criterion is crossed.

Thresholds may arise from:
- a nonlinear target potential;
- a phase/state transition;
- an activation barrier;
- a switching mechanism;
- a detection threshold in the measurement apparatus.

These are distinct. An instrument failing to detect a weak response does not prove the target has a physical no-response threshold.

### 9.2 Saturation

Saturation occurs when increasing the drive produces progressively smaller incremental response, or the response approaches a bounded regime.

A generic illustrative response curve is:

\[
y(u)=y_{\max}\,f(u/u_s),
\]

where \(f\) is a bounded function chosen by the target model. No specific form or mana saturation scale is selected.

Saturation is not automatically safe. The target may still be damaged, displaced into another state, or coupled to an unmeasured channel while the measured output appears to plateau.

### 9.3 Hysteresis and memory

If the response depends on the path by which the target reached its current state, a single-valued equilibrium response curve is insufficient.

Hysteresis can occur when:
- internal state variables evolve slowly;
- metastable states exist;
- chemical or biological changes persist;
- a target has a genuine memory variable;
- or the measurement system itself has lag.

Do not attribute memory to mana or to a target without specifying the state variable that stores it.

### 9.4 Recovery

Recovery describes how the target returns towards a reference state after the drive is removed. It may be:
- rapid and reversible;
- slow but reversible;
- incomplete;
- or absent because the interaction causes a persistent state change.

The recovery timescale is an essential part of repeatability and safety. Repeated casting may accumulate effects even when each individual pulse appears weak.

## 10. Uncertainty, noise and repeatability

### 10.1 Measurement uncertainty

A measured response contains contributions from:
- sensor calibration;
- sensor resolution and noise;
- source amplitude and timing uncertainty;
- target-state variability;
- environmental drift;
- spatial alignment;
- model approximation;
- sample-to-sample variation.

A reported response should include an uncertainty estimate and the conditions under which it applies.

### 10.2 Repeatability and reproducibility

- **Repeatability:** same apparatus, operator/control process, target preparation and short time interval.
- **Reproducibility:** changed apparatus, operator/control process, location or time, with declared comparability conditions.

A spell effect that works once is not necessarily calibrated or reproducible.

### 10.3 Distinguish variability from cross-talk

If an off-target response is measured, determine whether it is:
- a true response to the mana drive;
- an indirect effect through the environment;
- a target-to-target interaction;
- a source or sensor artefact;
- ordinary background variation;
- or statistical fluctuation.

The classification matters because each cause requires a different mitigation and has different implications for the coupling model.

## 11. Stability and bounded response

The target model must be checked beyond the desired output variable.

A coupling may produce the intended response while destabilising another target degree of freedom. For example, a controlled state change may also affect mechanical stability, temperature, chemical composition or sensor reliability.

Minimum checks:
- boundedness of the intended observable over the declared operating range;
- absence of uncontrolled growth in coupled target variables;
- stability of the target's unforced or post-drive dynamics;
- response under repeated pulses;
- response to small perturbations around the calibrated state;
- effect of target backreaction on the mana profile;
- consistency with energy/momentum exchange and reservoir accounting.

A bounded measured output does not prove the full target system is stable.

## 12. Six-family application audit

| Family | Candidate target observables | Selectivity variables | Principal cross-talk concern |
|---|---|---|---|
| Mechanical | Force, impulse, displacement, stress, rotation | Mass distribution, constraints, geometry, mechanical state | Nearby bodies, supports, contact networks |
| Thermal | Temperature, heat flux, phase/state | Material properties, phase, thermal boundary conditions | Heat diffusion and environmental reservoirs |
| Electromagnetic | Charge/current response, polarisation or other permitted observables | Constitutive properties, state, geometry and gauge-consistent coupling | Induced currents/fields in neighbouring conductors or sensors |
| Chemical | Reaction coordinate, composition, product distribution | Reactants, molecular configuration, catalysts and state | Side reactions and shared chemical environment |
| Biological | Defined physiological or cellular observables | Tissue/cell state, viability, environment and response limits | Off-target tissue response and cumulative effects |
| Informational | Sensor state, signal fidelity, stored/read-out information | Sensor design, encoding, bandwidth, noise and state | False positives, interference and cross-channel corruption |

This table is a research checklist, not a claim that each family has a known mana operator. The thermal pathway remains completed and is included only to show where target calibration and cross-talk checks sit.

## 13. Implications for targeting and casting design

The framework supports a hierarchy of targeting difficulty:

1. **Region targeting:** create a sufficiently localised profile over a region.
2. **Class targeting:** exploit a response difference between broad target classes.
3. **State targeting:** distinguish targets by a measurable internal state.
4. **Individual targeting:** use a unique physical discriminator or resolve the target spatially.
5. **Remote identity-based targeting:** requires an explicit causal sensing/addressing mechanism; it cannot be inferred from a target name or mental intention alone.

This hierarchy is not necessarily a strict progression in difficulty for every physical implementation. A uniquely marked target may be easier to address than an unmarked material class in a complex environment. The key requirement is an explicit physical discriminator.

The target may also change after interaction. A spell that initially distinguishes a target by state may lose selectivity when that state changes. A robust casting design must account for whether the target's own response changes the discriminator.

## 14. Failure modes and diagnostic tests

| Failure mode | Diagnosis | Required evidence |
|---|---|---|
| False selectivity | Intended response appears unique only because off-targets were not measured | Declared comparison set and off-target measurements |
| Class overgeneralisation | Calibration from one sample applied to an entire material class | Within-class variation and transfer validation |
| State drift | Target changes during or between trials | State tracking and baseline remeasurement |
| Hidden cross-channel response | Unmeasured observables change | Multi-observable target monitoring |
| Nonlinear regime entered | Linear susceptibility no longer predicts response | Amplitude sweep and residual analysis |
| Saturation misread as safety | Measured output plateaus while another variable worsens | Independent observables and post-drive checks |
| Delayed response missed | Measurement ends before target response completes | Time-window extension and recovery tracking |
| Hysteresis ignored | Same drive gives different result depending on history | Controlled preparation/history trials |
| Calibration transfer failure | New environment or target state changes response | Blind validation in changed conditions |
| Apparatus artefact | Sensor/source produces apparent target response | Blank/control trials and independent measurement |
| Feedback-induced instability | Corrections amplify delay/noise | Closed-loop stability analysis |
| Conservation mismatch | Target change has no accounted source/reservoir exchange | Full coupled energy/momentum ledger |

## 15. Model-selection implications

WP-B4.13 does not force a particular mana representation. It does identify what a proposed representation and coupling model must eventually provide:

1. a well-defined target-side observable or set of observables;
2. a coupling operator connecting mana to those observables;
3. target-state dependence where physically required;
4. a causal response function;
5. a reciprocal mana/source response;
6. a bounded and stable operating domain, or a clearly described instability boundary;
7. an energy/momentum account;
8. a calibration/measurement interpretation;
9. a selectivity mechanism for any claimed target distinction;
10. a way to bound off-target effects.

If a scalar baseline cannot provide the required independent target channels without arbitrary, unconstrained coefficients or hidden extra degrees of freedom, that would be evidence to revisit the ontology. It is not evidence yet. The scalar/vector/tensor/multiplet comparison remains open.

## 16. Gate status

| Gate | WP-B4.13 contribution | Status |
|---|---|---|
| G1 — Field ontology | Target response can be described independently of the unselected field representation | OPEN |
| G2 — Symmetry/vacuum | Response-channel constraints may depend on unselected symmetries | OPEN |
| G3 — Spacetime symmetry | Causal target kernels required; exact spacetime model remains open | OPEN |
| G4 — Speed-bound interpretation | Retarded target response respects causal ordering; precise mana speed criterion unresolved | OPEN |
| G5 — Constitutive law | Response and susceptibility structures defined conditionally; target law not selected | OPEN |
| G6 — Matter coupling | Target observables, response channels and selectivity requirements substantially specified | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Target response must be reciprocal and included in total exchange accounting | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Metrics require declared scales; no mana units or coefficients assigned | OPEN |
| G9 — Numerical purpose | Calibration and validation outputs defined; no numerical simulation authorised | OPEN |

No gate is closed by this report.

## 17. Conclusions

1. A target response must be defined through physical observables, target state and environment.
2. Susceptibility is a conditional response function, not a magical probability or universal material label.
3. A response matrix can represent intended channels and cross-responses between multiple target observables.
4. Selectivity can arise from spatial, material, state or identity-correlated physical differences.
5. Individual identity is not available to a local interaction law unless a physical discriminator or resolved spatial profile supplies it.
6. Selectivity must be measured against explicit off-target classes and states.
7. Calibration, validation, repeatability and reproducibility are separate requirements.
8. Thresholds, saturation, hysteresis and recovery must be distinguished rather than bundled into a generic “resistance” property.
9. A small intended response or a plateau in one observable does not prove safety or stability.
10. The completed thermal pathway is preserved; the framework applies across all six interaction families without reopening its derivation.
11. No field ontology, coupling coefficient, numerical threshold, canon rule or spell capability is selected.

## 18. Recommended next stage — WP-B4.14

Proceed to **Coupled Target–Mana Backreaction, Stability and Resource Accounting**.

WP-B4.13 describes target response conditionally. The next stage should close the reciprocal side of the architecture:
- derive the coupled equations from a generic interaction action where possible;
- track energy and momentum exchanged by target and mana;
- distinguish reversible storage, transport, work and dissipation;
- account for multiple targets and shared environments;
- examine stability when target susceptibility changes the mana profile;
- identify runaway, saturation and recovery conditions;
- separate source cost from target work and environmental losses;
- establish what a complete resource ledger must contain.

The next stage should remain representation-agnostic where possible and must not invent a numerical mana cost.

## 19. Canon and simulation boundary

**No canon changes are made.** No universal target taxonomy, identity-lock mechanism, mana coupling, susceptibility value, threshold, saturation law, biological effect or spell capability is selected.

**No numerical mana simulation is authorised.** Numerical work still requires an approved field equation, source/interface model, target coupling, units/normalisation, initial and boundary conditions, calibration data or declared synthetic test inputs, and a specific validation objective.

## 20. Method references

These sources support general response, susceptibility, causality and calibration methods. They are not evidence for mana.

- J. Kubo, “Statistical-Mechanical Theory of Irreversible Processes. I. General Theory and Simple Applications to Magnetic and Conduction Problems”, *Journal of the Physical Society of Japan* 12 (1957), 570–586. DOI: https://doi.org/10.1143/JPSJ.12.570
- Jianshu Cao, “Linear Response Theory and Causality”, MIT OpenCourseWare-derived material: https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Non-Equilibrium_Statistical_Mechanics_%28Cao%29/02%3A_Non-equilibrium_Thermodynamics/2.03%3A_Linear_Response_Theory_and_Causality
- ETH Zürich, *Statistical Physics* lecture notes, section on linear response and the Kubo formula: https://itp-www-beisert.ethz.ch/hs13/StatPhys/Lecture-Notes.pdf
- Eurachem, *The Fitness for Purpose of Analytical Methods: A Laboratory Guide to Method Validation and Related Topics*, 3rd edition: https://www.eurachem.org/images/stories/Guides/pdf/MV_guide_3rd_ed_V1_EN.pdf
- National Physical Laboratory, *Planar Measurement Techniques Guide*, section on crosstalk between probes: https://eprintspublications.npl.co.uk/9001/1/PlanarMeT%20Guide.pdf

The cited sources establish general methodological concepts such as retarded response, susceptibility, selectivity, calibration and cross-talk. They do not validate the fictional mana system.
