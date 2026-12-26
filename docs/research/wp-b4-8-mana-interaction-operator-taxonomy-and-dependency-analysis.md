# WP-B4.8 — Mana Interaction Operator Taxonomy and Dependency Analysis

**Status:** Model-independent operator taxonomy complete; concrete operators and symmetry rules remain open  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.3–B4.7; separate thermal-field research retained as an existing dependency  
**Canon effect:** NONE · **Field model selected:** NONE · **Interaction coefficients selected:** NONE · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.8 develops the next layer beneath the interaction-family inventory: a taxonomy of the physical quantities to which mana might couple, the mathematical roles those quantities can play, and the dependencies that prevent a concrete operator from being selected prematurely.

The principal result is that **interaction families are not fundamental operators**. “Mechanical”, “thermal”, “electromagnetic”, “chemical”, “biological” and “informational” identify broad target domains. Each domain may contain several distinct physical observables, and a single observable may participate in more than one effective process. Conversely, a single underlying mana variable could, in a sufficiently specified theory, enter several distinct interaction operators. None of these possibilities establishes that the current mana field actually has those couplings.

The research therefore keeps four levels separate:

1. **Field ontology:** what mathematical object mana is, including its components, transformation properties and constraints.
2. **Interaction role:** whether mana couples locally, propagates/mediates influence, or modifies a target's response.
3. **Target observable/operator:** the physical quantity through which a target system participates in the interaction.
4. **Emergent process/effect:** the resulting motion, heating, signal, reaction, biological response or other measurable change.

A fifth level is useful for practical modelling: the **effective response law** of a material, sensor, chemical system or organism after unresolved microscopic degrees of freedom have been accounted for.

The report produces:
- a generic operator template that does not assume a mana field type;
- a six-family target-observable inventory;
- a hierarchy distinguishing fundamental couplings from effective responses and emergent effects;
- a dependency map against WP-B3.5 gates G1–G9;
- a constraint checklist for any future concrete operator;
- a composition model for spells that combine multiple physical channels.

No field ontology, operator, coupling constant, unit system, symmetry, vacuum, numerical coefficient or canon rule is selected.

## 2. Scope and evidence discipline

### 2.1 What is source-constrained

The current project baseline records mana as an independently existing physical field, normally near equilibrium, with organised excitations associated with meaningful magical configurations. Mana may carry energy but is not energy itself; propagation is finite, with the recorded bound \(v_M\leq c\); physical control patterns, rather than semantic intent alone, govern field response; and closed systems conserve total energy and momentum.

The project also has six candidate interaction families. Their presence in the setting's research vocabulary is not evidence that a corresponding nonzero physical coupling has been derived.

### 2.2 What is established by earlier analytical work

WP-B4.5 supplies a generic operator-indexed interaction framework, reciprocal field/target equations and causal response-kernel language. WP-B4.6 supplies symbolic prototypes for mechanical exchange, sensor-based information acquisition and state-dependent susceptibility. WP-B4.7 separates field ontology, interaction roles and target mechanisms, and confirms that the WP-B3.5 model-selection gates remain open.

These are conditional mathematical frameworks. They demonstrate how questions can be posed, not that mana possesses any particular interaction.

### 2.3 What this report does not do

This report does not:
- reopen or replace the completed thermal-field work;
- select a scalar, vector, tensor, spinor, multiplet or other mana field;
- choose Lorentz invariance, a preferred frame, gauge group or internal symmetry;
- assume a coupling to every listed target family;
- claim that abstract information or meaning is a physical substance;
- grant Witness omniscience or specify its mechanism;
- provide a biological healing, control or alteration law;
- infer Arcana Construction syntax from the physics taxonomy;
- authorise a numerical mana simulation.

Where the field's transformation properties are unknown, operator forms remain schematic. The words “candidate” and “could” indicate a research possibility, not a canon fact.

## 3. Generic interaction-operator architecture

A useful placeholder for a local interaction contribution is

\[
S_{\mathrm{int}}=
\int d^{d+1}x\,
\sum_{a,r}
\lambda_{a,r}\,
\mathcal O_{M,r}[\Psi_M,\partial\Psi_M,\ldots]\,
\mathcal O_{a,r}[q_a,\partial q_a,\ldots].
\]

