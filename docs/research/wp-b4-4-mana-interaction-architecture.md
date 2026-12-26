# WP-B4.4 — Mana Interaction Architecture: Direct Coupling, Mediation and Control

**Status:** Technical comparison complete; hybrid architecture recommended as lead research model  
**Date:** 2026-12-27  
**Predecessor:** WP-B4.3 — Mana Interaction-Family Evidence Inventory  
**Canon effect:** NONE · **Field model selected:** NONE · **Simulation authorised:** NO

## 1. Executive result

WP-B4.3 established six candidate mana–physical interaction pathways in Magic System v3.0: mechanical, thermal, electromagnetic, chemical, biological and informational. The H-series vocabulary provides domain glosses but not the physical laws that connect mana to those domains.

WP-B4.4 investigates how one independent field could participate in all these pathways.

The central result is that **direct coupling, mediation and control/organisation are different roles, not necessarily mutually exclusive theories**:

1. **Direct coupling:** a local mana configuration interacts with a physical degree of freedom at the same place and time.
2. **Mediation:** a mana disturbance propagates between regions and carries physical influence from a source to a target.
3. **Control/organisation:** a mana configuration changes a coupled system's response properties, thresholds or permitted transitions.

One field can perform all three if its own dynamics and its interaction terms support them. The operators and coefficients can differ by interaction family.

**Lead recommendation:** investigate a hybrid architecture in which mana is an independent dynamical field, couples locally to selected physical systems through bounded interaction operators, propagates disturbances that mediate influence between locations, and can modify the response properties of coupled systems. This is a research recommendation, not canon and not a selected mana action.

This architecture best explains a foundational role without making mana an unlimited source of arbitrary effects.

## 2. Evidence and modelling boundary

### 2.1 Canonical starting points

Magic System v3.0 establishes:

- mana is a fundamental physical field, denoted Ψ_M(x,t);
- meaningful magical configurations are organised excitations of that field;
- mana, energy, force, coupling and effect are distinct;
- mana may carry energy but is not energy itself;
- physical effects require a valid mechanism;
- coupling pathways may include mechanical, thermal, electromagnetic, chemical, biological and informational interactions;
- a conceptual coupling profile may be represented as g = (g_mechanical, g_thermal, g_EM, g_chemical, g_biological, g_informational, …);
- a conceptual response relation R_M = χ_M Ψ_M is present, with χ_M representing material mana susceptibility;
- mana disturbances propagate finitely, with the current source constraint v_M ≤ c;
- total energy and momentum are conserved for a closed system;
- mana responds to physical control patterns, not semantic intent.

These statements establish architecture and constraints. They do not specify the complete field action, physical dimensions of Ψ_M, operator content of each coupling, or values and dynamics of coupling coefficients.

### 2.2 External mathematical method

Classical field theory permits a total action containing field dynamics, matter dynamics and interaction terms. Varying the same action yields the field and matter equations. When the full action and boundary conditions preserve spacetime-translation symmetry, the corresponding total energy–momentum current follows from Noether's theorem. This is the method used here; it is not evidence that mana obeys any particular real-world field theory. [1][2]

Linear-response theory represents a system's response to a perturbation through a susceptibility or response kernel. Such response can depend on frequency, time history and material state; it need not be a single constant. This gives a rigorous route for developing the canon's conceptual material susceptibility without prematurely fixing its form. [3]

## 3. The three roles

### 3.1 Direct local coupling

A local coupling exists when a mana-field quantity and a physical system's quantity enter the same local interaction law.

Schematic example:

    L_int(x) = -λ O_M[Ψ_M(x), ∂Ψ_M(x)] O_a[q_a(x), ∂q_a(x)]

Here O_M is a mana-field quantity/operator, O_a is an observable/operator belonging to a target system, q_a represents that target's physical degrees of freedom, and λ is a coupling coefficient.

