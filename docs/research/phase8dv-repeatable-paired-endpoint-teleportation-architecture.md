# Phase 8DV — repeatable paired-endpoint teleportation architecture

**Status:** Provisional mechanism architecture and replication contract; not yet physically validated or canon-approved  
**Date:** 2026-12-25 · **Finding:** P8DV-TELEPORT-REPEATABILITY-01  
**Canon effect:** none · **New Arcana forms/signatures:** 0 · **Runtime/compiler/executor:** unchanged  
**Tests executed:** 0; acceptance cases below are blocked specifications  
**Depends on:** Magic System v3.0 §§1–10, 14–15, 20–23; Incantations v1.8–v1.9; Phases 7I, 8I, 8BS, 8BP, 8BJ and 8DT

## 1. Decision: make teleportation a repeatable capability, not a lucky event

This phase advances the question from "is teleportation already specified?" to "what repeatable mechanism could make it a normal, learnable and testable capability in this setting?"

**Recommendation:** develop a paired-endpoint, continuity-preserving transfer architecture. The research label used here is **Paired-Anchor Continuous Transfer (PACT)**. PACT is a descriptive project label only: it is not an Arcana word, a canon ability name, a Construction Foot, or an approved physical law.

Under PACT, two endpoint structures are established and calibrated in advance. A controlled mana-field configuration supports a temporary traversable connection between them. A target crosses through one connected spatial pathway and emerges at the other endpoint. The visible aperture may be extremely thin and short-lived, so the experience can look like ordinary teleportation: the target disappears from one location and appears at another without needing to walk through a persistent doorway.

This is intended to become **replicable**:
- the same endpoint pair can be used repeatedly while it remains calibrated and within its operating envelope;
- each transfer follows the same preflight, activation, transit, reconciliation and closure protocol;
- the operation succeeds because the mechanism is correctly prepared and controlled, not because an unexplained coincidence happens;
- a failed preflight blocks the transfer rather than allowing a random or partially successful result;
- repeatability is measured across repeated trials and declared environmental conditions.

The proposed mechanism is a portal/connection implementation of teleportation. It does not make direct point-relocation impossible; it establishes a safer, more source-compatible first architecture from which a later direct-transfer mechanism can be compared.

## 2. Source boundary: what is already fixed and what this phase proposes

### 2.1 Existing canon that must remain intact

Magic System v3.0 establishes:
- Magic is controlled manipulation of a physical mana field through information, control, mana, coupling, mechanism and resources.
- Information, mana, energy, force, coupling and effect are distinct.
- Mana disturbances propagate finitely, with v_M ≤ c.
- A spell is a physically valid mana-field trajectory, not merely a spoken request.
- Mana can carry energy, but is not free energy.
- Closed-system energy and momentum are conserved.
- Every physical state transition needs a mechanism, source, coupling, control, resource account and stability assessment.
- Teleportation must solve destination, occupancy, identity, spatial transfer, momentum, reference frame, causal pathway, energy and stability.
- Arbitrary teleportation is not available without a later mechanism; portals and cross-world travel are explicitly permitted future phenomena when physically accounted for.

Incantations v1.8 further establishes that spatial values carry geometry, frame, representation, validity, uncertainty and provenance. A target reference is not a coordinate frame. A position change is not target identity change. A path is not a movement request, a direction is not a velocity, and geometrical validity does not prove physical feasibility.

Incantations v1.9 requires explicit resource kinds, dimensions, units, accounts, sources, sinks, transfers, transformations, conservation boundaries, uncertainty and reconciliation. It does not grant a generic mana-to-energy conversion.

### 2.2 New proposal, not canon

This phase proposes—but does not canonise—the following:
- paired, persistent endpoint anchors;
- an effective spatial connection or throat between endpoint apertures;
- a mana-controlled coupling to spatial geometry/topology;
- a transfer path that preserves target continuity;
- a deterministic state machine and repeatability envelope;
- endpoint calibration, local arming and independent arrival verification.

The existing sources do **not** yet establish a mana-to-spacetime coupling law, a traversable-throat solution, the required stress/energy conditions, a portal metric, a numerical stability limit, or a resource-cost equation. Those remain research obligations. The architecture is a candidate route, not a claim that those gaps have already been solved.

## 3. Proposed physical picture

### 3.1 Paired endpoint structures

An endpoint is not merely a remembered coordinate. It is a local, physically established field structure with:
- a stable endpoint identity;
- a declared spatial domain and aperture boundary;
- a local reference frame and origin;
- a calibration record and validity interval;
- a measured or bounded position, orientation and motion state;
- a local mana-field configuration that can be maintained and monitored;
- a declared resource account and failure/closure behaviour.