Here:
- \(\Psi_M\) denotes the as-yet-unspecified mana variables;
- \(q_a\) denotes the variables of target subsystem \(a\);
- \(\mathcal O_{M,r}\) is a mana-side operator;
- \(\mathcal O_{a,r}\) is a target-side observable or operator;
- \(\lambda_{a,r}\) is a placeholder coupling parameter;
- \(r\) labels a possible interaction channel.

This is an architectural template, not a selected Lagrangian. The measure, index contractions, transformation rules, derivative order, units and even the appropriate action-based description depend on choices not yet made. If a future model uses constraints, nonlocal terms, dissipative effective dynamics or additional reservoir variables, the template must be extended accordingly.

For a conservative closed model, deriving the mana and target equations from a common interaction description is a useful reciprocity check. The interaction cannot simply exert a force on matter while the field is treated as an unaffected source unless an explicitly modelled external reservoir or approximation justifies that treatment.

### 3.1 Operator is not the same thing as force

A force, impulse, heating rate or sensor reading is often an output of coupled dynamics, not necessarily the fundamental quantity appearing in the interaction term.

For example, a mechanical target may couple through a position-, momentum-, stress- or other mechanically relevant observable. A force on the body can then arise from the target equation of motion. The exact relation depends on the chosen action and variables. Calling “force” the operator before specifying the underlying coupling can conceal the field and target degrees of freedom that carry the exchange.

### 3.2 Multiple operators do not imply multiple mana fields

A single mana field could, in principle, appear in more than one interaction term. The same field variables might couple to different target observables through different operators. This does not require one mana component per target family.

However, it is not automatically true that all such couplings are independent or simultaneously allowed. Symmetries, constraints, gauge redundancy where applicable, field equations, stability and dimensional consistency can relate, forbid or suppress candidate terms. A concrete theory must establish those facts.

### 3.3 Effective interactions can look different from microscopic interactions

If unresolved degrees of freedom are integrated out or averaged over, an initially local microscopic description can produce an effective response that depends on frequency, wave number, history or environmental state. Effective kernels may be nonlocal in time or space even when the underlying theory has a local description. Dissipation and noise may also appear in the reduced description because energy and information flow into degrees of freedom that are no longer tracked explicitly.

This is a standard modelling possibility, not a claim that mana has a particular nonlocal interaction. Any effective nonlocality must remain compatible with the causal propagation structure of the complete system.

## 4. Operator levels and modelling hierarchy

The following levels should be identified explicitly in future work.

| Level | Meaning | Example of the type of object | What it does not establish |
|---|---|---|---|
| Fundamental local coupling | A term in the underlying field/target dynamics | A symmetry-allowed product of mana-side and matter-side operators | That every target domain has such a term |
| Propagation/mediation | Dynamics carrying a disturbance from one region to another | A field solution or causal propagator | That the target is directly coupled in a particular way |
| Effective/coarse-grained coupling | A reduced description after microscopic variables are eliminated or averaged | Material response coefficient or frequency-dependent kernel | A new fundamental field or force |
| Susceptibility/response | How a target changes under a physical driving influence | A response function or causal kernel | An independent source of energy |
| Emergent process | A result of the coupled target dynamics | Motion, heating, reaction, signal acquisition | A separate fundamental interaction by itself |
| Measurement/interpretation | How an apparatus or agent records and interprets a physical state | Detector output, neural state, stored record | That abstract meaning directly couples to mana |

A useful rule is: **do not promote an effective response parameter or an observable effect into a fundamental mana operator without evidence that the underlying theory requires it.**

## 5. Six-family target-observable inventory

The following inventory identifies candidate physical target variables. It is intentionally broader than a list of selected couplings. The actual operator may use one observable, a combination, derivatives, or a different variable entirely once the relevant field and target theories are specified.

### 5.1 Mechanical systems

Potential target observables include:
- position or displacement variables;
- momentum density and momentum flux;
- stress and strain;
- mass/current density where a continuum description is appropriate;
- rotational variables and angular-momentum density;
- elastic or other constitutive variables.

**Interpretive caution:** force and impulse are often derived exchange quantities. They should be traced to the interaction and the complete momentum ledger, including mana, target, medium, supports and boundaries. A body cannot acquire net momentum in a closed system without the compensating exchange appearing elsewhere.

**Open questions:** Which mechanical observables are actually coupled? Is the coupling local? Does it depend on material composition or geometry? What is the mana-side reciprocal response? What is the role of supports, air, ground or other environmental media?

**Status:** A symbolic mechanical exchange prototype exists in WP-B4.6. No concrete mana–momentum operator or propulsion law is selected.

