# Phase 8EF — discrete conservation and interaction-gradient audit

**Status:** Prototype refinement implemented; eight tests and one refinement test passed in an isolated local copy  
**Date:** 2026-12-26 · **Finding:** P8EF-DISCRETE-LEDGER-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Prototype:** `tools/field_recoil_sbp_sat_1d.py`  
**Tests:** `tools/test_field_recoil_sbp_sat_1d.py` (9 isolated tests passed)

## 1. Scope and result

Phase 8EF refines the Phase 8EE local finite-interval SBP-SAT field/body benchmark. It adds time-integrated discrete energy and momentum accounts, exposes discrete product-rule defects, and corrects the body-force gradient so it is the derivative of the sampled interaction potential with respect to body position.

The model remains a dimensionless one-dimensional scalar-field toy model. It is not evidence of mana propulsion, a biological interface, a repeatable mortal movement ability, portal transit or god-tier direct teleportation.

## 2. Energy balance

For `q = D phi` and the diagonal SBP norm (H), define
[
E=\frac12\langle \pi,\pi\rangle_H+
\frac{c_M^2}{2}\langle q,q\rangle_H+
\frac{\mu^2}{2}\langle\phi,\phi\rangle_H+
\frac{p^2}{2M}+g\langle W(X),\phi\rangle_H.
]
The semi-discrete equations imply
[
\dot E=c_M^2[\pi q]_{L}^{R}
+\langle\pi,SAT_\pi\rangle_H+
c_M^2\langle q,SAT_q\rangle_H.
]
The first term is the physical computational-boundary energy flux (with the sign convention shown); the latter two terms are SAT work. They are accumulated separately at every RK4 stage and integrated with the same RK4 weights as the state.

The incoming-characteristic penalties contribute non-positive SAT energy work: (-\sigma l_L^2-\sigma r_R^2), where (l=\pi-c_Mq) is incoming at the left boundary and (r=\pi+c_Mq) is incoming at the right boundary.

## 3. Interaction-gradient correction

The sampled interaction is
[
U_h(X)=g\sum_i H_i W(x_i-X)\phi_i.
]
The body force must be (-dU_h/dX). For the sampled Gaussian window, its spatial derivative is evaluated analytically at the grid points:
[
W_x(x_i-X)=-\frac{x_i-X}{w^2}W(x_i-X),\qquad
F_X=g\sum_iH_iW_x(x_i-X)\phi_i.
]
Using the finite-difference derivative (D W) instead is not generally the exact derivative of the sampled potential as (X) moves continuously between grid points. That mismatch produced a non-vanishing energy-ledger defect. The corrected gradient reduces the energy residual by many orders of magnitude under time refinement in the declared fixture.

## 4. Momentum accounting

With (P_f=-\langle\pi,q\rangle_H) and (P_b=p), the discrete total-momentum rate is split into:
- boundary stress flux, (-[\Pi_h]_L^R), with (\Pi_h=(\pi^2+c_M^2q^2-\mu^2\phi^2)/2);
- SAT momentum contribution, (-\langle q,SAT_\pi\rangle_H-\langle\pi,SAT_q\rangle_H);
- mass-term product-rule defect, (\mu^2(\langle\phi,q\rangle_H-[\phi^2]_L^R/2));
- interaction product-rule/quadrature defect, (g(\langle W,q\rangle_H+\langle W_x,\phi\rangle_H)).

The two defect terms are explicit numerical accounts, not physical sources of momentum. Their presence prevents a discrete translation-symmetry error from being silently labelled conserved momentum. The ledger residual compares the observed total momentum change against the integrated sum of all four terms.

The first-order constraint (q-D\phi) is also monitored. It remains at floating-point scale in the tested regime; the SAT boundary can in general affect constraint behaviour, so this diagnostic remains necessary.

## 5. Executed isolated tests

Nine Python unit tests passed in an isolated local copy of the exact Phase 8EF solver/test sources:
1. SBP identity.
2. Zero-coupling body-motion null.
3. Reversed packet direction reverses body response.
4. SAT does not inject free-field energy in the tested regime.
5. RK4-integrated energy ledger closes.
6. Momentum ledger closes with explicit discrete residual terms.
7. (q-D\phi) consistency remains at floating-point scale.
8. Boundary flux and SAT work are reported separately.
9. Both energy and momentum residuals decrease under time-step refinement.

For 801 points, (dx=0.1), duration 8, and successive time-step halving:

| (dt) | Energy closure residual | Momentum closure residual |
|---:|---:|---:|
| 0.0200 | (-1.1162\times10^{-9}) | (-9.5964\times10^{-10}) |
| 0.0100 | (-3.4895\times10^{-11}) | (-2.9334\times10^{-11}) |
| 0.0050 | (-1.0907\times10^{-12}) | (-8.7537\times10^{-13}) |
| 0.0025 | (-3.4167\times10^{-14}) | (-2.4925\times10^{-14}) |

These are numerical accounting residuals in dimensionless units, not mana or physical performance values. The refinement fixture is not a spatial-convergence or boundary-reflection study.

The isolated Python tests were run locally against the prototype sources. GitHub Actions and the full repository TypeScript/test pipeline were not run.

## 6. Remaining gates

1. Measure reflection versus frequency for the massive Klein–Gordon branch.
2. Repeat with enlarged domains and quantify boundary-distance sensitivity.
3. Perform spatial as well as temporal convergence studies.
4. Establish a stationary dressed-body state or book preparation energy and momentum.
5. Separate bound modes from outgoing radiation with a justified projection or flux method.
6. Demonstrate a stable late-time body-momentum plateau after radiation leaves.
7. Establish an accepted reproducible single stroke before repeated pulses, braking or reservoir claims.
8. Extend beyond the scalar 1-D toy model only after the mana field ontology and coupling law are justified.

## 7. Capability hierarchy retained

- **Mortal apparent teleportation:** finite, continuous, extraordinarily fast movement through ordinary space; the body traverses the intervening distance.
- **PACT portal transit:** separate continuous transit through a prepared spatial connection.
- **God-tier true teleportation:** direct spatial relocation without traversing the intervening ordinary path.

Phase 8EF changes none of these definitions. No Arcana vocabulary, Construction, parser, compiler, runtime, executor, canon or production website was changed.