Two endpoints, A and B, are registered as a pair. The pair record binds their identities, frame transformations, compatible aperture geometry, calibration state, permitted transfer envelope and temporal coordination policy.

A coordinate alone cannot create an endpoint. If an anchor is moved, damaged, disrupted or rendered stale, the pair is no longer assumed valid.

### 3.2 The connection

The working physical hypothesis is that a controlled mana-field configuration changes the effective spatial adjacency between the two endpoint boundaries. In the candidate model, the connection forms a traversable throat or equivalent continuous spatial bridge.

A target entering A follows one continuous physical worldline through the connection and exits B. It is not scanned, destroyed, copied and rebuilt. The target's matter, internal state and attached fields remain part of one continuous transfer process.

This continuity-preserving model is deliberately preferred over reconstruction:
- it avoids treating a duplicate as the original;
- it avoids requiring complete microscopic state capture and reassembly;
- it gives a direct causal pathway between departure and arrival;
- it provides a concrete interpretation of the canon's requirement that identity and continuity be accounted for.

The topology/metric mechanism still needs a real mathematical and physical model. "Fold space" or "connect two places" is not accepted as a sufficient explanation by itself.

### 3.3 How it looks like teleportation

The two apertures need not remain open as visible doorways. A pair may be armed while its transfer throat is held in a dormant or constrained state. On a valid local trigger, the apertures open for the time required for the complete target to cross, then close.

For a person, the effect can be presented visually as:
1. the source aperture briefly envelops or occludes the person;
2. the person is no longer present in the source region;
3. the destination aperture releases the same person into the destination region;
4. the apertures collapse after the full body and carried load clear the boundary.

The person does not have to walk through a long corridor or a permanent door. The underlying mechanism nevertheless has a continuous transfer path. This gives the story the recognisable result of teleportation without relying on copying, arbitrary position reassignment or unexplained disappearance.

## 4. Repeatable operating protocol

PACT uses the following proposed operational state machine. These are research-level mechanism states, not recovered Construction stages or Arcana syntax.

### State 0 — PAIR-DEFINED

- Both endpoint identities exist.
- Their spatial domains, frames, origins, aperture shapes and orientations are declared.
- The pair has an explicit association record.
- The pair's temporal coordination policy is declared.
- No transfer is yet possible merely because the pair is defined.

### State 1 — CALIBRATED

- A and B are independently measured in their own frames.
- The supported transformation between frames is available and current.
- Relative motion, orientation, aperture geometry and environmental conditions are within the declared calibration envelope.
- Uncertainty is bounded tightly enough for the planned target envelope.
- A stale, moved or unverified endpoint blocks activation.

### State 2 — PREPARED

- The local mana-field structures at both endpoints are established.
- The connection configuration is prepared or held in a stable standby state.
- Both ends are locally armed and have a compatible pair-state identifier.
- Preparation and coordination obey finite mana propagation. The architecture does not send arbitrary instantaneous remote instructions.
- If the pair is not already prepared, setup time includes the finite propagation and calibration delay.

### State 3 — PREFLIGHT-ACCEPTED

Before each transfer, the mechanism checks:
1. source endpoint still valid;
2. destination endpoint still valid;
3. source target identity and complete transfer boundary are resolved;
4. destination aperture and the target's full swept exit volume are unoccupied;
5. target size, mass, carried load and orientation are inside the declared envelope;
6. source and destination frames have a valid transformation;
7. target momentum and the required frame transformation are available;
8. environmental compatibility and support at the destination are acceptable;
9. connection stability margin is sufficient for the complete transit;
10. energy, mana, bandwidth, control and other required resource reservations are held;
11. causal/temporal checks reject a configuration that would permit an invalid temporal loop;
12. the executor can verify complete transit and safely handle interruption.

If any required check is FALSE, INVALID, stale or unresolved, the transfer does not start. UNKNOWN is not treated as permission.

### State 4 — APERTURE-ACTIVE

- Both endpoint boundaries open under the same pair invocation.
- The throat geometry is monitored throughout the transfer.
- Aperture size is sufficient for the target's complete swept envelope plus a declared safety margin.
- The connection remains active until the entire target and its declared carried load have cleared both boundaries.
- A target may not be cut, duplicated, partially omitted or silently left straddling a closing aperture.

### State 5 — TRANSIT-COMPLETE

