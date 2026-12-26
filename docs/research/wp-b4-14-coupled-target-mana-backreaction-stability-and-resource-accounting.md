# WP-B4.14 — Coupled Target–Mana Backreaction, Stability and Resource Accounting

**Status:** Representation-agnostic reciprocal-coupling framework developed; no mana ontology or constitutive law selected  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5; WP-B4.5–B4.13; generic interaction action, target susceptibility, source control, calibration and selectivity frameworks  
**Canon effect:** NONE · **Coupling selected:** NO · **Resource unit selected:** NO · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.13 established how to describe a target's response to a mana-induced drive. WP-B4.14 addresses the reciprocal question: how does the target's response affect mana, its source, the caster/interface and the environment?

The governing principle is:

**A target response cannot be treated as a free one-way output. In a closed model, every exchange must be represented in the coupled dynamics and accounted for in the total energy and momentum of the system.**

This does not mean that every subsystem conserves its own energy or momentum. Mana, target, source and environment can exchange both. Conservation applies to the complete isolated system when the action and boundary conditions possess the relevant symmetries. An open subsystem may gain or lose energy and momentum through explicitly identified fluxes, external work, supports or reservoirs.

This report develops:
1. a generic coupled action for mana, targets, source/control interface and environment;
2. reciprocal field and target equations;
3. subsystem exchange and total conservation statements;
4. distinctions between stored energy, transported energy, work and dissipation;
5. momentum exchange, recoil and support forces;
6. multiple-target and shared-environment accounting;
7. local stability and coupled-mode analysis;
8. runaway, saturation, delayed feedback and recovery failure modes;
9. a resource ledger that does not invent a mana-cost unit;
10. criteria for when the scalar baseline would need revision.

No mana field type, interaction operator, coupling coefficient, energy reservoir, caster anatomy, numerical cost or canon capability is selected.

## 2. Scope and evidence hierarchy

### 2.1 Retained project baseline

The following project constraints are preserved:
- mana is being investigated as an independently existing physical field;
- meaningful mana disturbances propagate causally;
- mana can couple to selected physical degrees of freedom;
- target response and mana/source response must be reciprocal in a complete closed model;
- total energy and momentum are conserved for a properly isolated system;
- six interaction families remain mechanical, thermal, electromagnetic, chemical, biological and informational;
- the thermal pathway is already completed and is not reopened.

### 2.2 Conditional status

The equations below are generic field-theory and mechanics templates. They show what a self-consistent fictional physical model would need to specify. They are not evidence that mana exists, and they do not select the actual mana Lagrangian.

Where a target or source is represented by a field, the equations use field notation. A finite-dimensional target can instead be represented by coordinates \(q_A(t)\), and a caster/interface can be represented by actuator variables \(z_\alpha(t)\). The correct description depends on the eventual model.

### 2.3 Conservation is conditional

Energy conservation requires appropriate time-translation symmetry and a complete accounting of sources and reservoirs. Momentum conservation requires appropriate spatial-translation symmetry and a complete accounting of supports, boundaries and external forces. If the model has an explicit background, fixed medium, preferred frame or external control, the subsystem may exchange energy or momentum with that background/control. One must include it in the system boundary or report the exchange as an external flux.

Conservation is not a substitute for specifying the dynamics.

## 3. System boundary and coupled components

A complete casting event can involve:

1. **Mana field:** its configuration, energy, momentum, stresses and propagating disturbances.
2. **Source/reservoir:** the physical system that supplies energy or prepares the mana disturbance.
3. **Caster/control interface:** the physical degrees of freedom that command or shape the source; the exact anatomy and implementation remain unresolved.
4. **Target system(s):** the objects, materials, bodies, sensors or other physical systems responding to mana.
5. **Environment:** surrounding matter, radiation, fields, supports, media and heat/work reservoirs.
6. **Measurement/feedback apparatus:** if the casting process senses and corrects its outcome.

These are accounting categories, not necessarily six independent fundamental entities. Some may be parts of one larger system. The accounting boundary must be stated for each analysis.

