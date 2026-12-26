# WP-B4.9 — Candidate Operator Compatibility and Symmetry Audit

**Status:** Conditional representation audit complete; owner-level ontology and symmetry decisions remain open  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.5–B4.8; external field-theory methods references  
**Canon effect:** NONE · **Mana representation selected:** NONE · **Symmetry group selected:** NONE · **Concrete coupling selected:** NONE · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.9 examines how possible mana-field representations constrain the interaction operators inventoried in WP-B4.8.

The most important result is a classification correction:

**Spacetime representation and internal multiplet structure are different axes.** “Scalar”, “vector”, “tensor” and “spinor” ordinarily describe how a field transforms under spacetime transformations (with important qualifications). “Multiplet” describes a collection of fields transforming together under an internal symmetry. A field can therefore be a spacetime-scalar multiplet, a vector multiplet, or another combination. These are not five mutually exclusive choices.

The report compares the following conditional possibilities:
- spacetime scalar field(s);
- spacetime vector field(s);
- spacetime tensor field(s);
- spinor field(s), with classical/quantum interpretation caveats;
- internal multiplets, treated as an independent classification axis;
- mixed representations, where more than one field type is present.

It then identifies what each would permit or constrain in a generic interaction, and what would require additional structure.

The key mathematical test is whether the complete interaction density can be constructed as an allowed invariant under the symmetries actually chosen. A term's visual plausibility is not enough. Its spacetime indices, internal indices, gauge redundancy, derivative structure and target representation must fit together.

No representation is recommended as canon. The audit does not establish that mana is Lorentz invariant, gauge-active, parity-even, a vector, a tensor, a spinor, or any particular multiplet. It does not close G1–G4 or authorise numerical simulation.

## 2. Evidence hierarchy and scope

### 2.1 Project baseline

The current source-constrained baseline describes mana as an independently existing physical field, normally present near equilibrium, with organised excitations associated with meaningful magical configurations. Mana may carry energy but is not energy itself. Its propagation is finite, with the current recorded constraint \(v_M\leq c\). Physical control patterns, rather than semantic intent alone, govern field response. Closed systems conserve total energy and momentum.

The project has not selected:
- the number of mana components;
- whether mana transforms as a spacetime scalar, vector, tensor, spinor or another object;
- whether there is an internal symmetry group;
- whether any gauge redundancy exists;
- whether spacetime is Lorentz invariant or has a preferred frame;
- the vacuum and symmetry-breaking pattern;
- the constitutive equations or matter-coupling operators.

### 2.2 Methodological principles from established field theory

A field representation specifies how field components transform under a symmetry. A candidate interaction must be compatible with those transformation rules. Invariant action principles and Noether's theorem connect continuous symmetries to conserved currents, subject to the usual assumptions and boundary conditions. Gauge redundancy imposes additional consistency conditions and is not simply another ordinary global symmetry.

These are standard mathematical methods. They constrain a proposed mana model only after the relevant symmetry assumptions have been selected. They are not evidence that mana obeys any particular symmetry.

### 2.3 Scope boundary

This audit:
- compares representations conditionally;
- uses schematic operators only;
- distinguishes spacetime and internal indices;
- identifies gauge and constraint issues;
- records which conclusions are representation-independent.

It does not:
- select a representation or symmetry group;
- assign mana a spin or particle interpretation;
- infer that mana directly couples to gravity or spacetime geometry;
- infer that mana's interaction with electromagnetism makes mana itself a gauge field;
- decide whether the field is classical, quantum or an effective classical description;
- introduce new Arcana grammar or Construction rules;
- revisit the completed thermal-field derivation;
- run a simulation.

## 3. Two independent classification axes

### 3.1 Spacetime transformation type

A field's spacetime indices describe how its components transform under the chosen spacetime symmetry group. In a Lorentz-covariant example:
- a scalar has no Lorentz vector index;
- a vector carries one spacetime vector index;
- a rank-two tensor carries two spacetime indices, with its symmetry and trace properties separately specified;
- a spinor transforms in a spinorial representation.

