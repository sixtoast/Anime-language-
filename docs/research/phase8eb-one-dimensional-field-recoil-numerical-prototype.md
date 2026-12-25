# Phase 8EB — one-dimensional field-recoil numerical prototype

**Status:** Executed dimensionless field–matter exchange benchmark; propulsion remains unproven  
**Date:** 2026-12-25 · **Finding:** P8EB-1D-RECOIL-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Production/runtime integration:** none  
**Numerical prototype:** executed · **Unit tests:** 7 passed · **Real-world validation:** none  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.9; Phases 8DX–8EA

## 1. Purpose and result

Phase 8EA proposed an action-based internal-component scalar multiplet and a local matter interaction. Phase 8EB takes the simplest one-component branch and numerically evolves a finite-mass body and a mana-like field together.

**Result:** the dimensionless benchmark produces reciprocal momentum exchange. A directed packet transfers a nonzero, finite-time impulse to the body; reversing the packet direction reverses the body's momentum response; zero coupling produces no body impulse. Energy and momentum residuals decrease under spatial/time refinement.

**Critical limitation:** this is not yet a successful propulsion stroke. The body initially moves in the packet's direction, then reverses. At the short reference horizon its final momentum is opposite the packet, but its net displacement is still in the packet's direction. In a longer run the body's momentum changes sign again. The coupled system has not reached a demonstrated settled recoil state. We have demonstrated transient field–matter momentum exchange, not reliable sustained movement.

This distinction matters. A single finite-time impulse is not enough to establish a trainable propulsion technique. Phase 8EB therefore advances the mechanism mathematically while identifying a concrete failure of the first pulse profile.

All parameters are dimensionless and selected for a numerical test. They are not mana constants, physical predictions, or canon. No SI conversion, mana cost, acceleration, speed, thrust, range, biological safety or vacuum capability is inferred.

## 2. Source and convention correction

Magic System v3.0 §§1–2, 4, 8 and 10 requires separation of mana, energy, force, coupling and effect; finite propagation; conservation; and a physical matter-coupling mechanism. It permits internal directional degrees of freedom but does not identify mana as an ordinary spacetime vector.

Phase 8EA's action-based multiplet benchmark is retained. During preparation of the numerical momentum diagnostic, a sign inconsistency was identified in Phase 8EA §6.

For metric signature (+,−,−,−), coordinates x⁰ = ct, and the stress-energy tensor T^{μν} = h_AB ∂^μφ^A ∂^νφ^B − η^{μν}L, the contravariant spatial momentum density is:

T^{0i} = −π_A ∂_iφ^A

Therefore:

P^i = −∫ d³x π_A ∂_iφ^A

Phase 8EA §6 has been corrected in this commit. Its earlier positive sign was inconsistent with its stated metric and contravariant tensor convention. The numerical code uses the corrected sign.

## 3. Reduced one-dimensional model

The prototype uses one real scalar field φ(x,t), representing one component of the Phase 8EA internal multiplet. This is a dimensional reduction, not a claim that the full mana field has one component.

The body is represented by:
- centre coordinate X(t);
- momentum p(t);
- finite positive inertial mass M;
- a smooth, spatially extended coupling window W(x−X).

The field has:
- field value φ(x,t);
- canonical momentum density π(x,t);
- wave speed c_M;
- positive mass parameter μ.

The first run uses μ = 0.1 in dimensionless units. The positive quadratic potential V(φ)=½μ²φ² keeps the free-field energy positive and, with the linear interaction on the finite domain, keeps the Hamiltonian bounded below. This is a deliberately selected massive Klein–Gordon branch; it does not assert that mana has a mass gap or any particular mass parameter.

The interaction window is a normalised Gaussian:

W(z) = exp[−z²/(2w²)] / (√(2π)w)

on the periodic numerical domain, with periodic distance used only to evaluate the window.

## 4. Hamiltonian and derived equations

The single Hamiltonian for field, body and interaction is:

H = p²/(2M)
  + ∫ dx [½π² + ½c_M²(∂_xφ)² + ½μ²φ²]
  + g∫ dx W(x−X)φ(x,t)

