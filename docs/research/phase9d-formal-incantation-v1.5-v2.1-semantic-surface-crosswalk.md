# Phase 9D — Formal Incantation v1.5–v2.1 semantic-to-surface boundary crosswalk

**Date:** 2027-01-01  
**Status:** Research and traceability audit; no canon amendment  
**Scope:** Formal Incantation design layers v1.5–v2.1  
**New spoken forms:** 0  
**New grammatical rules or signatures:** 0  
**Executable tests run:** 0

## 1. Purpose

Phase 9B and 9C covered the distinction between general Arcane surface resources, the v1.0–v1.4 incantation constructions, semantic records and prototype-only parser behaviour. The repository's current `main` branch also contains locked modern incantation layers v1.5–v2.1. This audit extends the inventory boundary to those later versions.

The central finding is that v1.5–v2.1 substantially expand the semantic and governance contracts, but repeatedly state that their record names and fields are specification metalanguage, not new spoken Arcane tokens or reconstructed historical syntax. Their presence must not be mistaken for a surface grammar expansion.

## 2. Sources and evidence scope

Inspected on 2027-01-01 from `main`:

- `docs/canon/arcane-language-v3.0-L.md`
- `docs/canon/arcane-incantations-v1.0-foundation.md`
- `docs/canon/arcane-incantations-v1.5-invocation-profiles-and-execution-contracts.md`
- `docs/canon/arcane-incantations-v1.6-typed-parameters-and-value-semantics.md`
- `docs/canon/arcane-incantations-v1.7-state-predicates-and-preconditions.md`
- `docs/canon/arcane-incantations-v1.8-spatial-frames-and-region-semantics.md`
- `docs/canon/arcane-incantations-v1.9-resource-accounting-and-conservation-contracts.md`
- `docs/canon/arcane-incantations-v2.0-authority-and-authorization-decision-contracts.md`
- `docs/canon/arcane-incantations-v2.1-policy-profile-composition-and-conflict-resolution.md`
- `docs/research/phase7x-incantation-operator-contract-registry.md`
- `src/engine/operatorContracts.ts`
- `src/engine/incantationContractRecords.ts`
- `src/engine/surfaceParser.ts`

The v1.5–v2.1 documents are marked locked design canon for the bounded modern incantation metalanguage. Their fixture counts are specification expectations, not executed parser or runtime tests. The implementation files describe bounded structural/audit behaviour and explicitly disclaim full semantic, physical or execution validation.

## 3. Version-by-version construction boundary

| Layer | New semantic contribution | Evidence status | Surface-language consequence |
|---|---|---|---|
| v1.5 | Invocation profiles, execution contracts, authority separation, interruption states and invocation audit records | Locked modern design; 42 specification fixtures | Profile names and record fields are not spoken tokens. No profile-selection syntax is licensed here. |
| v1.6 | Typed values, references, measurements, snapshots, quantities, predicates, options and results | Locked modern design; 46 specification fixtures | Type names and record forms are metalanguage. No new Arcane type-marker morphology or general argument syntax is established. |
| v1.7 | Predicate definitions, preconditions, postconditions, invariants, temporal scope and evidence | Locked modern design; 48 specification fixtures | Predicate record fields do not define a spoken predicate clause. General control vocabulary does not fill the missing predicate encoding. |
| v1.8 | Spatial frames, coordinate interpretation, geometry, regions, spatial relations, tolerance and time-dependent position | Locked modern design; 52 specification fixtures | Existing Arcane references, axes, relations, geometry and position vocabulary remain source-attested. Their full typed composition and region constructors are not thereby established as surface forms. |
| v1.9 | Resource definitions, accounts, ledger events, sources, transfers, transformations, budgets, reservations and conservation contracts | Locked modern metalanguage; 60 specification fixtures | Resource-record field names are not incantation words. The layer explicitly introduces no spoken tokens or complete operation signatures. |
| v2.0 | Authorisation requests, authority decisions, trust, scope, delegation, expiry, revocation and conditional permission | Locked modern decision-record design; 60 specification fixtures | Decision labels and authority record fields do not create an authority-marking grammar or spoken permission operator. |
| v2.1 | Policy profiles, bundles, composition plans, selection strategies, conflict resolution and audit traces | Locked modern policy-composition design; 60 specification fixtures | Strategy labels and policy record names remain metalanguage; no spoken policy-composition syntax is introduced. |

