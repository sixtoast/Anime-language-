# WP-B3.4 — Momentum Transport, Stress and Field–Matter Impulse Exchange

**Status:** Provisional analytical extension; no mana momentum law selected  
**Date:** 2026-12-26  
**Finding:** WPB34-MOMENTUM-TRANSPORT-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0, WP-B1, WP-B2, WP-B2.1, WP-B3.1–B3.3; Phase 8EA, Phase 8DZ and Phase 8EF  
**Scope:** Noether momentum, canonical stress and momentum flux, symmetric stress-energy, anisotropic transport, matter exchange, interfaces, impulses and field-recoil requirements.

## 1. Executive result

WP-B3.4 derives the momentum ledger corresponding to the energy framework in WP-B3.3.

1. Spatial translation invariance gives a conserved canonical momentum current. For the quadratic multi-component benchmark, its physical momentum density and momentum-flux tensor can be written explicitly.
2. For a homogeneous isolated field, local momentum conservation is \(\partial_t g_i+\partial_j\Pi_{ij}=0\). Boundary flux transports momentum out of a chosen region.
3. In the canonical Lorentz-invariant scalar benchmark, momentum density, energy flux and group velocity obey the expected relations. For a plane-wave mode, the momentum-flux-to-momentum-density ratio equals group velocity.
4. Anisotropic media require tensorial stress and vector momentum transport. Momentum flow need not be parallel to the wave vector.
5. In a coupled field–matter system, only the total translation-invariant system is guaranteed to conserve momentum. A field-only or matter-only subsystem can exchange momentum with the other subsystem and with the interaction region.
6. A fixed inhomogeneous background or externally supported interface can absorb momentum. Omitting its support creates an apparent violation in the reduced model.
7. Canonical and symmetric stress-energy tensors are not interchangeable by assumption. A symmetric tensor is natural for Lorentz-invariant scalar fields; a Lorentz-breaking constitutive medium needs a specified material/action model before its physical momentum partition is fixed.
8. Field recoil remains a candidate mechanism, not a demonstrated capability. It requires a controllable outgoing momentum flux, a reciprocal impulse on the caster, a closed total ledger and sufficient energy.

**Conclusion:** the benchmark provides a consistent mathematical momentum-accounting framework. The actual mana momentum density, stress, material partition, interaction force, propulsion impulse and performance remain unspecified. No mana ontology or propulsion capability is selected.

## 2. Evidence boundary and assumptions

### 2.1 Source-supported project constraints

WP-B1 records that mana is a physical field \(\Psi_M(x,t)\), normally near equilibrium; meaningful magical configurations are organised excitations; disturbances propagate finitely under the current canonical bound \(v_M\leq c\); mana may carry energy but is not energy or free energy; and closed systems conserve total energy and momentum. These constraints do not specify a complete mana action, momentum density, stress tensor, coupling force, momentum partition in media or physical units.

Phase 8DZ retains field recoil as a preferred research candidate, not a completed propulsion mechanism. Phase 8EF is a dimensionless one-dimensional scalar numerical prototype, not a calibrated mana model.

### 2.2 Benchmark assumptions

Use flat spacetime, metric signature \((+,-,-,-)\), natural units \(c=\hbar=1\), real spacetime-scalar components \(\eta^A\), a local two-derivative action, constant symmetric kinetic matrices, a positive temporal kinetic form, and no explicit spacetime dependence unless stated. The internal index \(A\) is not a spatial vector index.

The anisotropic benchmark may break Lorentz invariance while preserving spatial translation invariance. In that case, the canonical translation currents remain useful, but a Lorentz-covariant symmetric stress-energy tensor must not be assumed.

## 3. Canonical momentum current from spatial translations

### 3.1 Quadratic multi-component field

Use the same Lagrangian as WP-B3.3:

\[
\mathcal L_M=
\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
-\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
-V_M(\boldsymbol\eta).
\]

The canonical field momentum is

\[
\boldsymbol\pi=K_t\dot{\boldsymbol\eta}.
\]

The canonical Noether current for spacetime translations is

\[
T^\mu{}_\nu=
\frac{\partial\mathcal L_M}{\partial(\partial_\mu\eta^A)}
\partial_\nu\eta^A-\delta^\mu{}_\nu\mathcal L_M.
\]

