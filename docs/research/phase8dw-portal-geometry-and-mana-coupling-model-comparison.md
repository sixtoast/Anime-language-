# Phase 8DW — portal geometry and mana–spacetime coupling model comparison

**Status:** Source-grounded physics comparison and provisional fictional-mechanism model; no new law is approved  
**Date:** 2026-12-25 · **Finding:** P8DW-PORTAL-GEOMETRY-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; specification fixtures below are blocked  
**Depends on:** Phase 8DT capability boundary; Phase 8DV PACT architecture; Magic System v3.0 §§1–10, 14–15, 20–23; Incantations v1.8–v1.9

## 1. Question and recommendation

Phase 8DV defined a repeatable paired-endpoint operation. This phase asks what physical geometry could support that operation and what new mana interaction would be needed.

**Recommendation:** use a finite-throat, traversable Lorentzian wormhole as the first mathematical benchmark for PACT, with two mouths located in the same world. Treat mana as a candidate physical field whose controlled stress and coupling could support or stabilise the throat. Do not assume that the mana field already couples to spacetime; that is the central new mechanism hypothesis to investigate.

This is a deliberate choice of a well-defined mathematical problem, not a claim that real-world wormholes are known to exist or can be engineered. The benchmark is useful because general relativity gives us explicit geometry, throat, horizon, tidal-force, traversal and stress-energy questions. We can therefore derive tests instead of relying on phrases such as "fold space".

A compact, brief-lived throat can produce the narrative effect of teleportation: the target enters a small source aperture and exits a distant destination aperture. The target remains one continuous entity. The connection may be opened only long enough for a complete transfer and then closed.

## 2. What established physics says — and does not say

### 2.1 Traversable wormhole benchmark

Morris and Thorne constructed a class of exact general-relativistic solutions intended to describe traversable wormholes. Their conditions include a throat without an event horizon, finite tidal forces for a traveller, a finite traversal time, and a physically specified stress-energy source. Their analysis also shows that the required throat support is highly restrictive: in the standard general-relativistic treatment, the material must provide extreme radial tension, with energy-condition violations. No known ordinary material has the required properties. [1]

A common static, spherically symmetric benchmark metric is:

    ds² = -e^(2Φ(r)) c²dt²
          + [1 - b(r)/r]⁻¹ dr²
          + r²(dθ² + sin²θ dφ²)

where:
- Φ(r) is the redshift function;
- b(r) is the shape function;
- r₀ is the throat radius.

For this benchmark, the core geometric conditions include:
- a throat at r = r₀ where b(r₀) = r₀;
- a flaring-out condition at the throat, commonly expressed as b′(r₀) < 1;
- no event horizon along the traversable route, requiring the redshift function to remain finite;
- a well-behaved exterior that approaches the chosen background geometry;
- finite traveller tidal forces and finite proper traversal time.

These are not a complete solution for PACT. They are the minimum geometric checks for a Morris–Thorne-style candidate. A final model must also specify how the mouths are embedded in the surrounding world, their motion, the throat's dynamical formation and closure, perturbation response, and the full stress-energy tensor.

### 2.2 The energy-condition obstacle

In standard general relativity, a traversable wormhole throat requires violation of the null energy condition (NEC) in the relevant stress-energy description. This is more precise than casually saying "the portal needs negative energy": the condition concerns the stress-energy projected along null directions, and the required stress may involve anisotropic pressure/tension. It does not mean the entire system can create free net energy.

Ford and Roman's quantum-inequality analysis places severe restrictions on the magnitude and duration of negative energy densities in the quantum-field models they studied. Their results make macroscopic traversable wormholes highly constrained in those models. They do not establish a universal theorem that every conceivable new field theory or fictional mana coupling is impossible. [2]

The project implication is important:

**PACT cannot be made physically complete by simply writing "mana holds the portal open".** The model must say what stress-energy mana contributes, how it is generated, how long it can be sustained, how it couples to ordinary matter, and how the complete energy-momentum account balances.

