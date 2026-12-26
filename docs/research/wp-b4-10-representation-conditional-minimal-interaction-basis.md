# WP-B4.10 — Representation-Conditional Minimal Interaction Basis

**Status:** Conditional minimal-basis comparison complete; all physical model-selection gates remain open  
**Date:** 2026-12-27  
**Inputs:** WP-B3.5, WP-B4.5–B4.9; external field-theory and effective-field-theory methods references  
**Canon effect:** NONE · **Mana representation selected:** NONE · **Symmetry group selected:** NONE · **Couplings selected:** NONE · **Numerical simulation authorised:** NO

## 1. Executive result

WP-B4.10 turns the compatibility audit into a side-by-side set of schematic interaction examples. It asks what the lowest-complexity target-side couplings might look like if mana were represented by different kinds of fields.

The central finding is:

**A single scalar-like mana field is mathematically capable of being tested against all six target families through different scalar and derivative interaction operators. It is therefore a serious minimal-complexity candidate for comparison—but this does not prove that it is sufficient, physically correct, or the preferred canon.**

A scalar's spacetime gradient carries a spacetime index. Consequently, derivative couplings can connect scalar mana variables to suitable target currents without adding an independent vector field. In a medium with a defined rest frame, scalar couplings can also address effective energy density, chemical state, biological state or detector state variables. Electromagnetic field-strength invariants provide familiar examples of gauge-invariant scalar target observables.

This is a meaningful result because it shows that directional or current-sensitive interactions do not automatically require mana itself to be a vector. But the actual feasibility of every channel depends on the target variables, spacetime symmetry, internal symmetries, causal propagation, stability and reciprocal equations.

The report also finds:
- vector-like mana offers a more direct route to current-coupled and directional interactions, but brings additional constraint and mode questions;
- tensor-like mana can couple naturally to stress/flux observables, but carries a higher consistency burden and must not be confused with gravity;
- spinor-like mana is structurally costly for a classical field intended to interact with ordinary macroscopic targets, because a compatible spinorial target operator and a coherent statistics/interpretation must be supplied;
- an internal multiplet is an independent extension that may provide several coupled channels, but only if an internal symmetry and compatible target representations are justified;
- mixed representations should be added only when a demonstrated requirement cannot be met by a simpler architecture.

No actual mana operator, symmetry, coefficient, field type or canon rule is selected.

## 2. Scope and notation

This is a conditional comparison, not a proposed final Lagrangian. To make the alternatives concrete, the report uses familiar placeholder symbols:

| Symbol | Conditional meaning |
|---|---|
| \(\phi_M\) | A spacetime-scalar mana variable |
| \(A^M_\mu\) | A spacetime-vector mana variable |
| \(H^M_{\mu\nu}\) | A rank-two mana tensor variable |
| \(\Xi_M\) | A spinor-like mana variable |
| \(\phi_M^A\) | A scalar mana multiplet with internal index \(A\) |
| \(J_T^\mu\) | A target current, if one exists and transforms appropriately |
| \(T_T^{\mu\nu}\) | A target stress/energy-flux tensor, if appropriate |
| \(\mathcal O_{T,a}\) | A target scalar observable for family \(a\) |
| \(\lambda_a\) | An unspecified interaction coefficient |

The symbols do not identify actual project variables. In particular, \(A^M_\mu\) is not assumed to be a gauge potential, \(H^M_{\mu\nu}\) is not assumed to be a metric perturbation, and \(\phi_M^A\) does not imply an internal symmetry.

The simplest illustrative local terms are written as interaction-density patterns. They omit normalisation, coefficient dimensions, boundary terms and full free-field dynamics. Those omissions are deliberate because G1–G5 and G8 are still open.

## 3. The comparison principle: lowest complexity is not merely fewest symbols

A candidate interaction basis should be judged by at least six criteria:

1. **Representation fit:** the mana and target objects can form a valid invariant under the selected symmetries.
2. **Physical coverage:** the basis can address the intended target observables without inventing a new fundamental field for every effect.
3. **Dynamical health:** the full equations have acceptable constraints, stability and causal propagation.
4. **Reciprocity:** the mana-side response and target-side response can be derived consistently.
5. **Economy:** the model avoids unnecessary fields, operators, free coefficients and hidden assumptions.
6. **Discriminability:** the model produces observable consequences that distinguish it from other candidates.

A one-term model that cannot explain the desired target selectivity is not automatically simpler in the meaningful sense. Conversely, a large collection of independent terms may be mathematically possible but offer little explanatory unity.

A complete minimal basis can only be defined after the field content, symmetries, derivative order, equations of motion and equivalence relations are specified. WP-B4.10 therefore compares *candidate low-complexity patterns*, not a mathematically complete operator basis.

## 4. Candidate A — scalar mana

### 4.1 Lowest-complexity pattern

For a scalar mana variable, a basic target-scalar interaction has the schematic form

\[
\mathcal L_{\mathrm{int}}^{(S)}
=-\sum_a \lambda_a\,\phi_M\,\mathcal O_{T,a}.
\]

If a target current is relevant, a derivative interaction may take the form

\[
\mathcal L_{\mathrm{int,current}}^{(S)}
=-\sum_b \kappa_b\,(\partial_\mu\phi_M)J_{T,b}^{\mu}.
\]

The second expression is a Lorentz-scalar contraction in a Lorentz-covariant model, provided the target current transforms as a vector and the complete term respects all other symmetries. In some circumstances integration by parts relates it to a coupling involving \(\phi_M\partial_\mu J^\mu\), up to a boundary term. If the current is exactly conserved, that particular bulk term may be redundant or vanish; if it is not conserved, the physical meaning must be examined rather than assumed.

The scalar field itself has no built-in direction index. Its gradient does. This is the important reason that a scalar candidate should not be dismissed as incapable of directional influence.

### 4.2 Six-family compatibility

| Family | Candidate scalar target observable | Conditional interaction pattern | Important caveat |
|---|---|---|---|
| Mechanical | Rest-frame mass/energy density, scalar strain invariant, or another scalar mechanical observable | \(\phi_M\mathcal O_{\rm mech}\); derivative coupling to a suitable mechanical current | Net impulse still requires a reciprocal momentum ledger; scalar coupling alone does not establish propulsion |
| Thermal | Local energy density defined relative to a material rest frame, or a thermal state variable in an effective description | \(\phi_M\mathcal O_{\rm thermal}\) | Temperature is not automatically a fundamental scalar field; preserve the completed thermal model and its accounting |
| Electromagnetic | \(F_{\mu\nu}F^{\mu\nu}\), or another permitted gauge-invariant electromagnetic scalar | \(\phi_M F_{\mu\nu}F^{\mu\nu}\) | This is an illustrative gauge-invariant structure, not evidence of an actual mana–EM coupling; parity and other symmetries may restrict alternatives |
| Chemical | Molecular-state scalar, reaction-coordinate potential or suitable coarse-grained state observable | \(\phi_M\mathcal O_{\rm chem}\) | A changed barrier or rate does not supply reaction energy; detailed balance and reservoirs remain necessary |
| Biological | Scalar state variable or invariant built from cellular/molecular variables | \(\phi_M\mathcal O_{\rm bio}\) | Does not create a unique life-force channel; caster interface and target physiology remain distinct |
| Informational | Physical detector state, pointer variable or scalar readout observable | \(\phi_M\mathcal O_{\rm detector}\) | Must couple to a physical receiver/carrier, not abstract semantic meaning; acquisition, storage and interpretation remain separate |

This table demonstrates a possible common mathematical pattern: different target systems provide different scalar observables, while the mana-side variable remains the same. It does not prove that the required observables transform as scalars in the final spacetime model. For a medium-defined quantity such as thermal energy density, a material four-velocity or preferred-frame structure may be required.

### 4.3 What scalar mana could explain economically

A scalar candidate can provide a common field variable for several channels:
- state-dependent target response through different \(\mathcal O_{T,a}\);
- directional response through gradients and target currents;
- electromagnetic response through gauge-invariant scalar combinations;
- effective chemical and biological modulation through physical state variables;
- sensor coupling through a detector's physical state.