These descriptions are not interchangeable labels for “complexity”. They entail different transformation laws, possible invariant terms and, often, different constraint structures.

If the project eventually selects a preferred-frame or non-Lorentzian structure, the relevant classification must be redone under that actual symmetry group. It would be incorrect to impose Lorentz-covariant index contractions merely because they are familiar.

### 3.2 Internal representation and multiplets

An internal symmetry acts on field components without being a spacetime coordinate transformation. If \(\eta^A\) is a collection of fields, the index \(A\) may label components in an internal representation.

A multiplet is therefore not automatically a spacetime vector or tensor. For example, several spacetime scalars may form an internal multiplet. Similarly, several spacetime vectors may transform as an internal multiplet.

This distinction is especially important for WP-B3.5's conditional multi-component benchmark. Its component label \(A\) is bookkeeping for a set of real variables; it does not, by itself, establish that those components transform under a physical internal symmetry or that their orientation is observable.

### 3.3 Representation labels are not physical mechanisms

A scalar, vector or tensor designation does not determine:
- which target systems couple to the field;
- how strong a coupling is;
- whether a target responds mechanically, thermally, chemically or informationally;
- whether an excitation can be localised or controlled;
- how a spell is encoded or cast.

Those questions require a dynamical law, interaction terms, initial/boundary conditions and target response models.

## 4. General invariant-operator test

Write the total action schematically as

\[
S=S_M+S_{\mathrm{target}}+S_{\mathrm{int}}.
\]

The interaction contribution may be expanded as

\[
S_{\mathrm{int}}=\int d^{d+1}x\,
\sum_r \lambda_r\,\mathcal I_r,
\]

where each \(\mathcal I_r\) is a candidate interaction density.

For a symmetry transformation \(g\), a candidate term must transform so that the action is invariant, or changes only by an admissible boundary term under the chosen formulation. In a local theory this is commonly implemented by constructing scalar densities (or the appropriate density object) from the spacetime and internal representations.

A useful abstract construction is

\[
\mathcal I_r =
C_r\!\left(
\mathcal O_{M,r},
\mathcal O_{T,r},
\partial\mathcal O_{M,r},
\partial\mathcal O_{T,r},\ldots
\right),
\]

where \(C_r\) denotes a contraction or invariant map compatible with the selected representations. It is deliberately not expanded into a concrete index expression until those representations are known.

### 4.1 The singlet/invariant requirement

For an internal symmetry, the product of the mana-side and target-side representations must contain an invariant component (often described as a singlet) for a simple invariant interaction to be formed. The actual tensor structure depends on the group and representations.

Consequences:
- a target observable that does not transform compatibly cannot simply be multiplied by a mana component and declared invariant;
- invariant tensors or representation maps may be required;
- some apparently plausible couplings may be forbidden;
- multiple allowed contractions may exist, yielding distinct interaction channels;
- symmetry may relate coefficients that would otherwise look independent.

This is a selection rule, not a guarantee that the corresponding coupling is nonzero.

### 4.2 Spacetime index contractions

Spacetime indices must also be contracted consistently with the chosen spacetime structure. A scalar-like mana field can couple directly to a target scalar observable in a Lorentz-invariant setting. A vector-like field may require a target current or another vector object for a simple contraction. A rank-two tensor may require a matching rank-two target object or derivatives that supply the missing indices.

These examples are conditional illustrations. If the world has a preferred timelike vector, background structure or non-Lorentzian symmetry, additional contractions may be possible. Those structures must be explicitly introduced and justified rather than hidden in notation.

### 4.3 Derivative order and effective descriptions

Derivatives carry spacetime indices and can change which invariant operators are available. A higher-derivative term is not automatically forbidden, but it can introduce new scales, additional modes or instabilities if treated as a fundamental term without care.

In an effective field theory, operators are often organised by derivative order or powers of a suppression scale. Such an ordering is useful only when a scale separation and regime of validity have been specified. The project has not yet established a mana cutoff, characteristic interaction scale or power-counting scheme.

