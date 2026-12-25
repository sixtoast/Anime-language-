# Phase 8DQ — provisional thermal test-body and bounded-environment model

**Status:** Provisional engineering model; not canon and not an approved physical mechanism  
**Date:** 2026-12-25 · **Finding:** P8DQ-THERMAL-FIXTURE-01  
**Canon effect:** none · **New Arcane forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; all cases below are blocked specifications  
**Depends on:** Magic System v3.0; Incantations v1.3, v1.6–v1.9; Phases 8DM–8DP

## 1. Purpose and source boundary

Phase 8DP identified the missing next input: a physical target and environment whose thermal behaviour can be modelled without inventing mana-to-energy conversion, Construction interfaces or executable spell behaviour. This phase defines a working engineering fixture for further modelling. It does not alter inherited reference-case requirements, select a final magical mechanism, or claim that the fixture has been built or tested.

The source boundary is explicit:
- Magic System v3.0 distinguishes mana, energy, force, coupling and effect; mana may carry energy but is not free energy; conservation applies; physical changes require mechanisms; thermal interaction is a possible coupling pathway; sensing → feedback → correction is part of the control architecture.
- Incantations v1.3 keeps goal, transition, mechanism, coupling, feasibility and observed outcome separate. A mechanism requires a model, participants, inputs, transformation, outputs, domain assumptions and evidence level.
- Incantations v1.6–v1.8 govern typed measurements, uncertainty, predicates, temporal evidence and spatial scope.
- Incantations v1.9 governs declared resource accounts, transfers, transformations, budgets, conservation and reconciliation. Its scalar-additive accounting contract is not a substitute for the physical model.

Missing physical data remains missing; it is not filled with convenient invented numbers.

## 2. Inherited reference-case requirements — unchanged

The following are carried forward, not reopened:

1. One uniquely resolved target with declared thermal domain Ω(target).
2. KREN requests nominal 300 K.
3. The Phase 8DO reference-fixture acceptance band is 299–301 K inclusive, locally throughout Ω(target).
4. KREN's postcondition must evaluate TRUE using fresh, valid evidence before FREM hand-off.
5. The accepted verification event is t0.
6. FREM's predicate is maximum local temperature strictly below 305 K throughout [t0, t0 + 60 seconds].
7. Average temperature alone cannot establish either all-local predicate.
8. Missing spatial or between-observation coverage cannot establish THROUGHOUT.
9. Ending maintenance does not imply restoration or reversal.

These remain reference-fixture requirements, not universal Arcane tolerances or laws.

## 3. Provisional target

**Working selection:** one bounded, solid aluminium test body, initially idealised as a homogeneous, isotropic continuum.

Aluminium is a familiar engineering baseline with well-studied thermal behaviour and a comparatively simple single-phase solid model near the reference temperature. Its relatively high thermal conductivity tends to smooth gradients, which is useful for a first baseline but may make it insufficiently demanding as a spatial-control challenge. A later low-conductivity or layered target would be a separate challenge fixture, not a silent substitution.

No alloy, temper, purity, manufacturing route or actual specimen is selected. Before numerical modelling, the material identity must be fixed and supported by a traceable property dataset.

Represent the specimen as one connected rectangular cuboid:
- dimensions Lx, Ly and Lz;
- volume V = Lx × Ly × Lz;
- boundary ∂Ω;
- Ω(target) is the declared solid volume of that specimen.

Dimensions remain symbolic until measured with tolerances. No size, mass, mounting, surface finish or coordinate frame is asserted. The target reference identifies the specimen; Ω identifies the material region whose temperature is evaluated. The volume does not select other objects inside or touching it.

Retain a spatial temperature field T(x,t). Do not replace it with an average or centre-point temperature. A lumped-capacitance approximation is not the default; it may be used only after its applicability has been independently justified for the selected geometry, material and boundary conditions.

A numerical material record must include density ρ(T), specific heat cp(T), thermal conductivity k(T), grade/temper, source and validity range of each property curve, uncertainty, specimen mass/dimensional tolerances, and any coatings, joints, voids, inclusions or anisotropy. Constant-property approximations are allowed only when the selected data justify them.

## 4. Bounded environment and energy boundary

### 4.1 Finite thermal reservoir

Use a finite, controlled thermal reservoir surrounding the specimen as the provisional environmental boundary. It is a separate physical subsystem, not an unlimited source or sink.

Its eventual parameter record must include:
- reservoir temperature TR(t);
- effective thermal capacity CR over the operating range;
- target-to-reservoir transfer relation, initially parameterised by h;
- maximum permitted reservoir temperature excursion;
- external plant that supplies or rejects heat, its finite rated capacity and its own energy input;
- measurement uncertainty and validity for reservoir state and transferred heat.