It could therefore be a compact starting point for testing the broad interaction architecture.

### 4.4 What scalar mana does not provide automatically

It does not automatically provide:
- a freely selectable direction independent of the field configuration;
- independent internal polarisation states;
- a universal target response;
- selective access to one cell, molecule or memory without a mechanism for spatial and state discrimination;
- a nonzero coupling to all six families;
- an acceptable causal, stable free-field theory.

The number of target channels is determined by the permitted independent operators and coefficients, not by the scalar field's component count alone.

## 5. Candidate B — vector mana

### 5.1 Lowest-complexity pattern

A vector-like mana variable can couple directly to a target current:

\[
\mathcal L_{\mathrm{int}}^{(V)}
=-\sum_a g_a A^M_\mu J_{T,a}^{\mu}.
\]

This is a natural schematic structure when the target has a suitable current. Its consistency depends critically on what \(A^M_\mu\) means.

If it is a gauge potential, gauge invariance imposes conditions on the current and the complete interaction. If it is a physical vector without gauge redundancy, the theory still needs a consistent kinetic term, constraint structure and healthy mode content. The expression above does not settle either possibility.

### 5.2 Six-family compatibility

| Family | Candidate target current or vector | Conditional interaction pattern | Important caveat |
|---|---|---|---|
| Mechanical | Mass, momentum or other mechanical current | \(A^M_\mu J^\mu_{\rm mech}\) | Must define the relativistic or medium-frame current and complete momentum exchange |
| Thermal | Energy current or heat/energy transport current | \(A^M_\mu J^\mu_{\rm energy}\) | Heat current is normally defined relative to a material frame and constitutive description |
| Electromagnetic | Electric four-current | \(A^M_\mu J^\mu_{\rm electric}\) | Coupling to electric current is not implied; gauge and charge-conservation issues must be resolved |
| Chemical | Conserved or approximately conserved species/reaction current | \(A^M_\mu J^\mu_{\rm species}\) | Reaction networks may have source/sink terms, so current conservation cannot be presumed |
| Biological | Ionic, membrane or other physiological current | \(A^M_\mu J^\mu_{\rm bio}\) | Requires selectivity and safety limits; a current coupling is not a general mind/body control mechanism |
| Informational | Signal or detector transport current | \(A^M_\mu J^\mu_{\rm signal}\) | A transport channel does not itself explain decoding, memory or semantic interpretation |

### 5.3 Potential advantages

- Directional/current-sensitive interactions can be written directly.
- The same vector field could, in principle, address several different target currents.
- A vector may provide a more direct architecture for current-mediated influence than a scalar, depending on the selected dynamics.

### 5.4 Additional burdens

- Is the vector gauge-redundant or fully physical?
- Which components are independent?
- What removes or constrains unwanted modes?
- Is the kinetic structure stable and hyperbolic?
- How does the vector's causal cone relate to the project's \(v_M\leq c\) condition?
- Are the target currents conserved, approximately conserved or explicitly sourced?
- What reciprocal field and target equations follow?

A vector candidate is not automatically more powerful than a scalar. It makes some couplings more direct, while introducing additional structural obligations.

## 6. Candidate C — rank-two tensor mana

### 6.1 Lowest-complexity pattern

A rank-two mana tensor could couple to a rank-two target observable:

\[
\mathcal L_{\mathrm{int}}^{(T)}
=-\sum_a h_a H^M_{\mu\nu}T_{T,a}^{\mu\nu}.
\]

This is schematic. The tensor's symmetry, trace, index positions, constraints and target tensor must all be specified. A symmetric tensor cannot be treated as an arbitrary rank-two object, and an antisymmetric tensor would couple to different target structures.

### 6.2 Six-family compatibility

