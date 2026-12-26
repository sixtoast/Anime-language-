# Phase 8EE — local SBP-SAT field-recoil solver prototype

**Status:** Prototype implemented; four local smoke tests passed; physical propulsion not accepted  
**Date:** 2026-12-26 · **Finding:** P8EE-LOCAL-SBP-SAT-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Prototype:** `tools/field_recoil_sbp_sat_1d.py`  
**Tests:** `tools/test_field_recoil_sbp_sat_1d.py` (4 local tests passed)

## Purpose and scope

Phase 8EC used a periodic Fourier-spectral box with an explicit sponge. Its own report identified absorber-placement sensitivity, unresolved late-time body momentum and the absence of a true non-periodic boundary solver. Phase 8ED specified a local SBP/SAT replacement. Phase 8EE implements the first finite-interval local solver prototype.

This remains a dimensionless 1-D scalar field/body benchmark. It is not proof of mana propulsion, caster safety, repeatable mortal movement, portals or true teleportation.

## Implemented equations

The Hamiltonian benchmark is:

    H = p²/(2M) + ∫ [π²/2 + cM² q²/2 + μ²φ²/2] dx + g∫W(x-X)φ dx

where q represents ∂xφ and π=∂tφ. The first-order system is:

    φ_t = π
    π_t = cM² Dq − μ²φ − gW(x-X) + SAT_π
    q_t = Dπ + SAT_q
    X_t = p/M
    p_t = g∫W_x(x-X)φ dx

The field source and body force derive from the same interaction. There is no prescribed external thrust. Parameters are dimensionless and are not mana constants, SI values, energy conversions, costs or performance estimates.

## SBP spatial operator

The diagonal norm is H=diag(dx/2,dx,…,dx,dx/2). The derivative uses first-order one-sided boundary closures and centred second-order interior differences:

    (Du)_0=(u_1-u_0)/dx
    (Du)_i=(u_(i+1)-u_(i-1))/(2dx)
    (Du)_N=(u_N-u_(N-1))/dx

It satisfies H D + Dᵀ H = B, with B=diag(-1,0,…,0,+1). The implementation includes an identity residual diagnostic; the tested floating-point fixture returned exactly 0.0. This first-order-system reduction does not claim a separate compatible second-derivative SBP operator.

## Characteristic SAT boundary

Define r=π+cM q and l=π−cM q. Incoming l is penalised at the left boundary and incoming r at the right:

    left:  SAT_π=−σl/H_0, SAT_q=+σl/(cM H_0)
    right: SAT_π=−σr/H_N, SAT_q=−σr/(cM H_N)

Their field-energy contributions are −σl² and −σr². The SBP boundary term carries outgoing characteristic flux. The Klein–Gordon mass term means this simple characteristic condition is approximate, not exactly transparent at every frequency. There is no sponge. A complete time-integrated boundary energy/momentum ledger has not yet been implemented.

## Initial state

A dimensionless Gaussian travelling packet is retained for comparison with Phase 8EC. It is a diagnostic excitation, not a stationary dressed-body state or reusable mana reservoir. No preparation protocol, replenishment, bound-mode proof or biological interface is implemented.

## Tests

Four standalone Python unit tests were executed in an isolated local copy of the exact source files before commit:

| Test | Result |
|---|---|
| Diagonal-norm SBP identity | PASS |
| Zero-coupling body-motion null case | PASS |
| Reversed packet direction reverses body response | PASS |
| Outgoing SAT boundary does not inject free-field energy in tested regime | PASS |

The reversal fixture used 801 points, dx=0.1, dt=0.02 and duration 8 dimensionless time units. Body momentum changes were approximately −0.007833687156 for direction +1 and +0.007833687156 for direction −1. These are toy outputs, not physical predictions. A separate coupled 1601-point short run had total-energy drift of order 10⁻⁷ over five dimensionless time units; this is not a convergence study or acceptance tolerance.

The tests were not run through GitHub Actions or the repository's full test pipeline.

## Remaining gates

1. Derive a complete discrete energy balance, including boundary flux and SAT work.
2. Derive a discrete momentum-flux identity and quantify grid-induced translation error.
3. Measure reflection versus frequency and boundary distance for the massive field.
4. Demonstrate spatial/time convergence and domain enlargement.
5. Construct a stationary dressed-body state or explicitly book preparation work.
6. Separate bound modes from outgoing radiation with a justified projection or flux measurement.
7. Demonstrate a stable late-time body-momentum plateau after radiation has left.
8. Establish a reproducible single stroke before repeated pulses, braking or reservoir claims.
9. Extend from the scalar 1-D toy field to the actual mana field ontology only after numerical validation.

A passing smoke test means only that the numerical identities and null/sign controls work in these fixtures. It does not mean accepted propulsion has been achieved.

## Capability hierarchy

- **Mortal apparent teleportation:** extraordinary but finite, continuous movement through ordinary space; the body crosses the intervening distance.
- **Portal transit:** a separate spatial-connection mechanism researched under PACT.
- **God-tier true teleportation:** direct spatial relocation without the target traversing the ordinary intervening path.

No result here changes these owner-directed definitions. No canon, Arcana vocabulary, Construction, parser, compiler, runtime, executor or production website was changed.
