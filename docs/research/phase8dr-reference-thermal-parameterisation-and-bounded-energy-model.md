# Phase 8DR — reference thermal parameterisation and bounded energy model

**Status:** Provisional numerical engineering benchmark; not canon and not a validated physical mechanism  
**Date:** 2026-12-25 · **Finding:** P8DR-THERMAL-PARAMETER-01  
**Canon effect:** none · **New Arcane forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; cases below are blocked specifications  
**Depends on:** Magic System v3.0; Incantations v1.3, v1.6–v1.9; Phases 8DM–8DQ

## 1. Purpose and status

Phase 8DQ established a parameterised aluminium-body/finite-reservoir fixture but deliberately left its numeric inputs open. This phase selects a first-pass *engineering benchmark* so that the energy scale, response time and required thermal-transfer performance can be calculated.

Every numeric choice below is provisional fixture data, not Arcane canon, not a universal magical law, and not a claim that a spell or physical apparatus has been built. The calculations are a two-lumped-body screening model. They do not establish the continuum-wide local-temperature predicate; a distributed spatial model and evidence plan remain necessary.

The key mechanism candidate explored here is **mana-modulated thermal conductance** between the target and a finite reservoir. In this candidate, mana changes the strength of an existing thermal coupling while heat itself flows from the hotter participant to the cooler one. The candidate does not create energy, convert mana into joules, or pump heat against a temperature gradient. This is a possible interpretation of the thermal coupling pathway in Magic System v3.0, not an established magical mechanism or Construction mapping.

## 2. Inherited reference-case contract — unchanged

- One uniquely resolved target with declared thermal domain Ω(target).
- KREN nominal setpoint: 300 K.
- KREN acceptance: 299–301 K inclusive at every location in Ω(target).
- Fresh, valid TRUE postcondition evidence is required before FREM hand-off.
- The accepted hand-off verification event is t0.
- FREM invariant: T(x,t) < 305 K for every x in Ω(target), throughout [t0, t0 + 60 s].
- Average-only or incomplete spatial/temporal evidence cannot prove these predicates.
- Expiry of FREM does not imply restoration or reversal.

No part of this phase changes those requirements.

## 3. Selected provisional specimen

### 3.1 Material and geometry

Working specimen: **6061-T6 aluminium sheet**, cut into a rectangular plate:

- length: 50 mm;
- width: 50 mm;
- thickness: 6 mm;
- volume: 1.50 × 10⁻⁵ m³;
- exposed surface area (all six faces): 6.20 × 10⁻³ m².

The 6 mm thickness lies within the 0.254–6.35 mm sheet-thickness range in the NASA-hosted 6061-T6 sheet material record. The record gives density 2710 kg/m³, thermal conductivity 152 W/(m·K) and specific heat 879 J/(kg·K). The same record warns that Granta provides no warranty for accuracy; treat it as a traceable preliminary engineering dataset, not a certified specimen property certificate.

Source record:
https://ntrs.nasa.gov/api/citations/20120014854/downloads/20120014854.pdf
See the embedded MAPTIS/Granta 6061-T6 sheet record, especially its product form, condition, thickness and thermal-property entries.

### 3.2 Property discrepancy and sensitivity policy

A separate NIST 6061-T6 curve-fit page gives, at 300 K, approximately:
- thermal conductivity: 155.3 W/(m·K);
- specific heat: 953.9 J/(kg·K).

These values are calculated from NIST's published log-polynomial coefficients. NIST reports a 0.5% curve-fit error for conductivity and 5% for specific heat, with the underlying data range ending at 300 K. The 305 K FREM ceiling is outside that data range, so these values must not be extrapolated to 305 K or treated as a validated property curve over the full operating band.

Source:
https://trc.nist.gov/cryogenics/materials/6061%20Aluminum/6061_T6Aluminum_rev.htm

The two sources disagree, particularly for specific heat. Do not average them and do not mislabel the difference as a statistical confidence interval. For this screening calculation, retain two named property sets:

| Parameter | Set A: NASA-hosted sheet record | Set B: NIST 300 K curve-fit check |
|---|---:|---:|
| Density | 2710 kg/m³ | 2710 kg/m³ carried from Set A; not independently supplied by this NIST curve |
| Thermal conductivity | 152 W/(m·K) | 155.3 W/(m·K) |
| Specific heat | 879 J/(kg·K) | 953.9 J/(kg·K) |

Set A is the primary calculation set. Set B is a sensitivity check only. A final specimen needs a supplier/material certificate or validated property curves for its actual grade, temper, product form and 299–305 K operating interval.

### 3.3 Derived target quantities

Using the selected geometry:

    V = 0.050 × 0.050 × 0.006 = 1.50 × 10⁻⁵ m³
    m = ρV = 2710 × 1.50 × 10⁻⁵ = 0.04065 kg

Target heat capacity:
- Set A: Cb = m cp = 35.73 J/K.
- Set B: Cb = m cp = 38.78 J/K.

A 5 K uniform temperature rise therefore stores:
- Set A: 178.7 J.
- Set B: 193.9 J.

These are sensible-heat calculations for the idealised body. They are not a magical energy cost and do not include the reservoir, heater, surface films or control system.

Thermal diffusivity α = k/(ρcp):
- Set A: approximately 63.8 mm²/s.
- Set B: approximately 60.0 mm²/s.

These values are screening estimates only because the input property sources do not provide one mutually consistent, validated 299–305 K dataset.

## 4. Finite reservoir selection

Use **1.000 kg of liquid water**, initially at 300 K, as the finite thermal reservoir for one trial.

The NIST Chemistry WebBook gives liquid-water molar heat capacity of 75.35 J/(mol·K) at 300 K and molar mass 18.0153 g/mol. This converts to approximately 4182.6 J/(kg·K). Its Shomate expression is tabulated over 298–500 K, covering the fixture's 299–305 K range.

Source:
https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Table=on&Type=JANAFL

For a 1.000 kg reservoir:
- water heat capacity is approximately 4.18 kJ/K;
- this is about 108–117 times the target's heat capacity, depending on the aluminium property set;
- if the full 600 J FREM disturbance entered the water, its temperature would rise by about 0.144 K;
- in the coupled benchmark below, only about 445–456 J enters the water, so its predicted rise is about 0.106–0.109 K.

This is a finite reservoir, not an infinite 300 K boundary. Its temperature is allowed to change. The first trial does not assume a chiller or active reset. Before a repeated trial, the water must be returned to its declared initial state and the reset energy recorded, or the next trial must begin from the measured new reservoir state.

## 5. Candidate thermal coupling

Define G as the effective target-to-reservoir thermal conductance, in W/K:

    Q̇target→reservoir = G × (Tb − Tr)

Positive Q̇ means heat leaves the target and enters the reservoir. If Tr > Tb, the sign reverses and the reservoir heats the target. This law is a conventional lumped thermal link. It does not state what physical process produces G.

**Provisional benchmark performance target:** G = 2.50 W/K over the declared operating range.

This is a system-level performance requirement, not a recovered mana parameter, Foot meaning, H-series signature or guaranteed ability. It may be provided by ordinary physical contact/convection, by a mana-modulated coupling, or by a combination. Measure the no-magic baseline first. If the ordinary fixture already provides G ≥ 2.50 W/K, this benchmark does not demonstrate magical enhancement; a more demanding test profile would be needed.

The candidate magical interpretation is limited to modulation of G. It does not permit heat to flow from cold to hot. Any mechanism that pumps heat against the gradient would require a separate work/energy-source model and is outside this candidate.

## 6. KREN screening calculation

Initial idealised conditions:
- target temperature Tb(0) = 295 K, spatially uniform;
- water reservoir Tr(0) = 300 K;
- target heat capacity Cb = Set A or Set B;
- reservoir heat capacity Cw = 4182.6 J/K;
- effective conductance G = 2.50 W/K.

The two-body equations are:

    Cb dTb/dt = G(Tr − Tb)
    Cw dTr/dt = −G(Tr − Tb)

The combined sensible energy is conserved by construction. The finite-reservoir equilibrium temperature is approximately 299.95–299.96 K, which lies inside the inherited 299–301 K acceptance band.

