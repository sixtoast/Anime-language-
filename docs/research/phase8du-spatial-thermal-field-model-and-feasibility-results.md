# Phase 8DU — spatial thermal field numerical results and feasibility boundary

**Status:** Numerical engineering reference model completed; physical and magical-mechanism validation remain separate and unclaimed  
**Date:** 2026-12-25 · **Finding:** P8DU-THERMAL-FIELD-RESULT-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Numerical model tests:** 5 passed locally · **Physical experiments:** 0  
**Depends on:** Phases 8DM–8DS; Magic System v3.0 §§4–5, 8–10, 14–15, 20–23; Incantations v1.3, v1.6–v1.9 and v1.8

## 1. Purpose and closure boundary

Phase 8DS specified the spatial heat-field problem but did not run a solver. This phase executes a reproducible three-dimensional finite-volume reference calculation, compares localised and distributed heating, checks the finite-reservoir energy account, performs mesh/time-step and material/boundary sensitivities, and records the resulting feasibility boundary.

**The numerical reference-model task is now complete enough to answer the defined benchmark.** Its answer is negative for the inherited 10 W local-patch challenge under the provisional 2.50 W/K target-to-reservoir conductance: the calculated local maximum exceeds 305 K. A volume-average or two-lump calculation would conceal that local violation.

This does not claim that a real specimen has been tested, that the effective conductance has been measured, that the numerical spatial maximum has a certified discretisation-error bound, or that a magical thermal coupling exists. Those are distinct evidence levels. The thermal-field research is closed here at the level of a reproducible engineering screening result and an explicit conclusion; it is not represented as experimental proof or as an executable spell mechanism.

No inherited KREN/FREM predicate, temporal anchor, resource contract, Construction order, lexical decision or canon rule is changed.

## 2. Inherited contract and benchmark — unchanged

The following remain inherited from Phases 8DO–8DS and are not reopened:

- Target: one 6061-T6 aluminium plate, 50 × 50 × 6 mm.
- Thermal domain: the complete solid plate, not its surface alone or its average state.
- KREN nominal setpoint: 300 K.
- KREN acceptance: every point in the target is within 299–301 K inclusive at the accepted verification instant.
- FREM hand-off: fresh, valid TRUE KREN postcondition evidence; that accepted event is t0.
- FREM predicate: every point in the target remains strictly below 305 K throughout [t0, t0 + 60 s].
- A mean temperature, centre sensor or incomplete spatial/temporal sample cannot prove either all-local predicate.
- The localised challenge is an externally supplied 10 W heat input over a centred 10 × 10 mm patch on one face for 60 seconds: 600 J total.
- The finite reservoir is 1.000 kg liquid water, initially 300 K.
- The provisional target-to-reservoir conductance is G = 2.50 W/K.

For this calculation the target and reservoir both begin uniformly at 300 K. This is a convenient reference initial condition inside the inherited KREN acceptance band, not a simulation of the KREN establishment operation itself. KREN is assumed already accepted at t0.

## 3. Material and parameter provenance

### 3.1 6061-T6 aluminium

The primary screening set is the NASA-hosted MAPTIS/Granta sheet record for 6061-T6, sheet thickness 0.254–6.35 mm. The selected 6 mm plate lies within that stated thickness range. The record lists density 2710 kg/m³, conductivity 152 W/(m·K), and specific heat 879 J/(kg·K). The record itself warns that Granta provides no warranty for accuracy; these are traceable screening inputs, not a specimen certificate.

Source: https://ntrs.nasa.gov/api/citations/20120014854/downloads/20120014854.pdf

A second, distinct 6061-T6 dataset is retained as a sensitivity case. The NIST cryogenic-materials page gives 300 K curve-fit values of approximately k = 155.3 W/(m·K) and cp = 953.9 J/(kg·K), but its underlying data range ends at 300 K. It is not averaged with the NASA-hosted values. In the sensitivity calculation these values are held constant as a 300 K reference approximation; the NIST curve is not extrapolated above its stated range.

Source: https://www.nist.gov/mml/acmd/aluminum-6061-t6-uns-aa96061

### 3.2 Water reservoir

The reservoir heat capacity uses 4180.8 J/(kg·K), corresponding to the IAPWS ordinary-water value at 300 K. The reservoir remains finite and is allowed to warm.

Source: Wagner and Pruss, IAPWS Formulation 1995 for the Thermodynamic Properties of Ordinary Water, 300 K table: https://mail.teos-10.org/pubs/Wagner_and_Pruss_2002.pdf

### 3.3 Derived specimen values

| Quantity | Value |
|---|---:|
| Plate volume | 1.50 × 10⁻⁵ m³ |
| Exposed area, all six faces | 6.20 × 10⁻³ m² |
| Plate mass | 0.04065 kg |
| Plate heat capacity, set A | 35.73135 J/K |
| Water heat capacity | 4180.8 J/K |
| External disturbance energy | 600 J |
| Nominal uniform effective h = G/A | 403.2258 W/(m²·K) |