For a homogeneous translation-invariant field, \(\partial_\mu T^\mu{}_\nu=0\) on the equations of motion.

With the convention that physical spatial momentum density is the negative of the mixed component \(T^0{}_i\), define

\[
\boxed{g_i=-T^0{}_i=-\pi_A\partial_i\eta^A.}
\]

The physical momentum-flux tensor is correspondingly

\[
\boxed{
\Pi_{ij}=-T^j{}_i
=(K^{jk}\partial_k\boldsymbol\eta)_A\partial_i\eta^A
+\delta_{ij}\mathcal L_M.
}
\]

The index order is stated explicitly: \(i\) labels the momentum component being transported; \(j\) labels the surface-normal direction across which it flows.

The local momentum continuity equation is

\[
\boxed{\partial_tg_i+\partial_j\Pi_{ij}=0.}
\]

This sign convention agrees with positive momentum for a wave travelling in the positive \(x\)-direction. Alternative tensor/index conventions are common in the literature; equations must be compared only after their conventions are aligned.

### 3.2 Finite-volume impulse balance

For a fixed volume \(\Omega\),

\[
\frac{d}{dt}\int_\Omega g_i\,d^3x
=-\oint_{\partial\Omega}\Pi_{ij}n_j\,dA.
\]

The outward normal is \(n_j\). A positive outward momentum flux reduces the momentum retained in the volume. The integral of momentum flux over time is an impulse.

If a force density \(f_i\) acts on the field subsystem, the balance becomes

\[
\partial_tg_i+\partial_j\Pi_{ij}=f_i,
\]

and

\[
\frac{dP_i^{(\Omega)}}{dt}
=-\oint_{\partial\Omega}\Pi_{ij}n_j\,dA
+\int_\Omega f_i\,d^3x.
\]

The force density is not an independently selectable add-on: it must be derived from the interaction and the degrees of freedom omitted from the chosen subsystem.

## 4. Relationship to energy transport

### 4.1 Canonical Lorentz-invariant scalar benchmark

For

\[
\mathcal L_M=
\frac12\dot\phi^2-\frac12c_M^2|\nabla\phi|^2
-\frac12\omega_0^2\phi^2,
\]

the energy density and energy flux are

\[
u_M=\frac12\dot\phi^2+\frac12c_M^2|\nabla\phi|^2
+\frac12\omega_0^2\phi^2,
\qquad
\mathbf S_M=-c_M^2\dot\phi\nabla\phi.
\]

The momentum density is

\[
\mathbf g_M=-\dot\phi\nabla\phi,
\]

so

\[
\boxed{\mathbf S_M=c_M^2\mathbf g_M.}
\]

This equality belongs to the Lorentz-invariant canonical scalar benchmark. It is not automatically true in a Lorentz-breaking medium or an effective subsystem after material degrees of freedom have been removed.

### 4.2 Plane-wave check

For \(\phi=A\cos(kx-\omega t)\) with

\[
\omega^2=c_M^2k^2+\omega_0^2,
\]

the cycle averages are

\[
\langle g_x\rangle=\frac{A^2\omega k}{2},
\qquad
\langle\Pi_{xx}\rangle=\frac{A^2c_M^2k^2}{2}.
\]

Consequently,

\[
\frac{\langle\Pi_{xx}\rangle}{\langle g_x\rangle}
=\frac{c_M^2k}{\omega}
=\frac{d\omega}{dk}=v_g.
\]

For this lossless canonical mode, momentum transport velocity equals group velocity. This is a worked consistency check, not a universal result for arbitrary dispersive or dissipative media.

The energy and momentum per quantum of a Lorentz-invariant mode satisfy \(E=\hbar\omega\), \(p=\hbar k\), and \(v_g=c_M^2p/E\). For a massless mode, this reduces to \(E=pc_M\). The project must not assign mana quanta or physical values without an approved quantisation and field normalisation.

## 5. Stress, traction and the symmetric tensor question

### 5.1 Canonical versus symmetric

The canonical tensor follows from translation invariance. It need not be symmetric for every field theory. In Lorentz-invariant theories with appropriate spacetime symmetries, an improvement procedure such as Belinfante–Rosenfeld can produce a symmetric tensor with the same conserved total four-momentum under suitable boundary conditions. For scalar multiplets with the standard canonical kinetic term, the familiar tensor is already symmetric.