- The target has crossed the continuous connection.
- The source region no longer contains the transferred target.
- The destination contains the same continuous target, not a separately reconstructed copy.
- The system records the transit interval and the state of the connection during the whole crossing.

### State 6 — RECONCILED

- Destination position and orientation are independently checked in the destination frame.
- Target identity/continuity evidence is checked against the transfer record.
- Momentum and energy exchanges are reconciled against the endpoint, mana-field and environmental accounts.
- Residual mana-field activity, heat, radiation, pressure changes or other side effects are measured or bounded.
- The operation is not labelled successful merely because the target is no longer visible at the source.

### State 7 — CLOSED / READY

- Both apertures close only after complete transit is confirmed.
- The pair returns to standby if the anchors remain within calibration and stability limits.
- Per-transfer resource consumption is settled; unused reservations may be released only under the applicable resource contract.
- The same pair can accept another invocation without being recreated, provided its validity checks still pass.

## 5. The nine teleportation obligations, resolved by the proposed architecture

| Canon obligation | PACT treatment | Evidence still required |
|---|---|---|
| Destination | Identified by a paired, calibrated endpoint B, not a free-floating coordinate alone | Endpoint identity, calibration, freshness and position evidence |
| Occupancy | Check the full destination aperture and swept exit volume before opening | Valid sensing coverage, uncertainty bound and collision/clearance model |
| Identity | One continuous target worldline through the throat; no copy/rebuild step | Continuity invariant and independent before/after identity evidence |
| Spatial transfer | A traversable connection between two endpoint boundaries | Defined geometry/topology, field equation and transfer solution |
| Momentum | Transform the target's momentum between endpoint frames and account for reaction exchange | Explicit transformation law and whole-system momentum balance |
| Reference frame | Both endpoints declare frames; only supported, current transforms may be used | Versioned frame transform and calibration uncertainty |
| Causal pathway | Pre-established connection and continuous transit provide a physical path | Causal model, finite setup/coordination time and temporal-loop exclusion |
| Energy | Energy for opening, holding, transfer and losses comes from declared accounts | Source, work model, field-energy change, efficiency and conservation evidence |
| Stability | Connection is monitored and remains open until full clearance | Stability domain, perturbation tolerance, collapse dynamics and safe interruption |

The architecture gives each obligation a place in the design. It does not yet prove that the proposed throat can be physically sustained.

## 6. Conservation and resource model

No numeric mana cost or energy cost is assigned in this phase. The missing coupling law and throat solution prevent a defensible number.

The resource model must keep at least these accounts separate:

- **Mana-field state:** opening/closing field configuration, coherence, field energy density, throughput, bandwidth and residual disturbance.
- **Physical energy:** work required to establish and maintain the connection, move the target through it, compensate frame/height/velocity differences, and cover losses.
- **Momentum:** target momentum change plus reaction impulse on anchors, field structure, support system or environment.
- **Matter:** target and declared carried load remain the same matter; no hidden source/sink is allowed.
- **Information:** endpoint identity, target boundary, calibration, occupancy, frame transformation and continuity evidence.
- **Time:** setup delay, arming window, aperture duration, transit duration, expiry and recovery interval.
- **Control capacity:** caster/control-system bandwidth and the ability to maintain the connection under disturbances.

A future resource contract should be able to express, without inventing conversions:

    E_required = E_open + E_hold(Δt) + E_transfer + E_frame-exchange + E_loss

This is a bookkeeping decomposition, not a solved physical equation. Each term needs a physical definition, source, unit, uncertainty and measurement method.

Mana may carry energy under the existing canon, but the design cannot assume a generic mana-to-joule conversion. If the mana field supplies physical work, a domain-specific conversion/source contract must identify the field-energy change, coupled output, losses and residual field state. If another source supplies work, that source must be named and debited. The connection cannot create energy or momentum.

For momentum, the target's output velocity is not simply assigned to match a desired coordinate. The mechanism must define how momentum is transformed between moving endpoint frames and where the equal-and-opposite exchange occurs. The anchors or their support system may experience a reaction; if so, it is part of the mechanism and must be measured/accounted for.

## 7. Finite propagation and apparent instantaneity

PACT does not require a caster to construct a distant endpoint from scratch at the moment of transfer.

The intended repeatable use pattern is:
1. establish and calibrate both endpoints beforehand;
2. allow pair preparation and coordination to complete using finite propagation;
3. maintain a valid prepared pair;
4. trigger transfer locally at the source endpoint;
5. have the already-armed destination endpoint participate under its prepared local state.

This makes the *transfer activation* appear immediate to an observer without asserting that new information or a new mana disturbance crossed an arbitrary distance instantaneously.

