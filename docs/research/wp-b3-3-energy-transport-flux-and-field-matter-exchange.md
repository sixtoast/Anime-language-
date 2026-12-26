# WP-B3.3 — Energy Transport, Flux and Field–Matter Exchange

**Status:** Provisional analytical extension; no mana energy law selected  
**Date:** 2026-12-26  
**Finding:** WPB33-ENERGY-TRANSPORT-01  
**Canon effect:** NONE · **Implementation effect:** NONE  
**Prerequisites:** WP-B0, WP-B1, WP-B2, WP-B2.1, WP-B3.1, WP-B3.2; Phase 8EA, Phase 8DZ and Phase 8EF  
**Scope:** Noether energy, multi-mode energy density and flux, group/energy velocity, anisotropic transport, dispersive and lossy media, interfaces, absorption, reciprocal matter exchange and propulsion energy accounting.

## 1. Executive result

WP-B3.3 derives the energy ledger required to interpret mana disturbances as physical carriers of energy.

1. For a time- and space-translation-invariant quadratic multi-component field, the same action gives both energy density and energy flux.
2. The local energy equation is a continuity equation. Energy inside a region changes through boundary flux or explicit exchange with other degrees of freedom.
3. In a lossless homogeneous normal-mode problem, energy-transport velocity equals group velocity under the assumptions of the Hermitian eigenmode problem. This is not universal in absorbing, active, strongly dispersive or spatially nonlocal systems.
4. In anisotropic media, flux and group velocity are vectors; energy flow need not be parallel to the wave vector.
5. Attenuation is not energy destruction. Energy transfers to material degrees of freedom, reservoirs, heat, other modes or outgoing channels.
6. Matter coupling requires an interaction-energy ledger. Field energy, matter energy and interaction energy must not be conflated.
7. Reflection, transmission, absorption and mode conversion must be accounted for through fluxes and storage on both sides of an interface.
8. Phase 8EF is a scalar one-dimensional numerical accounting prototype, not validation of multi-component mana energy transport, physical units, biological coupling or propulsion.

**Conclusion:** energy transport is mathematically well-defined in the benchmark, but actual mana energy density, flux law, matter-coupling power, mode spectrum and usable energy supply remain unspecified. No mana energy law, conversion efficiency, spell cost or propulsion capability is selected.

## 2. Evidence boundary and assumptions

### 2.1 Source-supported project statements

WP-B1 records that mana is a physical field \(\Psi_M(x,t)\), ordinarily near equilibrium; meaningful magical configurations are organised excitations; disturbances propagate finitely under the current canonical bound \(v_M\leq c\); mana may carry energy but is not energy or free energy; closed systems conserve total energy and momentum; and mana interacts with physical systems through mechanisms that must be specified. Biological control generates physical control patterns; mana does not interpret semantic intent.

These statements do not define a complete mana energy functional, flux, physical unit conversion, absorption coefficient, coupling power or replenishment source.

### 2.2 Benchmark assumptions

Unless stated otherwise, use flat spacetime, metric signature \((+,-,-,-)\), natural units \(c=\hbar=1\), real spacetime-scalar component coordinates \(\eta^A\), a local time-independent two-derivative action, constant symmetric kinetic matrices, positive temporal kinetic form, a homogeneous stationary background and no gauge constraints. These are calculational assumptions, not mana microphysics. The internal index \(A\) is not a spatial vector index.

## 3. Energy density and flux from the same action

### 3.1 General quadratic multi-component benchmark

Take the quadratic action density from WP-B3.2:

\[
\mathcal L_M=
\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
-\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
-V_M(\boldsymbol\eta).
\]

The canonical momentum is

\[
\boldsymbol\pi=K_t\dot{\boldsymbol\eta}.
\]

The Hamiltonian density is

\[
\boxed{
u_M=\boldsymbol\pi^T\dot{\boldsymbol\eta}-\mathcal L_M
=\frac12\dot{\boldsymbol\eta}^{T}K_t\dot{\boldsymbol\eta}
+\frac12\partial_i\boldsymbol\eta^{T}K^{ij}\partial_j\boldsymbol\eta
+V_M(\boldsymbol\eta).
}
\]

For this sign convention, the energy-flux vector is

\[
\boxed{
S_M^i=-\dot{\boldsymbol\eta}^{T}K^{ij}\partial_j\boldsymbol\eta.
}
\]

The uncoupled field equation is

\[
K_t\ddot{\boldsymbol\eta}
-\partial_i(K^{ij}\partial_j\boldsymbol\eta)
+\nabla_\eta V_M=0.
\]