A conceptual exchange graph is:

\[
\text{source/reservoir}
\rightleftarrows
\text{mana field}
\rightleftarrows
\text{target(s)}
\rightleftarrows
\text{environment},
\]

with the caster/interface and measurement/feedback system coupled to the source, field and possibly target. Arrows indicate possible exchange, not a mandatory sequential process.

## 4. Generic coupled action

### 4.1 Closed-system action

A general starting point is:

\[
S_{\mathrm{tot}}=
S_M[\Psi_M]+S_T[q]+S_S[z]+S_E[e]
+S_{\mathrm{int}}[\Psi_M,q,z,e].
\]

Here:
- \(\Psi_M\) denotes the still-unselected mana degrees of freedom;
- \(q\) denotes target variables;
- \(z\) denotes source/control variables;
- \(e\) denotes environment and reservoir variables.

The interaction action may contain several terms:

\[
S_{\mathrm{int}}=
\sum_r S_{\mathrm{int},r}.
\]

The index \(r\) labels distinct allowed interaction operators. It is not a declaration that there must be six fundamental mana fields or six universal couplings.

If dissipation is present, a closed description must include the degrees of freedom into which energy is transferred. A reduced effective description can use friction, damping or memory kernels, but the energy that appears to disappear from the reduced subsystem must be assigned to an environment/reservoir or explicitly treated as an external loss.

### 4.2 Variation and reciprocal equations

The coupled equations follow from varying the same total action with respect to each independent variable:

\[
\frac{\delta S_{\mathrm{tot}}}{\delta\Psi_M}=0,\qquad
\frac{\delta S_{\mathrm{tot}}}{\delta q}=0,\qquad
\frac{\delta S_{\mathrm{tot}}}{\delta z}=0,\qquad
\frac{\delta S_{\mathrm{tot}}}{\delta e}=0.
\]

For a target interaction density depending on \(\Psi_M\), \(q\) and their derivatives, its variation contributes to both the mana equation and the target equation. This is the mathematical origin of reciprocal backreaction.

A schematic pair is:

\[
\mathcal E_M[\Psi_M]
=J_{\mathrm{src}}+\mathcal F_{M\leftarrow T},
\]

\[
\mathcal E_T[q]
=F_{\mathrm{ext}}+\mathcal F_{T\leftarrow M}.
\]

The symbols \(\mathcal F\) stand for interaction contributions obtained from the same interaction action. They are not independent arbitrary forces: their form and signs must be mutually consistent with the chosen action and conventions.

The source equation is also affected by the interaction if the source variables participate in the coupling or if preparing the field requires work against a load. Treating the source as an ideal externally prescribed function hides this reaction unless the external actuator and its work are recorded separately.

### 4.3 A generic bilinear illustration

For illustration only, consider a coupling:

\[
\mathcal L_{\mathrm{int}}=-\lambda\,\mathcal O_M(\Psi_M)\mathcal O_T(q).
\]

Then variation with respect to the mana variables produces a term proportional to \(\lambda\mathcal O_T\,\delta\mathcal O_M/\delta\Psi_M\), while variation with respect to the target variables produces a term proportional to \(\lambda\mathcal O_M\,\delta\mathcal O_T/\delta q\).

This demonstrates reciprocal dependence. It does not imply a particular operator, sign convention, nonzero value of \(\lambda\), or physical mana mechanism.

If either operator contains derivatives, the Euler–Lagrange variation also includes the appropriate derivative terms and boundary contributions. Those terms cannot be omitted merely because a compact algebraic coupling is easier to write.

## 5. Energy accounting

### 5.1 Total energy versus subsystem energy

For an isolated, time-independent complete action, the Noether energy of the full system is conserved:

\[
\frac{dE_{\mathrm{tot}}}{dt}=0.
\]

A useful bookkeeping decomposition is:

\[
E_{\mathrm{tot}}=
E_M+E_T+E_S+E_E+E_{\mathrm{int}},
\]