### 2.3 Causality is a real design constraint

Morris, Thorne and Yurtsever showed that a traversable wormhole can, under certain mouth-motion/time-offset conditions, be converted into a time machine with possible closed timelike curves. [3]

Therefore PACT's first profile must keep the endpoint pair in a synchronised, causally safe configuration. Relative motion, gravitational time dilation and endpoint time offsets cannot be ignored. This is not merely a safety preference; it is part of the spacetime mechanism's definition.

## 3. Geometry candidates

### Candidate A — smooth traversable throat

**Description:** a continuous spacetime geometry joins two mouth regions through a finite throat. The mouths are the paired PACT endpoints.

**Strengths**
- Provides a continuous physical path for the target.
- Gives a clear geometric interpretation of identity continuity.
- Supports short-lived apertures without a permanent visible doorway.
- Has a well-developed mathematical benchmark and explicit traversability conditions.
- Naturally distinguishes endpoint location from the path through the throat.

**Difficulties**
- Standard GR requires an unusual stress-energy source at the throat.
- A complete dynamical solution is needed for opening, holding, transit and closure.
- Stability against incoming matter, radiation and perturbations must be demonstrated.
- Mouth motion and time offsets create causality risks.
- The energy and control demands may be very large.

**Assessment:** preferred first geometry because it is explicit and testable. It is not established as physically constructible.

### Candidate B — thin-shell or membrane-supported throat

**Description:** the transition between exterior space and the throat is concentrated in a thin boundary layer or shell. The shell carries the surface stress needed to match the exterior and interior geometries.

**Strengths**
- Gives a compact engineering abstraction for an aperture boundary.
- Makes the location of the coupling layer and its stress account explicit.
- May be useful for modelling a short-lived portal membrane.

**Difficulties**
- An ideal zero-thickness shell is a mathematical idealisation, not a literal material.
- The shell still needs a surface stress-energy tensor and junction conditions.
- Stability, finite thickness, edge effects and interaction with matter must be modelled.
- It does not remove the energy-condition problem merely by concentrating the support into a thin layer.

**Assessment:** useful as a later reduced model for aperture engineering, but not a shortcut around the throat-support problem.

### Candidate C — direct point relocation without a traversable throat

**Description:** a target is transferred between regions without a continuous geometric throat.

**Strengths**
- Could create the most visually direct teleportation effect.
- Does not require the target to cross a visibly open aperture.

**Difficulties**
- Must still define a causal physical pathway.
- Must explain how matter and internal information move between locations.
- Must preserve identity and continuity without silently copying and reconstructing the target.
- Must account for momentum, energy, frames, endpoint occupancy and finite propagation.
- If it is only a hidden throat under another name, it has not actually avoided Candidate A's geometry problem.

**Assessment:** keep as a separate future hypothesis, but do not use it as the first PACT model. It currently has fewer concrete equations and a harder continuity burden.

### Decision

Candidate A is the primary mathematical model. Candidate B is a possible engineering refinement once Candidate A's throat solution exists. Candidate C remains an alternative research branch, not a rejected possibility.

## 4. Candidate mana–geometry coupling

### 4.1 Why a new coupling law is needed

Magic System v3.0 already treats mana as a physical field with energy density, coherence, phase, propagation and interaction susceptibility. It also distinguishes mana from energy, force and effect. Its listed interaction pathways include mechanical, thermal, electromagnetic, chemical, biological and informational coupling.

It does **not** yet define a spacetime/metric coupling law. It does not give mana a stress-energy tensor, a constitutive relation for radial tension, or an equation that changes spacetime geometry.

PACT therefore requires a new mechanism hypothesis. It cannot be smuggled in as a consequence of spatial vocabulary, a frame transformation, a BRAN/Foot gloss or a portal permission.

### 4.2 Minimal research-level field structure