| Family | Candidate target tensor | Conditional interaction pattern | Important caveat |
|---|---|---|---|
| Mechanical | Stress, momentum flux or mechanical stress-energy | \(H^M_{\mu\nu}T^{\mu\nu}_{\rm mech}\) | Must distinguish material stress from total stress-energy and include supports/boundaries |
| Thermal | Energy-momentum flux tensor of the thermal medium | \(H^M_{\mu\nu}T^{\mu\nu}_{\rm thermal}\) | Depends on the medium's frame and the existing thermal description |
| Electromagnetic | Electromagnetic stress-energy tensor or other permitted rank-two invariant | \(H^M_{\mu\nu}T^{\mu\nu}_{\rm EM}\) | This does not imply gravity or metric coupling |
| Chemical | Molecular stress, flux or a constructed rank-two molecular observable | \(H^M_{\mu\nu}\mathcal O^{\mu\nu}_{\rm chem}\) | A suitable tensor must be physically motivated, not manufactured just to fill indices |
| Biological | Tissue stress, membrane stress or transport tensor | \(H^M_{\mu\nu}\mathcal O^{\mu\nu}_{\rm bio}\) | Macroscopic tensor response does not establish molecular selectivity |
| Informational | Detector transport/stress tensor or a tensor built from signal flux | \(H^M_{\mu\nu}\mathcal O^{\mu\nu}_{\rm detector}\) | Does not replace the sensor, recording and interpretation mechanisms |

### 6.3 Potential advantages and costs

A tensor can couple to directional stresses and fluxes in a structured way. This may be useful if the desired mana physics requires anisotropic stress-like interactions.

However, tensor rank alone does not make the field more capable. The theory must specify its irreducible components, constraints, gauge structure if any, and propagation. Higher-spin field interactions can be especially restrictive. A rank-two mana tensor is not automatically a gravitational field, a metric, or a direct spacetime manipulation mechanism.

## 7. Candidate D — spinor mana

### 7.1 Why the simplest pattern is structurally different

A spinor transforms in a spinorial representation. It cannot be coupled to an ordinary scalar target observable by simply multiplying the two and declaring the result a scalar. A compatible spinorial target operator, or a carefully constructed combination of spinorial objects, is needed to make an invariant.

A schematic statement is therefore:

\[
\mathcal L_{\mathrm{int}}^{(\mathrm{spinor})}
\sim \overline{\Xi}_M\,\mathcal Q_T
+\text{the appropriate conjugate/completion},
\]

where \(\mathcal Q_T\) must itself transform in a compatible spinorial representation. The precise expression depends on whether the fields are Dirac, Weyl, Majorana or another spinor type, and on the statistics and conjugation rules.

This is not a proposed mana interaction. It illustrates why spinor mana has a higher entry cost.

### 7.2 Family coverage

| Family | Possible target structure | Assessment |
|---|---|---|
| Mechanical | Spinorial matter degrees of freedom or composite spinorial operator | No obvious general coupling to bulk displacement or stress without additional construction |
| Thermal | Spinorial microscopic constituents | Could couple at microscopic level only with a specified compatible operator; coarse-grained temperature is not spinorial |
| Electromagnetic | Charged matter spinors | Possible compatible spinorial structures exist in ordinary field theory, but mana's own statistics and gauge properties would need definition |
| Chemical | Molecular fermionic constituents or composite spinorial operators | Possible in principle, but a chemical-state scalar response is not directly a spinor |
| Biological | Fermionic constituents of cells and tissues | Microscopic constituents do not automatically provide a coherent macroscopic spinor target channel |
| Informational | Spinorial degrees of freedom in a physical receiver | Does not explain generic sensor acquisition, memory or interpretation without a receiver model |

### 7.3 Assessment

Spinor mana is not ruled out by this report. However, if mana is intended to be a classical, macroscopic, independently existing field that couples broadly to mechanical, thermal, chemical and biological systems, a spinor representation introduces substantial additional interpretive and mathematical requirements.

It should not be selected merely because the setting includes cognition, intent, Witness or Logos. Those story concepts do not imply spinorial field ontology.

## 8. Candidate E — scalar internal multiplet

### 8.1 Lowest-complexity pattern