CR, operating temperature, h, heat-rejection capacity and plant power are unassigned. The reservoir is not assumed to remain exactly at 300 K or absorb arbitrary energy. Its existence does not prove a magical coupling can transfer heat to or from it.

### 4.2 Combined accounting boundary

Draw the first engineering system boundary around both target and reservoir. Record energy crossing that combined boundary, including plant input and heat rejection to the wider environment.

Define positive target-to-reservoir heat flow as QTR. The reservoir balance must account for energy received from the target, energy supplied back to it if flow reverses, plant heat rejection, energy supplied to or consumed by the plant, and other declared exchanges/losses.

The reservoir can warm and its plant can saturate. If the plant's rejection capacity is exceeded, the model must predict reservoir drift and assess its effect on the target. A ledger that accounts only for the target and omits the reservoir or plant is incomplete for this boundary.

### 4.3 Bounded external disturbance

For a repeatable FREM challenge, use a separately metered, externally supplied **bounded positive heat disturbance** applied to a declared surface patch Γd.

Represent it as inward heat flux qd''(x,t), with:
- declared application region Γd ⊆ ∂Ω;
- finite maximum flux qd,max'';
- finite duration τd;
- measured or conservatively bounded total input energy;
- uncertainty and calibration provenance.

Instantaneous input power is the surface integral of flux over Γd; total energy is its time integral. Numerical bounds, patch geometry and duration remain unassigned pending a test protocol.

This is a controlled test input, not mana or energy created by the spell. Its source and meter belong in the experimental energy account. Unbounded or unmetered disturbance is outside the fixture's guarantee. Cooling or spatially varying disturbances would be separate profiles.

## 5. Thermal response model

For the homogeneous solid baseline, use transient heat conduction:

    ρ(T) cp(T) ∂T(x,t)/∂t = ∇ · [k(T) ∇T(x,t)]

This equation describes internal conduction only. It is not complete until initial field, properties, boundary conditions, disturbance and all energy pathways are supplied. Reservoir exchange is represented by a boundary relation using h and the local surface-to-reservoir temperature difference. Its sign and integration convention must ensure that heat leaving the target enters the reservoir account and vice versa. The external disturbance is applied only on Γd; do not treat it as a uniform volumetric source unless the actual apparatus justifies that representation.

**No magical heat-transfer term is assigned here.** If a later supported mechanism adds mana-mediated exchange, it must define source and sink participants, direction/sign, physical transfer law and validity range, rate/power limits, energy entering and leaving each participant, losses, uncertainty, evidence, and corresponding v1.9 resource events/account boundary.

Do not populate such a term by equating mana quantity with joules. The H-series energy gloss ha is not a thermal coupling law, source, sink or transfer coefficient. No Foot, H-series participant or Arcane expression is selected.

## 6. KREN and FREM against this fixture

### 6.1 KREN — establishment

The initial field T(x,0) must be measured or represented by a declared uncertainty model covering the actual initial-state envelope. That envelope is not invented here.

KREN's existing goal remains:

    for every x in Ω(target):
      299 K <= T(x,t0) <= 301 K

The mechanism must explain how the target moves from its declared initial state into that band. Depending on the initial field, energy may need to enter, leave or be redistributed. The finite reservoir is a possible source/sink subject to its state and capacity; its existence does not prove that the transfer rate can meet KREN's completion requirement. Transition horizon, termination rule, transfer capacity, spatial response and verification evidence remain required.

### 6.2 FREM — maintenance

The inherited predicate remains:

    for every t in [t0, t0 + 60 s]:
      for every x in Ω(target):
        T(x,t) < 305 K

The bounded positive heat disturbance challenges the maintenance mechanism. The model must show that the target/reservoir/plant system can accept it without any local point reaching 305 K, including during control latency and after the disturbance ends.

Active feedback remains the leading research candidate from Phase 8DP, not a selected mechanism. Passive stabilisation remains admissible only if it proves the predicate for the complete declared disturbance envelope. If reservoir capacity, transfer rate, plant capacity or response time is insufficient, report infeasibility rather than relaxing the invariant.

KREN success does not establish FREM feasibility. A balanced energy account does not establish the temperature predicate. These checks remain independent.

## 7. Spatial evidence and validation

The continuum model predicts a field; measurement must still establish that the field is bounded throughout Ω and throughout the interval. The validation plan must address sensor locations, response time, calibration, range, resolution and uncertainty; coverage of surfaces, interior and likely extrema; bounds for unmeasured locations; the localised disturbance and material interfaces; acquisition latency; and independent validation against a suitably instrumented specimen or justified reference model.