This deliberately leaves the mana field type and operators unspecified. It does not assume mana is scalar, vector, electromagnetic or quantum.

**Explains well**
- How a mana configuration influences matter where the field and target overlap.
- Why different materials can respond differently.
- Why response can depend on target composition, state or structure.
- How distinct physical pathways can use different operators while sharing one mana field.

**Does not explain by itself**
- How a caster influences a distant target before a disturbance reaches it.
- How influence propagates between locations.
- Why a target responds mechanically rather than chemically or biologically.
- The resource, stability or conservation requirements; these must be derived from the complete model.

Direct coupling is a plausible local foundation, not a complete foundational explanation.

### 3.2 Mana as a mediator

A mediator role means a disturbance in the mana field carries influence from one region to another.

A source region changes the mana configuration. The field evolves according to its own equations. A target region responds when the propagated disturbance reaches it and interacts through an allowed coupling.

In a linearised regime, the response can be represented schematically using a retarded Green function:

    Ψ_M(x,t) = ∫ G_R(x,t; x',t') J_M(x',t') d³x' dt'

J_M is a source generated by an allowed physical interaction; G_R is the retarded response of the mana field. Its causal support and propagation speed must follow from the full mana equations. The existing v_M ≤ c constraint remains in force.

**Explains well**
- How mana disturbances transport influence between separated regions.
- Why range and propagation time matter.
- How one field can connect multiple otherwise distinct physical systems.
- How field excitations can carry energy and momentum between source and target, subject to a complete exchange ledger.

**Does not automatically explain**
- Why every target is susceptible to mana.
- Why a particular target responds through one interaction family.
- How the arriving influence becomes a particular physical state change.
- How the caster specifies and controls the effect.

Mediation is not instantaneous action at a distance. It makes finite propagation central to the mechanism.

### 3.3 Mana as a control or organisation field

Mana may change how a target system responds to another physical process. A configuration could alter a material's effective susceptibility, a transition threshold, a reaction pathway or the stability of a state. The target still undergoes a physical process; mana changes the conditions under which it occurs.

Schematic constitutive form:

    χ_a,eff = χ_a,0 + F_a[Ψ_M, ∂Ψ_M, ...]

χ_a,0 is the unperturbed target response; F_a is a mana-dependent contribution. This is an illustrative structure, not a selected equation.

A more general response can be represented as:

    δ⟨O_a(x,t)⟩ =
      ∫ K_a(x,t; x',t') δM(x',t') d³x' dt'

K_a describes how a physical target observable responds to a mana perturbation. Causality requires the response to vanish outside the permitted causal domain. Frequency dependence, memory and dissipation may matter.

**Explains well**
- How mana influences a process without being identical to the energy or matter involved.
- How the same target can respond differently under different mana configurations.
- How magic might alter reaction pathways, thresholds or material response.
- Why control precision and stability matter in addition to mana capacity.

**Must not mean**
- Mana commands matter to adopt a desired state.
- Mana changes physical law arbitrarily.
- A target receives energy or momentum without an accounting mechanism.
- A chemical, biological or mechanical transition occurs without required resources.

If mana changes a response and that change involves work, heat, momentum or other exchange, the complete system must account for it. If a reduced model includes damping or irreversible response, the omitted reservoir/bath must be represented in the full accounting.

Control is a physical interaction, not a loophole around mechanism and conservation.

## 4. Why the roles are complementary

Direct coupling describes **where and how two systems enter an interaction law**.

Mediation describes **how influence is carried between regions**.

Control/organisation describes **how a coupled system's response properties may be changed**.

One field can be locally coupled to a source, propagate a disturbance, then couple to a target and alter its response.

A generic spell architecture could therefore be:

1. The caster's biological interface creates a physical mana configuration.
2. The mana configuration evolves and propagates according to mana-field dynamics.
3. At the target, mana couples to one or more physical target variables.
4. The coupling transfers influence and may alter target response properties.
5. A target-side mechanism produces the physical effect.
6. The mana field, target and environment exchange energy and momentum consistently.

