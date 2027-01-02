# Phase 9B — Formal Incantation Language and Semantic-Plan Boundary Audit

**Date:** 2026-12-30  
**Status:** Evidence-based integration research; no canon change  
**Scope:** Formal Arcane incantation layer, v1.0–v1.4  
**New Arcane forms:** 0  
**Executable tests run:** 0  
**Specification fixtures inspected:** 157 documented cases across v1.0–v1.4; these are normative/design-level expected outcomes, not executed parser or runtime tests.

## 1. Purpose

The Formal Incantation specifications now describe a substantial semantic system: operation selection, target resolution, constraints, mechanisms, and multi-step plans. The next risk is not a lack of semantic detail. It is the possibility that abstract semantic records, typed placeholders, and plan metalanguage are mistaken for a fully specified spoken or written Arcane surface grammar.

This audit makes the boundary explicit and identifies the next safe linguistic validation work. It does not add surface syntax, tokens, argument order, morphology, or runtime behaviour.

## 2. Evidence reviewed

The audit was checked against these default-branch sources:

- `docs/canon/arcane-language-v3.0-L.md`
- `docs/canon/arcane-incantations-v1.0-foundation.md`
- `docs/canon/arcane-incantations-v1.1-target-resolution-and-binding.md`
- `docs/canon/arcane-incantations-v1.2-preconditions-constraints-and-failure.md`
- `docs/canon/arcane-incantations-v1.3-mechanism-and-effect-semantics.md`
- `docs/canon/arcane-incantations-v1.4-spell-composition-and-sequencing.md`
- `docs/research/phase7w-incantation-readiness-and-construction-gate.md`
- `docs/research/phase7x-incantation-operator-contract-registry.md`
- `docs/research/phase8b-surface-expression-boundaries-and-nesting-audit.md`
- `docs/research/phase8e-expression-boundary-control-decision-docket.md`

The five incantation specifications are marked locked design canon for their bounded modern layer. Their own validation notes explicitly distinguish specification fixtures from executable parser, scheduler, simulator, or spell-execution evidence.

## 3. The five layers must not be collapsed

| Layer | What the source establishes | What it does not establish |
|---|---|---|
| General Arcane surface grammar (v3.0-L) | Head-initial pattern `HEAD + ARGUMENTS + MODIFIERS`; fixed arity for core operators; no precedence-based guessing; unique recoverable interpretation for executable Performed Arcana | A complete surface grammar for the modern multi-step incantation plan records |
| Incantation operation frame (v1.0) | Bounded operation-selector schemata for KREN, TRAK, FREM, SHREN and BRAN; VARE's preference-only semantic boundary | A general spoken syntax, literal encodings for typed placeholders, or complete VARE signature |
| Reference and binding model (v1.1) | Typed semantic reference record; abstract KWAT/KWAM schemata; scope and lifetime distinctions | A complete lexical encoding for LABEL, CLASS, SCOPE, SELECTOR and LIFETIME, or a universal target-selection grammar |
| Constraint and mechanism semantics (v1.2–v1.3) | Typed conceptual records, check order, mechanism/effect separation, preconditions, invariants, resources and failure distinctions | Spoken operators for every semantic field, or a complete surface expression for arbitrary predicates and mechanism models |
| Multi-step plan semantics (v1.4) | PLAN/STEP records, dependency graph, deterministic serial topological order, binding scope, failure policies, transaction preconditions and completion evidence | Spoken sequencing syntax, loop/recursion syntax, parallel syntax, or a surface encoding for every PLAN/STEP field |

**Finding:** the specifications define a modern semantic and construction contract more completely than they define its surface realisation. That is not an inconsistency. It is an explicit boundary in the current design.

## 4. Metalanguage versus Arcane expressions

The following strings are specification notation, not established spoken Arcane:

- `PLAN = (PLAN-ID, STEPS, DEPENDENCIES, ...)`
- `STEP = (STEP-ID, OPERATION, INPUTS, OUTPUTS, ...)`
- `COND = (ID, KIND, PREDICATE, SUBJECTS, ...)`
- `MECHANISM = (MODEL-ID, PARTICIPANTS, INPUTS, ...)`
- uppercase labels such as `TARGET`, `STATE-SPECIFICATION`, `PARTICIPANT-A`, and `LIFETIME`.

The v1.0 document explicitly states that uppercase placeholders are typed schemata, not necessarily literal Arcane words. The v1.1 document similarly identifies its reference and binding constructions as abstract grammar schemata. The v1.4 document says its record notation is specification metalanguage, not literal incantation.

Therefore:
1. A fixture containing one of these records tests the semantic specification only.
2. A parser accepting a provisional surface string does not prove that the corresponding PLAN/STEP/COND record is semantically valid.
3. A semantically valid record does not prove that a canonical surface string exists for it.
4. A surface string must not be invented merely to make the plan model look complete.