A scalar multiplet \(\phi_M^A\) could couple to target operators \(\mathcal O_{T,A}\) in a matching internal representation:

\[
\mathcal L_{\mathrm{int}}^{(\mathrm{multi})}
=-\sum_a \lambda_a\,C_{AB}\phi_M^A\mathcal O_{T,a}^{B}.
\]

Here \(C_{AB}\) represents an invariant contraction only if the chosen internal group and representations admit it. The expression is not valid for arbitrary groups or arbitrary target variables.

A multiplet could also have different interaction channels built from invariant combinations of its components. But the presence of multiple components alone does not establish an internal symmetry or physically observable orientation.

### 8.2 What it could add

- Multiple coupled mana modes without assigning one new fundamental field to every interaction family.
- Internal selection rules that distinguish classes of target operators, if such a symmetry is selected.
- A structured route to mode mixing or state-dependent responses, if permitted by the potential and dynamics.
- A possible common architecture for several channels with shared underlying field variables.

### 8.3 What it costs

- An explicit internal group and representation assignments.
- Invariant tensors and permitted interaction contractions.
- A vacuum and symmetry-breaking analysis.
- A determination of whether component orientation is observable.
- A mode spectrum and stability analysis.
- A clear explanation of why target families carry the relevant internal transformation properties.

An internal multiplet is therefore a potentially useful extension to a scalar or other spacetime representation, not a free source of arbitrary independent abilities.

## 9. Cross-family comparison

| Representation | Mechanical | Thermal | Electromagnetic | Chemical | Biological | Informational |
|---|---|---|---|---|---|---|
| Scalar | Scalar mechanical observable; gradient/current coupling | Rest-frame energy/state scalar | Gauge-invariant field-strength scalar | Molecular/reaction-state scalar | Cellular/tissue-state scalar | Detector/pointer scalar |
| Vector | Mechanical current | Energy current | Electric current | Species/reaction current | Ionic/physiological current | Signal/transport current |
| Tensor | Stress/momentum flux | Energy-momentum flux | EM stress-energy | Molecular stress/flux | Tissue/membrane stress | Detector/signal flux tensor |
| Spinor | Requires compatible spinorial target operator | Microscopic spinorial constituents | Matter spinors may supply compatible structures | Microscopic/composite spinorial structure | Microscopic constituents, not generic tissue state | Receiver spinorial degrees, not generic information |
| Scalar multiplet | Matching internal mechanical observables | Matching thermal observables | Matching EM observables if representation permits | Matching chemical observables | Matching biological observables | Matching detector observables |

The table deliberately does not mark any family as “supported”. It maps candidate forms, not established couplings.

## 10. Does one scalar field plausibly cover all six families?

This is the most useful architectural test arising from the comparison.

### 10.1 What the mathematical comparison supports

At the level of a general effective interaction framework, one scalar mana variable can be paired with several distinct target scalar observables:

\[
\mathcal L_{\mathrm{int}}
=-\phi_M\left(
\lambda_{\rm mech}\mathcal O_{\rm mech}
+\lambda_{\rm thermal}\mathcal O_{\rm thermal}
+\lambda_{\rm EM}\mathcal O_{\rm EM}
+\lambda_{\rm chem}\mathcal O_{\rm chem}
+\lambda_{\rm bio}\mathcal O_{\rm bio}
+\lambda_{\rm info}\mathcal O_{\rm info}
\right)
+\cdots
\]

The ellipsis may include derivative/current couplings and other symmetry-allowed terms. This is a compact formal way to express multiple channels using one underlying mana variable.

### 10.2 What the expression does not prove

It does not establish that:
- all six terms are permitted by the final symmetries;
- every coefficient is nonzero;
- the terms can be independently controlled;
- the interactions have the required strength or selectivity;
- all channels can be activated simultaneously;
- the combined theory is stable, causal or bounded;
- the same mana configuration can produce arbitrary effects;
- the model has a physically acceptable vacuum or propagation law.

In particular, six independent coefficients can make the theory look compact while still hiding six largely independent mechanisms. A truly explanatory unification would require common structural constraints, shared response principles or relationships among couplings that are derived rather than assumed.

