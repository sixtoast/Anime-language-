# WP-B4.11 — Scalar-Baseline Sufficiency and Failure-Mode Audit

**Status:** Conditional scalar-baseline audit complete; no physical model selected  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.5–B4.10; field-theory and effective-field-theory methods references  
**Canon effect:** NONE · **Scalar ontology selected:** NO · **Couplings selected:** NO · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.11 subjects the scalar mana candidate to a stricter test. It asks whether one scalar field can provide directionality, target selectivity, bounded response, causal propagation and reciprocal physical exchange without requiring hidden additional field structure.

The result is qualified:

**A scalar field is sufficient as a minimal *carrier* for several broad interaction channels in principle, but it is not by itself a complete control or targeting architecture.** Its gradients can define directions, and different target observables can couple to the same scalar. However, the field does not automatically provide arbitrary directional steering, distinguish physically identical targets, or make six independent interaction coefficients into one unified mechanism.

The audit identifies five separate mechanisms that must not be conflated:

1. **Field configuration:** the scalar value and its spacetime derivatives.
2. **Source and boundary control:** the physical means by which the field configuration is created, shaped and maintained.
3. **Target coupling:** the operator through which a material or system responds.
4. **Target response:** the material-dependent dynamics, susceptibility, thresholds and saturation.
5. **Resource and exchange accounting:** the energy, momentum and information flows that accompany the effect.

The scalar candidate remains worth testing first because it can express several of these layers without immediately adding vector or tensor mana degrees of freedom. But it has identifiable failure conditions. If the desired magic requires independent local directional control not achievable through scalar gradients and source shaping, or independent target channels that cannot be represented through target operators and material response, then additional structure may be justified.

No failure condition has yet been demonstrated by project evidence. No vector or multiplet upgrade is selected.

## 2. Evidence hierarchy and boundaries

### 2.1 Project baseline retained

The project baseline continues to describe mana as an independently existing physical field, normally present near equilibrium, with organised excitations associated with meaningful magical configurations. Mana may carry energy but is not energy itself. Propagation is finite, with the current recorded constraint \(v_M\leq c\). Physical control patterns, rather than semantic intent alone, govern field response. Closed systems conserve total energy and momentum.

The following remain unresolved:
- the mathematical type and component count of mana;
- spacetime and internal symmetries;
- the vacuum and constitutive law;
- the exact meaning of the propagation-speed bound;
- the matter-coupling operators and their coefficients;
- the partition of momentum and stress between mana, matter, supports and boundaries;
- units, normalisation and a numerical test objective.

### 2.2 What this audit can establish

This report can determine whether a scalar *mathematical architecture* has obvious structural obstacles, identify the assumptions needed to make it work, and define conditions that would falsify its sufficiency for intended capabilities.

It cannot establish that mana is actually scalar, that any coupling is nonzero, or that the fictional setting must obey a particular real-world field theory. The equations below are conditional test models.

### 2.3 Terminology

“Scalar” here means a quantity with no spacetime index under the spacetime transformations being considered. It does not mean “one component” in every possible internal classification: a scalar multiplet may contain several spacetime scalars. WP-B4.9's distinction between spacetime representation and internal multiplet structure remains in force.

“Directionality” means a physically measurable anisotropic effect or a controlled direction of transfer. It does not automatically mean arbitrary independent steering in every location.

“Selectivity” means a reproducible difference in response between target classes or individual targets. It must be produced by a specified physical distinction, not by the caster merely knowing which target is intended.

## 3. Minimal scalar test architecture

### 3.1 A deliberately generic model

For diagnostic purposes, consider a single real scalar mana variable \(\phi_M(x)\), a target system described by variables \(q_a\), and a local interaction:

\[
\mathcal L =
\mathcal L_M(\phi_M,\partial\phi_M)
+\sum_a\mathcal L_{T,a}(q_a,\partial q_a)
-\sum_a\lambda_a f_a(\phi_M)\mathcal O_a(q_a,\partial q_a).
\]