Predicted time for the target node to reach 299 K:
- Set A: approximately 23.3 s.
- Set B: approximately 25.3 s.

The target therefore enters the accepted band in this simplified model. This is not an approved KREN time limit and does not start FREM. In the actual reference contract, t0 remains the later event at which the fresh, valid all-local KREN postcondition is accepted TRUE.

The model assumes an initially uniform target and a single effective temperature node. A physical test must establish that assumption or replace the node with a spatial solution.

## 7. FREM screening calculation

Challenge profile:
- at t0, target and water are both at 300 K in the idealised model;
- an externally supplied, separately metered 10.0 W heat input is applied uniformly to the target for 60.0 s;
- total external heat input is 600 J;
- target-to-reservoir conductance is G = 2.50 W/K;
- water mass and initial temperature remain 1.000 kg and 300 K.

Uniformly distributed heating is deliberately chosen for this first lumped benchmark. A localised heater is a separate spatial stress test and cannot be evaluated using this two-node model.

The equations are:

    Cb dTb/dt = Pd − G(Tb − Tr)
    Cw dTr/dt = G(Tb − Tr)

where Pd = 10.0 W during the 60-second interval and zero outside it.

Predicted end-of-interval results:

| Quantity | Set A | Set B |
|---|---:|---:|
| Target maximum/node temperature | 304.02 K | 303.99 K |
| Reservoir final temperature | 300.109 K | 300.106 K |
| Energy retained by target | 143.6 J | 154.7 J |
| Energy received by water | 456.4 J | 445.3 J |
| Total accounted heat input | 600.0 J | 600.0 J |

Both screening cases remain below 305 K. The energy balance closes to rounding:

    600 J = target energy increase + reservoir energy increase

Without target-to-reservoir transfer, the target's adiabatic temperature rise would be approximately 15.5–16.8 K, taking it well above the FREM ceiling. The benchmark therefore exercises the energy-transfer pathway rather than merely choosing a disturbance too small to matter.

### 7.1 Minimum conductance screening bound

Solving the same two-lump model for the limiting conductance at which the target node reaches 305 K at the end of the 60-second, 10 W disturbance gives approximately:
- Set A: 1.95 W/K;
- Set B: 1.92 W/K.

The selected 2.50 W/K benchmark is about 28% above the more demanding of those two simplified thresholds. This is a model margin, not a safety factor for a real apparatus and not proof of local-temperature compliance.

## 8. Is a lumped target approximation defensible?

For the selected plate:
- total surface area A = 0.00620 m²;
- characteristic length Lc = V/A = 0.00242 m;
- G = 2.50 W/K corresponds to an equivalent uniform h = G/A ≈ 403 W/(m²·K);
- using Set A conductivity, Bi = hLc/k ≈ 0.0064.

The conventional lumped-capacitance screening criterion is Bi < 0.1. A low Biot number indicates that internal conduction resistance is small relative to surface-transfer resistance, so the solid can be approximated as nearly spatially uniform for the corresponding uniform-boundary transient. A Heat Transfer Textbook (Lienhard & Lienhard, MIT) describes the Bi ≲ 0.1 condition and its interpretation:
https://ahtt.mit.edu/

This supports using the two-node calculation as a *baseline screening model* for uniform heating and uniform surface exchange. It does not prove that every point in a real plate is below 305 K under a localised heat source, a nonuniform coupling field, contact resistance, sensor blind spots or rapidly varying actuation. Those cases require a spatial heat equation and validated coverage. The all-local FREM contract remains unchanged.

## 9. What this model establishes — and what it does not

**Established within the stated idealised equations and provisional inputs:**
- a plausible material/geometry scale for the reference specimen;
- target thermal capacity on the order of 36–39 J/K;
- a finite water reservoir much larger in thermal capacity than the target;
- a 10 W × 60 s challenge deposits 600 J;
- a target-reservoir conductance of 2.50 W/K is sufficient in the two-node model to keep the target node below 305 K;
- the reservoir receives the energy the target does not retain;
- the candidate conductance mechanism does not require mana to be converted into energy.