For an unprepared pair, the setup delay must include the finite propagation and coordination time. If an endpoint loses synchronisation, the pair becomes unavailable until it is re-established. The system must not quietly assume a remote endpoint heard a command.

A later research model must also rule out causality violations from moving endpoints or time-offset pairs. The first supported profile should require a shared temporal coordination window and reject endpoint configurations that could form a closed causal loop. Cross-world and time-shifted endpoints are not silently included in the first profile.

## 8. Safe failure and repeatability requirements

A repeatable spell is not one that "usually works" while leaving catastrophic edge cases undefined. PACT needs a bounded operating envelope and deterministic rejection behaviour.

### 8.1 Fail-closed conditions

The transfer must not start when:
- either endpoint is stale, damaged, displaced or uncalibrated;
- destination occupancy or clearance is UNKNOWN;
- the target boundary is incomplete;
- target mass, dimensions or carried load exceed the approved envelope;
- the frame transform is missing or expired;
- the resource source, budget or reservation is insufficient;
- the throat configuration fails stability preflight;
- the executor cannot guarantee safe complete transit;
- the causal/temporal check is unresolved.

### 8.2 Interruption during transit

The most dangerous interval is when the target intersects an aperture or throat. Closing a portal through an object is not an acceptable default failure response.

The mechanism must define a safe transit policy before execution:
- maintain the throat while the target clears, within a declared hold-time and stability bound;
- if the hold bound is exceeded, enter a defined safe state that preserves continuity rather than slicing or duplicating the target;
- if safe continuation cannot be guaranteed, the invocation is not eligible to start in the first place;
- report the event as partial/unknown/failed as appropriate, and reconcile all consumed resources and residual effects;
- never assume interruption refunds energy or reverses physical consequences.

A true all-or-nothing guarantee requires an executor/physical mechanism that can actually guarantee it. A language-level label cannot create atomicity.

### 8.3 Replication criteria

A PACT prototype is not repeatable merely because one successful demonstration occurred. The research programme should test:
- repeated transfers using the same calibrated endpoint pair;
- repeated transfers after a controlled standby interval;
- transfers at the lower and upper edges of the declared mass/size envelope;
- controlled endpoint displacement and recalibration;
- controlled environmental perturbations;
- different target velocities and orientations;
- complete transit with declared carried loads;
- energy and momentum reconciliation on every trial;
- independent identity/continuity checks;
- recovery and safe closure after an induced preflight failure;
- repeatability across more than one operator once the control interface is defined.

The pass criterion must be defined before testing: all required trials complete within declared tolerances, with no unaccounted energy/momentum, no identity discontinuity, no partial transfer and no unexplained endpoint drift. A failure must be attributable to a declared boundary or recorded as an unresolved mechanism defect—not dismissed as bad luck.

## 9. What is needed to turn this into a working ability

The architecture is intentionally specific about operation but does not pretend that a portal equation has been solved. The next research work should be:

1. **Choose the geometry model:** define the endpoint boundary and throat geometry; determine whether the model is a metric deformation, a topological connection, or another mathematically explicit construction.
2. **Define the mana–geometry coupling:** propose a field equation or constitutive relation linking the mana state to the spatial geometry. This is a new mechanism hypothesis and requires explicit approval before becoming canon.
3. **Solve the support/energy problem:** determine the stress-energy or equivalent physical support required, the energy source, losses, stability and back-reaction.
4. **Define transport invariants:** matter continuity, target identity, information continuity, momentum and energy exchange across the throat.
5. **Define endpoint engineering:** anchor construction, calibration, pair registration, synchronisation, environmental limits and maintenance.
6. **Build a non-living prototype model:** use a small inert test body, with a bounded transfer envelope and independently measured before/after state.
7. **Replicate:** run repeated trials and perturbation tests; do not move to living targets until the inert-body mechanism has passed its declared gates.
8. **Only then recover the Arcana interface:** map the approved operation into existing expression, Incantation and Construction contracts. Do not invent a spoken token or Foot to stand in for a missing physical law.

The recommended first profile is a short-range, same-world, fixed-endpoint pair with low target mass, stationary endpoints, a small aperture, a controlled environment and a non-living test body. Range and target scale can expand only after the governing model supports them.

## 10. Direct relocation remains a separate candidate

A direct point-to-point relocation mechanism could, in principle, avoid a visible traversable aperture. It is not rejected. It is deferred because it has a harder continuity burden unless it can be shown to create an equivalent continuous transfer pathway.