**Coverage note:** these counts total 368 specification fixtures across v1.5–v2.1 (42 + 46 + 48 + 52 + 60 + 60 + 60). They are document-reported fixtures, not a count of distinct linguistic examples and not an executed test total.

## 4. Existing surface resources that may be relevant

The later semantic layers reuse or refer to earlier source-backed language resources. The following are relevant candidates, but their presence does not establish a complete mapping:

- **Reference and frame:** MI, NI, RI, SU, WO, FE.
- **Spatial roles:** `po` (position role), `fo` (direction role), `lo` (movement role), as recorded in Incantations v1.0.
- **Spatial relations:** JO, JUR, JA, JE, JI.
- **Geometry:** PI, LEN, PLA, SUR, VOM, PAR, REN, NET.
- **Position and physical quantities:** PALA, VANU, MORU, KERA, FETA, ENRA, TEVA, PURA, POMA.
- **Information operations:** NES, SIMA, GAMA, DAVE, retaining their distinct meanings.
- **Logic/control:** GRAN, GRAT, GRAK, BEK, ZET, retaining unresolved signatures and surface-boundary restrictions where documented.
- **Bindings:** KWAM, KWAT, KWAK, with identifier, scope and evaluation limitations preserved.

No new lexical family is inferred for PROFILE, AUTHORITY, POLICY, RESOURCE-ACCOUNT, PREDICATE, INVARIANT or any other semantic record field. These English labels remain metalanguage unless an exact source establishes an Arcane form and its register.

## 5. Cross-layer mapping matrix

| Semantic field family | Candidate language resource | Current mapping status | Required next evidence |
|---|---|---|---|
| Invocation request class | KREN, TRAK, FREM, SHREN, BRAN; OBSERVE/SEQUENCE/DIAGNOSTIC profile concepts | Partial / not one-to-one | Approved mapping from request class to operation and explicit distinction for non-state-changing requests |
| Typed parameter | Existing quantity, geometry, reference and information vocabulary | Partial | Source-backed value constructors, type-slot realisation and conversion syntax |
| Predicate and condition | GRAN, GRAT, GRAK, BEK, ZET; v1.7 predicate records | Partial | Canonical predicate argument structure, condition boundary and unknown/error expression |
| Spatial frame and region | MI/NI/RI/SU/WO/FE, axes, relations, geometry, po/fo/lo | Partial | Frame, region, coordinate, tolerance and transformation surface constructions with exact source/version |
| Resource budget and accounting | Quantity/unit vocabulary and resource semantic records | Unresolved surface mapping | Evidence for account, source, budget, reservation and event representations; no invented accounting lexemes |
| Authority and permission | No complete spoken operator mapping established by v2.0 | Unresolved | Source-backed surface construction or explicit design decision; preserve external authority distinction |
| Policy selection/composition | No complete spoken operator mapping established by v2.1 | Unresolved | Versioned construction for profile selection/composition, or explicit decision that this remains external metalanguage |
| Audit and completion evidence | NES, SIMA, DAVE, GAMA are relevant but non-interchangeable | Partial | Evidence-report constructions and typed provenance/verification mappings |

A “partial” mapping means that relevant lexical or conceptual resources exist, not that a complete expression can be generated. “Unresolved” means no supported surface mapping was found in the inspected sources; it is not a grammatical rejection.

## 6. Implementation boundary cross-check

The current implementation reinforces the need to keep evidence layers separate:

1. `src/engine/operatorContracts.ts` records provisional audit arities for selected operators and leaves types/evaluation semantics unresolved where unsupported. It explicitly is not an executable semantic type checker.
2. `src/engine/surfaceParser.ts` implements a prototype notation with behaviours such as SHO-closed identifiers and METO/DOGU control blocks. Phase 8E records those as prototype conventions, not established canon.
3. `src/engine/incantationContractRecords.ts` validates required record fields for resource, authority and policy records. Its module comment limits this to structural validation and disclaims trust, scope, freshness, feasibility, policy correctness, execution and verified effects.

Therefore, a successful structural record check is not a successful Arcane surface parse; a prototype parse is not a canonical linguistic analysis; and neither result establishes semantic validity, physical feasibility, authorisation or an executed effect.

## 7. Candidate traceability fixture matrix

These are future QA scenarios, not newly executed tests. They can be mapped to existing version fixtures before any new automated cases are added.

