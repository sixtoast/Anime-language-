# Phase 8EB — one-dimensional field-recoil numerical prototype

**Status:** Executed dimensionless numerical proof-of-mechanism for the provisional toy model; not a mana prediction or canon  
**Date:** 2026-12-25 · **Finding:** P8EB-1D-RECOIL-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Production/runtime integration:** none  
**Numerical prototype:** executed · **Unit tests:** 5 passed · **Real-world validation:** none  
**Depends on:** Magic System v3.0 §§1–12, 14–15, 19–21; Incantations v1.9; Phases 8DX–8EA

## 1. Purpose and result

Phase 8EA proposed an action-based internal-component scalar multiplet and a local matter interaction. Phase 8EB takes the simplest one-component branch of that model and numerically evolves a finite-mass body and a mana-like field together.

**Result:** in the dimensionless benchmark, a directed field packet transfers a nonzero impulse to the body. The body momentum change is opposite the packet's momentum change. Reversing the packet direction reverses the body recoil. With zero coupling, the body receives no impulse. Energy and total momentum residuals decrease under spatial/time refinement.

This is the first numerical demonstration inside the research model that the field-recoil mechanism can transfer momentum without an air, water or ground reaction term.

**It does not demonstrate that real mana behaves this way.** The coupling law, field potential, normalisation and all numerical parameters are arbitrary dimensionless choices for a mathematical test. No SI conversion, mana cost, acceleration, speed, thrust, range, biological safety or vacuum capability is inferred.

## 2. Source and convention correction

Magic System v3.0 §§1–2, 4, 8 and 10 requires separation of mana, energy, force, coupling and effect; finite propagation; conservation; and a physical matter-coupling mechanism. It permits internal directional degrees of freedom but does not identify mana as an ordinary spacetime vector.

Phase 8EA's action-based multiplet benchmark is retained. During preparation of the numerical momentum diagnostic, a sign inconsistency was identified in Phase 8EA §6.

For metric signature (+,−,−,−), coordinates x⁰ = ct, and the stress-energy tensor
T^{μν} = h_AB ∂^μ φ^A ∂^ν φ^B − η^{μν}L, the contravariant spatial momentum density is:

T^{0i} = −π_A ∂_i φ^A

Therefore:

P^i = −∫ d³x π_A ∂_i φ^A

Phase 8EA §6 has been corrected in this commit. The earlier positive sign was inconsistent with its own stated metric and contravariant tensor convention. The numerical code uses the corrected sign.

## 3. Reduced one-dimensional model

This prototype deliberately uses one real scalar field φ(x,t), representing one component of the Phase 8EA internal multiplet. This is a dimensional reduction and a test branch, not a claim that the full mana field has one component.

The body is represented by:
- centre coordinate X(t);
- momentum p(t);
- finite positive inertial mass M;
- a smooth, spatially extended coupling window W(x−X).

The field has:
- field value φ(x,t);
- canonical momentum density π(x,t);
- wave speed c_M;
- mass parameter μ.

The first run uses μ = 0, the massless linear branch, to isolate momentum transfer and avoid adding an unneeded dispersion parameter. It does not assert that mana is massless.

The interaction window is a normalised Gaussian:

W(z) = exp[−z²/(2w²)] / (√(2π)w)

on the periodic numerical domain, with periodic distance used only to evaluate the window.

## 4. Hamiltonian and derived equations

The single Hamiltonian for field, body and interaction is:

H = p²/(2M)
  + ∫ dx [½π² + ½c_M²(∂_xφ)² + ½μ²φ²]
  + g∫ dx W(x−X)φ(x,t)

The first integral is the field energy; p²/(2M) is the body's kinetic energy; the final term is the interaction energy. g is a dimensionless coupling in this normalised prototype.

Hamilton's equations give:

∂_t φ = π

∂_t π = c_M²∂²_xφ − μ²φ − gW(x−X)

∂_t X = p/M

∂_t p = g∫ dx W'(x−X)φ(x,t)

The body's force is therefore not an independently inserted thrust curve. It is −∂H/∂X, derived from the same interaction term that sources the field equation.

The reciprocal source term is important. The body affects the field, and the field affects the body. A simulation that prescribed body acceleration while leaving the field unchanged would not test field recoil and is not used here.

## 5. Initial packet and direction

The initial field packet is a Gaussian:

φ(x,0) = A exp[−(x−x₀)²/(2σ²)]

For the massless branch, initialise:

π(x,0) = −s c_M ∂_xφ(x,0)