### 5.2 Thermal systems

Potential target observables in a general physical description include:
- local energy density and energy current;
- microscopic degrees of freedom responsible for internal energy;
- coarse-grained temperature and entropy variables;
- heat capacity and transport coefficients as material response descriptors.

Temperature is generally a thermodynamic state variable, not automatically a fundamental microscopic local field. Heat is energy transfer, not a separate substance. A thermal response can emerge from energy exchange and redistribution among microscopic degrees of freedom.

**Dependency and boundary:** the project's thermal-field work is a separate completed research strand. WP-B4.8 does not reopen, replace or reinterpret its equations. The purpose here is only to position thermal behaviour within the wider operator taxonomy and prevent temperature, heat flow and underlying energy exchange from being conflated.

**Open questions:** How does the already-developed thermal pathway interface with the general interaction architecture? Which energy reservoirs and boundary fluxes are included in a complete process? Does the thermal description represent a fundamental channel, an effective target response, or a combination under the existing thermal work?

**Status:** Existing thermal research is retained as a dependency. No new thermal operator or law is introduced here.

### 5.3 Electromagnetic systems

Potential target observables include:
- electric charge density and current density;
- electromagnetic field-strength observables;
- polarisation and magnetisation variables in material media;
- charge-carrier and dipole degrees of freedom.

A candidate coupling must respect the electromagnetic theory's gauge structure. A term written directly in terms of a gauge-dependent potential may fail to represent a physical interaction unless the full construction is gauge-consistent. The relevant invariant observables and permitted contractions depend on the symmetries and representation of the mana field, which remain unknown.

**Open questions:** Does mana couple to charge/current, field strengths, material polarisation, or some other electromagnetic degree of freedom? Is the effect direct or mediated through matter? What reciprocal mana response and energy/momentum exchange follow? Which candidate terms are permitted by the selected symmetries?

**Status:** An operator family is a research target only. No electromagnetic coupling, gauge structure or coefficient is selected.

### 5.4 Chemical systems

Potential target observables include:
- molecular configurations and internal state variables;
- reaction coordinates and populations of chemical states;
- molecular interaction energies;
- chemical potentials and free-energy differences in an appropriate thermodynamic description;
- reaction-network state variables and rates.

Chemical potential and free energy are often effective thermodynamic descriptors. They can be extremely useful target variables without being fundamental microscopic degrees of freedom.

A mana-dependent change in a reaction barrier or pathway is not itself a source of reaction energy. The complete account must include reactants, products, heat exchange, work, environmental reservoirs and any mana energy/momentum exchange. If a reaction is accelerated, the model must state whether it changes the pathway, barrier, transition probability, local conditions or some combination—and preserve the relevant thermodynamic constraints.

**Open questions:** Does mana couple to molecular state, reaction coordinate, charge distribution, bond configuration or a coarse-grained free-energy landscape? What determines selectivity? How is detailed balance or its appropriate nonequilibrium replacement handled? What prevents arbitrary energy creation or unlimited reaction acceleration?

**Status:** Candidate target-side response only. No chemical operator, rate law or reaction-energy mechanism is selected.

### 5.5 Biological systems

Biological targets are composite, multiscale systems rather than a single fundamental physical degree of freedom. Candidate target variables may include:
- membrane potentials and electrochemical gradients;
- ion-channel and receptor states;
- protein conformations and molecular reaction networks;
- cellular signalling variables;
- tissue stress, strain and fluid transport;
- neural electrical and biochemical states.

A biological effect may be mediated through ordinary chemical, electromagnetic, mechanical and thermal processes. The existence of a biological interaction family therefore does not prove that mana requires a unique “life force” operator. A genuinely distinct biological coupling would need independent evidence and a consistent physical formulation.

Two subsystems must be kept distinct:
1. **Caster/interface physiology:** how the caster senses, regulates or physically interfaces with mana.
2. **Target physiology:** how a separate organism responds to an applied mana configuration or signal.

These may have different operators, thresholds, risks and resource requirements. The ability to control one's own interface does not imply the ability to control another organism's physiology.

**Open questions:** Which biological scales are directly affected? Are observed effects mediated by chemical/electromagnetic/mechanical channels? What sets selectivity, reversibility, dose and safety limits? How are homeostasis, adaptation, damage and recovery represented? What costs are borne by the caster, target and environment?