The first integral is field energy; p²/(2M) is the body's kinetic energy; the final term is interaction energy. g is a dimensionless coupling in this normalised prototype.

Hamilton's equations give:

∂_tφ = π

∂_tπ = c_M²∂²_xφ − μ²φ − gW(x−X)

∂_tX = p/M

∂_tp = g∫dx W'(x−X)φ(x,t)

The body's force is not an independently inserted thrust curve. It is −∂H/∂X, derived from the same interaction term that sources the field equation.

The reciprocal source term is essential. The body affects the field, and the field affects the body. A simulation that prescribed body acceleration while leaving the field unchanged would not test field recoil and is not used here.

## 5. Initial packet and direction

The initial field profile is Gaussian:

φ(x,0) = A exp[−(x−x₀)²/(2σ²)]

The initial momentum profile is:

π(x,0) = −s c_M ∂_xφ(x,0)

where s = +1 gives right-going initial data and s = −1 gives left-going initial data.

Because μ is positive, this is a direction-biased initial packet, not an exact nondispersive travelling-wave solution. It evolves according to the massive field equation. The principal part has characteristic speed c_M; the massive branch has dispersive modes whose group speeds are below c_M. The project constraint remains v_M ≤ c.

The packet starts on one side of the body and is directed towards it. The body starts at rest. The field and body then evolve together.

## 6. Numerical method

The implementation is in tools/field_recoil_1d_prototype.py.

- Spatial domain: periodic finite-difference grid.
- Field spatial operator: centred second-difference Laplacian.
- Field momentum diagnostic: centred first derivative with the corrected T^{0x} sign.
- Field energy diagnostic: forward-difference gradient, consistent with the discrete Laplacian used in the Hamiltonian.
- Time integration: kick–drift–kick velocity-Verlet/leapfrog update of field and body variables.
- Coupling: smooth Gaussian body window.
- Domain guard: rejects runs where the packet would approach periodic wraparound.
- Time-step guard: requires c_MΔt/Δx ≤ 0.5, a conservative stability restriction for this implementation.
- Trajectory sampling: body position, momentum and instantaneous force are recorded at one-unit intervals.

The finite grid does not possess exact continuous translation symmetry. Therefore the discrete total-momentum residual is expected to be nonzero at finite resolution. Its convergence towards zero is an explicit acceptance criterion; it is not silently rounded away.

The discrete energy is computed from the same discrete Hamiltonian used by the update. The time integrator is symplectic, so energy error is expected to remain bounded and decrease under refinement rather than being exactly zero at finite time step.

## 7. Executed dimensionless reference run

Default parameters:

| Parameter | Value | Interpretation |
|---|---:|---|
| Grid cells | 1024 | Periodic spatial points |
| Δx | 0.05 | Dimensionless length unit |
| Δt | 0.01 | Dimensionless time unit |
| Duration | 20 | Dimensionless time units |
| c_M | 1 | Dimensionless field wave speed |
| μ | 0.1 | Positive dimensionless mass parameter |
| M | 1 | Dimensionless body mass |
| g | 0.2 | Dimensionless interaction strength |
| w | 0.4 | Coupling-window width |
| A | 0.5 | Initial packet amplitude |
| σ | 1 | Initial packet width |
| |x₀| | 7 | Initial packet offset |

These values are selected to exercise the equations. They are not measured, fitted or proposed as canon.

### Right-going packet

- Body momentum change at t=20: −0.001595875347
- Field momentum change at t=20: +0.001596012549
- Total momentum residual: +1.37202×10⁻⁷
- Relative total-energy residual: −8.58326×10⁻⁷
- Body position at t=20: +0.184916744

The field gains positive momentum while the body has negative final momentum, to within the finite-grid residual. This is a genuine momentum exchange in the model.

However, the body first moves in the packet's direction. Its position reaches +0.242764487 at t=10, while its momentum has already become negative; by t=20 its position has returned to +0.184916744. Thus the final impulse direction and net displacement direction differ at this horizon.

### Longer evolution

A larger domain was used for a 40-unit run to keep the packet away from periodic wraparound.

| Time | Body position | Body momentum |
|---:|---:|---:|
| 10 | +0.242764487 | −0.007386427 |
| 20 | +0.184916744 | −0.001595875 |
| 40 | +0.244744740 | +0.005454366 |