where s = +1 gives a right-moving packet and s = −1 a left-moving packet.

The packet begins on one side of the body and travels towards it. The body starts at rest. The field and body then evolve together.

The direction-reversal test moves the initial packet to the opposite side and reverses its propagation direction. This tests whether the recoil direction follows the field packet rather than a hard-coded force sign.

## 6. Numerical method

The implementation is in `tools/field_recoil_1d_prototype.py`.

- Spatial domain: periodic finite-difference grid.
- Field spatial operator: centred second-difference Laplacian.
- Field momentum diagnostic: centred first derivative with the corrected T^{0x} sign.
- Field energy diagnostic: forward-difference gradient, consistent with the discrete Laplacian used in the Hamiltonian.
- Time integration: kick–drift–kick velocity-Verlet/leapfrog update of field and body variables.
- Coupling: smooth Gaussian body window.
- Domain guard: rejects runs where the packet would approach periodic wraparound.
- Time-step guard: requires c_M Δt/Δx ≤ 0.5, a conservative stability restriction for this implementation.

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
| μ | 0 | Massless toy branch |
| M | 1 | Dimensionless body mass |
| g | 0.2 | Dimensionless interaction strength |
| w | 0.4 | Coupling-window width |
| A | 0.5 | Initial packet amplitude |
| σ | 1 | Initial packet width |
| |x₀| | 7 | Initial packet offset |

These values are selected to exercise the equations. They are not measured, fitted or proposed as canon.

### Right-moving packet

- Body momentum change: −0.004105185962
- Field momentum change: +0.004105302109
- Total momentum residual: +1.16146×10⁻⁷
- Relative total-energy residual: −8.09314×10⁻⁷
- Body position change: +0.220025917452

The field carries positive initial momentum. Interaction transfers a small opposing impulse to the body. The field's momentum change balances the body's impulse to the reported numerical residual.

### Reversed, left-moving packet

- Body momentum change: +0.004105185962
- Field momentum change: −0.004105302109
- Total momentum residual: −1.16146×10⁻⁷
- Relative total-energy residual: −8.09314×10⁻⁷
- Body position change: −0.220025917452

The sign reversal is symmetric to the displayed precision. This is evidence that the recoil direction is generated by the interaction and packet direction, not a hard-coded acceleration direction.

### Zero-coupling control

With g = 0, the body's momentum change is zero to the test tolerance. The uncoupled field packet does not propel the body.

## 8. Spatial refinement

The convergence suite keeps the dimensionless physical setup and duration fixed while refining Δx and Δt together at a fixed CFL ratio.

| Δx | Δt | Body Δp | Field ΔP | Total momentum residual | Relative energy residual |
|---:|---:|---:|---:|---:|---:|
| 0.100 | 0.020 | −0.004104920 | +0.004105393 | 4.73006×10⁻⁷ | −3.41149×10⁻⁶ |
| 0.050 | 0.010 | −0.004105186 | +0.004105302 | 1.16146×10⁻⁷ | −8.09314×10⁻⁷ |
| 0.025 | 0.005 | −0.004105252 | +0.004105281 | 2.89056×10⁻⁸ | −1.99593×10⁻⁷ |

The body impulse converges across the three resolutions. Both the momentum residual and relative energy residual decrease by approximately a factor of four per halving of Δx in this refinement sequence, consistent with second-order spatial/time discretisation behaviour for this smooth benchmark.

This is a convergence diagnostic, not a formal error bound. The reference output is stored at `tools/field_recoil_reference_results.json`.

## 9. Automated prototype tests

The independent Python unit tests are in `tools/test_field_recoil_1d_prototype.py`. Five tests were executed successfully:

1. Zero coupling produces no body impulse.
2. Reversing the packet reverses the body recoil with equal magnitude to the tested precision.
3. Body and field momentum changes balance within the stated finite-grid tolerance.
4. Relative energy residual decreases under time-step refinement.
5. An unstable/over-large time step is rejected by the input guard.

**Execution result:** 5 tests passed. These tests exercise the research prototype only; they do not run the website's TypeScript test suite, the Arcana engine, a physical experiment or a mana model.

## 10. What the prototype establishes

Within the stated toy model, it establishes:

- a local matter interaction can transfer momentum from a directed field packet to a body;
- the reaction pathway can be carried by the field itself;
- no air, water or ground term is required in this model;
- reversing the packet direction reverses the body's recoil;
- zero coupling removes the body impulse;
- the total momentum and energy diagnostics converge under refinement;
- the body force can be derived from the same Hamiltonian as the field source.