This is a generic architecture, not a mandatory sequence for every spell. Prepared structures, local triggers and pre-existing field configurations remain possible under canon.

## 5. Candidate hybrid mathematical architecture

The safest next mathematical step is a general total action that does not choose the unknown mana field type.

Let Ψ_M denote mana and q_a denote physical degrees of freedom of a target or medium in interaction family a:

    S_total =
        S_M[Ψ_M]
      + Σ_a S_a[q_a]
      + S_int[Ψ_M, q_1, q_2, ...]
      + S_reservoir

- S_M: mana's own field dynamics.
- S_a: independent dynamics of each physical target or medium.
- S_int: allowed interactions between mana and physical systems.
- S_reservoir: additional degrees of freedom needed when the effective description includes dissipation, thermalisation, noise or other irreversible processes.

A schematic interaction decomposition is:

    L_int =
      - Σ_a Σ_r λ_(a,r)
          O_M,r[Ψ_M, ∂Ψ_M, ...]
          O_a,r[q_a, ∂q_a, ...]

Index a identifies a physical interaction family; r identifies distinct allowed coupling operators within that family.

This allows one mana field with several distinct interaction channels, different susceptibilities for different materials and biological systems, multiple mechanisms within a family, nonlinear/state-dependent response where justified, and cross-couplings where evidence and consistency permit them.

It does not require six different mana fields. It does not establish six fundamental forces. It does not imply every coupling coefficient is non-zero.

### 5.1 Equations and reciprocity

The field and matter equations follow from variation of the same total action:

    δS_total / δΨ_M = 0
    δS_total / δq_a = 0

The first determines how matter sources or modifies mana-field dynamics. The second determines how mana affects the target.

This reciprocity is essential. A model cannot allow mana to push matter while treating the field as if nothing happened, unless an explicitly modelled external reservoir or support absorbs the exchange.

If the complete action has the relevant time- and space-translation symmetries, the total energy and momentum currents follow from those symmetries. Individual subsystems can exchange energy and momentum; the complete closed system must account for that exchange, including interaction and reservoir terms.

### 5.2 Why the model remains general

The project has not selected the number/type of mana components, allowed mana operators O_M,r, target operators O_a,r, coupling coefficients λ_(a,r), linear/nonlinear or derivative-dependent structure, response kernels, background, units or constitutive laws.

Choosing those now would allow a convenient mathematical model to dictate the fictional ontology—the exact error the B3.5 gate is intended to prevent.

## 6. Application to the six interaction families

The table identifies plausible target-side quantities future coupling laws could involve. It does not claim that these quantities are already mana-coupled in a specific way.

| Family | Candidate target quantities | Possible physical role | Main unresolved issue |
|---|---|---|---|
| Mechanical | Position, momentum, strain, stress, deformation | Transfer impulse or alter mechanical response | Exact force/stress law and recoil pathway |
| Thermal | Internal energy, temperature distribution, heat flux | Participate in controlled thermal-state changes | Preserve completed thermal mechanism and contracts; do not reopen without cause |
| Electromagnetic | Charge/current distributions, polarisation, field variables | Couple to selected electromagnetic degrees of freedom | Which field quantity is coupled and what symmetry/charge constraints apply |
| Chemical | Molecular states, reaction coordinates, concentrations, reaction barriers | Influence molecular transitions or reaction pathways | Reaction energetics and molecular accounting |
| Biological | Membrane states, ion transport, molecular conformations, physiological variables | Influence selected biological processes | Separate caster-interface coupling from target-side effects |
| Informational | Physically encoded states, sensor variables, signal correlations | Carry or interact with information-bearing configurations | Distinguish acquisition, transfer and decoding; preserve noise, bandwidth and knowledge limits |

### Mechanical