**Status:** Biological coupling remains open. No healing, enhancement, mind-control or organism-wide response law is established by this taxonomy.

### 5.6 Informational systems

Information is an abstract quantity associated with physical states, probability distributions and correlations. It is not, by itself, a material substance or a target degree of freedom that can be pushed on independently of its physical carrier.

A physically grounded informational interaction must involve some carrier or receiver, for example:
- sensor state and detector degrees of freedom;
- a physical signal field or medium;
- neural electrical/chemical states;
- memory substrates and recording variables;
- communication-channel input/output variables;
- correlations between a source, signal and receiver.

The chain must distinguish acquisition, transduction, storage, transmission, processing and interpretation. A receiver's finite bandwidth, noise, resolution, dynamic range, energy consumption and back-action constrain what can be acquired and retained.

**Critical implication for Witness:** this taxonomy does not establish Witness's mechanism, range, completeness, resolution or ability to interpret what it acquires. “Seeing everything about anything” remains the ability-level design description. A physical implementation would need a specified acquisition channel and a separate account of how acquired signals become usable information.

**Critical implication for Logos:** this taxonomy does not grant Logos access to facts it has not acquired or to memories the user does not possess. Its information-processing architecture remains bounded by the available data, storage and processing mechanisms defined by the story's rules.

**Open questions:** What is the physical carrier? How does it reach the receiver? What is the sensor or neural interface? How are data encoded and stored? What limits range, bandwidth, noise and interpretation? Can acquisition be passive, or does it require back-action and energy expenditure?

**Status:** A causal sensor-response prototype exists in WP-B4.6. Abstract semantic content is not treated as a directly coupled physical observable.

## 6. Cross-family operator comparison

| Family | Candidate target observables | Typical effective descriptors | Main accounting obligation | Main unresolved dependency |
|---|---|---|---|---|
| Mechanical | Displacement, momentum, stress, strain, angular momentum | Elastic moduli, friction, mechanical response kernels | Momentum and energy exchange, including supports and boundaries | Mana representation, mechanical coupling and momentum partition |
| Thermal | Energy density/current, microscopic internal states | Temperature, heat capacity, conductivity, entropy | Energy reservoirs, heat flow and boundary work | Interface to the existing thermal pathway |
| Electromagnetic | Charge/current, field strengths, polarisation/magnetisation | Permittivity, permeability, conductivity, response functions | Electromagnetic and mana energy/momentum exchange | Gauge consistency and mana transformation rules |
| Chemical | Molecular states, reaction coordinates, populations | Chemical potential, free energy, rate constants | Reactant/product energy, heat/work and reservoir exchange | Microscopic versus coarse-grained coupling |
| Biological | Membrane, molecular, cellular, neural and tissue variables | Homeostatic response, signalling and adaptation kernels | Multiscale energy, damage, recovery and resource accounting | Whether any distinct biological coupling is needed |
| Informational | Sensor, signal, neural and memory states | Bandwidth, noise, resolution, channel capacity | Signal energy, storage, back-action and physical records | Acquisition mechanism and receiver architecture |

This table is a research index, not a coupling declaration. An entry in the candidate-observable column does not imply a nonzero mana coupling.

## 7. Dependency analysis against WP-B3.5 gates

| Gate | What the gate controls | Operator-taxonomy consequence | What can be done before closure |
|---|---|---|---|
| G1 — Field ontology | Mana variable type, component count, transformation properties and constraints | Determines the admissible mana-side operators and index structure | Maintain schematic operator families; do not choose tensor/scalar/vector forms |
| G2 — Symmetry/vacuum | Equilibrium, vacuum and potential structure | Can constrain available modes, background values and allowed terms | Identify target observables and generic conservation tests |
| G3 — Spacetime symmetry | Lorentz, preferred-frame or other spacetime structure | Controls admissible spacetime contractions, derivative structure and symmetry tests | State requirements abstractly; defer explicit index contractions |
| G4 — Speed-bound interpretation | Meaning of \(v_M\leq c\) | Constrains causal support and signal/response propagation | Require causal response; do not identify front, group and signal speeds |
| G5 — Constitutive law | Free-field dynamics and propagation | Determines how a proposed interaction drives and responds through mana | Specify reciprocal-equation requirements without solving them |
| G6 — Matter coupling | Actual source/target operators and selection rules | Determines which families couple and with what form | Inventory candidate target variables and exclude unsupported claims |
| G7 — Momentum partition | Field, interaction, matter, medium and support momentum | Determines recoil and complete impulse accounting | Define ledger categories; do not allocate numerical shares |
| G8 — Units/normalisation | Dimensions and scale conventions | Determines coupling dimensions, normalisation and meaningful magnitude comparisons | Keep coefficients symbolic and avoid numerical estimates |
| G9 — Numerical purpose | The question a simulation must answer and acceptance criteria | Determines which operators and subsystems need to be instantiated | Prepare test questions and requirements; do not run the model |