Multiplying by \(\dot{\boldsymbol\eta}^{T}\) and applying the product rule gives

\[
\boxed{\partial_tu_M+\partial_iS_M^i=0.}
\]

This is the local energy continuity equation: the time-translation Noether identity for this translation-invariant model. The energy density and flux are derived together, not chosen independently.

### 3.2 Canonical Lorentz-invariant scalar multiplet

For

\[
\mathcal L_M=\frac12\partial_\mu\phi^A\partial^\mu\phi_A-V_M(\phi),
\]

the expressions reduce to

\[
u_M=\frac12\dot\phi^A\dot\phi_A
+\frac12\nabla\phi^A\cdot\nabla\phi_A+V_M(\phi),
\]

\[
\mathbf S_M=-\dot\phi^A\nabla\phi_A
\]

in natural units. Restoring conventional units requires consistent field and coordinate normalisation; the project must not insert SI values until the mana field's dimensions and normalisation are fixed.

### 3.3 Finite-region energy accounting

For a fixed spatial volume \(\Omega\),

\[
\frac{d}{dt}\int_\Omega u_M\,d^3x
=-\oint_{\partial\Omega}\mathbf S_M\cdot d\mathbf A.
\]

The outward normal convention is used. Positive outward flux reduces the energy remaining inside; inward flux increases it. Energy leaving a caster's control volume has crossed its boundary; it has not vanished.

## 4. Worked check: energy velocity and group velocity

For one canonical scalar mode,

\[
\omega^2=c_M^2k^2+\omega_0^2,
\qquad
\eta=A\cos(kx-\omega t),
\]

the cycle-averaged quadratic energy density and flux are

\[
\langle u\rangle=\frac{A^2\omega^2}{2},
\qquad
\langle S_x\rangle=\frac{A^2c_M^2\omega k}{2}.
\]

Therefore

\[
v_E=\frac{\langle S_x\rangle}{\langle u\rangle}
=\frac{c_M^2k}{\omega}
=\frac{d\omega}{dk}=v_g.
\]

This is a consistency check for a lossless, homogeneous, single normal mode of the canonical model. It does not establish a universal equality for arbitrary mana media.

## 5. Group velocity, energy velocity and anisotropy

For a normal-mode branch \(\omega_a(\mathbf k)\),

\[
\mathbf v_{g,a}=\nabla_{\mathbf k}\omega_a(\mathbf k).
\]

Define energy velocity for a lossless wave by

\[
\mathbf v_{E,a}=
\frac{\langle\mathbf S_a\rangle}{\langle u_a\rangle},
\]

where numerator and denominator are averaged consistently and include energy stored in all degrees of freedom participating in the conservative wave.

In the standard Hermitian lossless eigenmode setting, a variational identity connects eigenfrequency derivatives to flux divided by energy. MIT's nanophotonics course derives this equality for a stated class of real, nondispersive periodic media; a 2018 study derives power and energy transport for a specified spatially dispersive electromagnetic formulation. These are supporting examples, not universal theorems for every constitutive law.

In anisotropic media, \(\mathbf v_g\) and \(\mathbf S\) need not point along \(\mathbf k\). A packet's trajectory, wavefront normal and energy-flow direction can differ. A future mana model with anisotropic response must calculate these vectors rather than assume they coincide.

In absorbing or active media, frequency or wave number may be complex. Then \(\nabla_{\mathbf k}\omega\) can be complex and is not generally an ordinary energy-transport velocity. Calculate real energy flow from the complete energy balance, including dissipation or gain. A large, negative or superluminal formal group velocity in a lossy regime does not by itself show that energy or causal information travels at that speed.

## 6. Frequency-dependent media and attenuation

### 6.1 Stored energy in a dispersive medium

If medium variables are retained as explicit dynamical fields, the combined field-plus-medium action can yield a local total energy density and current. If those variables are integrated out, the mana-only effective equation can become frequency-dependent or temporally nonlocal. Some energy then resides in the eliminated material response.

The correct options are to retain the medium's dynamical variables and derive the total current, or use a validated effective energy formula whose assumptions, frequency range and loss model are stated. Do not count only the propagating field's naive quadratic energy while ignoring energy temporarily stored in the medium.

For some transparent, weakly dispersive systems, specialised stored-energy expressions involve frequency derivatives of constitutive response (the Brillouin treatment is a classic example). It is not a universal formula for mana, particularly in strongly absorbing or spatially nonlocal systems.

### 6.2 Attenuation as transfer, not destruction

Consider a reduced field equation with phenomenological damping:

\[
K_t\ddot{\boldsymbol\eta}
-\partial_i(K^{ij}\partial_j\boldsymbol\eta)
+\nabla V_M+\Gamma\dot{\boldsymbol\eta}=0,
\]

