# WP-B4.6 — Analytical Prototypes for Mana–Matter Interaction

**Status:** Three symbolic analytical prototypes derived. **Canon effect:** NONE. **Mana field model selected:** NONE. **Numerical simulation authorised:** NO.  
**Date:** 2026-12-27 · **Predecessor:** WP-B4.5

## 1. Purpose and boundaries

This report tests the WP-B4.4/WP-B4.5 hybrid architecture against three minimal mechanisms: (A) mechanical momentum exchange, (B) causal information acquisition by a physical sensor, and (C) mana-dependent susceptibility of a material or biological target. These are symbolic consistency tests, not evidence that mana actually supports any mechanism. No field type, component count, units, coefficients, potential, coupling law or SI parameter is selected. Reduced coordinates are illustrative only.

## 2. Shared mathematical contract

Let \(\Psi_M\) be the unspecified mana field, \(q\) target physical degrees of freedom, and \(R\) any explicitly modelled reservoir. A schematic action is

\[
S=S_M[\Psi_M]+S_q[q]+S_R+S_{\rm int}[\Psi_M,q],\qquad
\mathcal L_{\rm int}=-\lambda\mathcal O_M[\Psi_M]\mathcal O_q[q].
\]

The interaction is a template; derivative couplings, indices, constraints and multiple operators may change its form. Varying one total action must produce both mana-side source and target-side response. A one-way force imposed only on the target is insufficient.

Every prototype must satisfy: (i) zero-coupling recovery as \(\lambda\to0\); (ii) no response before a causal disturbance arrives; (iii) energy and momentum accounting across mana, target, reservoirs and boundaries. Damping/noise in a reduced model requires an explicit bath/source before the total system is called closed. The canon's \(v_M\le c\) remains a constraint, but whether it means front speed, signal speed or another characteristic is unresolved.

## 3. Prototype A — Mechanical momentum exchange

### Reduced model

Represent a target body by \(X(t)\), \(P(t)\), mass parameter \(m\), and ordinary potential \(U(X)\). Let

\[
H_{\rm int}(X,\Psi_M)=\lambda W(X,\Psi_M),\quad
\dot X=P/m,\quad
\dot P=-U'(X)-\partial_XH_{\rm int}.
\]

The mana-attributable force and impulse are

\[
F_{M\to q}=-\partial_XH_{\rm int},\qquad
I_{M\to q}=\int_{t_0}^{t_1}F_{M\to q}\,dt.
\]