where \(E_{\mathrm{int}}\) is interaction energy. Depending on the chosen variables and stress-energy convention, the split between subsystem and interaction contributions may not be unique. The total is the invariant accounting target; the decomposition must be defined consistently and must not double-count the same energy.

The subsystem energies need not be constant:

\[
\dot E_M\ne0,\qquad
\dot E_T\ne0,\qquad
\dot E_S\ne0.
\]

They can exchange energy through the interaction and through boundary fluxes.

### 5.2 A ledger form

For a declared system boundary, write:

\[
\Delta E_{\mathrm{inside}}
=
W_{\mathrm{external}}
+Q_{\mathrm{in}}
+E_{\mathrm{in,flux}}
-E_{\mathrm{out,flux}}.
\]

Here:
- \(W_{\mathrm{external}}\) is work performed across the boundary;
- \(Q_{\mathrm{in}}\) is energy transferred as heat under the chosen thermodynamic description;
- \(E_{\mathrm{in,flux}}\) and \(E_{\mathrm{out,flux}}\) are energy carried across the boundary by fields, matter or radiation.

This is an accounting identity once the boundary and categories are defined. Work and heat are modes of energy transfer, not extra substances stored in addition to energy. Do not count a heat transfer again as a separate energy reservoir if it is already included in the environmental energy change.

### 5.3 Storage, transport, work and dissipation

Keep these categories distinct:

- **Storage:** energy retained in a field configuration, target state, source reservoir, chemical state or other degree of freedom.
- **Transport:** energy carried from one region to another by a field, matter or radiation flux.
- **Work:** energy transferred through organised forces/displacements or actuator operation.
- **Dissipation:** energy transferred into degrees of freedom that are not tracked in the reduced description, often becoming less available for the intended task.
- **Radiation/escape:** energy leaving the chosen region in propagating modes.
- **Residual interaction energy:** energy associated with coupled configurations and not uniquely attributable to either isolated subsystem.

Dissipation does not destroy energy in a closed model. It transfers energy into untracked or environmental degrees of freedom. A reduced model may represent this as loss only if the omitted reservoir is acknowledged.

### 5.4 No universal mana-cost number

The report does not define a universal quantity called “mana points”, “mana units” or a fixed cost per spell.

A physical resource cost may eventually depend on:
- energy supplied by the source;
- energy stored in the mana configuration;
- energy transferred to the target;
- work performed against external constraints;
- losses into environmental degrees of freedom;
- duration and repeated operation;
- source efficiency and recovery;
- and the physical cost of sensing and control.

A fictional user interface may later expose a simplified resource measure, but its relation to physical energy must be defined rather than assumed.

## 6. Momentum accounting and recoil

### 6.1 Total momentum

For a closed system with spatial translation symmetry:

\[
\frac{d\mathbf P_{\mathrm{tot}}}{dt}=0.
\]

A conceptual partition is:

\[
\mathbf P_{\mathrm{tot}}=
\mathbf P_M+\mathbf P_T+\mathbf P_S+\mathbf P_E+
\mathbf P_{\mathrm{int/boundary}},
\]

where field momentum, source momentum, target momentum, environmental momentum and boundary/support contributions must be defined by the model.

As with energy, the subsystem partition may depend on the chosen stress-energy tensor and interaction convention. The total momentum is the central conservation statement.

### 6.2 Recoil

If a mana-mediated interaction gives a target momentum change, an equal-and-opposite change must appear elsewhere in the complete isolated system. Possible recipients include:
- mana field momentum or outgoing field flux;
- caster/source recoil;
- an attached support or ground;
- an environmental medium;
- another target;
- or a combination of these.

It is not sufficient to say that the mana field “absorbs the recoil” unless the model contains a momentum-bearing field configuration and a corresponding stress/flux term.

A target can remain apparently stationary while a support carries the impulse. A caster can avoid noticeable recoil if a larger environmental structure takes the reaction. These are ordinary system-boundary effects, not violations of conservation.

### 6.3 Momentum transfer without target translation

A target may experience torque, internal stress, deformation or changes in internal motion even when its centre-of-mass momentum change is small or zero. Angular momentum and internal stress accounting may therefore be required in addition to linear momentum.

