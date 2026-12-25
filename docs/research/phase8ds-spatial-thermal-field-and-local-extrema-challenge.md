# Phase 8DS — spatial thermal field and local-extrema challenge

**Status:** Provisional engineering research model; not canon and not a validated apparatus  
**Date:** 2026-12-25 · **Finding:** P8DS-SPATIAL-THERMAL-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; cases below are blocked specifications  
**Depends on:** Magic System v3.0 §§4–5, 8–10, 14–15, 20–23; Incantations v1.3, v1.6–v1.9; Incantations v1.8; Phases 8DM–8DR

## 1. Purpose

Phase 8DR produced a promising two-lumped-node screening result for the provisional 6061-T6 plate, finite water reservoir and 10 W / 60 s uniform heating profile. That model does not establish the inherited FREM predicate, which is local over the entire target volume and continuous over the full interval.

This phase defines the next model needed to close that gap: a spatial temperature field with a localised heat challenge, explicit boundary conditions, energy reconciliation and a model-to-measurement validation plan.

It does not alter KREN or FREM, select a magical mechanism, assign Construction syntax, or claim that a physical experiment has occurred.

## 2. Inherited benchmark and contract — unchanged

The following values and decisions are carried forward from Phases 8DQ–8DR:

- Target: provisional 6061-T6 aluminium plate, 50 × 50 × 6 mm.
- Target volume: 1.50 × 10⁻⁵ m³; exposed area: 6.20 × 10⁻³ m².
- Nominal target density carried from the NASA-hosted preliminary sheet record: 2710 kg/m³.
- Competing preliminary property sets remain separate:
  - Set A: k = 152 W/(m·K), cp = 879 J/(kg·K).
  - Set B: k = 155.3 W/(m·K), cp = 953.9 J/(kg·K), with the NIST curve-fit data ending at 300 K.
- The property disagreement is not averaged. These are screening inputs, not certified properties over 299–305 K.
- Reservoir: 1.000 kg liquid water, initially 300 K, finite heat capacity.
- Provisional target-to-reservoir system conductance benchmark: G = 2.50 W/K, equivalent to h_eff = G/A ≈ 403 W/(m²·K) only if distributed uniformly over the stated exposed area.
- KREN: every point in Ω(target) must be within 299–301 K inclusive at the accepted verification instant.
- FREM: every point in Ω(target) must remain strictly below 305 K throughout [t0, t0 + 60 s].
- t0 remains the fresh, valid TRUE KREN postcondition and accepted FREM hand-off event.
- The 10 W × 60 s challenge supplies 600 J externally. It is not energy created by magic.

These are one research fixture's provisional values, not universal magical thresholds or laws.

## 3. Why the two-node result is insufficient

A lumped target temperature assumes the body is sufficiently close to spatially uniform for the specific geometry, material, heating pattern and boundary conditions. The low Biot-number screen in Phase 8DR supported a baseline approximation for a uniform boundary profile. It does not establish uniformity under a small localised heater patch or nonuniform magical coupling.

The FREM condition is not an average-temperature condition. It is:

    for every x in Ω(target), for every t in [t0, t0 + 60 s]:
      T(x,t) < 305 K

A local hot spot may exceed the limit while the volume average remains safe. The maximum may also occur between sensor locations or between sample times. A single node, centre sensor, surface average or simulation-cell maximum without numerical-error control is insufficient evidence.

## 4. Spatial model

Use a three-dimensional transient conduction model on the actual solid domain Ω:

    ρ(T) cp(T) ∂T(x,t)/∂t = ∇ · [k(T) ∇T(x,t)]

For an isotropic homogeneous first-pass material, k is a scalar. If the selected product form, microstructure, joints or specimen construction require anisotropic or piecewise properties, replace k with the appropriate tensor/region model and document its source. Do not retain the homogeneous assumption merely for convenience.

### 4.1 Initial condition

Supply a spatial initial field T(x,t0), not merely one scalar temperature. The field must be supported by a declared initialisation protocol and uncertainty model. For the inherited KREN completion predicate, evidence must establish 299–301 K inclusive throughout Ω at the accepted hand-off instant.