The conversion from G to h assumes that the entire stated exposed area participates uniformly. This is a model boundary condition, not a measured convective coefficient or a claim about a real immersion arrangement.

## 4. Spatial model and numerical method

The solid is governed by the transient conduction equation:

    ρ cp ∂T/∂t = ∇ · (k ∇T)

The exposed surface uses a Robin exchange condition with the finite reservoir and an independently metered inward disturbance:

    -k ∇T · n = h (Ts - Tr) - qd''

The reservoir balance is:

    Cr dTr/dt = integral over exposed surface of h (Ts - Tr) dA

Positive disturbance flux adds energy to the plate. Heat leaving the plate enters the reservoir account. The reservoir is not held at 300 K.

The solver is a cell-centred three-dimensional finite-volume discretisation with backward-Euler time stepping. A quarter-domain symmetry reduction is used for the finest calculation: the plate is symmetric about the two mid-planes, the local square heater is centred on those planes, and the finite reservoir capacity and heater power are reduced by the same factor of four. A full-domain/quarter-domain comparison at the medium resolution checks this reduction.

The local heater applies 100,000 W/m² to the upper-face 10 × 10 mm patch. In the quarter model this is 2.5 W over the corresponding 5 × 5 mm patch. All physical exterior faces exchange heat with the same well-mixed finite reservoir using the same provisional h.

The solver does not add a mana-dependent heat term. No mana quantity is equated to joules, watts or conductance. The simulation is an ordinary physical heat-transfer calculation with an externally supplied test disturbance.

## 5. Main spatial result

**FREM benchmark: FAIL in the model.**

Fine reference run, property set A:

| Output | Result |
|---|---:|
| Quarter mesh | 40 × 40 × 10 = 16,000 cells |
| Cell spacing | 0.625 × 0.625 × 0.600 mm |
| Time step | 0.05 s |
| Modelled peak temperature | **307.4880 K** |
| Time of peak | 60.0 s |
| Final target minimum | 303.4192 K |
| Final target volume mean | 304.1060 K |
| Final target maximum | 307.4880 K |
| Final reservoir temperature | 300.10842 K |

The local maximum exceeds the strict 305 K FREM ceiling by approximately 2.488 K. The model therefore returns FAIL for this benchmark.

The volume mean is only about 304.106 K, below the limit. This is the decisive demonstration of why the all-local predicate cannot be replaced with an average-temperature test: the mean passes while the local maximum fails.

The maximum occurs at the end of the applied 60-second disturbance in this reference run. The result is a model prediction, not an observed temperature.

## 6. Energy reconciliation

For the full plate-plus-reservoir system:

| Energy account | Change |
|---|---:|
| Metered external heater input | +600.000000 J |
| Plate internal energy | +146.712665 J |
| Reservoir internal energy | +453.287285 J |
| Numerical residual | −0.0000497 J |

The absolute residual is approximately 4.97 × 10⁻⁵ J, or 8.3 × 10⁻⁸ of the supplied 600 J. The internal target/reservoir exchange cancels within the combined boundary. No energy is created by the solver or by the assumed coupling.

This small algebraic/numerical energy residual validates the bookkeeping of this discretised model; it does not validate the assumed boundary coefficient or the real apparatus.

## 7. Spatial and temporal resolution checks

The reported maximum rises as the mesh is refined. That is important: the local maximum is more sensitive to spatial resolution than the volume mean. The sequence is not treated as a completed Richardson extrapolation and no formal discretisation-error bound is claimed.

| Resolution | Domain representation | Approximate spacing | Time step | Calculated peak |
|---|---|---:|---:|---:|
| Coarse | Full 20 × 20 × 3 | 2.50 × 2.50 × 2.00 mm | 0.10 s | 307.0843 K |
| Medium | Full 40 × 40 × 4 | 1.25 × 1.25 × 1.50 mm | 0.05 s | 307.2335 K |
| Additional | Full 60 × 60 × 6 | 0.833 × 0.833 × 1.00 mm | 0.10 s | 307.3719 K |
| Fine | Symmetry quarter 40 × 40 × 10 | 0.625 × 0.625 × 0.600 mm | 0.05 s | 307.4880 K |

Checks:
- At the medium spacing, the full-domain and symmetry-quarter results differ by about 0.00045 K.
- At the medium mesh, reducing the time step from 0.05 s to 0.025 s changes the peak by about 0.00023 K.
- At the fine mesh, reducing the time step from 0.10 s to 0.05 s changes the peak by about 0.00049 K.
- The spatial peak still trends upward with refinement. A finer-mesh study or validated a posteriori bound would be required before quoting a certified continuum maximum.

All tested meshes produce a local peak above 305 K. The failure finding is consistent across the tested resolutions, but it is still a result for the declared model, not an experimentally proven universal statement.

## 8. Why the uniform-heating approximation misleads

A comparison run distributes the same total 10 W over all exposed surfaces rather than concentrating it on the 10 × 10 mm patch. On the medium mesh, the distributed case peaks at approximately 304.020 K, while the local-patch case on the same mesh and time step peaks at approximately 307.234 K.