This is a bookkeeping template, not a selected mana Lagrangian.

- \(\mathcal L_M\) describes mana's own dynamics.
- \(\mathcal L_{T,a}\) describes the target and its ordinary physical dynamics.
- \(\mathcal O_a\) is a target observable or operator.
- \(f_a(\phi_M)\) describes how the scalar configuration enters that interaction.
- \(\lambda_a\) is an unspecified coupling coefficient.

The simplest linear choice is \(f_a(\phi_M)=\phi_M\). Other functions could represent nonlinear response, thresholds or saturation, but their form must be justified by a target model and stability analysis. A bounded-looking function alone does not guarantee that the complete coupled theory is bounded or stable.

This template deliberately permits different target observables while retaining one mana variable. It does not prove unification: if every \(\lambda_a\) and every \(f_a\) is wholly independent, the model may simply package several unrelated mechanisms together.

### 3.2 Reciprocal equations are mandatory

Variation with respect to the mana variable gives, schematically,

\[
\frac{\delta S_M}{\delta\phi_M}
-\sum_a\lambda_a f'_a(\phi_M)\mathcal O_a=0,
\]

where the first term includes the derivatives from the mana free-field action.

Variation with respect to target variables gives

\[
\frac{\delta S_{T,a}}{\delta q_a}
-\lambda_a\frac{\delta\left[f_a(\phi_M)\mathcal O_a\right]}{\delta q_a}=0.
\]

The exact form depends on whether \(\mathcal O_a\) contains derivatives of target variables. The key result is structural: the same interaction that changes the target also appears in the mana equation. The target cannot receive a mana-induced effect while the mana field remains dynamically unaware of the exchange, unless an explicitly modelled external reservoir or open-system approximation accounts for it.

A one-way “mana acts, target changes, mana pays nothing” rule is not an acceptable closed-system model.

### 3.3 The source/control sector cannot be omitted

The scalar field must be generated or configured through a physical process. A minimal source term might be represented schematically as

\[
\mathcal L_{\mathrm{source}}=J_M(x)\phi_M(x),
\]

where \(J_M\) is a placeholder for a physical source or control interface. This does not define the caster's biology, spell construction or mana-generation mechanism.

It does make an important dependency explicit: if the field is to be shaped into a gradient or localised configuration, the theory needs a source, initial condition, boundary condition or controllable field degree of freedom capable of doing so. The target interaction term alone does not explain how a caster creates the required field profile.

## 4. Directionality audit

### 4.1 A scalar gradient can define a direction

A scalar field has a gradient:

\[
\nabla\phi_M =
\left(
\frac{\partial\phi_M}{\partial x},
\frac{\partial\phi_M}{\partial y},
\frac{\partial\phi_M}{\partial z}
\right).
\]

The gradient is a spatial vector. It points in the direction of greatest local increase of the scalar, and its magnitude measures the local rate of change.

Therefore, scalar mana can have spatially directional configurations even though the field variable itself is scalar.

For a target with a scalar mana-dependent potential energy \(U(\phi_M)\), a nonrelativistic effective force contribution has the schematic form

\[
\mathbf F_M=-\nabla U(\phi_M)
=-\frac{dU}{d\phi_M}\nabla\phi_M.
\]

This shows one route by which a scalar configuration can exert a directional influence on a target. It is an illustrative conservative-force pattern, not an established mana force law.

### 4.2 Direction is not the same as arbitrary steering

The force direction in this simple example is constrained by the local gradient. The caster cannot independently choose any force direction at a point unless the source/control system can produce the corresponding field configuration.

The scalar candidate therefore needs a source-shaping test:

- Can the caster create a localised scalar disturbance?
- Can the disturbance's gradient be rotated or reshaped predictably?
- Can multiple sources interfere or combine in a controlled way?
- How quickly can the field configuration be changed?
- Does the field propagate from the caster to the target within the intended time?
- Does shaping the field require energy, momentum or a physical support medium?
- Can the profile remain stable against scattering, dispersion and target backreaction?

