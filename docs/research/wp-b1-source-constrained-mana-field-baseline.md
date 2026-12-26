# WP-B1 — Source-Constrained Mana Field Baseline

**Status:** Provisional formalisation of current canon; no field law selected  
**Date:** 2026-12-26  
**Finding:** WPB1-MANA-FIELD-BASELINE-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisite:** WP-B0 historical source recovery ledger

## 1. Purpose

B1 formalises the field-level statements that are already present in Magic System v3.0 while refusing to fill gaps with arbitrary mathematics.

The output is a neutral modelling contract. It identifies the field, background, organised excitations, propagation constraint, energy/momentum obligations, coupling domains and biological control interface. It does **not** choose a Lagrangian, field type, component count, potential, vacuum, symmetry group or constitutive law.

## 2. Minimum source-constrained field picture

The smallest description compatible with the current canon is:

1. **Field:** mana is a physical field, written \(\Psi_M(x,t)\).
2. **Background:** mana normally exists throughout space near an equilibrium state.
3. **Organisation:** meaningful magical configurations are organised excitations of that field.
4. **Dynamics:** disturbances propagate finitely, subject to the current canonical limit \(v_M\leq c\).
5. **Interaction:** mana can couple to other physical systems through mechanisms that must be specified.
6. **Accounting:** mana may carry energy; closed systems conserve total energy and momentum.
7. **Control:** biological systems generate physical control patterns; mana does not interpret semantic intent.
8. **Observation:** effects are sensed and fed back into control; sensing itself has finite operational limits.

This is the current baseline. It does not say that every possible property of mana is known or that all coupling pathways are already catalogued.

## 3. A neutral notation for the background and excitations

### 3.1 Field value and internal structure

\(\Psi_M(x,t)\) is the canonical field notation. The specification permits a scalar simplification \(\Psi_M=Ae^{i\phi}\) when direction is irrelevant and says that a fuller vector notation may represent internal orientation/polarisation.

The following remain unspecified:
- whether the most complete field is real, complex, multi-component, tensor-valued or another mathematical object;
- the space in which its internal values live;
- how internal orientation/polarisation transforms;
- whether the field has a fixed or environment-dependent number of effective degrees of freedom;
- whether the scalar representation is an amplitude/phase decomposition, a complex field, or only a convenient shorthand in a restricted model.

**Modelling rule:** do not infer a spacetime vector field from the word “vector”; do not infer a complex scalar ontology from the permitted scalar shorthand; do not infer a component count from the Phase 8EA multiplet.

### 3.2 Equilibrium background

Use \(\Psi_{M,0}\) as a temporary label for a background state about which the field is near equilibrium.

This symbol is **bookkeeping notation**, not a newly defined canonical quantity. It does not assert:
- that the background is spatially or temporally constant;
- that it is a unique global vacuum;
- that it is the lowest-energy state;
- that its energy density is zero;
- that it is stable under every perturbation;
- that it is identical in every environment or spacetime region.

The canonical word “normally” matters. It supports an ordinarily present near-equilibrium background, but leaves open whether exceptional regions, phase changes, boundaries or cosmological conditions can differ.

### 3.3 Organised excitations

A disturbance or organised excitation may be described relative to a chosen background. In a model with a suitable linear field space, one may define a perturbation such as
\[
\delta\Psi_M=\Psi_M-\Psi_{M,0}.
\]
This expression is valid only after the field's value space and subtraction operation are defined. It is not a universal identity for every possible nonlinear or geometric field description.

The word “excitation” is not yet a classification. Candidate classes such as propagating waves, localised coherent structures, topological configurations or nonlinear states remain open until the field equations and stability analysis distinguish them.

## 4. Dynamics: what can and cannot be written yet

A general dynamical law would need to determine how a field state evolves from admissible initial and boundary data. At this stage, the only source-grounded requirements are:
- disturbances propagate finitely;
- current canon imposes \(v_M\leq c\);
- organised configurations must obey physical stability and resource constraints;
- couplings must respond to physical states, not semantic intent.

We may use a placeholder such as
\[
\mathfrak D_M[\Psi_M;\mathcal B,\mathcal C]=0
\]
to remind ourselves that a dynamical relation is missing. Here \(\mathfrak D_M\), boundary data \(\mathcal B\), and coupling conditions \(\mathcal C\) are **unassigned placeholders**, not a proposed field equation.

No derivative order, hyperbolic operator, mass term, dispersion relation, source term or potential is implied by this notation.

### Required before a dynamical law can be selected

1. Define the field's mathematical type and independent degrees of freedom.
2. Define the admissible background states.
3. Define the allowed local interactions and their source/response variables.
4. State the symmetry principles the model is required to obey.
5. Derive characteristic propagation speeds and show they satisfy the finite-propagation constraint.
6. Establish stability and identify the valid regime of any approximation.
7. Derive energy and momentum accounting from the same dynamics and interactions.

## 5. Energy and momentum are obligations, not yet mana equations