The 295 K initial value in Phase 8DR was a KREN screening initial condition. It is not the FREM initial condition and does not replace the KREN acceptance rule.

### 4.2 Boundary condition

For each exposed boundary point, represent heat exchange with the finite reservoir using a local transfer coefficient h(x,t):

    -k ∇T · n = h(x,t) [Ts(x,t) − Tr(t)] − qd''(x,t)

Here n is the outward surface normal, Ts is local surface temperature, Tr is reservoir temperature, and qd'' is externally applied inward heat flux. Positive qd'' adds energy to the solid. The sign convention makes positive h(Ts−Tr) heat leaving the target and entering the reservoir.

The system-level conductance is the surface integral of h over the participating boundary. It equals 2.50 W/K only if the selected boundary distribution integrates to that value. A uniform h_eff = G/A is a benchmark idealisation, not proof that a real immersed plate has uniform transfer.

Any insulated, mounted, shielded or otherwise distinct boundary patch needs its own boundary condition. Contact resistance, support conduction, radiation and environmental exchanges must either be modelled or justified negligible within the required uncertainty.

### 4.3 Finite reservoir balance

Retain the reservoir as a dynamic finite body:

    Cr dTr/dt = ∫Γ h(x,t) [Ts(x,t) − Tr(t)] dA
                + declared plant inputs/outputs

The sign and terms must be reconciled against the target boundary flux and the larger apparatus boundary. Do not hold Tr fixed at 300 K. Do not omit the reservoir's warming, plant capacity, heater supply, cooling work or other external exchanges.

### 4.4 Candidate coupling is not assigned

A later mechanism may propose a mana-dependent h(x,t), but no such term is approved here. It would need a physical interaction law, participating field/material/reservoir, spatial and temporal limits, source/sink accounting, energy-transfer direction, losses, control latency, stability and evidence. A field-dependent conductance is a research hypothesis, not a fact inferred from the word coupling.

Do not treat mana quantity as joules or use H-series ha as a thermal transfer coefficient. No Arcana Foot, H-series role, operation signature or spoken form is assigned.

## 5. Localised FREM challenge profile

Retain the Phase 8DR uniform-heating profile as the lumped baseline. Add a separate, more demanding spatial challenge:

- same provisional plate: 50 × 50 × 6 mm;
- same finite 1.000 kg water reservoir and declared initial state;
- same total external heater power: 10.0 W;
- same duration: 60.0 s;
- total external energy: 600 J;
- apply the heat on a centred 10 × 10 mm square patch on one 50 × 50 mm face;
- idealised patch flux while active: 100,000 W/m²;
- heater power and total delivered energy must be measured, with calibration and uncertainty;
- heater contact/interface resistance and patch-edge spreading must be included or bounded.

This is an intentionally selected challenge geometry, not an inherited canon value or an asserted magical capability. It is not interchangeable with the uniform 10 W profile: both have the same total energy, but different spatial distributions and therefore potentially different local maxima.

Do not claim the localised case passes based on the Phase 8DR lumped result. It must be solved as a spatial problem. If a physical heater cannot provide sufficiently uniform flux over the patch, model its measured spatial profile instead of retaining the ideal square-patch assumption.

## 6. Spatial scales and what can be inferred

Using the provisional diffusivity range from Phase 8DR (approximately 60–64 mm²/s), characteristic diffusion lengths are:

    sqrt(αt) at 60 s ≈ 1.90–1.96 mm
    L²/α for 6 mm through-thickness scale ≈ 0.56–0.60 s
    L²/α for 25 mm half-width scale ≈ 9.8–10.4 s

These are characteristic scales, not exact equilibration times or a solution for the heater profile. They show why a localised challenge requires spatial treatment: heat spreads through the thin dimension much faster than the plate's half-width, while the finite reservoir and boundary exchange continuously remove energy. The peak location and value depend on the complete boundary and source model.

