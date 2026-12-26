# WP-B4.5 — Generic Mana Coupling Operators, Susceptibility and Exchange

**Status:** Generic mathematical framework derived; no specific mana operator or coefficient selected  
**Date:** 2026-12-27  
**Predecessor:** WP-B4.4 — Mana Interaction Architecture  
**Canon effect:** NONE · **Mana field model selected:** NONE · **Simulation authorised:** NO

## 1. Objective

WP-B4.4 recommended a hybrid architecture: one independent mana field can have bounded local couplings, propagate influence, and modify the response of selected physical systems.

WP-B4.5 turns that recommendation into a more precise mathematical framework. It defines:
- how to represent multiple coupling channels without inventing the mana field's component count;
- how to distinguish the mana-side operator from the target-side physical observable;
- how susceptibility and response functions enter the theory;
- how to derive reciprocal mana/target equations from one interaction;
- how energy and momentum exchange must be accounted for;
- how to prevent the formalism from silently granting arbitrary effects.

The result is a reusable mathematical scaffold. It is not a selected mana action, a physical coupling law or a canon amendment.

## 2. Variables and subsystem boundaries

Let:
- Ψ_M denote the mana field, retaining the canonical field symbol without fixing its mathematical type;
- q_a denote the physical degrees of freedom of a target or medium associated with interaction family a;
- a label an interaction family, not a mana component;
- r label an allowed interaction operator within a family;
- λ_(a,r) denote the corresponding coupling coefficient or tensor.

The target variables q_a need not be fundamental fields. They may be continuum variables, material state variables, collective coordinates, sensor degrees of freedom or a reduced description of a complex object. The choice depends on the physical process being modelled.