A finite set of point sensors does not automatically prove a continuum-wide maximum. A simulation does not automatically prove that a real specimen follows the model. Model error and measurement uncertainty must contribute to a conservative upper bound. No sensor count, sampling frequency, SIMA signature, interpolation rule or hard-bound confidence policy is invented here.

## 8. What can and cannot be calculated

**Specified now:** target class, parameterised geometry, continuum state variable, finite-reservoir boundary, bounded disturbance shape, conservation boundary and required equation inputs.

**Not calculable yet:** specimen mass/heat capacity, thermal diffusivity/response time, transfer rate, KREN energy/completion time, FREM disturbance-energy limit, reservoir drift, heating/cooling power, controller gains/update rate/stability margin, mana cost, mana-to-energy conversion or magical transfer efficiency.

These require selected material data, dimensions, initial field, reservoir specification, disturbance profile, transfer coefficients and a validated candidate mechanism. No missing value is inferred from 300 K or 60 seconds.

## 9. Provisional decisions and unresolved inputs

Working decisions for this one research fixture:
- one bounded solid aluminium baseline body;
- cuboid geometry with symbolic, later-measured dimensions;
- spatial temperature field, not an average or default lumped model;
- finite controlled reservoir, not an unlimited ambient sink;
- separately metered bounded positive heat flux over a declared surface patch;
- explicit target-plus-reservoir energy boundary;
- active feedback remains the leading FREM candidate; passive stabilisation remains an alternative;
- all inherited KREN/FREM predicates and hand-off rules remain unchanged.

These are provisional engineering choices, not canon, universal magic rules or claims of physical feasibility.

Before numerical feasibility work, obtain: material grade/temper/purity and traceable property data; measured dimensions, mass, mounting and surface condition; initial field envelope and uncertainty; reservoir range/capacity/plant specification; validated target-reservoir transfer model; disturbance patch/flux/duration/calibration; candidate mana-mediated coupling law if applicable; sensor arrangement and spatial/temporal coverage; KREN horizon and FREM control/termination model.

The next phase should close these inputs as a parameter table and then perform bounded thermal feasibility calculations. It should not invent Construction syntax or promote this fixture into canon.

## 10. Blocked acceptance/rejection fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| TREF-ENV-001 | Target is not uniquely resolved as one bounded body | Block target model |
| TREF-ENV-002 | Geometry or thermal domain is absent | UNDERSPECIFIED |
| TREF-ENV-003 | Generic aluminium constants lack selected-grade evidence | Reject unsupported parameter claim |
| TREF-ENV-004 | Average temperature replaces the local field | Reject all-local proof |
| TREF-ENV-005 | Lumped model lacks justified applicability | OUT-OF-DOMAIN / INSUFFICIENT-EVIDENCE |
| TREF-ENV-006 | Reservoir is treated as unlimited source/sink | Reject conservation boundary |
| TREF-ENV-007 | Reservoir balance omits plant input or heat rejection | CONSERVATION-UNRESOLVED |
| TREF-ENV-008 | Disturbance lacks region, finite bound or duration | UNDERSPECIFIED |
| TREF-ENV-009 | Disturbance energy is omitted from combined account | CONSERVATION-UNRESOLVED |
| TREF-ENV-010 | Magical transfer lacks source, sink and physical law | Reject unsupported mechanism |
| TREF-ENV-011 | Mana magnitude is substituted for joules | Reject implicit conversion |
| TREF-ENV-012 | Reservoir or plant capacity is exceeded | INFEASIBLE under declared model |
| TREF-ENV-013 | Sensor points imply continuum-wide extrema without coverage model | UNKNOWN |
| TREF-ENV-014 | Model prediction is promoted to empirical validation without evidence | Reject evidence-level promotion |
| TREF-ENV-015 | KREN band or t0 hand-off is changed | Reject inherited-contract drift |
| TREF-ENV-016 | FREM strict 305 K invariant or 60-second interval is weakened | Reject inherited-contract drift |

## 11. Decision record

**Selected provisionally:** parameterised homogeneous-solid aluminium cuboid, finite thermal reservoir, explicit target-plus-reservoir energy boundary, separately metered bounded positive heat disturbance, and a continuum temperature field.

**Not selected:** alloy/temper, dimensions, numeric properties, reservoir temperature/capacity, transfer coefficient, disturbance magnitude/duration, sensor layout, magical transfer law, mana cost, controller, Construction pattern, Foot, H-series mapping, operation signature or spoken form.

**Canon effect:** NONE. Phase 8DQ supplies a coherent parameterised test model for subsequent evidence collection; it does not establish a real specimen, a feasible magical mechanism, executable spell behaviour or a language-system change.