Integration by parts can move derivatives between factors up to boundary terms. Some operators may also be related by field redefinitions or by lower-order equations of motion within a specified effective theory. Therefore, a raw list of written terms can overcount physically distinct operators. No such redundancy reduction can be completed before the actual model and boundary assumptions are fixed.

## 5. Conditional representation audit

### 5.1 Spacetime scalar mana

A scalar field has no free spacetime vector or tensor index. In a Lorentz-invariant model, it can appear in an invariant interaction with a target scalar observable.

Schematic possibility:

\[
\mathcal I_{\mathrm{scalar}}\sim \phi_M\,\mathcal O_T.
\]

This is allowed only if:
- \(\phi_M\) has the required spacetime transformation property;
- \(\mathcal O_T\) is a compatible target scalar;
- any internal indices are contracted invariantly;
- the term is compatible with other imposed symmetries and constraints.

A scalar field can also enter derivative interactions. Derivatives of a scalar carry spacetime indices, so they may couple to target currents or tensors when an invariant contraction exists.

**Potential architectural advantages:** fewer spacetime index structures in simple couplings; a straightforward way to couple to scalar target observables; compatibility with a multi-component scalar benchmark if the components are treated as an internal collection.

**Potential limitations:** a scalar label alone does not provide a preferred direction or vector orientation. Directional effects would have to arise from gradients, target structure, backgrounds, multiple fields or other dynamics. This does not make directional magic impossible; it identifies what the model would need to explain.

**Not established:** that mana is scalar, that a scalar coupling exists, or that a scalar field would be sufficient for all desired phenomena.

### 5.2 Spacetime vector mana

A vector field carries a spacetime index. A simple schematic interaction could be

\[
\mathcal I_{\mathrm{vector}}\sim A^M_\mu J_T^\mu,
\]

where \(J_T^\mu\) is a target vector or current. This is only a representation-level illustration.

A crucial distinction is whether \(A^M_\mu\) is:
- a physical vector field with no gauge redundancy;
- a gauge potential with a local redundancy;
- an effective vector variable arising from a deeper theory;
- a vector under an internal or spatial symmetry rather than a Lorentz four-vector.

These possibilities have different constraints and degrees of freedom.

If the vector is a gauge potential, a term linear in the potential coupled to a current generally requires the appropriate current-conservation/gauge-consistency conditions, or a more complete gauge-invariant construction. If it is a physical non-gauge vector, the theory still needs a consistent kinetic structure, constraints and stability analysis; simply writing four components does not prove that all four are independent healthy degrees of freedom.

**Potential architectural advantages:** vector structure can encode directional or current-like coupling directly, if the selected symmetry permits it.

**Potential limitations:** longitudinal/transverse mode structure, constraints, gauge redundancy (if present), and causal/stability properties require explicit analysis.

**Not established:** that mana is a vector, that it is a gauge field, or that it couples to charge/current.

### 5.3 Spacetime tensor mana

A tensor field carries multiple spacetime indices. “Rank-two tensor” is not a complete field specification. One must additionally state whether it is symmetric, antisymmetric, trace-free, constrained, gauge-redundant or decomposable into irreducible parts under the selected symmetry group.

A schematic rank-two coupling could be

\[
\mathcal I_{\mathrm{tensor}}\sim
H^M_{\mu\nu}\,T_T^{\mu\nu},
\]

but this is only a possible index-matching pattern. It does not establish that the target stress-energy tensor is the correct target observable or that such a coupling is consistent.

Tensor fields can carry multiple mode sectors. Constraints and gauge identities may be essential to remove unwanted or pathological degrees of freedom. Higher-spin fields in particular can impose strong consistency requirements, especially when interactions and backgrounds are introduced.

**Potential architectural advantages:** tensor structure can represent anisotropic or multi-directional target coupling in a direct way, where permitted.

**Potential limitations:** component count, constraints, gauge structure, stability and causal propagation can become substantially more involved. A rank-two mana field must not be casually equated with a metric perturbation or gravitational field.

**Not established:** that mana is a tensor, that it couples to stress-energy, or that it changes spacetime geometry.

### 5.4 Spinor mana