**Gate status remains:** G1–G5 OPEN; G6 PARTIALLY INFORMED but OPEN; G7 PARTIALLY INFORMED but OPEN; G8–G9 OPEN. WP-B4.8 closes none of them.

A key efficiency result follows: the target-side observable inventory can be developed before the field ontology is selected. The exact mana-side operator, contraction and coefficient generally cannot. This allows useful progress without pretending that G1–G4 have been resolved.

## 8. Constraints every concrete operator must pass

A future candidate operator should be evaluated against the following checklist. These are tests to perform once a model is specified; they are not claims that every item has already been formally proven for mana.

1. **Transformation consistency:** the complete interaction term must transform appropriately under the symmetries actually selected.
2. **Gauge consistency:** if either sector has gauge redundancy, the interaction must be gauge-invariant or otherwise formulated consistently with that redundancy.
3. **Locality and range:** state whether the microscopic interaction is local, finite-range or explicitly nonlocal, and explain any effective nonlocal response.
4. **Causality:** disturbances and usable signals must respect the selected causal structure and the project's finite-propagation constraint.
5. **Energy accounting:** identify where energy is stored, transferred, dissipated or supplied; susceptibility modification cannot be treated as free energy.
6. **Momentum accounting:** include mana, target, interaction, medium, support and boundary contributions as appropriate.
7. **Reciprocity/backreaction:** derive the reciprocal field response or state and justify the approximation/reservoir that makes it negligible.
8. **Stability and boundedness:** show that the interaction does not create uncontrolled runaway behaviour, unbounded energy or pathological target response within its claimed operating domain.
9. **Dimensional consistency:** once units and normalisation are selected, every term and coefficient must have consistent dimensions.
10. **Material and state dependence:** state which target properties, phases, temperatures, geometries or biological states affect the coupling.
11. **Dissipation and noise:** if the target is lossy or stochastic, identify the reservoirs and noise terms rather than hiding them in an unexplained coefficient.
12. **Operational limits:** specify saturation, bandwidth, threshold, range, selectivity and failure conditions where relevant.
13. **Empirical or in-world discriminability:** identify an observable that could distinguish the proposed operator from ordinary physical mechanisms or from another candidate operator.

Symmetry restrictions such as parity or time-reversal invariance should only be applied after those symmetries are declared. They must not be silently assumed.

## 9. Composition: from operators to spell effects

The mapping between operators and effects is not one-to-one.

### 9.1 One operator can contribute to multiple effects

A single physical coupling may initiate a target response that cascades into other ordinary processes. Mechanical work can produce heating; a chemical reaction can generate heat and electrical signals; a biological response can alter tissue mechanics and neural signalling. The later effects need not be separate fundamental mana couplings if they arise through the target's established dynamics.

This must be demonstrated by the target model, not assumed from a narrative label.

### 9.2 One effect can require multiple operators

A desired outcome may require a sequence or combination of distinct couplings. For instance, a physical sensor system might require:
- a signal channel that carries a disturbance to the receiver;
- a receiver coupling that transduces the signal into a measurable state;
- a storage or processing mechanism that preserves and interprets the acquired state.

Similarly, a controlled chemical or biological outcome may require more than one target pathway, plus energy and waste-product accounting.

### 9.3 Operator composition is not the same as spell-language composition

The physical fact that several operators may be required does not determine how many Arcana expressions, Construction Feet, stages or spoken tokens encode the operation. That mapping belongs to the separate language, incantation-contract and Mana Construction layers. No grammar or Construction rule is inferred here.

### 9.4 Avoid double-counting

If an effective response already includes a microscopic exchange, a second independent term must not count the same energy or momentum transfer again. A future model must declare which variables are explicit and which effects are already absorbed into an effective coefficient or kernel.

## 10. Research implications for major setting mechanisms

### 10.1 Mechanical propulsion