The body's momentum changes sign again. The field and body remain dynamically coupled, and the short-run negative momentum is not a settled terminal recoil. This is the central negative finding of Phase 8EB: the chosen Gaussian pulse and simple scalar coupling do not yet produce a clean, sustained propulsion stroke.

### Reversed packet

For the left-going packet at t=20:
- Body momentum change: +0.001595875347
- Field momentum change: −0.001596012549
- Total momentum residual: −1.37202×10⁻⁷
- Relative total-energy residual: −8.58326×10⁻⁷

The sign reversal is symmetric to the tested precision.

### Zero-coupling control

With g = 0, the body's momentum change is zero to the test tolerance. The uncoupled field packet does not propel the body.

## 8. Spatial refinement

The convergence suite keeps the dimensionless physical setup and duration fixed while refining Δx and Δt together at a fixed CFL ratio.

| Δx | Δt | Body Δp | Field ΔP | Total momentum residual | Relative energy residual |
|---:|---:|---:|---:|---:|---:|
| 0.100 | 0.020 | −0.001595412 | +0.001595968 | 5.56832×10⁻⁷ | −3.60671×10⁻⁶ |
| 0.050 | 0.010 | −0.001595875 | +0.001596013 | 1.37202×10⁻⁷ | −8.58326×10⁻⁷ |
| 0.025 | 0.005 | −0.001595991 | +0.001596025 | 3.41757×10⁻⁸ | −2.11859×10⁻⁷ |

The body impulse converges across the three resolutions. Both the momentum residual and relative energy residual decrease by approximately a factor of four per halving of Δx in this refinement sequence, consistent with second-order discretisation behaviour for this smooth benchmark.

This is a convergence diagnostic, not a formal error bound. The reference output is stored at tools/field_recoil_reference_results.json.

## 9. Automated prototype tests

The independent Python unit tests are in tools/test_field_recoil_1d_prototype.py. Seven tests were executed successfully:

1. Zero coupling produces no body impulse.
2. Reversing the packet reverses the body's momentum response.
3. Body and field momentum changes balance within the stated finite-grid tolerance.
4. The body's trajectory contains a transient forward excursion before final short-run recoil.
5. A longer run demonstrates that the recoil is not settled: body momentum changes sign again.
6. Relative energy residual decreases under time-step refinement.
7. An over-large time step is rejected by the input guard.

**Execution result:** 7 tests passed. These tests exercise the research prototype only; they do not run the website's TypeScript test suite, the Arcana engine, a physical experiment or a mana model.

## 10. What the prototype establishes

Within the stated toy model, it establishes:

- a local matter interaction can exchange momentum between a directed field configuration and a body;
- the field's momentum changes by the opposing amount to the body's momentum change, within numerical error;
- no air, water or ground term is required for this exchange;
- reversing the initial packet direction reverses the body's momentum response;
- zero coupling removes the body impulse;
- energy and momentum diagnostics converge under refinement;
- the body force follows from the same Hamiltonian as the field source.

It does **not** establish a reliable propulsion technique. The first pulse creates a transient body response and a later momentum reversal. The model has not isolated a clean outgoing exhaust mode or a stable field reservoir that can be deliberately depleted and replenished.

## 11. What remains unproven

The prototype does not establish:

- that mana obeys this scalar action;
- that the mana field has this positive mass parameter or a massive Klein–Gordon branch;
- that the chosen coupling window represents biological susceptibility;
- that the interaction strength or field amplitude can be achieved by a caster;
- any SI energy, power, force, thrust, acceleration, speed or range;
- a mana-reserve or mana-throughput cost;
- vacuum propagation in the full mana ontology;
- a finite source/replenishment model for repeated long-duration operation;
- three-dimensional steering or arbitrary trajectory control;
- body, organ, passenger or carried-load protection;
- aerodynamic heating, shock, debris or environmental effects;
- braking, landing or safe arrival;
- compatibility with a relativistic matter action;
- the full internal-component multiplet or its symmetry;
- a physically correct matter coupling derived from the biological interface.