A spinor transforms under a spinorial representation of the spacetime symmetry group. It is not simply a vector with unusual components. Constructing invariant interactions typically requires appropriate spinor bilinears or compatible target spinor structures.

A further modelling distinction is required:
- in quantum field theory, fermionic spinor fields have specific algebraic/statistical structure;
- in a classical effective model, a commuting spinor-like variable requires a carefully stated interpretation and cannot automatically inherit all quantum-fermion properties.

A spinor choice would therefore introduce substantial additional assumptions about the mathematical and physical meaning of the mana variables.

**Potential architectural advantages:** spinorial structures can encode transformation behaviour not available to scalar/vector/tensor fields alone.

**Potential limitations:** representation theory, bilinear construction, statistics and the classical-versus-quantum interpretation all require explicit treatment. A spinor is not justified merely because the magic system includes cognition, intent or information.

**Not established:** that mana is spinorial or fermionic, or that a spinor field would provide a special explanation for Witness or Logos.

### 5.5 Internal multiplet of fields

An internal multiplet consists of multiple field components transforming together under an internal symmetry. It may be a multiplet of spacetime scalars, vectors, tensors or other representations.

For a scalar multiplet \(\eta^A\), a schematic invariant interaction might take the form

\[
\mathcal I_{\mathrm{multiplet}}\sim
\eta^A\,\mathcal O_{T,A},
\]

where the target operators transform in a compatible representation and the index contraction is invariant.

The existence of several components alone does not establish:
- an internal symmetry;
- physically observable internal orientation;
- equal component masses or couplings;
- mode conversion;
- a particular vacuum manifold;
- a Goldstone mode;
- a conserved internal charge.

Those properties follow only under additional dynamical and symmetry assumptions. In particular, a mathematical component label in the WP-B3.5 benchmark is not evidence of an internal symmetry.

**Potential architectural advantages:** multiplets can support several coupled modes and structured internal response without assigning a separate fundamental field to each interaction family.

**Potential limitations:** the symmetry, invariant tensors, vacuum, mixing, mode spectrum and observable consequences must all be specified. More components do not automatically mean more controllable magical capabilities.

**Not established:** any mana component count, multiplet dimension or internal group.

### 5.6 Mixed representation

A theory may contain more than one field representation. For example, a scalar sector and a vector sector could coexist, or one multiplet could contain fields with specified spacetime transformation properties.

Mixed representations can enable interactions unavailable to a single isolated representation, but they also increase the number of kinetic terms, mixing terms, constraints and possible instabilities. They should be introduced only when a simpler representation cannot meet a demonstrated requirement.

**Not established:** that mana has multiple representation sectors. WP-B3.5's multi-component benchmark does not require or imply mixed spacetime representations.

## 6. Compatibility matrix

| Candidate mana structure | Simple target-side match (conditional) | Additional requirement | Main risk / unresolved issue |
|---|---|---|---|
| Spacetime scalar | Target scalar observable | Compatible internal representation and remaining symmetries | Directionality must arise from gradients, target structure or other variables |
| Spacetime vector | Target current/vector observable | Consistent vector dynamics; gauge consistency if a gauge potential | Constraints, longitudinal modes and causal/stability analysis |
| Rank-two tensor | Target rank-two observable | Specify tensor symmetry, trace, constraints and invariant contractions | Excess degrees of freedom, higher-spin consistency, accidental gravity inference |
| Spinor | Compatible spinor bilinear or spinorial target structure | Define spinor representation and classical/quantum status | Statistics, bilinears and physical interpretation |
| Internal multiplet | Target operator in compatible internal representation | Specify internal group and invariant tensors | Components do not automatically imply symmetry or observable orientation |
| Mixed sectors | Multiple compatible target operators | Complete cross-sector kinetic and interaction consistency | Complexity, mixing, stability and double-counted channels |

This matrix is a compatibility guide, not a ranking. None of the entries demonstrates that a particular coupling exists.

## 7. Gauge structure: three different possibilities

The word “gauge” must not be used loosely. Three situations must be distinguished.

### 7.1 Mana has no gauge redundancy