The mechanical channel must explain forces, momentum changes and recoil. B3.3–B3.4 provide a framework for field energy/momentum flux and reciprocal exchange, but do not choose the mana-to-force operator.

### Thermal

The thermal channel is not a reason to reopen completed thermal-field work. Phase 8DP's reference mechanism and contract boundaries remain intact. WP-B4.4 only places that specialised pathway inside the broader architecture.

### Electromagnetic

The H-series ho gloss does not identify which electromagnetic quantity is involved. A coupling cannot be selected until target variables, symmetries and conservation requirements are specified.

### Chemical

A chemical effect must be a real transition between molecular states. Mana may influence a pathway or its response conditions, but reactants, products, energy changes and reaction constraints remain part of the mechanism.

### Biological

The caster's biological interface is the source/control side of a spell. A biological target effect is a separate target-side interaction. They may use related coupling structures, but should not be assumed identical.

### Informational

Information must remain physically encoded. A mana disturbance may carry information or interact with a sensor/encoded state, but it does not understand meaning. Witness still requires an information pathway; Logos still cannot use information it does not possess.

## 7. Comparison of the four architectures

| Criterion | Direct coupling only | Mediation only | Control/organisation only | Hybrid |
|---|---|---|---|---|
| Local target effects | Strong | Needs target coupling | Strong for response changes | Strong |
| Influence across distance | Needs field propagation | Central strength | Needs propagation mechanism | Explicitly supported |
| Different material responses | Natural through different couplings | Needs target response rules | Central strength | Explicitly supported |
| Energy/momentum accounting | Derivable if complete | Derivable if complete | Often under-specified unless exchange is included | Can be closed in one total model |
| Supports six interaction families | Yes, with multiple terms | Yes, with source/target channels | Yes, with response functions | Yes |
| Main risk | Unexplained coupling permissions | Universal intermediary without target laws | Disguised command magic | Excessive complexity without constraints |

**Assessment**
- Direct coupling alone is a viable local foundation but does not by itself explain the full propagation/mediation role.
- Mediation alone makes mana's field character central but still needs target-side coupling and mechanisms.
- Control/organisation alone is insufficient as a universal model for mechanical impulse and energy transfer unless actual exchanges are represented.
- Hybrid architecture offers the strongest coverage of canon, provided interaction terms are bounded and independently justified.

## 8. Limits required for a coherent hybrid architecture

1. **Interaction selection rules:** not every target variable is automatically coupled. The model must specify permitted, suppressed or forbidden operators and required material/environmental conditions.
2. **Finite propagation and causal response:** a target cannot respond to a newly generated remote disturbance before it arrives. A response kernel must be causal.
3. **Susceptibility and material dependence:** different materials, organisms and states may have different response functions. Canon's χ_M is a conceptual starting point; susceptibility may be tensorial, nonlinear, frequency-dependent, state-dependent or history-dependent.
4. **Resources and conservation:** every effect must account for energy and momentum. Mana is not free energy. If the target does work, the source and exchange pathway must be identified. If matter recoils, the opposing momentum must be carried by mana, another system or a modelled support.
5. **Stability and control bandwidth:** stronger coupling is not automatically better; it can make control harder, increase unwanted response, excite unstable modes or exceed caster bandwidth/tolerance.
6. **Range and geometry:** range depends on propagation, attenuation, dispersion, medium response and target susceptibility. No universal range or distance-independent influence is implied.
7. **Information and measurement limits:** informational interaction must specify the physical signal or encoded state, access pathway, receiver resolution, noise and bandwidth. Access does not imply understanding or omniscience.
8. **Spacetime remains separate:** general mana–matter interaction does not prove direct coupling to spacetime geometry. PACT remains a separate branch with its own stress-energy and causal requirements. No teleportation or time-reversal permission follows here.

## 9. Compatibility with established setting mechanics

### Affinity