The comparison criteria are:
- does the target remain one continuous physical entity?
- what physical path connects source and destination?
- how are matter, information, momentum and energy transferred?
- how are remote endpoints established under finite propagation?
- what prevents destination overlap and partial transfer?
- can the mechanism be repeated under a declared operating envelope?
- can an independent observer verify arrival and continuity?

If a future direct-transfer model satisfies these requirements more cleanly than PACT, it can replace or complement this route. The current recommendation is about research order, not a permanent limit on the fictional world's capabilities.

## 11. Protagonist's accidental first event

The protagonist's first accidental teleportation toward Aoi and Ren should remain possible and can become the discovery event for this architecture.

The strongest long-term story direction is:
- the initial event is an uncontrolled activation of a real spatial-connection mechanism, not a unique miracle that cannot be repeated;
- subsequent investigation identifies the conditions and field configuration that made the event possible;
- the protagonist learns to reproduce the operation through calibration, control and a reliable activation sequence;
- early attempts may fail because endpoints, occupancy, frame alignment, stability or resource conditions are wrong;
- later mastery improves reliability, range, throughput and setup time without removing the underlying physical constraints.

The first event may be accidental; the *ability itself* should not remain accidental. It should become teachable and repeatable once the mechanism is understood. This is a narrative recommendation, not a canon explanation of the existing scene.

## 12. Blocked acceptance fixtures

These are specification cases, not executed tests.

| ID | Scenario | Required result |
|---|---|---|
| P8DV-001 | A target reference is treated as a registered endpoint | Reject category conflation |
| P8DV-002 | An endpoint lacks a stable identity or local frame | Block pair definition |
| P8DV-003 | Endpoint coordinates are stale or uncalibrated | Block activation |
| P8DV-004 | A pair is assumed to exist because one endpoint was specified | Reject incomplete pair |
| P8DV-005 | Remote endpoint construction assumes instantaneous mana propagation | Reject finite-propagation violation |
| P8DV-006 | Prepared endpoints are locally armed before transfer | Eligible for later preflight, not proof of execution |
| P8DV-007 | Destination swept volume is occupied or unknown | Block transfer |
| P8DV-008 | Target boundary excludes carried load or part of the body | Reject incomplete transfer boundary |
| P8DV-009 | Aperture closes while target is crossing | Reject unsafe closure policy |
| P8DV-010 | Matter is copied/reconstructed and declared identical without continuity evidence | Reject identity claim |
| P8DV-011 | Momentum is assigned without a whole-system exchange account | Reject physical completeness |
| P8DV-012 | Endpoint frames differ without a valid transform | INVALID or unresolved |
| P8DV-013 | Energy requirement has no source or conversion contract | RESOURCE-SPEC-UNDERSPECIFIED |
| P8DV-014 | Mana is treated as interchangeable with energy | Reject category conflation |
| P8DV-015 | Throat stability has no bounded operating envelope | Block executable readiness |
| P8DV-016 | Transfer is called complete without independent arrival evidence | Outcome UNKNOWN |
| P8DV-017 | A local trigger is used on a fully prepared pair | Does not imply instantaneous remote construction |
| P8DV-018 | Endpoint motion could create a temporal loop | Block pair activation |
| P8DV-019 | A single successful trial is called repeatable | Reject insufficient replication |
| P8DV-020 | A preflight failure is treated as a random transfer attempt | Fail closed; no transit |
| P8DV-021 | An interrupted transit is assumed to refund all resources | Reject unsupported rollback |
| P8DV-022 | Direct relocation is rejected solely because the portal route is recommended first | Preserve as separate research candidate |

## 13. Decision record

**Recommended architecture:** Paired-Anchor Continuous Transfer (PACT), a repeatable, continuity-preserving portal connection with brief apertures.

**Intended capability:** a person or object can disappear from one location and emerge at another through a real, repeatable transfer mechanism. The visible portal can be brief enough to read as teleportation.

**Repeatability principle:** pre-established endpoint pair + calibration + preflight + controlled aperture + continuous transit + conservation/identity reconciliation + safe closure.

**Not yet established:** mana-to-spacetime coupling, throat metric/topology, support/energy conditions, numerical costs, maximum range, aperture, throughput, target mass, transit time, stability bounds, endpoint material or maintenance requirements, exact identity evidence, Arcana forms, Construction signatures or executable spell.

**Next gate:** produce and compare explicit candidate geometry/coupling models. Do not stop at "portal allowed"; derive a mechanism that can be calculated, prototyped and replicated.

**Canon effect:** NONE. No existing locked rule is changed. No new ability is declared executable by this research document.