A scalar field can encode a direction through its spatial profile. It does not provide an independent direction variable at every point. That distinction is central to the sufficiency question.

### 4.3 A derivative-current term is not automatically a useful escape route

WP-B4.10 used the schematic derivative interaction

\[
\mathcal L_{\mathrm{int}}=-\kappa(\partial_\mu\phi_M)J_T^\mu.
\]

Integrating by parts gives

\[
-\kappa(\partial_\mu\phi_M)J_T^\mu
=
\kappa\phi_M(\partial_\mu J_T^\mu)
-\kappa\partial_\mu(\phi_MJ_T^\mu).
\]

The final term is a boundary term. If \(J_T^\mu\) is exactly conserved, \(\partial_\mu J_T^\mu=0\), the bulk interaction is redundant or contributes only through boundaries under the usual assumptions.

This means a derivative-current coupling cannot be treated as a generic directional interaction without checking the current's divergence and boundary conditions. If the current is sourced or nonconserved, the coupling may be nontrivial, but the source/sink mechanism must then be modelled.

**Correction and refinement to WP-B4.10:** a scalar gradient makes a directional contraction mathematically possible, but a particular gradient-current term may be dynamically trivial for a conserved current. Directionality must be demonstrated using a nonredundant interaction and a complete target model.

### 4.4 Directionality sufficiency result

| Requirement | Scalar status | What must be demonstrated |
|---|---|---|
| A direction exists in a field configuration | Mathematically available through \(\nabla\phi_M\) | A nonuniform, physically realisable field profile |
| A target feels a directional influence | Conditionally available through gradient-dependent target energy or another nonredundant operator | A derived force/response law and reciprocal field equation |
| Caster chooses the direction | Not automatic | A controllable source or boundary architecture with predictable steering |
| Independent arbitrary direction at each target | Not established | Show that scalar source shaping can span the required configurations, or justify extra degrees of freedom |
| Stable sustained direction | Not established | Source power, field propagation, dispersion, backreaction and stability analysis |

## 5. Target selectivity audit

### 5.1 A scalar field does not inherently identify a target

Suppose two targets have identical relevant local state variables, occupy equivalent environments, and have the same coupling parameters. If the mana field and all other physical inputs are also identical at their locations, the same local interaction law predicts the same response.

A scalar field does not carry a hidden label saying “affect that particular person” or “affect that particular molecule”.

This is not a weakness unique to scalar fields. A vector or tensor field also requires a physical mechanism for distinguishing otherwise identical targets. Additional components may provide selection channels, but they do not automatically solve target identity or addressing.

### 5.2 Physical sources of selectivity

A scalar architecture could achieve selectivity through one or more of the following:

1. **Spatial localisation:** configure the mana field so that only a selected region experiences a significant disturbance.
2. **Material-dependent coupling:** different materials have different \(\lambda_a\), \(f_a\) or target observables.
3. **State-dependent susceptibility:** a target responds only when its physical state lies within a defined response range.
4. **Resonance or spectral matching:** the target's response depends on the frequency content of the disturbance.
5. **Thresholds and saturation:** the response turns on or changes regime only under specified conditions.
6. **Boundary/interface conditions:** the field couples differently at particular surfaces or material interfaces.
7. **Physical target tags:** a target has a measurable state or structure that participates in the coupling.

These are candidate mechanisms, not selected rules. Each has costs. For example, spatial localisation requires field control and finite resolution; material selectivity requires a measurable material property; resonance requires a bandwidth and energy-transfer account; target tags require a physical implementation.

### 5.3 Selectivity versus arbitrary addressing

A model may distinguish metal from water, or an excited molecule from an unexcited one, without being able to select one arbitrary molecule among many physically identical molecules.

The second task requires an additional distinguishing input: position, a unique physical state, a prepared tag, a localised source or some other measurable variable. The story's semantic instruction to select a target is not itself a physical coupling.

This matters for high-precision spells, biological manipulation and informational effects. The field theory must explain how a target is physically selected before it can explain how the target is changed.