A spell that rotates an object, stretches it or changes its internal configuration cannot be fully described by a centre-of-mass impulse alone.

## 7. Multiple targets and shared environments

### 7.1 Shared field

If multiple targets couple to the same mana field, their source terms and response contributions may combine. In a linear regime, superposition may be available; outside that regime, the coupled equations can produce nonlinear interactions and mode mixing.

A target cannot be treated as independent if it changes the field seen by another target or if both targets draw on the same finite source/reservoir.

### 7.2 Competition and load

Multiple targets can increase the load on the source/control system. The source may need to supply more energy, maintain a larger field disturbance or perform more work to preserve the desired profiles.

However, no simple universal rule such as “twice the targets costs twice as much” follows. The result depends on:
- linearity or nonlinearity;
- target susceptibility;
- spatial separation;
- shared-medium effects;
- field interference;
- source impedance/capacity;
- and interaction energy.

### 7.3 Environmental mediation

The environment may mediate effects between targets. Examples include:
- mechanical contact networks;
- shared thermal reservoirs;
- electromagnetic induction;
- diffusion or transport of chemical species;
- biological signalling or circulation;
- shared sensor channels or communication media.

These are candidate ordinary physical pathways. The exact mechanism must be identified for each interaction family.

### 7.4 Double-counting hazard

If target A transfers energy to the environment and the environment transfers it to target B, the same transfer must not be counted as two independent mana expenditures. The ledger should track energy crossing each boundary once, with internal transfers cancelling when the accounting boundary is enlarged to include both subsystems.

## 8. Coupled stability

### 8.1 Stability is a property of the complete coupled system

A target may be stable when isolated and a mana configuration may be stable when no target is present, yet their coupled state may be unstable.

Conversely, a target can stabilise a field configuration or the field can stabilise a target under some models. The stability question must be asked of the coupled equilibrium or operating state.

### 8.2 Local linearised model

Let \(X\) collect small deviations of the mana, target and source variables around an operating state \(X_0\). A generic linearisation is:

\[
\frac{d}{dt}\delta X=A\,\delta X.
\]

For a finite-dimensional reduced model, local asymptotic stability requires the eigenvalues of \(A\) to have negative real parts, subject to constraints and neutral symmetry modes. For conservative Hamiltonian systems, purely imaginary mode frequencies may describe bounded oscillations rather than asymptotic decay. The correct stability criterion depends on whether the system is conservative, dissipative, constrained or open.

For field systems, the analogous analysis involves the linearised differential operator, its principal part, dispersion relations and allowed perturbation modes. A finite-dimensional matrix alone is not a substitute for checking the field's high-frequency behaviour and boundary conditions.

### 8.3 Energy curvature

For a conservative system near an equilibrium, the second variation of the total energy or appropriate Hamiltonian can provide a local energetic stability test. Positive curvature in all allowed perturbation directions is a useful sufficient condition for a strict local minimum in the relevant constrained space.

It is not a universal proof of nonlinear global stability. Zero modes, constraints, gauge redundancies, boundary effects and non-perturbative transitions require separate treatment.

### 8.4 Coupled modes and susceptibility feedback

WP-B4.13 introduced target susceptibility. In a coupled system, the target response changes the field, while the changed field drives the target again.

Schematically:

\[
\delta q=\chi_T\,\delta h_M,\qquad
\delta h_M=\mathcal G_M\,\delta q+\delta h_{\mathrm{src}},
\]

where \(\chi_T\) is a target response operator and \(\mathcal G_M\) represents the field-mediated return influence in a chosen linearised model.

Combining them gives:

\[
\delta q=
\chi_T\mathcal G_M\delta q+
\chi_T\delta h_{\mathrm{src}}.
\]

The operator \(I-\chi_T\mathcal G_M\) controls the self-consistent response. If it becomes singular or develops an unstable mode under the relevant boundary conditions, the coupled response may become very large or unstable.

This is a conditional linear-feedback criterion, not a chosen mana equation. It identifies why target susceptibility and mana propagation cannot always be calibrated independently.