## 5. Cross-version dependency chain

The current design has a coherent semantic dependency order:

1. **v1.0 — operation and construction frame:** identify the requested operation and the required semantic slots.
2. **v1.1 — references and bindings:** establish what each reference denotes, its scope, resolution status and lifetime.
3. **v1.2 — conditions and constraints:** determine whether preconditions, limits, invariants and resource bounds permit an operation to proceed.
4. **v1.3 — mechanism and effect:** distinguish the desired state from a transition, mechanism, coupling relation and observed outcome.
5. **v1.4 — plan composition:** connect operation steps through explicit dependencies, preserve ordering and propagate failure.

This is a semantic dependency chain, not a claim that the corresponding spoken elements must appear in this exact linear order. The source's evaluation/check sequence must also not be mistaken for surface word order.

### Important invariants preserved across versions

- A requested operation is not an achieved state.
- A binding is not the referent and does not physically alter it.
- A coupling category does not prove a causal mechanism or effect.
- A passing precondition does not guarantee that it remains true during execution.
- A validated step is not an executed step.
- A PLAN-scoped binding is not automatically a dependency.
- A sequential plan may leave earlier effects in place after a later step fails.
- A transactional label does not prove atomicity or rollback.
- A completion report is not completion verification without the declared test and evidence.

These invariants are semantic constraints that future surface grammar must preserve; they do not supply missing tokens or word order.

## 6. Linguistic research: constructions and compositional meaning

Construction Grammar treats grammatical constructions as conventional pairings of form and function/meaning. The relevant insight for this project is that morphology, syntax and lexical items can all contribute to a construction's interpretation; a construction is not simply an arbitrary sequence of words.

- Adele Goldberg and Laura Suttle (2010), “Construction grammar”, *WIREs Cognitive Science*. https://doi.org/10.1002/wcs.22
- Geert Booij (2010), “Construction Morphology”, *Language and Linguistics Compass*. https://doi.org/10.1111/j.1749-818X.2010.00213.x
- Jenny Audring (2022), “Advances in Morphological Theory: Construction Morphology and Relational Morphology”, *Annual Review of Linguistics*. https://doi.org/10.1146/annurev-linguistics-031120-115118

**Applicability:** these works support documenting reusable form–meaning pairings and distinguishing productive schemas from stored expressions. For Formal Arcane, this is a useful framework for a future surface grammar: each approved construction should specify its formal shape, typed slots, interpretation, restrictions and relation to other constructions.

**Limitations:** these general linguistic theories do not tell us what Arcane's missing surface forms are, whether its grammar is head-initial in every construction, or how a particular operator is pronounced or inflected. They cannot authorise a new Arcane construction by themselves.

**Research conclusion:** use constructional analysis as a documentation and test framework, not as a source of invented Arcane forms. A proposed surface construction needs direct canon evidence or explicit approval and must be tested against the already locked semantic constraints.

## 7. Surface-grammar coverage gap register

| ID | Gap | Evidence | Safe next step |
|---|---|---|---|
| FA-SG-01 | Operation-selector surface form | v1.0 defines bounded schemata but says placeholders are typed slots | Keep schema-level fixtures; do not invent target/state tokens |
| FA-SG-02 | Reference-field realisation | v1.1 defines abstract LABEL/CLASS/SCOPE/SELECTOR/LIFETIME fields | Recover source-backed field encodings or keep them abstract |
| FA-SG-03 | Predicate and condition syntax | v1.2 defines typed condition records, not a full spoken predicate grammar | Inventory already licensed predicate forms and their unresolved slots |
| FA-SG-04 | Mechanism-description syntax | v1.3 defines a conceptual mechanism record and requires a supported model | Keep free-text explanations non-executable; do not coin a generic mechanism operator |
| FA-SG-05 | Plan/step surface syntax | v1.4 defines PLAN and STEP metalanguage, not spoken sequencing syntax | Preserve the semantic plan model and mark surface encoding unresolved |
| FA-SG-06 | Boundary between expression and plan | v3.0-L distinguishes surface syntax from spell representation; v1.4 defines multi-step semantic plans | Do not assume one surface expression maps one-to-one to a whole plan |
| FA-SG-07 | Compositional scope | v3.0-L requires recoverable grouping and rejects reliance on precedence; v1.4 defines dependency relations separately | Keep syntactic grouping, semantic dependency and execution order as separate relations |
| FA-SG-08 | Historical versus modern construction | v1.0–v1.4 describe a modern bounded layer and do not claim historical reconstruction | Tag every future example with version, register, stratum and evidence status |

The gaps are not all defects. Several are intentionally outside the scope of the current versioned specifications.

## 8. Proposed future linguistic fixture metadata