The mana variables may be ordinary physical field variables with no gauge equivalence. Their component count and constraints are then determined by their explicit equations and any other symmetries. They may still couple to electromagnetic systems, but that does not make mana a gauge field.

### 7.2 Mana has a gauge redundancy

Some mana variables may be potentials or other redundant descriptions where different mathematical configurations represent the same physical state. The interaction and dynamics must respect that redundancy. Gauge identities and constraints must be included, and physical observables must be gauge-consistent.

### 7.3 Mana is gauge-neutral but couples to gauge-invariant matter observables

Mana could be an ordinary field that interacts with electromagnetic quantities through gauge-invariant target observables, such as charge/current combinations or field-strength/material variables, if the full term is consistent. This is distinct from mana itself being a gauge field.

**Audit rule:** electromagnetic coupling does not imply mana gauge charge; a vector index does not imply gauge redundancy; and a gauge redundancy does not automatically imply a new physical long-range force.

## 8. Symmetry and selection-rule audit

A future concrete interaction must be tested against each symmetry actually selected.

### 8.1 Spacetime symmetry

If Lorentz invariance is selected, the interaction density must be constructed consistently from Lorentz representations. If a preferred frame or background tensor is selected instead, the permitted structures change. The project's existing \(v_M\leq c\) statement does not, by itself, establish Lorentz invariance or a particular representation.

### 8.2 Internal symmetry

If mana components transform under an internal group, the interaction must use invariant contractions. A symmetry may:
- forbid a proposed coupling;
- permit several independent contractions;
- relate coefficients;
- require degeneracies in a symmetric regime;
- be broken by the vacuum or explicit terms.

No internal group is chosen here.

### 8.3 Parity, time reversal and discrete symmetries

Parity and time reversal should be tested only if they are assumed symmetries of the relevant mana and target dynamics. Do not silently discard pseudoscalar, axial, parity-odd or time-reversal-odd structures before those assumptions are stated.

### 8.4 Noether consequences

For a specified action, continuous global symmetries can yield conserved currents and charges under the conditions of Noether's theorem. Translation symmetry is relevant to energy-momentum conservation. Internal symmetries can yield additional conserved charges. Local gauge symmetries have a different mathematical status and entail identities/constraints rather than simply adding an ordinary independently measurable charge for every gauge parameter.

The project already requires total energy and momentum conservation in closed systems. It has not selected any extra mana-internal conserved charge. Such a charge must not be invented from the mere presence of a multiplet.

## 9. Operator redundancy and minimum independent basis

A future operator list should not count every algebraically different expression as a new physical interaction.

Potential redundancies include:
- integration by parts, subject to boundary conditions;
- algebraic identities of the chosen representations;
- symmetry relations among contractions;
- field redefinitions;
- lower-order equations-of-motion equivalences in a specified effective theory;
- operators that differ only by a reparameterisation of target variables.

The appropriate independent operator basis depends on the actual field representation, spacetime and internal symmetries, derivative expansion, field content and boundary conditions.

**Consequence for project planning:** do not assign one Arcana interaction family to each written mathematical term. The number of independent physical operators cannot yet be counted. The six interaction families are a target-domain taxonomy, not a six-dimensional operator basis.

## 10. What can be rejected now, and what must remain open

### 10.1 Rejected as invalid inference

The following conclusions do not follow from the current evidence:
1. Six interaction families require six mana components.
2. A multiplet is the same thing as a spacetime vector.
3. A vector field must be a gauge field.
4. Electromagnetic coupling makes mana electromagnetism or gives mana electric charge.
5. A rank-two tensor implies gravity or direct spacetime manipulation.
6. An internal multiplet automatically has observable orientation or Goldstone modes.
7. A spinor representation explains cognition, consciousness or Witness.
8. A scalar representation cannot produce directional effects.
9. A term that is algebraically writable is automatically dynamically stable or physically allowed.
10. A symmetry-allowed term must have a nonzero coefficient.

### 10.2 Still open