The diffusivity itself inherits material-data uncertainty and the NIST 300 K upper data limit. These scales must be recalculated using validated properties for the actual specimen.

## 7. Numerical solution and credibility requirements

Use a conservative finite-volume or equivalently validated finite-element discretisation. The solver record must specify:
- geometry and mesh generation provenance;
- material property curves and valid temperature ranges;
- spatial discretisation and time integrator;
- heater patch representation and boundary-condition implementation;
- reservoir coupling and energy exchange implementation;
- nonlinear/linear solver tolerances;
- time-step and mesh refinement studies;
- numerical conservation residual;
- uncertainty and sensitivity propagation;
- software/version/configuration and reproducibility record.

A mesh must resolve the 10 mm heater patch and its edges. Demonstrate convergence of the maximum local temperature, not merely average temperature or total energy. Refine the mesh and time step until changes in the predicted maximum are below a predeclared numerical tolerance that is small relative to the remaining safety margin. No tolerance value is invented here.

The solver's numerical maximum is not automatically the true physical maximum. Model discrepancy, material-property uncertainty, heater nonuniformity, boundary uncertainty, sensor uncertainty and spatial reconstruction error must be carried into a conservative upper bound.

## 8. Measurement and THROUGHOUT evidence

The evidence plan must address the entire volume Ω and the entire FREM interval:

1. Establish calibrated sensor response, range, spatial position, contact/attachment disturbance, latency and uncertainty.
2. Instrument the heater patch, opposite face, edges, interior-relevant locations and predicted hot-spot regions. Exact sensor count and positions must follow the model sensitivity study and physical test design, not an arbitrary number.
3. Use an independent spatial measurement method where suitable, with emissivity, surface access and calibration limitations declared.
4. Validate the spatial model against a physical specimen under a controlled non-magical heat input before using it to infer magical behaviour.
5. Establish a defensible upper bound for unmeasured interior and boundary regions. Interpolation without a validated gradient/regularity bound is not proof.
6. Bound acquisition interval and sensor response so that a peak between samples cannot be silently missed.
7. Include control and actuation latency if active feedback is later tested.
8. Preserve UNKNOWN when spatial or temporal coverage cannot establish the universal predicate.

A finite set of sensors does not by itself prove a continuum-wide maximum. A numerical model cannot upgrade itself to empirical evidence. A physical test result cannot be promoted beyond the conditions and uncertainty it actually covers.

## 9. Separate test matrix

Run distinct cases; do not combine their outcomes.

| Case | Input profile | Purpose |
|---|---|---|
| SP-BASE | 10 W uniformly distributed for 60 s | Reproduce Phase 8DR lumped benchmark and validate baseline spatial solution |
| SP-PATCH | 10 W on centred 10 × 10 mm patch for 60 s | Expose local peak and lateral gradient |
| SP-PATCH-OFF | Same patch, heater off after 60 s | Characterise post-disturbance redistribution; not part of the original FREM success interval unless explicitly included |
| SP-EDGE | Patch moved to a declared edge/corner position | Check boundary sensitivity; separate challenge profile |
| SP-BOUNDARY | Perturb h(x,t), reservoir initial state and plant capacity within declared uncertainty | Sensitivity and robustness analysis |
| SP-COUPLING | Compare measured no-magic transfer with any later supported mana-modulated transfer | Test coupling hypothesis only after a physical interaction model exists |

SP-PATCH-OFF must not be interpreted as restoration or reversal. The plate may continue redistributing energy after the external heater stops.

## 10. Pass, fail and unknown

For the inherited FREM requirement:
- PASS only if a validated physical/evidence method establishes a conservative upper bound strictly below 305 K at every location and every time in [t0, t0 + 60 s].
- FAIL if valid evidence establishes that any local temperature reaches or exceeds 305 K during the interval.
- UNKNOWN if coverage, model validity, uncertainty, spatial reconstruction or temporal sampling cannot establish either outcome.
- INVALID/ERROR where types, units, geometry, frame, sensor provenance or solver/evidence processing violate the applicable contract.