For future surface-grammar work, each fixture should carry the following metadata. This is a **process proposal**, not a new Arcane grammar rule:

| Field | Purpose |
|---|---|
| `fixtureId` | Stable fixture identity |
| `specVersion` | Exact source version, such as v1.0 or v1.4 |
| `register` | Formal Arcane; distinguish Performed material where relevant |
| `representationLayer` | `SURFACE-CANDIDATE`, `ABSTRACT-SCHEMA`, or `SEMANTIC-RECORD` |
| `sourceRule` | Exact source section or rule ID |
| `evidenceStatus` | Canon, source-attested, proposal, prototype observation, or unresolved |
| `input` | Exact tested representation |
| `expectedStatus` | Accept, reject, unresolved, underspecified, or another source-defined outcome |
| `actualStatus` | Filled only after an actual test run |
| `executionEvidence` | Test command/run and result, or explicitly not run |

A missing surface form should be recorded as **UNRESOLVED**, not REJECTED. A form that violates an established rule may be REJECTED. These outcomes must remain distinct.

## 9. Safe specification-level regression scenarios

The following scenarios can be added to a future fixture suite without inventing surface syntax. They test the relationship between existing semantic contracts, not the surface parser.

| ID | Scenario | Expected result from existing canon |
|---|---|---|
| FA-CROSS-01 | A v1.4 dependent step consumes an output from a prerequisite that was only validated, not executed | Block the dependent when an actual result is required |
| FA-CROSS-02 | A PLAN-scoped binding is present but no dependency edge names the required producer output | Do not infer a dependency |
| FA-CROSS-03 | A step consumes a snapshot as though it were a live reference | Reject the unlicensed live-state assumption |
| FA-CROSS-04 | A binding becomes stale before a dependent step uses it | Block or explicitly re-resolve under a supported rule; never silently retarget |
| FA-CROSS-05 | A v1.2 precondition is UNKNOWN | Do not treat it as TRUE; preserve unresolved/underspecified blocking status |
| FA-CROSS-06 | A v1.3 mechanism merely restates the desired outcome | Mechanism gate remains incomplete |
| FA-CROSS-07 | A coupling category is supplied without a relation model | Coupling/effect claim remains incomplete |
| FA-CROSS-08 | A sequential plan's later step fails after an earlier step may have taken effect | Report partial execution, not “nothing happened” |
| FA-CROSS-09 | A transactional plan lacks a transaction/atomicity contract | Reject or block as UNDERSPECIFIED before execution |
| FA-CROSS-10 | All steps report completion but the plan completion test fails | COMPLETION-FAILED |
| FA-CROSS-11 | A semantic plan is valid but no canonical surface encoding is specified | Keep semantic status separate; surface form remains UNRESOLVED |
| FA-CROSS-12 | A provisional parser accepts a surface-like string but its operator/version provenance is unknown | Do not promote parser acceptance to canon or semantic validity |

These scenarios are traceability candidates. They have not been executed and should be mapped to existing fixture IDs before being added to an automated suite, to avoid duplicating the v1.0–v1.4 tables.

## 10. Work priority and handoff

### Formal Arcane specialist

1. Preserve the v1.0–v1.4 semantic contracts.
2. Continue source recovery for surface forms and operator signatures rather than deriving them from semantic records.
3. Build a source-stratified inventory of constructions that are actually attested in Formal Arcane.
4. For each attested construction, document form, typed slots, interpretation, restrictions, positive examples and counterexamples.
5. Keep surface grammar tests separate from semantic-plan tests.

### Language architect

1. Decide how the general v3.0-L surface pattern maps to the modern incantation layer's operation frame without conflating it with PLAN/STEP records.
2. Own any cross-register or language-wide phonological/morphological inheritance decision.
3. Review proposed construction templates before they are labelled canonical.

### QA/integration

1. Reconcile new fixture IDs against the existing 157 documented specification fixtures.
2. Ensure future automated results record exact parser/version/options and do not claim that semantic records are surface-language tests.
3. Preserve the separate gates for linguistic well-formedness, construction completeness, feasibility, authorisation, execution and postcondition verification.

## 11. Conclusion

Formal Incantations v1.0–v1.4 provide a bounded, detailed semantic design for spell construction and multi-step plans. They do not yet provide a complete surface language for expressing every field in those records.

The next responsible step is not to invent more incantation strings. It is to recover and document source-backed surface constructions, then connect each one to the existing typed semantic model through explicit, versioned mappings and negative tests.

**Decision status:** RESEARCH FINDING ONLY.  
**Canon changes:** 0.  
**New forms:** 0.  
**Runtime changes:** 0.  
**Tests executed:** 0.  
**Next milestone:** source-backed Formal Arcane surface-construction inventory and fixture-to-canon traceability, coordinated with the language architect.