For the anisotropic \(K^{ij}_{AB}\) model, Lorentz invariance is generally broken. There is no justification for symmetrising the canonical current by hand and then treating the result as a unique physical stress tensor. If a covariant material action or metric coupling is specified, a metric stress tensor may be derived from that full action. Until then, retain the canonical translation current and state its convention.

### 5.2 Mechanical traction

The momentum flux across a surface determines the rate at which momentum crosses that surface. The traction on a material boundary is obtained from the appropriate total stress/flux tensor and the chosen normal convention. The field-only canonical \(\Pi_{ij}\) is not automatically the complete material traction when interaction stresses, bound modes or medium momentum are omitted.

For a stationary interface, the jump in normal momentum flux is balanced by the force on the interface plus any rate of momentum storage in interface degrees of freedom. For a moving interface, include momentum carried by the moving boundary and its work/impulse consistently.

## 6. Field–matter exchange

### 6.1 A conservative local interaction

Let \(\chi^r\) denote matter degrees of freedom and take

\[
\mathcal L_{\mathrm{total}}
=\mathcal L_M(\eta,\partial\eta)
+\mathcal L_{\mathrm{mat}}(\chi,\partial\chi)
-U_{\mathrm{int}}(\eta,\chi).
\]

The total canonical translation current contains field, matter and interaction contributions. With the convention above, the interaction contributes \(+\delta^\mu{}_\nu U_{\mathrm{int}}\) to the mixed canonical tensor.

The free-field and free-matter currents separately obey exchange equations:

\[
\partial_\mu T^\mu{}_{\nu,M}
=-\frac{\partial U_{\mathrm{int}}}{\partial\eta^A}
\partial_\nu\eta^A,
\]

\[
\partial_\mu T^\mu{}_{\nu,\mathrm{mat}}
=-\frac{\partial U_{\mathrm{int}}}{\partial\chi^r}
\partial_\nu\chi^r.
\]

The interaction contribution satisfies

\[
\partial_\mu(\delta^\mu{}_\nu U_{\mathrm{int}})
=\partial_\nu U_{\mathrm{int}}
=\frac{\partial U_{\mathrm{int}}}{\partial\eta^A}\partial_\nu\eta^A
+\frac{\partial U_{\mathrm{int}}}{\partial\chi^r}\partial_\nu\chi^r.
\]

Therefore

\[
\boxed{\partial_\mu T^\mu{}_{\nu,\mathrm{total}}=0}
\]

when the full action is translation-invariant and all field and matter equations are satisfied.

This is the exact statement: the total closed system conserves momentum. A subsystem's momentum can change through exchange and boundary flux. Local allocations between “field force”, “matter force” and “interaction stress” depend on the chosen subsystem split, but the total does not.

### 6.2 Inhomogeneous external backgrounds

If the medium profile, boundary, external potential or control apparatus is prescribed as a fixed function of position, spatial translation symmetry is broken for the reduced field-plus-caster model. Its momentum need not be conserved by itself. The support holding that background in place can receive momentum.

A model that treats a wall or medium as immovable while also claiming the field-plus-caster system is closed is inconsistent. Either make the support dynamical or record the external impulse supplied by it.

### 6.3 Reciprocal force requirement

For a proposed mana–matter interaction, derive the force on matter by varying the matter action with respect to its physical degrees of freedom. Derive the field's exchange term from the field equation. Include interaction stress and any medium/support degrees of freedom. Do not simply set a desired caster force and append an equal-and-opposite term unless both follow from one consistent action or constitutive balance law.

## 7. Anisotropic and dispersive momentum transport

In an anisotropic medium, \(\Pi_{ij}\) is generally not isotropic and the momentum flux across a surface depends on its orientation. The wave vector, group velocity, energy flux and momentum flux can point in different directions. A scalar “mana pressure” is therefore insufficient unless isotropy has first been established.

In a dispersive medium, some momentum may reside in the material response rather than in the reduced field variables. The electromagnetic Abraham–Minkowski literature illustrates why field momentum alone can be ambiguous until the medium and its recoil are included. This analogy does not prescribe an Abraham or Minkowski choice for mana; it warns that a field-only momentum density may not be the total physical momentum of a coupled field–medium system.