### 5.4 Selectivity sufficiency result

The scalar candidate can support class-selective and state-selective responses if the target observables and response functions provide real physical distinctions. It does not establish arbitrary individual addressing by itself.

If the intended magic requires selection among physically indistinguishable targets without spatial localisation or another physical distinguishing variable, the current scalar architecture is insufficient—but merely adding a vector or multiplet would not solve that logical problem without a selection mechanism either.

## 6. Can one scalar support six families without hiding six unrelated mechanisms?

### 6.1 The weak form of unification

A weakly unified model uses one mana variable but gives each target family its own unrelated coupling:

\[
\mathcal L_{\mathrm{int}}
=-\phi_M\sum_{a=1}^{6}\lambda_a\mathcal O_a.
\]

This is compact notation. It is not necessarily a deep unification. Six arbitrary coefficients and six unrelated target operators can encode six separate mechanisms.

### 6.2 Stronger forms of unification to investigate

A more explanatory architecture would derive some shared structure across the families. Candidate possibilities include:

- one common mana-dependent response function with target-specific material susceptibilities;
- a common source/propagation mechanism with different target-side observables;
- shared constraints on the couplings derived from an actual symmetry;
- a common energy/momentum exchange structure;
- a small number of shared control parameters governing several response channels;
- cross-family relationships that can be tested rather than independently stipulated.

For example, a schematic factorisation might be

\[
\lambda_a f_a(\phi_M)\mathcal O_a
\quad\longrightarrow\quad
g\,F(\phi_M)\,\chi_a\,\mathcal O_a,
\]

where \(g\) and \(F\) are shared and \(\chi_a\) is a material/target susceptibility. This is a proposed test architecture only. It reduces the number of independent mana-side functions but still requires the \(\chi_a\) values and target operators to be physically justified.

The architecture becomes genuinely explanatory only if the common structure makes predictions that would not be obtained by fitting every family independently.

### 6.3 A useful test of unification

For each pair of interaction families, ask:

- Do they share the same mana source and propagation law?
- Do they share the same response function or only the same symbol \(\phi_M\)?
- Are their coefficients related by a symmetry or derived constraint?
- Can one parameter change predictably alter both responses?
- Does the model predict a cross-effect that can be confirmed or ruled out?
- Can one family be suppressed without arbitrarily rewriting the others?

If all six channels require unrelated field functions, independent coefficients and independent control systems, the “one scalar field” label may be formally true but explanatory unity weak.

## 7. Bounded response, stability and failure modes

### 7.1 Bounded target response

A target response should not grow without limit merely because \(\phi_M\) grows. Possible physical controls include:

- a bounded response function;
- a finite target susceptibility;
- saturation at high field amplitude;
- threshold behaviour;
- finite bandwidth or relaxation time;
- depletion or finite capacity in the target;
- backreaction that changes the field as the target responds.

These are alternative mechanisms and may coexist. No particular function is selected.

A bounded function \(f(\phi_M)\) is not by itself enough. Its derivatives enter the mana equation, and the complete interaction can still destabilise the effective potential or target sector.

### 7.2 Local stability test

For a candidate equilibrium \(\phi_0\), the effective potential after including the target background must have an appropriate local minimum. In a simple canonical scalar model, a local test includes positive kinetic energy and a nonnegative effective curvature:

\[
Z_t>0,\qquad Z_s>0,\qquad
m_{\mathrm{eff}}^2\equiv V_{\mathrm{eff}}''(\phi_0)\geq 0.
\]

These are illustrative local conditions for a simple isotropic model, not a complete stability proof. They do not establish global boundedness, nonlinear stability, absence of instabilities in coupled matter, or stability under arbitrary backgrounds.

### 7.3 Coupled stability can fail even if the free scalar is healthy

A free scalar may have a stable vacuum, yet target coupling can:
- shift the effective potential;
- create new equilibria or remove an old one;
- trigger runaway response;
- induce attractive or repulsive instabilities;
- transfer energy into a target mode;
- produce an instability only in a particular medium or density regime.