## 9. Runaway, saturation and feedback failure

### 9.1 Positive feedback

A disturbance may increase target response, which increases the field disturbance, which further increases target response. If the loop gain and phase/delay conditions permit, the result can be runaway growth.

Possible physical safeguards in a future model include:
- bounded nonlinear response;
- source limitation;
- damping through explicit reservoirs;
- geometric saturation;
- target state transitions that reduce coupling;
- active feedback with demonstrated stability margins.

These are candidate mechanisms, not established canon rules.

### 9.2 Negative feedback

A response may reduce the drive or oppose the disturbance. This can stabilise the system, but delayed or noisy negative feedback can itself oscillate or become unstable.

A caster who continuously corrects a spell may therefore need sufficient sensing bandwidth, low enough latency and a stable control law. More feedback is not automatically better.

### 9.3 Saturation is not a complete safety mechanism

A bounded target observable does not prove the full coupled system is safe. Energy may accumulate in another target degree of freedom, in the mana field, in an environmental reservoir or in an unmeasured mode.

The model must identify what saturates, where the remaining energy goes and whether another instability is activated.

### 9.4 Recovery and residual energy

After the intended effect ends, the system may retain:
- a residual mana disturbance;
- stored target energy;
- metastable target state;
- environmental heating or stress;
- source depletion;
- or a delayed outgoing field pulse.

The end of the visible spell is not necessarily the end of the physical interaction. Recovery must be tracked until the relevant stored energy and state variables are accounted for.

## 10. Source, caster and control-resource accounting

### 10.1 Source work

A controlled source may need work to:
- generate a disturbance;
- shape its spatial profile;
- maintain it against propagation or damping;
- change its amplitude or phase;
- compensate for target backreaction;
- and terminate or absorb residual disturbances.

The required work depends on the source model and field dynamics. No fixed cost per spell follows from the current research.

### 10.2 Caster interface

The caster's biological or other control interface is not yet specified. The framework therefore distinguishes:
- command information;
- physical actuator effort;
- energy supplied by the source;
- energy dissipated in the interface;
- and any physiological or mechanical response.

A command signal is not itself the energy source unless the model explicitly makes it one. Knowing how to request an effect does not establish the physical energy needed to produce it.

### 10.3 Recoil and load at the interface

If the source is physically attached to or controlled by the caster, source reaction forces and power demand may reach the caster. Whether this produces fatigue, injury, heat, cognitive load or no noticeable effect depends on the eventual interface architecture.

No bodily cost or fatigue rule is introduced here. The necessary causal chain is identified for later design.

### 10.4 Resource categories, not invented units

Maintain separate ledger fields for:
- source energy supplied;
- peak power demand;
- duration;
- field energy stored;
- energy delivered to targets;
- energy returned to source;
- environmental loss/transfer;
- momentum impulse and torque;
- control/sensing work;
- recovery time;
- residual field or target state.

These quantities have different dimensions. They must not be collapsed into one “mana cost” without a defined mapping and calibration.

## 11. Six-family reciprocal-accounting audit

| Family | Target-side change | Reciprocal/accounting questions |
|---|---|---|
| Mechanical | Translation, rotation, stress or deformation | Where is the equal-and-opposite momentum/torque? What carries impulse and field stress? |
| Thermal | Temperature or phase/state change | Which reservoir supplies/receives energy? How is the completed thermal pathway's accounting retained? |
| Electromagnetic | Charge/current/polarisation or permitted observable changes | What field/source work and electromagnetic energy/momentum flux are involved? Is the coupling gauge-consistent where required? |
| Chemical | Reaction coordinate or composition change | What supplies reaction energy? Where are products, reactants and heat/work reservoirs accounted? |
| Biological | Physiological/cellular state change | Which target and environmental degrees of freedom change? What are the delayed and cumulative consequences? |
| Informational | Sensor, storage or readout state change | What physical sensor/readout is altered? What energy, noise, backaction and storage resources are involved? |

The table is an audit guide, not a claim that any specific mana operator exists. The thermal mechanism itself is not reopened.