The ordinary force \(-U'(X)\) is separate and cannot be counted as mana thrust. \(W\) is a reduced collective-coordinate representation; an extended body requires integrating the interaction density over its volume.

### Reciprocal response and ledger

The same interaction enters the field equation,

\[
\mathcal E_M[\Psi_M]+\frac{\delta H_{\rm int}}{\delta\Psi_M}=0,
\]

schematically, including appropriate spatial and derivative structure. The field therefore reacts to the body.

For a closed translation-invariant system,

\[
\frac{d}{dt}(P_q+P_M+P_R)=0,\qquad
\Delta P_q+\Delta P_M+\Delta P_R+I_{\partial V}=0.
\]

\(P_M\) includes mana momentum density and stress/momentum flux; \(P_R\) is any other included subsystem; \(I_{\partial V}\) is integrated boundary momentum flux with sign fixed by the eventual stress-tensor convention. Body impulse must be balanced by field momentum change, boundary flux and/or another subsystem. Likewise,

\[
\Delta E_q+\Delta E_M+\Delta E_R+E_{\partial V}=0,
\]

with interaction energy counted once. Reduced damping transfers energy to an explicit reservoir.

### Acceptance conditions

- \(\lambda=0\) gives no mana force.
- Reversing relevant field momentum flux or interaction gradient reverses impulse in a symmetric test.
- Force depends on local allowed data or a separately justified finite-range kernel, not instantaneous remote state.
- Response obeys finite propagation and the existing causal constraint.
- Energy/momentum ledgers close with stress, boundary flux and reservoirs included.
- The coupled operating point has no unaccounted exponentially growing mode; positive quadratic energy is a useful sufficient local test where applicable, not a universal proof.

**Establishes:** reciprocal mechanical exchange is representable without selecting mana field type.  
**Does not establish:** actual mana–momentum coupling, force magnitude, acceleration capability, thrust efficiency, accepted propulsion or teleportation.

## 4. Prototype B — Causal informational response

### Physical receiver

Let \(s(t)\) be a physical sensor state and \(h_M(t)\) the effective signal delivered after field propagation and coupling. A minimal response is

\[
\dot s(t)=f_s(s,t)+\int_{-\infty}^{t}K_s(t,t')h_M(t')\,dt'+\xi(t),
\]

where \(K_s\) is a causal kernel and \(\xi\) sensor noise. \(K_s(t,t')=0\) for \(t'>t\). The signal must be generated at a source, propagate under the field's unknown dynamics, then couple to the receiver. Field propagation and receiver bandwidth jointly constrain acquisition.

### Four distinct stages

1. **Acquisition:** a signal interacts with a sensor and changes its state.
2. **Storage:** the changed state persists through a stable memory degree of freedom, with physical maintenance/resource costs.
3. **Transmission:** a record travels through a channel with finite delay, capacity and noise.
4. **Interpretation:** a cognitive system maps the record into concepts/decisions using its processing architecture and prior knowledge.

Acquisition does not guarantee accurate storage, error-free transmission or correct interpretation. A large raw stream may overwhelm a receiver, not make it omniscient.

### Limits and character compatibility

A real receiver has finite bandwidth \(B_s\), dynamic range and resolution. A schematic record is

\[
y(t)=\mathcal Q_{\Delta,R}\{s(t)\}+n(t),
\]

with finite quantisation/range and noise. Useful information rate is bounded by receiver/channel capacity. Signal-to-noise ratio, observation duration, bandwidth and measurement disturbance limit resolution. Measurement may exchange energy or momentum with source and sensor; unlimited resolution with zero disturbance is not assumed.

This framework can accommodate Witness only if its breadth is supported by an extraordinary but physical acquisition pathway, defined access conditions and finite processing/attention. It neither derives Witness's full canon scope nor requires ordinary sensors. It does rule out unmediated access to information without a channel.

Logos remains limited to acquired information, the user's accessible memories and its own stored knowledge. It gains no facts about unobserved events merely by being internal. Even if Witness supplies high-volume data, Logos must prioritise, process and interpret it; acquisition is not comprehension.

### Acceptance conditions

- Zero coupling means no mana-derived sensor signal.
- Remote changes are not registered before the causal signal arrives.
- Detail outside bandwidth/resolution is attenuated, aliased or lost.
- Noise/uncertainty is represented unless an ideal limit is specifically justified.
- Back-action and energy/momentum transfer appear in the ledger.
- Acquisition, storage, transmission and interpretation are separately testable.

**Establishes:** causal, bounded information acquisition is representable.  
**Does not establish:** omniscience, universal remote access, perfect measurement, unlimited memory or a complete explanation of Witness/Logos.

## 5. Prototype C — State-dependent susceptibility

### Response modification

Let \(z\) be target state, \(u\) an ordinary physical drive, and \(h_M\) a local mana-dependent control variable:

\[
\dot z=F(z,u;\chi(h_M)),\qquad R=\chi(h_M)u
\]

for a small-response linear regime. \(\chi\) is a susceptibility/constitutive parameter, not an energy source. Real targets eventually saturate, change phase, break down or leave the approximation's range.

### Threshold example: no free energy

If target states A and B are separated by barrier \(\Delta E_0\), mana might modify it:

\[
\Delta E_{\rm eff}=\Delta E_0-\delta\Delta E(h_M).
\]

This can make a transition more or less accessible under ordinary drive or thermal fluctuation. It does **not** supply the energy difference between A and B. If B has higher energy, the drive, mana field, reservoir or another explicit source supplies it; if B is lower, released energy must go somewhere:

\[
\Delta E_{\rm target}+\Delta E_M+\Delta E_R+W_{\rm external}=0.
\]

Susceptibility can change how readily a process occurs, not create its energy.

### Saturation, stability and memory

An illustrative bounded response is

\[
R(u,h_M)=R_{\max}\tanh\!\left(\frac{\chi(h_M)u}{R_{\max}}\right).
\]

This is not a selected constitutive law. For \(\dot z=F(z;h_M)\), stationary state \(z_*\) is locally stable when all eigenvalues of \(D_zF(z_*;h_M)\) have negative real parts. Positive-real-part eigenvalues indicate linear instability. Hysteresis is justified only by explicit slow internal variables, metastability or irreversible rearrangement; any memory variable requires its own evolution and energy/dissipation ledger.

Changing susceptibility generally back-reacts on the field through the same interaction. The caster cannot prescribe arbitrary \(\chi\) everywhere without a source, finite propagation, coupling strength and control cost. Rapid modulation may excite unwanted modes or destabilise the target.

### Acceptance conditions

- Zero coupling removes the mana-dependent susceptibility shift.
- Response saturates or the linear model's failure range is explicit.
- Threshold changes do not create transition energy; every transition has a source and sink.
- Mana reacts to the target rather than acting as an inexhaustible external parameter.
- Coupled target/field stability is evaluated.
- Hysteresis requires an explicit memory variable and dissipation/resource accounting.

**Establishes:** mana-dependent response modification is representable without equating susceptibility with energy creation.  
**Does not establish:** that mana can alter every material property, biological capability, reaction rate or phase threshold, or the attainable range.

## 6. Cross-prototype synthesis

| Requirement | Mechanical | Informational | Susceptibility |
|---|---|---|---|
| Target variable | Body momentum | Sensor state | Material/internal state |
| Mana role | Reciprocal force/impulse | Causal signal | Response-parameter control |
| Main limits | Momentum/energy ledger | Delay, bandwidth, noise, resolution | Stability, saturation, energy source |
| Zero coupling | No mana force | No mana signal | No response shift |
| Failure mode | Hidden/unbalanced force | Acquisition mistaken for omniscience | Threshold mistaken for free energy |

The prototypes are compatible because they use one interaction architecture with different target observables and response laws. They do not imply that every target/caster accesses all three. A single configuration activating multiple operators is a further cross-coupling hypothesis requiring its own derivation.

## 7. Findings and unresolved questions

The architecture passes a **formal representability** test at this abstraction level: mechanical exchange can be reciprocal; information acquisition can be causal and finite-capacity; susceptibility can change response without creating energy when sources and sinks are explicit. This is conditional mathematical compatibility, not validation of fictional mana.

Unresolved: (1) field type/component count; (2) free action, vacuum and constitutive dynamics; (3) mana momentum density/stress/boundary flux; (4) concrete field and target operators; (5) coupling rules, strengths, ranges and material dependence; (6) Witness's specific acquisition mechanism; (7) casting resource and biological interface costs; (8) precise interpretation of \(v_M\le c\); (9) direct mana–spacetime coupling, a separate unproven branch not needed here.

## 8. Next stage — WP-B4.7 synthesis and architecture gate

Compare these prototypes against WP-B3.5 model-selection gates in a traceable operator/assumption matrix. Separate architecture-level requirements, mechanism-specific hypotheses and matters requiring owner decisions/source recovery. Do not select field type, component count, vacuum, coefficients or spacetime coupling. Recommend the minimum decisions required before a concrete field–matter model is selected. Multi-component simulation remains blocked until WP-B3.5 prerequisites are met.

## 9. Method references

These support mathematical methods only, not fictional mana or its couplings:

- David Tong, *Quantum Field Theory*, University of Cambridge: https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html
- MIT OpenCourseWare, *Linear Response Theory*, 5.74: https://ocw.mit.edu/courses/5-74-introductory-quantum-mechanics-ii-spring-2009/resources/mit5_74s09_lec07/
- Institute of Physics, University of São Paulo, *Classical field theory, Noether theorem, Tμν*: https://strings.itp.ac.ru/Lecture-Notes/CFT.pdf

**Final status:** symbolic analytical prototypes complete. No code, numerical simulation, mana parameterisation or canon change is claimed.