The following must remain open until the owner selects or clarifies the underlying ontology:
- spacetime representation of mana;
- number of independent field components;
- internal symmetry group, if any;
- gauge redundancy, if any;
- spacetime symmetry and preferred-frame structure;
- parity/time-reversal assumptions;
- vacuum and symmetry-breaking pattern;
- target operators and nonzero couplings;
- whether a classical or quantum description is intended at the relevant scale.

## 11. Gate implications

| WP-B3.5 gate | WP-B4.9 result | Status after this report |
|---|---|---|
| G1 — Field ontology | Representation and component count determine the mana-side operator class | OPEN |
| G2 — Symmetry/vacuum | Internal multiplet and vacuum structure can constrain allowed terms and mode content | OPEN |
| G3 — Spacetime symmetry | Determines which spacetime representations and contractions are admissible | OPEN |
| G4 — Speed-bound interpretation | Constrains propagation and causal response, but does not select representation by itself | OPEN |
| G5 — Constitutive law | Needed to assess mode health, constraints, stability and propagation | OPEN |
| G6 — Matter coupling | Requires a selected invariant operator basis and target observables | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Requires the complete interacting stress/momentum ledger | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Required to assign dimensions to operators and coefficients | OPEN |
| G9 — Numerical purpose | Needed before selecting a model and simulation test | OPEN |

No gate is closed by WP-B4.9.

## 12. Recommended decision sequence

To avoid premature model selection, the following order is recommended:

1. **Owner-level G1 decision:** identify the acceptable field ontology options and whether the owner wishes to choose one now or retain a comparison set.
2. **G3/G4 clarification:** establish the intended spacetime symmetry and precise meaning of the finite-speed constraint before imposing Lorentz-covariant or preferred-frame operator rules.
3. **G2 clarification:** select or retain candidate vacuum/symmetry structures consistent with G1 and G3.
4. **Conditional operator basis:** construct the smallest invariant interaction basis for each surviving representation, keeping target-side operators from WP-B4.8.
5. **G5–G8 completion:** specify constitutive equations, reciprocal coupling, momentum partition and units/normalisation.
6. **G9 test design:** choose a narrowly defined numerical question, measurable outputs and acceptance criteria.
7. **Only then simulate:** mathematical verification, numerical validation and fictional evidence must remain distinct.

The order is a workflow recommendation, not a requirement that all decisions be made in one sitting. Model-independent research can continue while owner-level gates remain open.

## 13. Recommended next stage: WP-B4.10

The next stage should be **Representation-Conditional Minimal Interaction Basis**.

It should:
- choose no preferred mana representation;
- construct the lowest-complexity illustrative invariant terms separately for each surviving conditional representation;
- show how the same target families could be coupled under each case;
- distinguish symmetry-allowed from dynamically stable and physically useful terms;
- identify the minimum extra structure required for directionality, selectivity, sensing, state-dependent susceptibility and mechanical exchange;
- compare the explanatory cost of scalar, vector, tensor, spinor and multiplet alternatives;
- preserve the existing thermal work;
- leave owner gates and simulation readiness unchanged unless new evidence genuinely resolves them.

This will turn the current compatibility audit into a more concrete, side-by-side comparison without forcing an early canon decision.

## 14. Method references

These sources support the general mathematical methods discussed here. They do not provide evidence for mana or any fictional interaction.

- David Tong, *Quantum Field Theory*, University of Cambridge, especially the field-theory discussion of symmetries and Noether's theorem: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- Richie Dadhley, notes based on Professor Michael Spannowsky's Durham University *Introduction to Field Theory* course (2019), sections on Lorentz transformations, Noether's theorem, internal symmetries and field representations: https://www.ippp.dur.ac.uk/~mspannow/files/IFT_LectureNotes.pdf
- Joachim Brod, *Quantum Field Theory 1* (22 August 2024), University of Cincinnati, sections on Lorentz transformations, scalar/vector/spinor fields and gauge invariance: https://homepages.uc.edu/~brodjm/teaching/lecture_notes/qft.pdf
- MIT OpenCourseWare, Hong Liu, *Symmetries and Conservation Laws*, 8.323 Relativistic Quantum Field Theory I, Spring 2023: https://www.youtube.com/watch?v=a2mMA4M-V9M