## 12. Required resource ledger

Every future quantitative spell model should provide a ledger with at least the following fields:

| Ledger item | Required description |
|---|---|
| System boundary | Exactly which components are included |
| Initial state | Initial field, target, source and environment states |
| Source input | Work/energy supplied and time profile |
| Stored field energy | Initial and final field energy under a defined convention |
| Target energy change | Observable and internal energy changes |
| Interaction energy | Defined coupling contribution; no double-counting |
| Energy flux | Incoming/outgoing field and matter flux |
| Dissipation | Named reservoir or omitted degrees of freedom |
| Momentum/torque | Initial/final subsystem values and boundary flux |
| External work | Supports, actuators and external controls |
| Residual state | Remaining field/target/environment excitation |
| Uncertainty | Measurement and model uncertainty |
| Closure residual | Unaccounted difference and tolerance |

The ledger should close within declared uncertainty. A nonzero unexplained residual is a model or measurement failure, not a new magical resource category.

## 13. Failure modes and diagnostic tests

| Failure mode | Diagnostic | Required correction/evidence |
|---|---|---|
| One-way target model | Target changes but mana/source equations omit reaction | Derive both from the same interaction action |
| Hidden energy source | Target gains energy without source/reservoir term | Expand boundary or identify external work/flux |
| Momentum disappearance | Target receives impulse with no reaction channel | Include field flux, source, support or environment |
| Double-counted interaction energy | Same energy included in multiple subsystem ledgers | Define one consistent total and partition |
| Fake dissipation | Energy removed from subsystem without reservoir | Model reservoir or explicitly label reduced open system |
| Unstable coupled mode | Isolated field and target stable, coupled state grows | Linearise full coupled system and inspect modes |
| Delayed feedback oscillation | Corrections amplify or oscillate | Include latency, bandwidth and control stability |
| Hidden target load | One target's response changes another's field | Model shared field and environment |
| Saturation misdiagnosed as safety | One observable bounded while another grows | Monitor full relevant state and reservoirs |
| Residual field ignored | Spell ends but field/target remains excited | Measure/compute post-drive state and recovery |
| Unspecified caster cost | Fatigue or recoil asserted without interface model | Keep interface effects unresolved until mechanism exists |
| Conservation used as a substitute for dynamics | Ledger balances but no equations predict outcome | Specify constitutive laws and initial/boundary conditions |

## 14. Minimum conditions before numerical simulation

WP-B4.14 strengthens the pre-simulation requirements. A numerical coupled model should not be run as if it validates mana until the following are supplied:

1. selected mana variables and mathematical representation;
2. free-field action or constitutive evolution law;
3. target variables and target evolution law;
4. explicit interaction action/operator;
5. source and caster/interface model or a declared external-source approximation;
6. environment/reservoir model appropriate to any dissipation;
7. energy and momentum definitions, including boundary fluxes;
8. initial and boundary conditions;
9. units or declared dimensionless normalisation;
10. stability and causal propagation criteria;
11. a specific test question and acceptance criteria;
12. distinction between symbolic verification, numerical verification and fictional-world evidence.

Synthetic numerical examples may eventually be useful for testing code or a chosen toy model, but they must be labelled synthetic and must not be mistaken for a calibrated mana simulation.

## 15. Implications for scalar-baseline sufficiency

The scalar baseline remains a research candidate, not a selected ontology.

This stage does not show that a scalar field is insufficient. A scalar field can carry energy and momentum through its stress-energy structure and can exchange them with targets through suitable interactions. The existence of a scalar field does not by itself guarantee that the required coupling, stability and control behaviour can be realised.

Reconsideration would be justified if a fully specified scalar model:
- cannot generate the required reciprocal target forces or response channels;
- requires arbitrary nonlocal rules to reproduce selectivity;
- cannot satisfy the required conservation laws under the declared symmetries;
- cannot provide stable, causal propagation in the intended regime;
- or requires hidden independent degrees of freedom that make the scalar description incomplete.