The stability audit must therefore be performed for the coupled mana–target system, not the mana field in isolation.

### 7.4 Saturation and cost

A spell that changes a target's susceptibility may approach a saturation limit. A target may become less responsive, damaged or unable to sustain further change. The caster may need to supply energy to maintain a field configuration against losses or backreaction.

No spell should receive unlimited output from a finite scalar amplitude without an explicit energy source, stored energy or other resource account.

## 8. Causality and propagation audit

### 8.1 A simple diagnostic model

To make the propagation requirement concrete without selecting a final theory, consider a small perturbation \(\delta\phi_M\) around an equilibrium in a simple isotropic preferred-frame diagnostic model:

\[
K_t\,\partial_t^2\delta\phi_M
-K_s\,\nabla^2\delta\phi_M
+m_{\mathrm{eff}}^2\delta\phi_M
= \delta J.
\]

For this illustrative model, the characteristic wave speed is

\[
v_{\mathrm{char}}^2=\frac{K_s}{K_t}.
\]

A minimal healthy-sign check requires \(K_t>0\) and \(K_s>0\). The project's speed condition would then require

\[
0<\frac{K_s}{K_t}\leq c^2.
\]

This is not a determination of the project's speed-bound interpretation. It is a simple test for one candidate equation. The full coupled system may have additional characteristics, and derivative interactions can alter the principal part.

### 8.2 The target cannot respond before the relevant influence arrives

If a target is affected by a propagating mana disturbance, the causal response must be retarded. A target response kernel should not have support before the physical disturbance reaches it. The sensor/information pathway from WP-B4.6 remains subject to finite bandwidth, noise, resolution and back-action.

This has direct worldbuilding consequences: long-range effects require propagation time or a separately established mechanism. The scalar baseline does not permit instantaneous remote response.

### 8.3 Causality failure conditions

A scalar candidate fails the current model test if:
- its equations admit an unacceptable characteristic speed;
- derivative couplings create pathological higher-derivative modes without a controlled effective description;
- target response precedes the field influence;
- the coupled equations cease to be hyperbolic in an intended operating regime;
- the model violates the project's chosen interpretation of \(v_M\leq c\).

The exact speed criterion remains an owner/model decision under G4.

## 9. Conservation and mechanical exchange audit

A scalar gradient can produce a target force, but it cannot be treated as a free source of momentum.

For a closed, translation-invariant total system, the total energy-momentum accounting must include:
- mana field energy and momentum;
- target matter energy and momentum;
- interaction contributions;
- caster/source/interface contributions;
- reservoirs and emitted radiation or disturbances;
- supports, boundaries and any external environment.

If a target accelerates in one direction, the compensating momentum transfer must appear elsewhere in the complete system. It may be carried by the mana field, recoil of the caster/interface, another target, a support, an emitted disturbance or an external reservoir. Which partition occurs is not selected here.

An effective force law for the target is not a substitute for deriving the total conserved stress-energy or momentum balance from the complete action.

This preserves the WP-B3.4 and WP-B4.6 momentum-ledger requirement. It also means that a scalar model's ability to generate a gradient does not establish propulsion until its source and recoil channels are included.

## 10. Family-by-family scalar sufficiency audit

| Family | Scalar route | Principal unresolved requirement | Current conclusion |
|---|---|---|---|
| Mechanical | Scalar-dependent potential/energy or coupling to a nonredundant mechanical observable | Controllable gradient, reciprocal momentum transfer, source/interface recoil | Plausible candidate; propulsion not established |
| Thermal | Coupling to suitable thermal energy/state observables | Preserve the completed thermal pathway; consistent reservoir and energy accounting | Wider scalar compatibility only; thermal work not reopened |
| Electromagnetic | Coupling to gauge-invariant electromagnetic scalar observables | Symmetry permissions, gauge consistency, measurable coupling and field backreaction | Structurally possible; no actual mana–EM coupling established |
| Chemical | Scalar-dependent molecular state or reaction landscape | Reaction energy, detailed balance, target selectivity and finite response | Plausible effective route; no reaction law selected |
| Biological | Scalar coupling to physical cellular/molecular state observables | Scale, selectivity, safety, reversibility and caster/target distinction | Possible coarse-grained route; no universal biological control |
| Informational | Coupling to a physical detector/readout or signal-carrier observable | Sensor model, bandwidth, noise, encoding and interpretation separation | Physical sensing route possible; Witness/Logos mechanisms unresolved |