The periodic numerical domain is a mathematical boundary condition, not a physical momentum reservoir. The packet remains away from the boundary during the accepted runs. The model has no environment reaction term; the observed exchange is between the body and the field.

## 12. Next research phase: open-boundary recoil and pulse shaping

Phase 8EC should not jump to three dimensions yet. The next bottleneck is to distinguish a transient bound field/body oscillation from a genuine outgoing momentum-carrying disturbance.

The next prototype should:

1. Replace the periodic domain with an open domain and an absorbing layer whose energy and momentum flux are explicitly measured.
2. Derive the boundary flux from the same stress-energy tensor; an absorber must not become a hidden momentum sink.
3. Separate the near-field configuration bound to the body from propagating outgoing modes.
4. Test asymmetric and multi-lobed initial packet profiles, but derive each profile's energy and momentum rather than prescribing a force.
5. Track the body momentum after the outgoing pulse has left the interaction region.
6. Determine whether a finite near-field reservoir can be deliberately depleted, reconfigured and replenished.
7. Run repeated acceleration/braking cycles and verify cumulative energy and momentum accounting.
8. Reject a candidate if the body merely oscillates or if the apparent thrust comes from a numerical boundary.

Only after a clean one-dimensional propulsion stroke is demonstrated should the model add three-dimensional steering, finite-body stresses, coupled movement-envelope protection, environmental flow, sensing and braking.

## 13. Spatial capability hierarchy remains unchanged

- **Tier A — mortal movement:** continuous high-speed travel through ordinary space. This prototype is relevant only to a candidate propulsion subsystem.
- **Tier B — PACT:** portal/spatial-connection transit, a separate mechanism.
- **Tier C — god-tier true teleportation:** direct spatial relocation, not derived from the propulsion field or ordinary speed.

The mortal technique is still intended to be learnable, repeatable and controllable. It is not true teleportation, and this prototype does not grant mortals direct relocation.

## 14. Reproducibility

Install the research dependency:

    python -m pip install -r tools/requirements-propulsion-research.txt

Run the default model:

    python tools/field_recoil_1d_prototype.py

Run spatial refinement and the longer diagnostic:

    python tools/field_recoil_1d_prototype.py --convergence

Reverse the packet direction:

    python tools/field_recoil_1d_prototype.py --direction -1

Run the unit tests:

    python -m unittest discover -s tools -p 'test_field_recoil_1d_prototype.py' -v

## 15. References

1. Magic System v3.0, project canonical source, especially §§1–2, 4, 8, 10 and 21.
2. Arcane Incantations v1.9, project canonical resource-accounting contract.
3. Phase 8EA, “Minimal mana-field action and matter-coupling benchmark for propulsion” (this commit corrects its §6 momentum-density sign).
4. David Tong, Lectures on Quantum Field Theory, §1.3, for translation symmetry and field-theory Noether currents: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
5. H. Allaman et al., Quantum Field Theory: Lecture Notes, EPFL, for canonical scalar-field Hamiltonian and stress-energy examples: https://www.epfl.ch/labs/lptp/wp-content/uploads/2022/05/NewQFTLectureNotes.pdf

These sources support the mathematical field-theory framework. They do not establish mana or magical propulsion.

## 16. Blocked acceptance cases

P8EB-001–P8EB-026 record the remaining specification gates: Hamiltonian consistency; reciprocal field/body coupling; derived force; corrected momentum sign; packet direction reversal; zero-coupling control; energy accounting; momentum accounting; spatial convergence; time-step convergence; finite domain; boundary isolation; finite propagation; dimensionless-only parameter policy; no environmental reaction; no reactionless propulsion; no free energy; no mana-to-joule conversion; no biological immunity; no repeated-use assumption; separate braking; separate CME protection; separate PACT; separate god-tier teleportation; no claim of physical validation; and no treating transient recoil as a settled propulsion stroke.

**Acceptance status:** the dimensionless 1-D field–matter exchange prototype and its seven unit tests passed. Full mana-model and sustained-propulsion acceptance remain blocked by the missing canon-compatible matter action, mana field parameters, open-boundary radiation flux, reservoir/replenishment model, 3-D stability and biological protection.