The model's predicted maximum is a forecast. The measured maximum is an observation with uncertainty. The conservative bound used for the predicate must account for both appropriately without double-counting uncertainty.

The FREM interval still begins at the accepted KREN/FREM hand-off t0. A simulation's start time, heater activation time or first sensor sample cannot replace t0. The 60-second interval is unchanged.

## 11. Consequences for the candidate mechanism

The spatial model may reveal that a single global conductance value is insufficient. A successful mechanism may need spatially distributed coupling, adaptive redistribution, multiple interaction zones or a different physically valid arrangement. These are possible design branches, not selected solutions.

If the candidate uses active feedback, it must define:
- what field is sensed and with what spatial/temporal coverage;
- what controller state and model are used;
- how actuation changes h(x,t) or another physical transfer pathway;
- control update rate and latency;
- maximum available transfer rate/power;
- stability and saturation behaviour;
- energy and mana resource accounts under v1.9;
- safe failure behaviour when measurements are stale, invalid or incomplete.

A controller cannot correct a region it cannot sense or influence. A global pass in the two-node model does not prove local actuation authority.

## 12. Blocked acceptance/rejection fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| TREF-SPAT-001 | Spatial model replaced by one target node | Reject local-extrema proof |
| TREF-SPAT-002 | Initial condition is only a scalar average | UNDERSPECIFIED |
| TREF-SPAT-003 | Boundary flux sign convention is inconsistent | INVALID energy transfer |
| TREF-SPAT-004 | Reservoir held fixed despite finite capacity | Reject finite-boundary model |
| TREF-SPAT-005 | 10 W local patch is evaluated using lumped model alone | OUT-OF-DOMAIN |
| TREF-SPAT-006 | Heater patch geometry/profile is missing | UNDERSPECIFIED |
| TREF-SPAT-007 | Heater power or energy lacks calibrated evidence | UNKNOWN energy input |
| TREF-SPAT-008 | Mesh does not resolve patch and local gradients | Reject numerical credibility |
| TREF-SPAT-009 | Only average temperature is mesh-converged | Reject maximum-temperature convergence |
| TREF-SPAT-010 | Numerical maximum has no discretisation/error bound | UNKNOWN |
| TREF-SPAT-011 | Sensor interpolation has no validated gradient bound | UNKNOWN |
| TREF-SPAT-012 | Sampling permits an unobserved between-sample peak | UNKNOWN |
| TREF-SPAT-013 | Model prediction is labelled as physical measurement | Reject evidence-level promotion |
| TREF-SPAT-014 | Mana quantity is treated as joules or h | Reject category/dimension conflation |
| TREF-SPAT-015 | Mana-modulated h is asserted without interaction law and accounts | Mechanism unresolved |
| TREF-SPAT-016 | FREM start or strict local <305 K predicate is changed | Reject inherited-contract drift |

## 13. Decision record and next phase

**Provisional decisions:**
- Preserve the 8DR plate, water reservoir, 2.50 W/K benchmark and uniform-heating baseline.
- Add a separate centred 10 × 10 mm, 10 W, 60 s localised heating challenge.
- Require a three-dimensional transient field model and finite-reservoir coupling.
- Require mesh/time-step convergence of the maximum local temperature.
- Keep model prediction, measured evidence and conservative THROUGHOUT proof distinct.
- Keep active mana-modulated conductance as a hypothesis only.

**Not decided:** actual specimen certification, measured h(x,t), spatial solver implementation, sensor count/layout, uncertainty tolerance, validated local maximum, magical interaction law, control law, mana budget, Construction pattern or Arcana syntax.

**Next phase:** produce a solver-independent parameter and validation protocol, then implement or independently calculate the spatial benchmark only after material-property, boundary-transfer and heater data are sufficiently specified. If those inputs remain unsupported, retain UNKNOWN rather than manufacture a pass.

**Canon effect:** NONE. This document extends the research fixture and evidence obligations only. It does not change Magic System v3.0, Incantations v1.0–v1.9, the language lexicon, spoken syntax, parser, Construction or execution model.