A candidate extension of general relativity can be written schematically as:

    G_μν = (8πG/c⁴) T_eff_μν

    T_eff_μν =
        T_matter_μν
      + T_mana_μν
      + T_interaction_μν

This is a research ansatz, not canon. The terms mean:
- T_matter: ordinary matter and radiation;
- T_mana: stress-energy carried by the mana field;
- T_interaction: exchange and coupling contributions arising from the interaction between mana, matter and geometry.

The terms cannot be assigned arbitrary values merely to force a portal solution. They must be derived from a specified field model, ideally from a declared total action such as:

    S_total = S_gravity[g]
            + S_mana[Ψ_M, g]
            + S_matter[ψ, g]
            + S_interaction[Ψ_M, ψ, g]

The action is a proposed modelling framework, not an approved Arcana law. Its variation would need to produce:
1. a mana-field equation;
2. a geometry/gravity equation;
3. a matter response equation;
4. a stress-energy exchange rule;
5. a conservation identity for the combined system.

The total stress-energy must satisfy the appropriate covariant conservation relation under the selected theory. If mana transfers energy or momentum into the geometry or target, the source account must show the corresponding change in the mana field, matter, anchors or environment.

### 4.3 Required throat-support behaviour

For a standard GR traversable-throat benchmark, the effective stress-energy must supply the radial tension/pressure structure needed to maintain the flaring-out throat and the associated NEC violation.

The key research question is therefore not "can mana make a portal?" but:

**Can a physically allowed mana-field configuration produce the required effective anisotropic stress at a finite throat, maintain it for a controlled interval, and remain stable while matter and radiation pass through?**

A valid model must calculate the stress-energy from the field configuration. It must not insert "negative energy" as an unexplained parameter or let the caster choose an arbitrary tensor.

### 4.4 Candidate control architecture

The mana field would have three distinct jobs in the proposed design:
- **Geometry support:** contribute the field configuration that sustains the throat.
- **Boundary control:** define the aperture, maintain the mouth surfaces and prevent uncontrolled growth.
- **Stability control:** monitor disturbances and correct deviations within a bounded response time.

These are different control requirements. More mana does not automatically solve all three. The existing magic-system constraints on energy, power, information, bandwidth, coupling, coherence, stability and neural tolerance remain applicable.

The mana field does not "understand" the destination. The caster or control system must encode endpoint identity, geometry, timing and transfer conditions into a physical control pattern.

## 5. Opening and closing the connection

A dynamic PACT solution must describe the entire lifecycle, not only a static throat.

### 5.1 Formation

The first model should assume that both mouths are already established and locally calibrated. Formation then means changing the field configuration from a stable standby state to a traversable throat.

A formation solution must specify:
- initial field and geometry state;
- the finite time needed to form the throat;
- the energy and mana source during formation;
- the transient stress-energy profile;
- whether curvature or radiation escapes the endpoint region;
- how the two mouths become causally connected;
- the condition that confirms a traversable, horizon-free connection.

The first prototype should not create a remote mouth from nothing at the moment of use. Endpoint creation and throat activation are separate operations.

### 5.2 Holding

During transit, the throat must remain within a stability envelope. The model must tolerate:
- the target's mass-energy and momentum;
- pressure and stress on the throat;
- radiation and fields carried with the target;
- disturbances from the surrounding environment;
- control noise and finite feedback latency.

The stability analysis must include perturbations, not just a mathematically exact unperturbed solution.

### 5.3 Closure

The throat must not collapse through a target. Closure is permitted only after the complete target and declared carried load clear the throat and the executor verifies transit completion.

A safe closure model must specify where the stored field energy goes, how the stress-energy relaxes, what residual curvature remains, and how the endpoint pair returns to standby. If closure cannot be guaranteed, the mechanism must not accept a transfer whose target could become trapped in the throat.

## 6. Causality and endpoint timing contract