**Not established:**
- actual material property values for a manufactured specimen throughout 299–305 K;
- actual heat-transfer conductance or its controllability;
- whether the mana field can modulate thermal conductance;
- whether the coupling can be spatially uniform or sufficiently fast;
- local peak temperature under nonuniform heating;
- sensor accuracy, spatial coverage, latency or hard-bound uncertainty;
- actual KREN/FREM feasibility, mana resource cost, stability, termination or execution;
- any Arcane Foot, H-series participant, Construction expansion, operator signature or spoken form.

## 10. Next validation work

Before treating the benchmark as physically validated:

1. Obtain a supplier certificate and temperature-dependent properties for the exact 6061-T6 product form and specimen.
2. Measure actual dimensions and mass.
3. Measure reservoir mass, temperature and heat capacity for the test batch.
4. Measure baseline target-to-water conductance without magic.
5. Characterise the 10 W distributed heater and verify its spatial uniformity.
6. Instrument target and reservoir; calibrate response time and uncertainty.
7. Compare the lumped prediction with a spatial model and physical measurements.
8. If the no-magic conductance is below the target, test whether a separately specified mana-mediated coupling can increase it without violating the energy balance.
9. Add a localised disturbance only after the spatial model and evidence-coverage method are specified.

## 11. Blocked acceptance/rejection fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| TREF-PARAM-001 | Specimen dimensions or product form differ from the declared fixture | Recalculate; do not reuse stale mass/capacity |
| TREF-PARAM-002 | Generic 6061 values are treated as a certified specimen dataset | Reject unsupported property certainty |
| TREF-PARAM-003 | NIST 300 K fit is extrapolated to 305 K | Reject out-of-range extrapolation |
| TREF-PARAM-004 | Competing cp values are silently averaged | Reject undocumented property blending |
| TREF-PARAM-005 | Water reservoir is treated as infinite or fixed-temperature | Reject finite-boundary violation |
| TREF-PARAM-006 | Reservoir reset energy/state is omitted between trials | Require new measured initial state/account |
| TREF-PARAM-007 | G is assigned as a canonical mana parameter | Reject layer/category conflation |
| TREF-PARAM-008 | Heat is modelled as flowing uphill without a work/source model | Reject unsupported mechanism |
| TREF-PARAM-009 | KREN time estimate is used as t0 | Reject temporal-anchor drift |
| TREF-PARAM-010 | Uniform two-node model is used for a localised heater | OUT-OF-DOMAIN; require spatial model |
| TREF-PARAM-011 | 600 J disturbance is not reconciled across target and reservoir | CONSERVATION-UNRESOLVED |
| TREF-PARAM-012 | G below model threshold is claimed to satisfy FREM | Reject unsupported feasibility claim |
| TREF-PARAM-013 | Lumped approximation is used without checking Biot assumptions | Reject model applicability |
| TREF-PARAM-014 | Lumped-node temperature is treated as proof of every local temperature | UNKNOWN pending spatial evidence |
| TREF-PARAM-015 | Model output is reported as measured physical outcome | Reject evidence-level promotion |
| TREF-PARAM-016 | KREN/FREM thresholds or interval are changed to fit the model | Reject inherited-contract drift |

## 12. Decision record

**Provisional benchmark selected for further analysis:** 6061-T6 plate, 50 × 50 × 6 mm; 1.000 kg water reservoir at 300 K; KREN idealised initial target at 295 K; 10 W uniformly distributed FREM disturbance for 60 s; target-reservoir effective conductance benchmark G = 2.50 W/K.

**Candidate mechanism under investigation:** mana-modulated thermal conductance, with heat flowing only down the temperature gradient and all transferred energy accounted for at both participants.

**Not selected or canonised:** actual specimen properties, magical coupling law, conductance-control implementation, mana cost, sensor, controller, local-heating profile, operation signature, Construction mapping, Foot, H-series form or spoken Arcana.

**Canon effect:** NONE. This phase supplies a quantitative screening benchmark and identifies the next physical validation obligations. It does not prove all-local FREM success or executable magic.