| ID | Input/evidence condition | Expected separate result |
|---|---|---|
| FA-LAYER-15-01 | A profile record is structurally complete but no surface encoding is sourced | Record shape may be structurally valid; surface mapping remains UNRESOLVED |
| FA-LAYER-16-01 | A typed value uses a Reference where a captured Measurement is required | Semantic type/contract mismatch; do not repair through lexical guesswork |
| FA-LAYER-16-02 | A missing Option value is treated as numeric zero | Reject the semantic substitution |
| FA-LAYER-17-01 | Predicate evaluation is UNKNOWN | Do not treat it as FALSE or TRUE; preserve the declared unknown outcome |
| FA-LAYER-17-02 | A stale predicate input is used without a supported freshness policy | Block or mark unresolved under the source-defined rule |
| FA-LAYER-18-01 | A region record is valid but has no canonical surface constructor | Semantic record status remains separate; surface encoding UNRESOLVED |
| FA-LAYER-18-02 | Position, direction and movement roles are interchanged | Reject only where a cited typed-role rule establishes the mismatch |
| FA-LAYER-19-01 | A budget exists but no evidenced resource source/account supports availability | Do not infer available resources from the budget |
| FA-LAYER-20-01 | A technically feasible request has no current scoped authority decision | Authorisation gate remains unsatisfied |
| FA-LAYER-20-02 | A valid decision is expired, revoked or out of scope | Do not treat it as current permission |
| FA-LAYER-21-01 | Policy composition returns INDETERMINATE or PROFILE-CONFLICT | Do not map it to permit |
| FA-LAYER-21-02 | A profile record is well formed but issuer trust/freshness is unresolved | Structural validity does not satisfy policy trust gate |

Before automation, each case must be checked against the source document's exact fixture IDs and expected outcome vocabulary. These rows must not be added as duplicate semantic fixtures if an equivalent case already exists.

## 8. Research basis

Construction Grammar models constructions as conventional form–meaning/function pairings, including abstract argument-structure patterns. This supports keeping the surface form and semantic interpretation linked while retaining evidence for each slot:

- Goldberg, Adele & Laura Suttle (2010), “Construction grammar”, *WIREs Cognitive Science*. https://doi.org/10.1002/wcs.22
- Fried, Mirjam (2012), “Construction Grammar”, *The Oxford Handbook of Cognitive Linguistics*. https://academic.oup.com/edited-volume/34552/chapter-abstract/293165901
- Herbst, Thomas & Peter Uhrig (2020/2021), “The issue of specifying slots in argument structure constructions in terms of form and meaning”. https://doi.org/10.1075/bjl.00041.her

The Herbst and Uhrig discussion is particularly relevant to the risk of leaving construction slots so abstract that their formal realisation cannot be evaluated. Its application here is methodological: future Arcane slots need explicit formal evidence. It does not license any specific Arcane order or marker.

**Limitations:** construction-based linguistic theory cannot supply missing Anime-language words, argument order, phonotactic legality or execution contracts. The canon and source archive remain authoritative.

## 9. Handoffs and next priorities

### Formal Arcane specialist
1. Keep the v1.5–v2.1 semantic layers represented as separate metalanguage strata.
2. Recover source-backed surface forms only where a primary source or approved decision supplies them.
3. For each candidate mapping, document exact source/version, form, slots, meaning, selection restrictions, positive and negative examples.
4. Do not coin policy, authority, accounting or audit vocabulary to fill English record labels.

### Language architect
1. Decide whether authority and policy composition are intentionally external semantic interfaces or require a future language-level construction layer.
2. Review any proposal to extend the general Arcane surface grammar into typed parameter, predicate and region constructors.
3. Keep cross-register inheritance explicit; Modern Vernacular v2.6–v2.7 measurement work does not automatically become Formal Incantation syntax.

### QA/integration
1. Keep structural record validation, surface parsing, semantic validation, feasibility, authorisation, execution and outcome verification as separate statuses.
2. Map the candidate scenarios to existing specification fixture IDs before adding tests.
3. Report tests as NOT_RUN until a real command/run is available.

## 10. Completion record

- Canon documents changed: 0
- New Arcane forms or rules: 0
- Later semantic layers inventoried: v1.5–v2.1
- Document-reported fixtures catalogued: 368
- Executable tests run: 0
- Parser/runtime files changed: 0
- Website/workbench/UI/deployment files changed: 0
- Status: source-backed research crosswalk for review
- Next milestone: obtain explicit decisions or primary-source evidence for the remaining surface mappings, then build a version-labelled construction and negative-example suite.