### 10.3 Provisional result

**A scalar field is a viable low-complexity baseline for further comparison, not a proven complete solution.**

The strongest next test is not to add more field components immediately. It is to ask whether a scalar model can meet the desired directionality, selectivity, causal range, reciprocal exchange and bounded-response requirements using a small, symmetry-consistent set of operators.

If it can, extra representation complexity may be unnecessary. If it cannot, the failure should identify the missing structure precisely.

## 11. Complexity and explanatory-cost comparison

| Candidate | Interaction economy | Direction/current handling | Main additional burden | Current assessment |
|---|---|---|---|---|
| Scalar | Potentially high; many target scalars can share one mana variable | Through gradients, target currents and background structures | Show that derivative couplings provide the needed control and remain stable/causal | Best minimal baseline to test first; not selected |
| Vector | Direct for current-like targets | Natural vector/current contraction | Gauge status, constraints, mode health and current conservation | Strong alternative if direct directional coupling is required |
| Tensor | Natural for stress/flux targets | Encoded in tensor structure | Irreducible components, constraints, stability and causal consistency | Retain only if a concrete tensor-specific need appears |
| Spinor | Less economical for generic macroscopic target families | Requires spinorial target structure | Statistics, conjugation and physical interpretation | Lowest priority for broad classical field architecture; not rejected |
| Scalar multiplet | Can share a common scalar-type architecture across several modes | Gradients plus internal component structure | Internal group, vacuum, selection rules and observable component meaning | Worth testing if one scalar lacks required independent channels |
| Mixed fields | Flexible but can cover otherwise incompatible channels | Depends on included sectors | More fields, mixing, constraints and independent parameters | Do not add before a demonstrated requirement |

This is a qualitative research ranking by explanatory cost for the stated broad target families. It is not a ranking of physical truth or magical power.

## 12. Minimum tests before a candidate can be accepted

Any candidate basis, including the scalar baseline, must pass:

1. **Invariant construction:** every interaction term is permitted by the selected spacetime and internal symmetries.
2. **Field-equation reciprocity:** derive both mana and target equations from the same complete model or justify any open-system approximation.
3. **Causality:** verify that the complete coupled equations have acceptable characteristics and respect the intended speed bound.
4. **Stability:** test the vacuum, perturbations and interaction-induced response for runaway or unbounded behaviour.
5. **Conservation:** derive the total energy and momentum ledger, including interaction, medium and boundary contributions.
6. **Target selectivity:** demonstrate how the model distinguishes the intended target observable from unrelated matter.
7. **Response bounds:** specify saturation, thresholds, finite bandwidth, range, and failure modes as appropriate.
8. **Resource accounting:** identify the energy source, storage and sinks for each effect.
9. **Operator independence:** remove redundancies and identify which coefficients represent genuinely distinct physical channels.
10. **Numerical purpose:** define one specific test question and acceptance criteria before simulation.

No candidate has passed this full set. The present report identifies the tests; it does not claim to have performed them.

## 13. Consequences for the six interaction families

### Mechanical
A scalar baseline can be tested using a mechanical scalar observable and derivative coupling to a current. A vector baseline gives a direct current coupling. Neither removes the need for the full mana–matter momentum ledger or proves propulsion.

### Thermal
The existing thermal work remains authoritative for its completed scope. The present comparison only identifies how thermal observables could enter a wider operator basis. No new thermal equation is proposed.

### Electromagnetic
A scalar mana variable can be paired with gauge-invariant electromagnetic scalars. A vector mana variable might couple to electric current under the appropriate conditions. Neither possibility makes mana itself electromagnetic or a gauge field.

### Chemical
Scalar state-dependent couplings are a natural effective starting point. A rate or barrier modification must still respect energy accounting, reaction thermodynamics and the relevant reservoirs.

### Biological
A scalar effective response may be sufficient to describe some coarse-grained biological effects, but this does not imply universal access to every biological state. Biological selectivity, scale, safety and the caster/target distinction remain essential.