The first profile should be **same-world, same-time-slice, stationary-mouth transport**.

It should require:
- both mouths are calibrated to a shared external time reference;
- no deliberate relative acceleration or large gravitational time offset;
- a declared maximum endpoint relative velocity;
- a maximum allowed clock offset and uncertainty;
- no closed timelike curve in the supported operating domain;
- a causal audit before every activation;
- invalidation and recalibration if either mouth's worldline leaves the supported envelope.

The exact numerical limits are not set because the geometry and field equations have not been solved.

A future faster or cross-world profile must be separately derived. It cannot inherit the first profile's causal guarantees by name alone.

## 7. What makes it repeatable rather than lucky

The PACT operation should be deterministic within a declared operating envelope.

For a fixed endpoint pair, target envelope and environmental state, the mechanism should produce a consistent transfer result within declared tolerances. Variation in the field or environment is measured as an input condition, not dismissed as luck.

Repeatability therefore requires:
- a stable endpoint pair with reproducible calibration;
- a reproducible field preparation procedure;
- a measurable throat geometry and stress-energy state;
- preflight thresholds for occupancy, frame, target and resources;
- bounded activation and transit timing;
- a control system with sufficient bandwidth and stability margin;
- independent source/destination measurement;
- a resource and conservation ledger for each trial;
- defined reset and recalibration criteria.

The first successful demonstration is only a feasibility result. Repeatability requires multiple trials, independent operators and controlled perturbations. The ability becomes teachable once the preparation and control sequence is understood and its limits are measurable.

## 8. First research/prototype sequence

1. **Static geometry solution:** select a simple smooth throat geometry and derive its required effective stress-energy tensor.
2. **Mana-field constitutive model:** propose the smallest mana-field action/coupling capable of generating the required stress-energy. Do not assign a free conversion factor.
3. **Static existence test:** determine whether the combined field equations admit a finite, horizon-free throat with bounded curvature and the required boundary behaviour.
4. **Dynamic formation test:** calculate the transition from standby endpoints to open throat.
5. **Stability test:** perturb the throat with small field, matter and radiation disturbances; calculate whether it returns to the operating envelope or collapses.
6. **Test-body transit:** simulate a small inert body and verify continuous worldline, finite tidal forces, finite transit time and no horizon crossing.
7. **Conservation test:** reconcile total energy and momentum across the mana field, target, anchors and environment.
8. **Causality test:** vary endpoint motion and time offsets; reject configurations that admit closed causal loops.
9. **Closure and reset test:** verify safe closure after the target fully clears and repeatable return to standby.
10. **Replication:** run repeated trials across the declared operating envelope before increasing aperture, target mass or range.

Do not begin with a human-sized target or a long-distance/cross-world aperture. First prove the smallest inert-body case.

## 9. Explicit non-claims

This phase does not establish:
- that traversable wormholes exist in nature;
- that standard GR permits an ordinary-matter-supported macroscopic throat;
- that the mana field already couples to spacetime;
- that a mana stress-energy tensor has been defined;
- that the field can violate the required energy conditions;
- that a throat can be opened, held or closed;
- a numeric mana or energy cost;
- a maximum range, aperture, mass, transit time or throughput;
- a stable or safe human transit;
- a spell, spoken form, Foot, Construction signature or runtime implementation.

It does establish a concrete mathematical benchmark and the precise new fictional mechanism that must be developed to make PACT more than a verbal portal concept.