This is enough to justify further research on field-recoil propulsion as a mathematically viable *fictional mechanism candidate*. It is stronger than merely drawing a force arrow, but much narrower than demonstrating a usable propulsion system.

## 11. What remains unproven

The prototype does not establish:

- that mana obeys this scalar action;
- that the mana field has a massless branch;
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

In particular, the periodic numerical domain is a mathematical boundary condition, not a physical momentum reservoir. The packet remains away from the boundary during the accepted run. The model has no environment reaction term; the opposing momentum is in the field.

## 12. Next research gates

### Gate A — improve the matter model

Replace the centre-of-mass point body with a finite deformable body or a covariant matter action. The field coupling must act on the body's physical matter distribution and must preserve reciprocal exchange.

### Gate B — test field branches

Compare:
- massless linear branch;
- massive Klein–Gordon branch;
- multi-component internal multiplet;
- only later, derivative/self-interaction extensions.

Every branch must derive its dispersion relation and stress-energy from its own action.

### Gate C — repeated impulse and reservoir accounting

Run multiple packet/body interactions and track:
- energy in the near field;
- outgoing field energy and momentum;
- body work and kinetic energy;
- residual field state;
- source depletion or replenishment.

Do not assume a field packet can be regenerated for free.

### Gate D — three-dimensional control

Only after the one-dimensional exchange is robust should the model add directional steering, coupled movement-envelope protection, environmental flow, sensing and braking. These remain separate CME functions.

### Gate E — vacuum and causal behaviour

Demonstrate a well-defined asymptotic vacuum/background state, propagating modes, nonzero matter coupling, finite characteristic speed and a closed momentum ledger. The current one-dimensional empty-domain run does not settle the full vacuum question.

## 13. Spatial capability hierarchy remains unchanged

- **Tier A — mortal movement:** continuous high-speed travel through ordinary space. This prototype is relevant only to the candidate propulsion subsystem.
- **Tier B — PACT:** portal/spatial-connection transit, a separate mechanism.
- **Tier C — god-tier true teleportation:** direct spatial relocation, not derived from the propulsion field or ordinary speed.

The mortal technique is still intended to be learnable, repeatable and controllable. It is not true teleportation, and this prototype does not grant mortals direct relocation.

## 14. Reproducibility

Install the research dependency:

```bash
python -m pip install -r tools/requirements-propulsion-research.txt
```

Run the default model:

```bash
python tools/field_recoil_1d_prototype.py
```

Run spatial refinement:

```bash
python tools/field_recoil_1d_prototype.py --convergence
```

Reverse the packet direction:

```bash
python tools/field_recoil_1d_prototype.py --direction -1
```

Run the unit tests:

```bash
python -m unittest discover -s tools -p 'test_field_recoil_1d_prototype.py' -v
```

## 15. References

1. Magic System v3.0, project canonical source, especially §§1–2, 4, 8, 10 and 21.
2. Arcane Incantations v1.9, project canonical resource-accounting contract.
3. Phase 8EA, “Minimal mana-field action and matter-coupling benchmark for propulsion” (this commit corrects its §6 momentum-density sign).
4. David Tong, *Lectures on Quantum Field Theory*, §1.3, for translation symmetry and field-theory Noether currents: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
5. H. Allaman et al., *Quantum Field Theory: Lecture Notes*, EPFL, for canonical scalar-field Hamiltonian and stress-energy examples: https://www.epfl.ch/labs/lptp/wp-content/uploads/2022/05/NewQFTLectureNotes.pdf

These sources support the mathematical field-theory framework. They do not establish mana or magical propulsion.

## 16. Blocked acceptance cases

P8EB-001–P8EB-025 record the remaining specification gates: Hamiltonian consistency; reciprocal field/body coupling; derived force; corrected momentum sign; packet direction reversal; zero-coupling control; energy accounting; momentum accounting; spatial convergence; time-step convergence; finite domain; boundary isolation; finite propagation; dimensionless-only parameter policy; no environmental reaction; no reactionless propulsion; no free energy; no mana-to-joule conversion; no biological immunity; no repeated-use assumption; separate braking; separate CME protection; separate PACT; separate god-tier teleportation; and no claim of physical validation.

**Acceptance status:** the dimensionless 1-D prototype and its five unit tests passed. Full mana-model acceptance remains blocked by the missing canon-compatible matter action, mana field parameters, reservoir/replenishment model, 3-D stability and biological protection.