Affinity can be interpreted as a biological interface's stable, multidimensional efficiency profile across a subset of coupling channels. It need not be an elemental substance or a different mana type.

### NULL and Akira

NULL's broad/flat profile can mean conventional automatic mappings are absent or weak, while physical channels remain available only through deliberate construction and control. Practice can internalise the control process and reduce its cost without granting universal susceptibility or effortless access to every coupling.

### Witness

Witness may exploit informational and sensing pathways, but must still obtain information through physical access and a receiver architecture. The hybrid model does not turn mana into a universal database.

### Logos

Logos remains a separate cognitive agent with its established knowledge boundary. A possible mana interface may be studied later, but no new knowledge source is implied.

### Gods

Gods may have exceptionally capable biological interfaces and refined coupling/control architectures. The model does not make them omnipotent or exempt from resource and causal limits.

### PACT and teleportation

Portal geometry remains a specialised spacetime branch. Mortal extreme-speed movement remains ordinary travel through intervening space; PACT remains portal transit; god-tier true teleportation remains direct relocation. WP-B4.4 does not merge these mechanisms.

## 10. Technical recommendation and next work

### Recommendation

Adopt this as the **lead research architecture**:

> Mana is an independently existing dynamical field. It can couple locally to selected physical degrees of freedom through distinct, bounded interaction operators. Its disturbances can propagate and mediate influence between separated regions. Its configurations may also modify the response properties of coupled systems, provided the resulting physical exchanges, stability conditions and resource costs are explicitly modelled.

This explains a foundational role without identifying mana with energy, matter, information, intent or spacetime.

### WP-B4.5 — Interaction laws, susceptibility and conservation

Next:
1. Formalise a generic operator basis without selecting mana's component count.
2. Distinguish source-side, propagation and target-side terms.
3. Derive reciprocal field/target equations from a common action.
4. Generalise canonical susceptibility to linear and nonlinear response.
5. Specify which coefficients may depend on material state, mana configuration, frequency or history.
6. Establish energy/momentum exchange and reservoir accounting.
7. Derive selection rules and boundedness criteria.
8. Construct minimal representative examples for mechanical, informational and one other non-thermal family.
9. Check compatibility with the existing thermal reference without reopening completed work.
10. Define evidence that would distinguish direct, mediated and response-modifying contributions.

Initial prototypes should be deliberately small. Do not launch a six-channel simulation until field variables, action, matter variables, coupling terms, units, causal structure and boundary conditions satisfy the WP-B3.5 model-selection gate.

## 11. References and method notes

1. David Tong, *Quantum Field Theory*, University of Cambridge, Chapter 1, especially the Lagrangian and Noether-theorem sections: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
2. *Lecture 1: Classical field theory, Noether theorem, Tμν*, Institute of Physics, University of São Paulo: https://strings.itp.ac.ru/Lecture-Notes/CFT.pdf
3. MIT OpenCourseWare, *Linear Response Theory*, 5.74 Introductory Quantum Mechanics II: https://ocw.mit.edu/courses/5-74-introductory-quantum-mechanics-ii-spring-2009/resources/mit5_74s09_lec07/

These sources support the mathematical methods used to organise the research. They do not provide empirical evidence for mana or validate any fictional mana coupling.

## 12. Final status

**Direct local coupling:** retained as a candidate mechanism.  
**Mana mediation through propagation:** retained as a leading candidate role.  
**Response modification/control:** retained as a leading candidate role with strict conservation requirements.  
**Hybrid architecture:** RECOMMENDED for continued research; NOT canon.  
**Mana field type/action/component count:** NOT SELECTED.  
**Six interaction-family laws:** NOT SELECTED.  
**Spacetime coupling:** SEPARATE AND UNPROVEN.  
**Canon changes:** NONE.  
**Simulations:** NOT RUN; prerequisites remain open.

**Decision ID:** WPB44-INTERACTION-ARCHITECTURE-01