## 10. Blocked acceptance fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| P8DW-001 | A portal proposal has no declared geometry | Block mechanism specification |
| P8DW-002 | A traversable throat has no finite throat radius | Reject incomplete geometry |
| P8DW-003 | The throat lacks a flaring-out condition under the chosen benchmark | Reject traversable-throat claim |
| P8DW-004 | A horizon blocks two-way traversal | Reject traversability |
| P8DW-005 | Tidal forces are not bounded for the target envelope | Block living-target readiness |
| P8DW-006 | Traversal time is undefined or divergent | Reject operational contract |
| P8DW-007 | Required stress-energy is assigned by fiat | Reject unsupported field model |
| P8DW-008 | Mana is given a stress-energy tensor without a field equation/action | Mark coupling law unresolved |
| P8DW-009 | Matter, mana and interaction stress-energy are not jointly conserved | Reject physical completeness |
| P8DW-010 | NEC requirement is ignored under the standard GR benchmark | Reject benchmark consistency |
| P8DW-011 | Quantum-field constraints are ignored when a quantum source is claimed | Reject incomplete support argument |
| P8DW-012 | Thin-shell idealisation is treated as a free physical material | Reject unsupported shell model |
| P8DW-013 | Endpoint motion/time offset can create a closed timelike curve | Block activation |
| P8DW-014 | Formation assumes instantaneous remote information propagation | Reject finite-propagation violation |
| P8DW-015 | Throat is stable only in an exactly unperturbed solution | Reject robustness claim |
| P8DW-016 | Closure begins while target intersects the throat | Reject unsafe closure |
| P8DW-017 | Field energy disappears during closure without an account | Reject conservation |
| P8DW-018 | One successful transit is declared a repeatable ability | Require replication evidence |

## 11. Sources and project traceability

### External physics references

1. M. S. Morris and K. S. Thorne, “Wormholes in spacetime and their use for interstellar travel,” *American Journal of Physics* 56 (1988), 395–412. DOI: 10.1119/1.15620. https://epizodyspace.ru/bibl/inostr-yazyki/ajph/1988/morris_thorne.pdf
2. L. H. Ford and T. A. Roman, “Quantum Field Theory Constrains Traversable Wormhole Geometries,” arXiv:gr-qc/9510071 (1995). https://arxiv.org/abs/gr-qc/9510071
3. M. S. Morris, K. S. Thorne and U. Yurtsever, “Wormholes, Time Machines, and the Weak Energy Condition,” *Physical Review Letters* 61 (1988), 1446–1449. DOI: 10.1103/PhysRevLett.61.1446. https://materias.df.uba.ar/rga2019c2/files/2019/11/MTY.pdf

These papers provide mathematical and theoretical constraints, not experimental evidence that traversable wormholes exist.

### Project sources

- `docs/canon/magic-system-v3.0.md`: mana ontology, finite propagation, conservation, mechanism completeness, teleportation obligations and portal permission.
- `docs/canon/arcane-incantations-v1.8-spatial-frames-and-region-semantics.md`: frame, geometry, validity, uncertainty, movement and transformation boundaries.
- `docs/canon/arcane-incantations-v1.9-resource-accounting-and-conservation-contracts.md`: resource source, transfer, transformation, conservation and reconciliation.
- `docs/research/phase8dt-teleportation-and-temporal-manipulation-feasibility-boundary.md`: original capability boundary.
- `docs/research/phase8dv-repeatable-paired-endpoint-teleportation-architecture.md`: repeatable PACT operating architecture.

## 12. Decision record

**Primary geometry:** smooth, finite-throat traversable Lorentzian wormhole benchmark, with both mouths in the same world for the first profile.

**Primary new fictional mechanism hypothesis:** a controlled mana-field configuration contributes an effective stress-energy/coupling capable of supporting and stabilising the throat.

**Reason for selection:** it gives PACT a continuous transfer path, preserves identity more naturally than copy/reconstruction, and supplies explicit equations and physical tests.

**Main unresolved barrier:** no mana–spacetime coupling law or field equation currently exists in canon or the recovered implementation.

**Next gate:** derive a minimal candidate mana-field action/constitutive model and solve the static throat equations before attempting a dynamic portal or a spoken Arcana form.

**Canon effect:** NONE. Existing locked decisions remain unchanged. No new spell or physical law is approved by this phase.