The full mana model must identify:
- which degrees of freedom are included in the field subsystem;
- which belong to the medium or caster;
- how momentum is stored in interaction and bound modes;
- what stress transports momentum through each interface;
- how all subsystem momenta sum to the conserved total.

## 8. Boundaries, reflection, transmission and domain walls

For an interface control volume, account for incident, reflected and transmitted momentum fluxes; mode conversion; momentum stored in interface modes; interface recoil; and momentum transferred to the support or surrounding medium.

For a stationary, lossless interface with no momentum storage change and no external support impulse, total incoming momentum flux equals total outgoing momentum flux plus the interface's mechanical impulse. A reflected wave can reverse its momentum direction and thereby transfer substantial impulse to the boundary. A transmitted wave can carry momentum away even if its energy transmission is similar to another mode's.

For candidate C, a domain wall can recoil, accelerate, deform or excite internal modes. Its momentum cannot be ignored when a disturbance reflects or converts at the wall. The existence of two minima does not by itself specify wall tension, inertia, mobility or reflection coefficients.

## 9. Field-recoil propulsion requirements

Field recoil is physically plausible as a general class of momentum-exchange mechanism: an object can recoil when it emits a disturbance carrying momentum. Whether mana permits a controllable, efficient, safe and repeatable version remains unproven.

A propulsion stroke must identify:

1. **Initial state:** caster, field, interaction region and medium momenta before the stroke.
2. **Emission:** the outgoing field momentum distribution, direction and integrated flux.
3. **Caster impulse:** the force/impulse transferred through the actual mana–matter coupling.
4. **Residual field:** momentum retained in near-field or bound modes.
5. **Environmental transfer:** momentum given to air, ground, nearby matter, a wall or other medium.
6. **Control apparatus:** reaction momentum of the biological interface or any external support.
7. **Energy compatibility:** the same stroke must satisfy WP-B3.3's complete energy ledger.
8. **Repeatability:** preparation and replenishment must restore a valid initial state without hidden momentum or energy input.

For a closed system,

\[
\boxed{
\Delta\mathbf P_{\mathrm{caster}}
+\Delta\mathbf P_{\mathrm{field}}
+\Delta\mathbf P_{\mathrm{interaction}}
+\Delta\mathbf P_{\mathrm{environment}}
+\Delta\mathbf P_{\mathrm{control}}=0.
}
\]

The terms must form a non-overlapping partition. If interaction momentum is already included in a combined field-plus-caster subsystem, do not count it again. For a simple emission stroke with negligible residual and environmental transfer, the caster's recoil is opposite to the net outgoing field momentum. This is a limiting accounting case, not a proven mana mechanism.

The integrated local balance over a caster-centred control volume is

\[
\Delta\mathbf P_{\mathrm{inside}}
=-\int_{t_0}^{t_1}\oint_{\partial\Omega}
\boldsymbol\Pi\cdot\mathbf n\,dA\,dt
+\int_{t_0}^{t_1}\int_\Omega\mathbf f\,d^3x\,dt.
\]

The force term and stress flux must be derived from the same interaction model. This is the appropriate bridge from field equations to a measurable impulse.

### 9.1 What is not established

This report does not establish:
- the actual mana momentum density or constitutive stress;
- a mana emission mode with a chosen momentum-to-energy ratio;
- the magnitude or direction of caster impulse;
- a propulsion efficiency or maximum acceleration;
- biological tolerance or control bandwidth;
- a repeatable replenishment cycle;
- mortal super-speed or any form of teleportation.

The distinction between mortal high-speed travel, PACT portal transit and god-tier true teleportation remains untouched.

## 10. Candidate A/B/C implications

- **Candidate A — isolated equilibrium:** disturbances carry momentum according to the mode dispersion and stress. All modes are massive in the simplest candidate model; no universal mana momentum-to-energy ratio is implied.
- **Candidate B — continuous internal symmetry:** radial and angular modes can carry momentum. The angular Goldstone mode is not a free momentum source; its packet momentum still has an energy cost and must couple to matter. Explicit symmetry breaking changes its dispersion.
- **Candidate C — discrete multiple minima:** bulk disturbances carry momentum; domain walls and their supports can absorb, reflect or transmit it. Wall recoil and internal excitation belong in the ledger.