A scalar model is not required to couple to all six families. The existence of a candidate operator does not imply a nonzero coefficient or canonically supported magical ability.

## 11. Explicit failure conditions and justified upgrades

This section defines what evidence would justify adding mathematical structure. These are not claims that the scalar model has already failed.

### 11.1 Upgrade from scalar to scalar multiplet

A scalar multiplet becomes justified if a scalar baseline cannot reproduce multiple independently observable mana modes or selection channels, and a specific internal symmetry or structured component relation explains them.

Evidence needed:
- distinct modes are independently measurable;
- their transformation or mixing behaviour is reproducible;
- the extra components improve predictions rather than merely add free parameters;
- the internal symmetry, invariant contractions and vacuum structure can be specified;
- stability and propagation remain acceptable.

A multiplet is not justified merely because the setting has six interaction families.

### 11.2 Upgrade from scalar to vector

A vector field becomes justified if a desired effect requires an independent local direction/current degree of freedom that cannot be reproduced by any physically realisable scalar profile and target operator within the permitted source/control architecture.

Evidence needed:
- a repeatable directional phenomenon;
- scalar-gradient/source-shaping models fail quantitatively or structurally;
- a vector model predicts the observed response with fewer hidden assumptions;
- gauge or non-gauge status and mode constraints are explicit;
- causality, stability and momentum exchange are retained.

A vector is not justified merely because an effect moves something in a direction.

### 11.3 Upgrade from scalar to tensor

A tensor field becomes justified if the required mana interaction has an independently demonstrated stress/anisotropy structure that cannot be encoded through scalar gradients, target tensors and the available background variables.

Evidence needed:
- a specific tensor observable and transformation rule;
- a defined symmetry/trace/constraint structure;
- a consistent kinetic and interaction model;
- a demonstrated explanatory gain over scalar/vector alternatives.

A tensor is not justified merely because the effect is complicated or forceful.

### 11.4 Retain spinor as a conditional alternative

Spinor mana should remain a possible but currently costly branch. It would need a compelling spinorial target coupling and a consistent account of its statistics, conjugation and macroscopic behaviour. Cognition, intent, Witness and Logos do not independently supply this evidence.

### 11.5 Mixed representation

A mixed field architecture should be considered only if a single representation or a justified multiplet demonstrably fails a required capability. Each additional field must earn its place by a distinct measurable role and must come with its own constraints and conservation accounting.

## 12. Decision matrix

| Requirement | Scalar baseline | Evidence needed before declaring success |
|---|---|---|
| Multiple interaction families | Conditionally yes | Nonzero, invariant, bounded and independently testable target couplings |
| Directional influence | Conditionally yes | Derived nonredundant gradient/target interaction |
| Caster-controlled direction | Not automatic | Controllable source and field-profile shaping |
| Material selectivity | Conditionally yes | Measured or defined target-dependent susceptibilities |
| Individual target addressing | Not automatic | Localisation or another physical distinguishing variable |
| State-dependent susceptibility | Conditionally yes | Reciprocal state-dependent response and saturation |
| Physical sensing | Conditionally yes | Receiver, causal kernel, bandwidth/noise and back-action |
| Mechanical propulsion | Not established | Complete momentum ledger and source/interface recoil |
| Bounded output | Not automatic | Stable coupled response, resource limits and saturation |
| Finite causal propagation | Model-dependent | Healthy principal symbol and verified characteristic speeds |
| Six-family unification | Not established | Shared constraints or cross-family predictions, not merely six free coefficients |