The source/control subsystem (for example, the caster's biological interface), the propagating mana field, the target subsystem and any reservoir/environment must be separately identified. A single object may occupy more than one role, but those roles must not be conflated in the equations.

## 3. Generic total action

For a conservative local model, use:

    S_total = ∫ dt d³x [
        L_M(Ψ_M, ∂Ψ_M)
      + Σ_a L_a(q_a, ∂q_a)
      + L_int(Ψ_M, q_a, ∂Ψ_M, ∂q_a)
    ]

The interaction density can be expanded as:

    L_int = - Σ_a Σ_r λ_(a,r)
                O_M,r[Ψ_M, ∂Ψ_M, ...]
                O_a,r[q_a, ∂q_a, ...]

This is a schematic operator expansion. It does not assume:
- that Ψ_M is scalar or vector;
- that the coupling is linear in mana;
- that the target observable is a scalar;
- that all terms are local at all scales;
- that every interaction family has a non-zero coefficient;
- that every term is permitted by the unknown symmetries of mana.

If a coupling involves derivatives, tensor indices or constraints, the contraction must be defined consistently with the eventual field type and symmetries. If a genuinely nonlocal response is needed, it must be represented by a causal kernel or by additional mediator degrees of freedom, not hidden inside an unexplained instantaneous rule.

## 4. The reciprocal equations

For one illustrative interaction term:

    L_int = -λ O_M(Ψ_M, ∂Ψ_M) O_a(q_a, ∂q_a)

the mana equation receives the interaction contribution:

    E_M[Ψ_M] - λ O_a E[O_M] = 0

and the target equation receives:

    E_a[q_a] - λ O_M E[O_a] = 0

where E denotes the Euler–Lagrange operator appropriate to the indicated variable. For example:

    E_M[Ψ_M] =
      ∂L_M/∂Ψ_M - ∂_μ(∂L_M/∂(∂_μ Ψ_M))

The exact index structure and derivatives depend on the field and operator definitions. The essential property is reciprocal derivation: the same interaction term affects both the mana field and the target.

This rules out a common inconsistency: a spell cannot transfer momentum to a target while the mana field, caster, environment or another support system experiences no corresponding reaction. If the target gains energy, the complete model must identify where that energy came from. If a target loses energy, the receiving subsystem must be identified.

A prescribed external control can appear to supply or absorb energy in a reduced model. In that case, the external controller must be included in the full ledger before the system is described as closed.

## 5. Coupling channels as an operator matrix

The canonical profile

    g = (g_mechanical, g_thermal, g_EM,
         g_chemical, g_biological, g_informational, ...)

is best treated as a conceptual summary of interaction strengths or efficiencies, not as a literal list of six fundamental constants.

The more general object is an operator-indexed coupling map:

    Λ : (mana operators, target operators, state) → interaction terms

A reduced notation is:

    Λ_(a,r) = Λ_(a,r)[material state, mana background,
                       frequency, operating regime, ...]

This permits:
- multiple mechanisms within one interaction family;
- one mechanism contributing to more than one observed effect;
- material-dependent response;
- vanishing or suppressed couplings under particular conditions;
- cross-couplings where independently justified.

It also prevents an unjustified one-to-one mapping between the six H-series glosses and the six canonical interaction families. The H-series does not provide these operator definitions.

## 6. Susceptibility and response

The canonical conceptual relation R_M = χ_M Ψ_M suggests that material response depends on mana and on the material's susceptibility. WP-B4.5 generalises this idea without changing its status.

### 6.1 Linear, instantaneous approximation

In the simplest restricted approximation:

    δ⟨O_a(x,t)⟩ = χ_a δh_a(x,t)

where h_a is an effective mana-derived drive acting on the target observable O_a.

This is only appropriate when:
- perturbations are small;
- the material is near a stable operating state;
- response is approximately linear;
- memory effects are negligible over the timescale of interest;
- the relevant spatial and temporal scales permit a local approximation.

### 6.2 Linear, frequency-dependent response

A more general linear model is:

    δO_a(ω,k) = χ_a(ω,k) δh_a(ω,k)

The susceptibility may depend on frequency and wave number. This permits dispersion, spatial nonlocality, resonances and attenuation in an effective description.

The response function must obey the chosen causality conditions. A target cannot respond before the physical mana disturbance reaches it. If a reduced susceptibility contains dissipation, the complete theory must identify the degrees of freedom that receive the dissipated energy and momentum.

### 6.3 Time-domain response kernel

The causal form is:

    δO_a(x,t) =
      ∫ d³x' ∫_{-∞}^{t} dt'
        K_a(x,t; x',t') δh_a(x',t')

The upper limit t' ≤ t expresses retarded response. The actual support of K_a must also respect the mana propagation constraint and any target-side propagation constraints.

A local, instantaneous susceptibility is a limiting approximation to this more general response, not a universal law.

### 6.4 Nonlinear and state-dependent response

For stronger effects:

    O_a = F_a[h_a; q_a, environment, history]

The response can depend on the target's state, material composition, temperature, biological condition, prior exposure and operating regime. Nonlinearity can produce thresholds, saturation, hysteresis or instability. These effects must be derived or measured within the fictional model; they must not be inserted solely to justify a desired spell.

## 7. Direct interaction, propagation and control in one causal chain

The generic hybrid process can be represented as:

    source/control state
        ↓
    mana source or boundary condition
        ↓
    mana-field evolution and propagation
        ↓
    target-side local coupling
        ↓
    target susceptibility / response
        ↓
    target physical mechanism
        ↓
    measurable effect

The order is conceptual, not a mandatory spell-casting sequence. A prepared field structure may already exist; a local trigger may initiate a later stage; the caster may remain coupled throughout.

The distinctions are important:
- the source condition is not the propagating field;
- the propagating field is not the target coupling;
- target coupling is not the target's complete mechanism;
- a measured effect is not proof that the proposed mechanism was the cause.

## 8. Conservation and exchange accounting

For a closed system, the complete model must conserve total energy and momentum, subject to the symmetries and boundary conditions of the selected theory.

The subsystem balance should be written schematically as:

    ΔE_mana + ΔE_target + ΔE_source
      + ΔE_reservoir + E_boundary = 0

    Δp_mana + Δp_target + Δp_source
      + Δp_reservoir + p_boundary = 0

The terms are defined relative to a declared subsystem boundary. Boundary flux is not a failure of conservation; it is energy or momentum crossing the selected boundary.

For a conservative translation-invariant action, the total Noether current provides the combined balance. If the model includes prescribed time dependence, external driving, nonuniform media, boundaries or dissipation, the corresponding source and flux terms must be included explicitly.

### 8.1 Dissipation

A friction-like term in a reduced target equation is not a complete physical explanation. It represents energy transfer into unresolved degrees of freedom only if those degrees of freedom exist in the full model.

For thermalisation, the receiving degrees of freedom must be included in the energy ledger. For biological effects, the receiving and recovery processes must be identified. For informational measurement, sensor and recording apparatus must be included if they exchange energy or momentum.

### 8.2 Work and response modification

Changing a threshold or susceptibility does not create energy by itself. But if the changed response causes a physical transition, the energy and momentum of that transition still require a source and a transfer mechanism.

The model must distinguish:
- changing the conditions under which a process occurs;
- supplying the energy needed for the process;
- transferring momentum to the target;
- measuring or recording the outcome.

These are different physical tasks.

## 9. Selection rules and boundedness

The operator expansion needs a rule for deciding which couplings are allowed. Until the field type and symmetries are selected, the project cannot write a final selection-rule table. It can, however, establish the criteria every term must pass.

A candidate term must:
1. respect the eventual transformation properties of mana and target variables;
2. have consistent dimensions or an explicitly declared normalisation;
3. produce well-defined equations of motion in its intended regime;
4. preserve the required causal propagation structure;
5. admit a stable operating regime;
6. have a bounded or otherwise controlled response in the domain where it is used;
7. include reciprocal energy/momentum exchange;
8. have a physically meaningful source and target;
9. have a defined control pathway;
10. have a failure mode when its operating conditions are violated.

Terms that fail these tests are rejected or restricted to a clearly declared effective regime.

## 10. Consequences for the six interaction families

The framework supports a common field with distinct target-side observables, but no individual law is selected yet.

| Family | Operator-basis research target | Response questions |
|---|---|---|
| Mechanical | Candidate coupling to momentum, displacement, strain or stress variables | What transfers impulse? What carries recoil? |
| Thermal | Retain the already-developed thermal target and operation contract | Which mana variables enter the established thermal mechanism? No reopening absent a specific gap. |
| Electromagnetic | Identify permitted target charge/current/polarisation or field operators | What symmetries and conservation constraints restrict the coupling? |
| Chemical | Identify molecular-state and reaction-coordinate operators | Does mana change pathway, barrier or rate, and how is reaction energy accounted for? |
| Biological | Separate caster-interface variables from target physiology | What is the target response, and what limits reversibility and damage? |
| Informational | Identify physically encoded target and sensor observables | What is measured or transferred, and what are the bandwidth/noise limits? |

A single physical event can involve more than one channel. For example, a mechanical change may also produce heating and an informational signal. That does not mean the corresponding interaction operators are identical or that one channel can be inferred from another.

## 11. Minimal prototype programme

WP-B3.5 prohibits a full multi-component mana simulation until the field variables, action, matter coupling, units, initial/boundary conditions and acceptance criteria are specified.

The appropriate next step is therefore analytical prototypes, not a large simulation.

### Prototype A — Local mechanical exchange

Use one abstract mana operator and one target mechanical coordinate. Derive:
- the field source term;
- the target force/response term;
- the reciprocal momentum exchange;
- the energy transfer;
- the zero-coupling limit.

Do not assign a numerical mana value or SI performance.

### Prototype B — Causal informational response

Use one abstract mana disturbance and one physical sensor variable. Derive:
- the retarded response;
- the sensor bandwidth and noise terms;
- the distinction between signal acquisition and semantic interpretation;
- the energy/momentum exchange with the sensor apparatus.

This prototype must not imply omniscience or bypass Logos's knowledge boundary.

### Prototype C — State-dependent susceptibility

Use a target with a state-dependent response function. Determine:
- conditions for stable response;
- thresholds and saturation;
- whether memory/hysteresis is required;
- how the target's state changes feed back into mana;
- how energy/momentum remain balanced.

These prototypes are generic consistency exercises. They do not select the underlying mana field type or establish canon.

## 12. Decision and next stage

**Result:** the canonical susceptibility idea can be developed into an operator-indexed, potentially frequency-dependent and state-dependent response architecture. Reciprocal interaction equations and total energy/momentum accounting provide the necessary consistency structure.

**Recommended WP-B4.6:** derive and compare the three minimal prototypes (mechanical exchange, causal informational response and state-dependent susceptibility), with explicit zero-coupling, reciprocity, causality and conservation checks.

Do not yet:
- select the mana field component count;
- select a final mana action or potential;
- set numerical coupling coefficients;
- declare the six interaction laws complete;
- infer direct mana–spacetime coupling;
- run a full six-channel simulation.

## 13. References and method notes

1. David Tong, *Quantum Field Theory*, University of Cambridge, Chapter 1: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
2. *Lecture 1: Classical field theory, Noether theorem, Tμν*, Institute of Physics, University of São Paulo: https://strings.itp.ac.ru/Lecture-Notes/CFT.pdf
3. MIT OpenCourseWare, *Linear Response Theory*, 5.74 Introductory Quantum Mechanics II: https://ocw.mit.edu/courses/5-74-introductory-quantum-mechanics-ii-spring-2009/resources/mit5_74s09_lec07/

These sources support the mathematical methods. They do not provide evidence for mana or validate a fictional coupling.

**Decision ID:** WPB45-GENERIC-COUPLING-RESPONSE-01