Magic System v3.0 says mana can carry energy and that total energy and momentum are conserved for a closed system. It does not provide a complete mana energy functional or stress-energy tensor.

Therefore keep the following objects distinct:

| Object | Current status |
|---|---|
| Mana field state \(\Psi_M\) | CANONICAL |
| Mana energy density descriptor \(u_M\) | Named in canon; definition/equation UNKNOWN |
| Integrated field energy \(E_M\) | Conceptual accounting form; exact functional UNKNOWN |
| Mana momentum density | Not defined in canon |
| Mana stress-energy tensor | Not defined in canon |
| Field–matter exchange current | Not defined in canon |
| Total closed-system energy/momentum conservation | CANONICAL constraint |
| Universal mana-unit to joule conversion | NOT ESTABLISHED |

Any candidate model must derive its energy and momentum from its own action or equivalent dynamics. It may not simply declare a convenient force or energy transfer while ignoring reciprocal exchange and boundary flux.

Mana capacity, throughput, regeneration, power, coherence, control bandwidth and coupling must also remain separate operational quantities. None is automatically a field-energy unit.

## 6. Coupling baseline

The canonical specification names possible mechanical, thermal, electromagnetic, chemical, biological and informational coupling pathways. This is an open-ended list of candidate domains, not a completed catalogue.

For each proposed interaction, future work must identify:

- the participating physical systems and their states;
- the mana variables that enter the interaction;
- the matter/field response variables;
- the interaction law and its domain of validity;
- coupling strength and units, if a parameterised law is justified;
- propagation, range and selectivity;
- reciprocal energy and momentum exchange;
- stability, back-reaction and failure modes;
- an observable signature that could distinguish the model from alternatives.

The canonical sketch \(R_M=\chi_M\Psi_M\) is not yet a constitutive law. It does not define the tensor/scalar nature of \(R_M\) or \(\chi_M\), their dimensions, or whether the relation is linear. It must not be used to calculate a physical response until those choices are derived.

H-series forms in Arcana are not coupling equations. Their participant grammar and physical mappings remain provisional/unresolved as documented in WP-B0 and Phase 8BZ.

## 7. Information and semantic boundary

The canon allows “information structure” among possible mana descriptors, but this does not make mana an information-processing mind.

Keep four layers separate:
1. physical state of the mana field;
2. physical encoding of information in a field configuration;
3. biological or artificial access to and processing of that information;
4. semantic interpretation by a cognitive agent.

Mana's non-semantic response rule remains in force. Any future information-bearing mana model must specify how information is physically encoded, propagated, coupled to a sensor or controller, and decoded. It cannot let the field understand words, intentions or abstract goals.

## 8. Baseline unknowns and dependencies

| Unknown | Why it matters | Gate |
|---|---|---|
| Field value space and component structure | Determines what a state and perturbation mean | B1 remains open pending source recovery or an explicit candidate choice |
| Equilibrium/background solution | Needed before meaningful perturbation analysis | B2 |
| Potential/constitutive dynamics | Determines stability, modes and response | B2/B3 |
| Propagation/dispersion relation | Needed for range, latency and mode behaviour | B3 |
| Energy and momentum functionals | Needed for physical accounting | B3 |
| Coupling action/constitutive laws | Needed for any concrete effect or force | B4 |
| Internal symmetry and transformation rules | Needed to interpret orientation/polarisation | B2/B3 |
| Field origin and deeper ontological role | Not derivable from the current operational field description | WP-A/WP-B model comparison and owner review |

## 9. Phase 8EA relationship and decision

Phase 8EA's real scalar multiplet is a **candidate implementation of a mathematical field model**, not the unique interpretation of \(\Psi_M\). It can be retained as one comparison model because it offers a tractable route to equations and conservation accounting.

It must not be used to retroactively define canon's field as:
- a fixed number of real scalar components;
- a particular internal metric or symmetry;
- a field with the Phase 8EA potential;
- a field with the Phase 8EA local matter-density interaction;
- a field whose vacuum or particle spectrum has already been determined.

**Decision:** keep Phase 8EA as a provisional benchmark candidate. Do not promote it to the canonical field model until its assumptions are compared against alternatives and the owner approves any resulting canon-level choices.

## 10. B1 exit criteria

B1 is considered complete as a source-constrained baseline when:
- all field statements are traceable to current canon;
- modelling notation is clearly separated from canonical quantities;
- no field type, component count, potential or coupling law is smuggled in;
- energy, momentum, causality and information obligations are explicit;
- Phase 8EA is correctly classified as a candidate, not canon.

These criteria are met by this document. The physical field model itself is **not complete**.

**Next:** B2 may compare admissible equilibrium/background models, beginning with the Phase 8EA multiplet as one candidate and at least one structurally different alternative. Each candidate must state its assumptions, stability conditions, perturbation spectrum, conservation structure and falsification tests. No candidate is to be called the mana vacuum or actual field law before owner review.

**Decision ID:** WPB1-MANA-FIELD-BASELINE-01 · **Canon effect:** NONE