The mechanical prototype remains a useful test case because it forces explicit momentum accounting. The next concrete model must identify the mana-side operator, target mechanical observable, reciprocal field equation, environmental supports and boundary flux. The operator taxonomy does not prove reactionless propulsion or any particular propulsion performance.

### 10.2 Thermal effects

Thermal work remains a separate completed dependency. The wider taxonomy clarifies that temperature, energy density, heat flow and microscopic energy exchange are different descriptions. It does not authorise a second thermal theory or a replacement coupling.

### 10.3 Chemical and biological manipulation

A plausible research path is to ask whether observed chemical and biological effects can emerge from a smaller set of physical couplings—such as electromagnetic, mechanical or thermal interactions—rather than assigning a unique fundamental operator to every life process. This is a modelling question, not a decision that biological magic must reduce to those channels.

Any proposed healing, enhancement or physiological control mechanism must eventually account for energy, matter, selectivity, tissue damage, reversibility and limits. A biological label alone is not a mechanism.

### 10.4 Witness and Logos

Witness's information flood and Logos's AI-like cognitive role must remain distinct:
- acquisition is a physical sensing problem;
- encoding and storage are physical information-processing problems;
- interpretation is a cognitive/computational problem;
- authority to act on the body is a separate control problem.

This separation prevents the information family from becoming an unlimited explanation for omniscience or arbitrary knowledge. The actual Witness mechanism and Logos architecture remain unresolved story-design questions.

## 11. What the taxonomy establishes—and what it does not

### Established as a research framework
- The six interaction families can be organised by target observables rather than treated as six fundamental mana fields.
- A generic interaction action can be indexed by target subsystem and operator channel without fixing the mana field type.
- Fundamental couplings, effective response functions and emergent effects must be distinguished.
- Several target operators could, in principle, share the same mana variables.
- Multiple observable effects can emerge from one coupling through target dynamics; one intended effect can also require several coupled processes.
- Information acquisition must be grounded in physical carriers and receivers.
- Thermal, chemical and biological descriptions often involve coarse-grained variables that should not automatically be treated as fundamental fields.

### Not established
- Which candidate observables mana actually couples to.
- Whether any coupling is nonzero, strong, weak, selective or universal.
- Whether one field configuration can activate multiple channels simultaneously.
- The field's component count, tensor character, symmetries, vacuum or constitutive equations.
- Any concrete coupling coefficient, range, threshold, rate or numerical scale.
- The actual mechanism of Witness, Logos, healing, enhancement or biological control.
- A direct mana–spacetime coupling.
- Any new Arcana grammar, Construction syntax or casting procedure.

## 12. Recommended next stage: WP-B4.9

The next safe technical stage is **Candidate Operator Compatibility and Symmetry Audit**.

It should:
1. take the candidate target-observable inventory from WP-B4.8;
2. separate operator properties that are independent of mana ontology from properties that depend on G1–G4;
3. build a neutral compatibility matrix for possible scalar-, vector-, tensor- and multiplet-like placeholder representations without selecting one;
4. examine how gauge invariance, spacetime symmetry, locality and derivative order constrain candidate terms, using conditional examples only;
5. identify which candidate operators can be rejected on general grounds and which must remain open;
6. revisit G1–G4 only as explicit owner decisions, not as technical assumptions;
7. preserve the completed thermal work and keep all numerical simulation blocked.

This stage should not invent a preferred symmetry group or choose a field representation. Its purpose is to reduce the decision space and make the consequences of each possible owner decision easier to understand.

## 13. Numerical and canon boundary

**No numerical mana simulation is authorised by WP-B4.8.** The field ontology, symmetry structure, constitutive law, concrete coupling, units and test purpose remain insufficiently specified. The report is an analytical/documentary taxonomy only.

**No canon changes are made.** The six interaction families remain candidate domains; the operator examples remain candidate observables; and the lead hybrid architecture remains a research recommendation rather than an approved physical law.

## 14. Method references

These references support general mathematical methods, not fictional mana or the existence of any proposed mana coupling:

- David Tong, *Quantum Field Theory*, University of Cambridge: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- MIT OpenCourseWare, *Linear Response Theory*, 5.74: https://ocw.mit.edu/courses/5-74-introductory-quantum-mechanics-ii-spring-2009/resources/mit5_74s09_lec07/
- Institute of Physics, University of São Paulo, *Classical field theory, Noether theorem, Tμν*: https://strings.itp.ac.ru/Lecture-Notes/CFT.pdf