That difference is not a contradiction. The two cases have equal total energy input but different spatial flux distributions. The local patch creates a hot spot that a lumped or spatially uniform approximation cannot resolve. The localised case is the controlling challenge for the all-local FREM predicate.

## 9. Parameter sensitivities — not design selections

### 9.1 Material property set

On the fine quarter mesh, the constant-property sensitivity using the NIST 300 K values gives a peak of approximately 307.387 K, compared with 307.488 K using set A. The difference is about 0.101 K in this model.

This does not resolve the material-data disagreement. The NIST fit is bounded by its 300 K data range, and both cases use constant properties rather than a fully validated temperature-dependent material model through the predicted 300–307 K range.

### 9.2 Effective heat-transfer coefficient

On the medium mesh, increasing the assumed uniform h lowers the predicted local maximum:

| Assumed full-system G | Uniform h | Local-patch peak |
|---:|---:|---:|
| 2.50 W/K | 403 W/(m²·K) | 307.234 K |
| 5.00 W/K | 806 W/(m²·K) | 305.233 K |
| 5.58 W/K | 900 W/(m²·K) | 305.008 K |
| 6.20 W/K | 1000 W/(m²·K) | 304.810 K |
| 7.44 W/K | 1200 W/(m²·K) | 304.504 K |
| 10.00 W/K | 1613 W/(m²·K) | 304.085 K |

These are sensitivity calculations under the same idealised uniform boundary assumption. They show that the baseline 2.50 W/K is insufficient for the 10 W local patch in this model, and that a stronger exchange can reduce the peak. They do not select a required real-world conductance: no measured h, reservoir flow field, contact resistance or magical conductance law exists in the evidence set. Values that pass for a uniform 300 K initial condition also do not prove robustness for every allowed KREN initial field.

## 10. Consequence for KREN and FREM

### KREN

This calculation starts at a uniform 300 K field, which is already inside the inherited 299–301 K band. It therefore does not simulate or prove the KREN establishment transition. KREN's accepted TRUE postcondition and fresh t0 hand-off remain prerequisites.

### FREM

For the stated localised 10 W/60 s disturbance and provisional 2.50 W/K conductance, the spatial model predicts a local temperature above 305 K. The baseline passive exchange model therefore does not satisfy the FREM predicate.

An active feedback mechanism might change the result, but it has not been modelled here. To evaluate it, a separate supported sensing pathway, spatial observability bound, controller, actuator/coupling law, response latency, stability analysis, power/source/sink limits and resource account would be required. No control gains or mana costs are invented.

**Decision for this reference fixture:** do not claim FREM success under the baseline local-patch challenge. The physical model needs a stronger validated heat-removal pathway, a bounded smaller disturbance, or a separately modelled active-control mechanism. The inherited 305 K ceiling and 60-second duration are not relaxed to make the model pass.

## 11. Reproduction and test record

The committed research solver is:

- tools/spatial_thermal_reference.py
- tools/test_spatial_thermal_reference.py
- tools/requirements-thermal-research.txt

Reproduce the fine local-patch run:

    python -m pip install -r tools/requirements-thermal-research.txt
    python tools/spatial_thermal_reference.py --mesh fine --dt 0.05 --heater local

Run the solver's focused unit tests:

    python -m unittest discover -s tools -p 'test_spatial_thermal_reference.py' -v

Five focused tests passed locally:
1. combined target/reservoir energy conservation;
2. local maximum above 305 K while volume mean remains below 305 K;
3. localised heating differs from uniform heating;
4. time-step refinement stability on the medium mesh;
5. finite reservoir temperature changes rather than remaining fixed.

These are tests of the research solver, not of the Arcana runtime or website. GitHub Actions and the application's broader CI suite were not run in this work.

## 12. Evidence boundary and remaining non-claims

Established by this phase:
- a reproducible three-dimensional spatial reference solver exists;
- the finite-reservoir and heater energy accounts reconcile numerically;
- localised heating produces a modelled hot spot above the FREM limit for the baseline parameter set;
- a volume average can conceal that failure;
- the result is sensitive to spatial resolution and assumed boundary conductance.

Not established:
- physical validation against a real instrumented plate;
- certified continuum maximum or formal discretisation-error bound;
- actual specimen property curves over the full predicted temperature range;
- actual reservoir mixing, transfer coefficient or plant behaviour;
- validated sensor coverage or continuous physical monitoring;
- a feasible passive or active magical thermal mechanism;
- mana-to-energy conversion, mana cost, Foot, H-series mapping, Construction interface, Arcana expression or executable spell.

Unknown remains an acceptable result for those questions. They are not silently filled by the numerical benchmark.

## 13. Decision record

**Numerical thermal-field benchmark:** CLOSED for the defined provisional fixture and challenge.  
**Result:** baseline 2.50 W/K passive exchange fails the 10 W local-patch FREM challenge in the spatial model; calculated fine-grid peak is approximately 307.488 K.  
**Physical validation:** NOT PERFORMED.  
**Magical mechanism and Construction:** NOT ESTABLISHED.  
**Canon effect:** NONE. No existing closed decision is reopened or weakened.