## 13. Gate status

| Gate | WP-B4.11 contribution | Status |
|---|---|---|
| G1 — Field ontology | Scalar baseline tested conditionally; no selection | OPEN |
| G2 — Symmetry/vacuum | Stability and operator permissions depend on unselected symmetry/vacuum | OPEN |
| G3 — Spacetime symmetry | Scalar gradient analysis is conditional; no symmetry chosen | OPEN |
| G4 — Speed-bound interpretation | Diagnostic characteristic speed defined for a simple model; actual criterion unresolved | OPEN |
| G5 — Constitutive law | Generic scalar dynamics and source dependencies identified; no constitutive law selected | OPEN |
| G6 — Matter coupling | Target observables, selectivity and reciprocal equations analysed; actual operators remain open | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Source, target, field, reservoir and boundary accounting requirements retained | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | No dimensions or coefficients assigned | OPEN |
| G9 — Numerical purpose | Failure criteria identified; no simulation question approved | OPEN |

No gate is closed by this report.

## 14. Research conclusions

1. A scalar field is a plausible low-complexity carrier for several interaction families.
2. A scalar gradient can encode direction, but arbitrary caster-controlled steering requires a demonstrated source/control mechanism.
3. A gradient-current coupling can be redundant when the current is conserved; operator independence must be checked rather than inferred from index contraction.
4. Scalar mana does not inherently identify a target. Selectivity must come from localisation, target properties, state, resonance, boundaries or another physical discriminator.
5. Six separate scalar couplings do not automatically constitute a unified theory. Shared predictions or constraints are needed.
6. Bounded response, stable dynamics, causal propagation and reciprocal conservation are properties of the complete coupled model, not of the scalar symbol alone.
7. No present evidence forces an upgrade to vector, tensor or multiplet mana. Those alternatives remain available if a concrete failure condition is demonstrated.

## 15. Recommended next stage — WP-B4.12

The next stage should be **Scalar Source, Profile-Control and Target-Addressing Architecture**.

It should develop the missing control layer without choosing a final mana ontology:
- distinguish field generation, field shaping, propagation, target interaction and feedback;
- define what a caster/interface must physically control to produce a local scalar profile;
- compare localised pulses, standing configurations, gradients and multiple-source superposition as conditional configurations;
- establish the difference between directional force, field transport and target selection;
- define spatial resolution, range, latency and cross-talk as required measurable quantities;
- test whether the proposed control architecture can address one target, a target class or a region;
- include source recoil, mana backreaction and energy cost;
- preserve the completed thermal pathway and all G1–G9 owner/model gates.

This is the natural next step because the current audit shows that the scalar field's mathematical capacity is not the only bottleneck. The mechanism that creates and controls the field profile may be equally important.

## 16. Canon and simulation boundary

**No canon changes are made.** The scalar field remains a research baseline, not the selected ontology. No magical ability is added, removed or declared physically feasible by this audit.

**No numerical simulation is authorised.** A simulation would still require an approved field equation, symmetry assumptions, source model, coupling law, units/normalisation, boundary/initial conditions and a specific numerical question.

## 17. Method references

These references support the general mathematical methods used here; they are not evidence for mana.

- David Tong, *Quantum Field Theory*, University of Cambridge: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- ETH Zürich, Niklas Beisert, *Quantum Field Theory I*: https://people.phys.ethz.ch/~nbeisert/lectures/QFT1-25HS-Notes.pdf
- Juan Rojo, *Effective Field Theory: Lecture Notes* (2024): https://juanrojo.com/wp-content/uploads/2024/05/effective_field_theory__amsterdam_physics_msc_.pdf
- Hao-Lin Li et al., “Operators for generic effective field theory at any dimension: on-shell amplitude basis construction”, *Journal of High Energy Physics* (2022): https://link.springer.com/article/10.1007/JHEP04%282022%29140
- MIT OpenCourseWare, Hong Liu, *Symmetries and Conservation Laws*: https://www.youtube.com/watch?v=a2mMA4M-V9M