where \(\Gamma\) is positive semidefinite. Multiplying by \(\dot{\boldsymbol\eta}^{T}\) gives

\[
\boxed{
\partial_tu_M+\nabla\cdot\mathbf S_M
=-\dot{\boldsymbol\eta}^{T}\Gamma\dot{\boldsymbol\eta}\leq0.
}
\]

The field-only subsystem loses energy. In a closed physical model, the receiving medium must gain that energy as heat, internal excitation, mechanical work or another represented degree of freedom. If effective damping has negative eigenvalues, it describes gain; the energy source driving that gain must be included.

## 7. Matter coupling and interaction-energy ledger

Let \(\chi\) denote matter degrees of freedom and consider

\[
\mathcal L_{\mathrm{total}}
=\mathcal L_M(\eta)+\mathcal L_{\mathrm{mat}}(\chi)
-U_{\mathrm{int}}(\eta,\chi).
\]

If \(u_M\) excludes interaction energy, the field equation gives

\[
\partial_tu_M+\nabla\cdot\mathbf S_M
=-\dot\eta^A\frac{\partial U_{\mathrm{int}}}{\partial\eta^A}.
\]

For matter energy excluding interaction energy, a corresponding matter model gives

\[
\partial_tu_{\mathrm{mat}}+\nabla\cdot\mathbf S_{\mathrm{mat}}
=-\dot\chi^r\frac{\partial U_{\mathrm{int}}}{\partial\chi^r}.
\]

The interaction energy changes according to

\[
\partial_tU_{\mathrm{int}}
=\dot\eta^A\frac{\partial U_{\mathrm{int}}}{\partial\eta^A}
+\dot\chi^r\frac{\partial U_{\mathrm{int}}}{\partial\chi^r}.
\]

Adding the three equations cancels the exchange terms:

\[
\boxed{
\partial_t(u_M+u_{\mathrm{mat}}+U_{\mathrm{int}})
+\nabla\cdot(\mathbf S_M+\mathbf S_{\mathrm{mat}})=0
}
\]

under the stated assumptions and in the absence of external drive or boundary sources.

**Important:** field energy loss is not automatically equal at every instant to matter energy gain. Interaction energy can temporarily increase or decrease. Only the complete ledger is guaranteed to close.

If the interaction or background is externally driven, the driver supplies or removes power. Include it before claiming a closed-system conservation law. A spell's control process is not energetically free merely because its interface is biological or its control pattern is described symbolically.

Force and power are also distinct. A force density describes momentum transfer; mechanical power density depends on matter velocity, \(p_{\mathrm{mech}}=\mathbf f\cdot\mathbf v\). A force can be nonzero while instantaneous mechanical power is zero. Heating or internal excitation can receive energy without bulk translational work. A mana–matter law must therefore provide both momentum and energy exchange.

## 8. Interfaces, reflection, transmission and mode conversion

For a control volume surrounding an interface, account for incident, reflected and transmitted field flux; energy stored in interface or bound modes; energy transferred to interface material; dissipative heating; and external work.

For a stationary, lossless interface with no change in stored energy, total incident power equals total outgoing power after summing all modes and channels. A single mode's transmitted amplitude need not conserve its own energy separately: conversion into another mode is allowed if the total ledger closes.

A time-dependent interface can supply or remove energy; include its driving agent's work. The same applies to a candidate-C domain wall: reflection, transmission, wall excitation and conversion depend on the specified wall profile and coupling. Multiple minima alone do not determine the energy partition.

## 9. Candidate A/B/C comparison

- **Candidate A — isolated equilibrium:** all modes are massive in the simplest model. Packets transport energy according to their dispersion; group and energy velocities coincide only under the lossless canonical assumptions.
- **Candidate B — continuous internal symmetry:** in the ideal exact-global-U(1) example, radial and angular modes have different mass gaps. Both carry energy. A massless angular mode is not an infinite-energy or zero-cost channel; its energy depends on amplitude, gradients, boundaries and matter coupling. Explicit symmetry breaking changes the spectrum.
- **Candidate C — discrete multiple minima:** bulk modes transport energy, while a domain wall can store energy in its profile and exchange energy with incident disturbances. A complete calculation includes wall energy, motion, internal excitations and outgoing flux.

No candidate is selected.

## 10. Field-recoil propulsion energy requirements

Phase 8DZ retains field-recoil propulsion as a preferred research candidate, not a demonstrated ability. A proposed stroke must identify:

1. preparation energy for the initial near-field configuration;
2. energy stored in the caster–field interaction region;
3. energy carried away by outgoing mana disturbances;
4. caster and carried-load mechanical and internal energy changes;
5. residual energy in bound or near-field modes;
6. environmental transfer, including heat and mechanical work;
7. control losses in the biological interface, mana channels or medium;
8. a physical source if the process is repeated.

For a closed system, a consistent ledger is

\[
\Delta E_{\mathrm{caster}}
+\Delta E_{\mathrm{field}}
+\Delta E_{\mathrm{interaction}}
+\Delta E_{\mathrm{environment}}
+\Delta E_{\mathrm{control}}=0.
\]

Terms must be defined over one consistent boundary and must not double-count subsystems. If the control subsystem is already included in the caster or environment term, do not add it again. This is an accounting identity, not a thrust equation. It gives no numerical performance, efficiency, maximum speed or safe acceleration.

Energy conservation alone does not establish the caster's impulse, the outgoing field momentum, a stable emission mode, bodily tolerance, control bandwidth or repeated-stroke replenishment. Those require WP-B3.4 and separate biological and movement acceptance work.

## 11. Relationship to Phase 8EF

Phase 8EF defines a dimensionless one-dimensional scalar toy energy and separates physical computational-boundary flux from SAT work. Its nine isolated tests demonstrate closure of the chosen discrete ledger and reduction of its energy residual under time-step refinement in the tested fixture.

This is numerical-method evidence, not evidence that the toy scalar is actual mana, that it has SI units or a calibrated mana-energy conversion, that biological coupling exists, or that a real mana mode transports energy at the simulated rate. WP-B3.3 does not modify that prototype or claim new simulation results.

## 12. Open questions and evidence gates

| Open question | Why it matters | Required evidence |
|---|---|---|
| What is the complete mana action and field normalisation? | Defines physical energy density and units. | Owner-approved field ontology and action or constitutive model. |
| What is the matter interaction potential/current? | Determines reciprocal power and force. | Explicit matter action and coupling derivation. |
| Does the medium store energy dynamically? | Prevents hidden energy in effective response. | Microscopic medium variables or validated effective energy formula. |
| What are the allowed loss channels? | Determines attenuation, heating and efficiency. | Passive response model and total energy balance. |
| Does group velocity equal energy velocity for each mana branch? | Determines packet energy transport. | Hermitian mode problem and mode-normalised flux calculation. |
| What prepares and replenishes propulsion configurations? | Determines repeated-stroke feasibility. | Preparation/replenishment source and energy budget. |
| Does the energy ledger close alongside momentum? | Prevents a false recoil mechanism. | Joint field–matter stress-energy and numerical convergence evidence. |

## 13. Recommended next stage

**WP-B3.4 — Momentum Transport, Stress and Field–Matter Impulse Exchange.**

Derive momentum density and stress for the same multi-component action; distinguish canonical and symmetric stress-energy where relevant; include anisotropic and dispersive modes; derive interaction force on matter and reciprocal field balance; handle boundary traction and momentum flux; and construct the joint energy–momentum ledger required by Phase 8DZ.

Only after B3.4 should the project decide whether to extend the scalar 1-D numerical prototype to a multi-component anisotropic field. That extension should be driven by the derived action and coupling, not invented mana parameters.

## 14. Research references

These sources support general methods; none is evidence about mana itself.

1. Durham University lecture notes, *The Stress-Energy Tensor* — derives stress-energy as the Noether current of spacetime translations and relates its time component to the Hamiltonian.
2. Valery Rubakov and Stephen Wilson, *Classical Theory of Gauge Fields*, §2.8 — Noether energy and momentum integrals for classical fields.
3. MIT OpenCourseWare, 18.369 *Mathematical Methods in Nanophotonics* — derives group velocity as flux divided by energy density for a stated lossless, nondispersive periodic-medium setting and discusses limits in dispersive/non-Hermitian systems.
4. A. D. Yaghjian, “Power Flow, Energy Density, and Group/Energy Transport Velocities in Spatially Dispersive Media,” *Radio Science* 53 (2018), DOI: 10.1002/2017RS006489.
5. V. Gerasik and M. Stastna, “Complex group velocity and energy transport in absorbing media,” *Physical Review E* 81, 056602 (2010), DOI: 10.1103/PhysRevE.81.056602.
6. Léon Brillouin, *Wave Propagation in Periodic Structures* — classic treatment of energy flow and group propagation in dispersive systems.

**Final status:** analytical energy-accounting framework only. No mana energy functional, coupling power law, conversion efficiency, spell cost, replenishment mechanism or propulsion performance has been established. Canon and implementation remain unchanged.