### Informational
Scalar or vector interactions can be tested against physical detector and signal variables. Neither makes information itself a substance, nor does either establish Witness's scope or Logos's knowledge.

## 14. Gate status

| Gate | WP-B4.10 contribution | Status |
|---|---|---|
| G1 — Field ontology | Conditional representation comparison; no owner selection | OPEN |
| G2 — Symmetry/vacuum | Shows why multiplet and vacuum choices affect the basis | OPEN |
| G3 — Spacetime symmetry | Uses conditional Lorentz-covariant examples; no spacetime symmetry selected | OPEN |
| G4 — Speed-bound interpretation | Identifies need to test coupled characteristics; does not define the bound | OPEN |
| G5 — Constitutive law | No free-field dynamics selected | OPEN |
| G6 — Matter coupling | Candidate operator patterns compared, but no actual coupling selected | PARTIALLY INFORMED; OPEN |
| G7 — Momentum partition | Conservation requirements retained; no numerical allocation | PARTIALLY INFORMED; OPEN |
| G8 — Units/normalisation | Coefficients remain symbolic; no dimensions assigned | OPEN |
| G9 — Numerical purpose | Test requirements listed; no simulation objective approved | OPEN |

No gate is closed by this report.

## 15. Recommended next stage — WP-B4.11

The next stage should be **Scalar-Baseline Sufficiency and Failure-Mode Audit**.

It should test the scalar baseline more rigorously before adding complexity:
1. formulate the minimum generic scalar field plus target interaction architecture without choosing numerical constants;
2. determine which target observables can be represented as scalars and which require material-frame structures;
3. examine derivative couplings and whether they provide directionality/current sensitivity without introducing an independent vector field;
4. identify whether a single scalar variable can support independent target selectivity or whether additional components/symmetries are required;
5. check whether the candidate interaction families can coexist without violating stability, causality, reciprocity or conservation;
6. identify explicit failure conditions that would justify upgrading to a vector or scalar multiplet;
7. retain tensor and spinor alternatives as conditional branches, not discarded canon;
8. keep the completed thermal work separate and preserve the numerical-simulation gate.

This is the most efficient next step because it tests the simplest plausible architecture against the actual requirements before increasing the number of fields or free parameters.

## 16. Canon and simulation boundary

**No canon changes are made.** Scalar mana is identified as the best minimal-complexity baseline to test next, not as the selected mana ontology. Vector, tensor, spinor, multiplet and mixed alternatives remain open.

**No numerical mana simulation is authorised.** The actual field ontology, symmetry, constitutive law, couplings, units and numerical test purpose remain unresolved.

## 17. Method references

These sources support general field-theory and effective-operator methods. They do not provide evidence for mana or any fictional interaction.

- David Tong, *Quantum Field Theory*, University of Cambridge: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- ETH Zürich, Niklas Beisert, *Quantum Field Theory I*, Chapter 7, interactions and field representations: https://people.phys.ethz.ch/~nbeisert/lectures/QFT1-25HS-Notes.pdf
- Juan Rojo, *Effective Field Theory: Lecture Notes* (29 May 2024), discussion of spin and internal symmetries and operator-basis construction: https://juanrojo.com/wp-content/uploads/2024/05/effective_field_theory__amsterdam_physics_msc_.pdf
- *Standard Model Effective Field Theory for the Higgs Sector*, University of Heidelberg, discussion of invariant operator construction and basis assumptions: https://www.thphys.uni-heidelberg.de/~gk_ppbsm/lib/exe/fetch.php?media=students%3Alectures%3Ahiggsphysics.pdf
- Hao-Lin Li et al., “Operators for generic effective field theory at any dimension: on-shell amplitude basis construction”, *Journal of High Energy Physics* (2022): https://link.springer.com/article/10.1007/JHEP04%282022%29140
- University of Łódź, Stanisław Mrówczyński, *Lecture I — Introduction to Standard Model*, gauge symmetry and electromagnetic field-strength construction: https://www.ujk.edu.pl/strony/Stanislaw.Mrowczynski/wyklady/SM-1.pdf