A vector, tensor or multiplet upgrade must solve a demonstrated deficiency and earn its added complexity. No upgrade is selected here.

## 16. Gate status

| Gate | WP-B4.14 contribution | Status |
|---|---|---|
| G1 — Field ontology | Coupled action can be written without choosing field representation | OPEN |
| G2 — Symmetry/vacuum | Conservation depends on actual symmetries and vacuum structure | OPEN |
| G3 — Spacetime symmetry | Full-system translation/time symmetry conditions clarified | OPEN |
| G4 — Speed-bound interpretation | Coupled stability and causal propagation both required; exact speed criterion unresolved | OPEN |
| G5 — Constitutive law | Reciprocal equation architecture defined; no constitutive law selected | OPEN |
| G6 — Matter coupling | Shared interaction action and target backreaction requirements strengthened | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Recoil, field flux, supports and environmental exchange explicitly required | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Ledger quantities identified; no mana unit or normalisation selected | OPEN |
| G9 — Numerical purpose | Simulation prerequisites and validation boundary specified | OPEN |

No gate is closed by this report.

## 17. Conclusions

1. Mana and target equations must derive from a mutually consistent interaction model if the system is to be reciprocal.
2. A target's energy and momentum changes require corresponding exchanges with mana, source, caster/interface, environment or boundary supports.
3. Total conservation applies to the complete isolated system, not necessarily to each subsystem.
4. Storage, transport, work, dissipation and residual interaction energy must be distinguished.
5. Multiple targets can interact through shared field and environmental degrees of freedom; linear scaling of resource cost cannot be assumed.
6. Stability must be tested for the coupled system, not for isolated components alone.
7. Target susceptibility can feed back into the mana field and create coupled modes or runaway conditions.
8. Saturation of one observable does not guarantee stability or safety.
9. No universal mana-cost number can be assigned before source, field, target, reservoir and unit definitions exist.
10. The completed thermal pathway is preserved.
11. No field ontology, coupling coefficient, resource unit, numerical value or canon rule is selected.

## 18. Recommended next stage — WP-B4.15

Proceed to **Operational Casting Budgets, Source Capacity and Sustainable Repetition**.

WP-B4.14 establishes what must be accounted for. WP-B4.15 should turn that accounting into an operational model for casting:
- distinguish energy, power, impulse, peak load and cumulative exposure;
- distinguish a single cast from repeated casting and sustained effects;
- model source capacity, recharge/recovery and duty cycle;
- identify whether limits arise from source depletion, heating, instability, control bandwidth or target response;
- distinguish caster-side limits from field and target limits;
- define how multiple simultaneous effects compete for source capacity;
- derive a symbolic budget contract without assigning fictional numbers or units;
- ensure the resulting system supports skill progression without assuming every limitation is biological fatigue.

## 19. Canon and simulation boundary

**No canon changes are made.** No mana ontology, target interaction, source architecture, recoil rule, caster fatigue mechanism, resource unit or spell capability is selected.

**No numerical mana simulation is authorised.** The report defines prerequisites and accounting contracts only. It does not supply the selected equations, units, coefficients, initial/boundary data or validation objective needed for a meaningful numerical model.

## 20. Method references

These references support general field-theory, Noether, mechanics and stability methods. They do not provide evidence for mana.

- David Tong, *Quantum Field Theory*, Cambridge lecture notes: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- Niklas Beisert, ETH Zürich, *Quantum Field Theory I* lecture notes: https://people.phys.ethz.ch/~nbeisert/lectures/QFT1-25HS-Notes.pdf
- MIT OpenCourseWare, Hong Liu, *Symmetries and Conservation Laws*: https://www.youtube.com/watch?v=a2mMA4M-V9M
- Juan Rojo, *Effective Field Theory: Lecture Notes* (2024): https://juanrojo.com/wp-content/uploads/2024/05/effective_field_theory__amsterdam_physics_msc_.pdf
- MIT OpenCourseWare, *Classical Mechanics*: https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/

These sources support the general methods of variational dynamics, Noether conservation, effective descriptions and classical stability analysis. They do not validate the fictional mana system.