No candidate is selected.

## 11. Relationship to Phase 8EF and simulation readiness

Phase 8EF's scalar one-dimensional toy prototype includes a discrete momentum ledger and isolated numerical tests. It is useful evidence that the selected discretisation can close its own tested ledger. It does not validate the multi-component anisotropic stress derived here, mana units, a biological interaction, a physical wall, or propulsion.

A multi-component numerical extension should wait until the owner-approved action/constitutive law and field–matter coupling are sufficiently specified. It should then test:
- continuum and discrete momentum identities independently;
- energy and momentum conservation simultaneously;
- action–reaction exchange with a dynamical caster;
- boundary traction and support recoil;
- spatial and temporal convergence;
- mode conversion and anisotropic propagation;
- zero-coupling null behaviour;
- reversed emission direction and corresponding reversed recoil;
- no unexplained net momentum in a closed system.

No such simulation or tests were run for this report.

## 12. Open questions and evidence gates

| Open question | Why it matters | Required evidence |
|---|---|---|
| What is the complete mana action/constitutive law? | Defines canonical currents and physical stress. | Owner-approved ontology and action or constitutive equations. |
| Is Lorentz invariance exact, emergent or broken by a medium? | Determines whether symmetric relativistic stress-energy applies. | Explicit spacetime symmetry and background specification. |
| What momentum belongs to the mana field versus medium? | Prevents incomplete field-only recoil accounting. | Dynamical medium model and total stress-energy. |
| What is the matter coupling? | Determines reciprocal impulse and force. | Explicit matter action and derived exchange identity. |
| What is the momentum carried by each mode? | Determines recoil per emitted energy. | Mode-normalised momentum and energy flux. |
| How do interfaces and domain walls respond? | Determines reflection, transmission and support impulse. | Dynamical interface/wall model. |
| Does the propulsion ledger close under refinement? | Needed before physical performance claims. | Coupled energy–momentum simulation and convergence tests. |

## 13. Research sequence recommendation

The B3 transport sequence now has four completed analytical stages:
- **B3.1:** propagation, causal fronts and linear wave transport;
- **B3.2:** dispersion, kinetic mixing and internal mode structure;
- **B3.3:** energy transport, flux and field–matter power exchange;
- **B3.4:** momentum transport, stress and field–matter impulse exchange.

The next responsible stage is not to invent mana parameters. It is to consolidate the B3 results into a **WP-B3 synthesis and model-selection gate**. That synthesis should list the exact assumptions shared by the derivations, identify incompatible branches (Lorentz-invariant vacuum versus Lorentz-breaking medium, for example), and specify the minimum owner decisions needed before a numerical multi-component model can be justified.

Only after that gate should the project decide whether to extend Phase 8EF. This prevents the prototype from quietly turning an illustrative benchmark into canon.

## 14. Research references

These sources support general field-theory and momentum-in-medium methods; none is evidence about mana itself.

1. David Tong, *Quantum Field Theory*, §1.3.2 — derives the canonical energy–momentum tensor from spacetime translations and its conserved charges.
2. Heidelberg University, *QFT Lecture Notes*, Chapter 2 — derives the scalar-field energy–momentum tensor and conserved four-momentum.
3. P. Deligne and D. Freed, *Classical Field Theory* — explains physical energy and momentum components, including the sign convention for spatial momentum density.
4. Cambridge University Press, Horatiu Nastase, *Classical Field Theory*, Chapter 14 — discusses canonical versus symmetric stress-energy and Belinfante improvement.
5. Douglas H. Bradshaw, Zhimin Shi, Robert W. Boyd and Peter W. Milonni, “Electromagnetic momenta and forces in dispersive dielectric media,” *Optics Communications* 283 (2010), DOI: 10.1016/j.optcom.2009.10.056 — demonstrates the need to include dispersive-medium momentum when accounting for emitter/absorber recoil.
6. Ole Miss physics notes, *Stress-Energy or Energy-Momentum Tensors* — concise overview of canonical energy-momentum tensors and their limitations.

**Final status:** WP-B3.4 is an analytical momentum-accounting framework only. No mana stress law, field–matter force law, recoil performance or propulsion capability has been established. Canon and implementation remain unchanged.
