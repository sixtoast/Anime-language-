# Phase 8DL — Spoken-syntax review acceptance and temperature reference plan

**Status:** Provisional research and integration plan; not canon approval.  
**Prepared:** 2026-12-18  
**Inputs:** Spoken-Syntax-v1.0-additions revision 2 supplied in the project conversation; review decisions recorded in the same conversation; Incantations v1.0–v2.1; Arcane v3.0-L; repository lifecycle, resource and Construction evidence.  
**Purpose:** Record every revision-2 spoken-syntax contribution accepted for continued development, distinguish accepted work from unresolved proposals, and define the next end-to-end reference-spell milestone.

## 1. Decision summary

The revised Spoken Syntax v1.0 package supersedes the earlier ZIP as the current **provisional review candidate**. It is not locked canon, is not merged into the application, and does not establish a complete compiler or executable spell engine.

The accepted direction is to stop expanding the grammar for now and validate one temperature-control request across the complete language and incantation pipeline.

Accepted requirements:
1. Preserve the revised parser's explicit rejection of the unsupported VARE operation role.
2. Preserve explicit unresolved status for resource-bound type/account semantics.
3. Preserve the strict-less-than correction for the temperature example.
4. Retain malformed-input and slot-vocabulary testing as parser quality gates.
5. Preserve the distinction between Formal Arcana, incantation request contracts, Construction and spoken performance.
6. Treat typed slots and onset-declared register as part of parse disambiguation; do not claim fixed arity alone proves uniqueness for every possible string.
7. Develop one complete temperature reference incantation before adding further grammar features.
8. Reconcile spoken syntax with lifecycle, constraint, resource and Construction contracts before enabling a compiler or execution path.

## 2. Accepted corrections from revision 2

### 2.1 VARE remains unsupported

The revised parser removes the invented two-alternative operation interpretation of `vare` and reports the construct as unsupported.

This is accepted. Repository Phase 8DJ evidence records VARE as a soft-requirement modifier paired with the hard requirement, not as a Construction Foot. Its attachment, conflict resolution and execution semantics remain unrecovered. The spoken grammar must not assign it a new operation role.

**Required behaviour:** VARE remains unsupported in this grammar until its source-backed attachment and semantics are reconciled. Do not invent a replacement token or fallback behaviour.

### 2.2 REPORT-ONLY requires semantic safety classification

Revision 2 restricts `lumo` to a postcondition (`fuwo`) and rejects it on preconditions, limits, invariants, resource bounds and termination. This is retained as a minimum parser restriction.

There is one additional integration requirement: a postcondition is not automatically non-safety-critical. Incantations v1.2 §3 permits REPORT-ONLY only for non-safety-critical diagnostics and forbids it from satisfying a required guard. Spoken syntax cannot establish safety classification by itself.

**Required integration gate:** until semantic validation positively establishes that a postcondition is a non-safety-critical diagnostic and does not satisfy a required guard, the integrated pipeline must reject or mark REPORT-ONLY unresolved even when the syntax is `fuwo lumo`. Postcondition-only parser acceptance is not sufficient semantic permission.

### 2.3 Resource-bound types remain unresolved

Revision 2 adds `resourceContract: "UNRESOLVED"` to resource-bound condition records. The type words reuse H-series coupling-category forms; spelling reuse does not establish a resource account, unit, quantity model, source, consumption rule, reservation rule, conversion rule or conservation law.

This is accepted. Existing v1.9 resource ledger and preflight modules require explicit resource identity, account, unit and unit-contract evidence.

**Required behaviour:** preserve the unresolved marker and block semantic resource validation until an explicit mapping to existing resource contracts is supplied. Do not infer units, accounting or physical availability from an H-series word.

### 2.4 Temperature comparison wording corrected

The revised example correctly describes `dofa` as strict less-than. The accepted wording is that the measured temperature must remain **strictly below 305 K**.

The strictness of the spoken relation is recorded by the supplied candidate, but continuous monitoring, measurement uncertainty and the operational meaning of a maintained limit still require semantic and executor contracts. The example remains syntactically valid only.

### 2.5 Malformed-input and vocabulary-slot tests retained

Revision 2 adds:
- **SS-56:** 3,000 deterministic mutations of valid Formal and Performed spell texts (deletion, swap, replacement, duplication and truncation); the parser must not throw, and any surviving parse must round-trip consistently.
- **SS-57:** vocabulary words are exercised in operation, target and property slots; only words licensed for each slot should be accepted.
- **SS-54:** REPORT-ONLY policy placement restrictions.
- **SS-55:** resource-bound records preserve unresolved resource-contract status.

These are accepted as useful regression tests. They strengthen evidence for robustness and slot discipline, but do not prove uniqueness for all possible strings, semantic validity, source correctness or execution safety. The reported 142 passing tests and clean type-check are author-reported; they have not been independently reproduced in this repository or CI.

## 3. Layer boundary accepted

The revised package's layer table is accepted as a required architectural distinction:

| Layer | Responsibility | Spoken-syntax package contribution |
|---|---|---|
| Formal Arcana | Representation of meaning and relationships | Reuses documented words; does not complete all formal semantics |
| Incantation contract | Requested operation, constraints and request class | Encodes the request frame |
| Construction macros and Feet | Physical configuration patterns | No complete mapping established |
| Spoken syntax | Word order, typed slots, register and parse structure | Encodes the request in speech |
| Performance protocol | Stress, rhythm, pitch and delivery cues | Provisional delivery guidance |

Incantations v1.0 §3 licenses the operation selectors in the incantation frame. This does not establish that those selectors are ordinary Formal Arcana AST operators or map one-to-one to Construction macros or Feet. The Phase 5.12 operator registry leaves the relevant contracts open, and Phase 5.15 does not demonstrate a complete AST-to-Construction mapping.

**Required behaviour:** parsing may produce a structured request, but must not claim a physical Construction or executable mechanism without an independently evidenced bridge.

## 4. Parse uniqueness and register handling

The fixed-arity, head-initial grammar is retained as a useful direction, with these qualifications:
- Fixed arity alone is not proof of unique interpretation for every arbitrary token string.
- Slot types and the onset-declared register participate in disambiguation.
- Formal and Performed forms must be parsed under the register declared by `fano` or `sike`.
- Performed homophones `re` (digit 4 / target-surface) and `ra` (radian / target-path) remain listening risks even where typed slots disambiguate the parser.
- The no-onset distinction remains: Arcane words without an onset are mentioned, not treated as a cast.

Uniqueness claims should be narrow: unique parsing for accepted inputs under the declared slot and register rules, supported by fixtures and fuzzing. Do not generalise this into a proof over every possible utterance.

## 5. Proposed vocabulary and performance material

The six lexical additions in the supplied revision remain **PROPOSED**, not canon:

| Form | Intended function | Status / restriction |
|---|---|---|
| `fano` | Formal cast onset and register declaration | Proposed |
| `sike` | Performed cast onset and register declaration | Proposed |
| `vega` | Optional explicit spell close | Proposed |
| `buhi` | Resource-bound clause marker | Proposed; resource contract unresolved |
| `kowu` | Abort-dependent failure policy | Proposed; reconcile with v1.2 failure semantics |
| `lumo` | Report-only failure policy | Proposed; postcondition syntax alone is insufficient for semantic permission |

The revised candidate's Formal/Performed distinction, recovered fused-reference inventory, `f-` performed clitic, stress assignment, phrase grouping, pitch cues and three delivery-tempo bands may be retained for continued testing as a **provisional performance protocol**. They do not alter spell meaning, physical cost or effectiveness. Unresolved sound or fused-reference issues must remain visible.

The lexicon additions must not be appended to the canonical lexicon as established forms until owner approval. Preserve their PROPOSED status in all interfaces and exports.

## 6. Temperature reference incantation — next integration milestone

The first end-to-end reference case will be a bounded temperature-control request:
- Establish the resolved target's temperature at 300 K.
- Require the measured temperature to remain strictly below 305 K.
- Initially omit `vobi`; its mathematical meaning is unresolved and must not be needed for the baseline.
- Treat the spoken expression as a request, not proof that a physical mechanism exists or that the requested temperature can be achieved.

Candidate Formal surface string:

```text
fano kren ri teva mu za za ku mosha dras nes ri teva mu za sa ku dofa vega
```

This is a **candidate fixture only**, not an approved semantic interpretation or execution-ready spell. The reference case must pass these evidence gates:

1. **Intent record:** define the natural-language request and what “remain below” means over the intended interval.
2. **Lexical and reference resolution:** resolve every token, target referent, temperature property, Kelvin unit and comparison relation from approved sources.
3. **Syntax:** parse Formal input into the expected typed AST; reject malformed and unsupported forms.
4. **Semantic validation:** establish the comparison boundary, dimensional compatibility, measurement pathway, sensor resolution, uncertainty and monitoring interval. Unknowns remain unresolved.
5. **Incantation contract:** map the request to the appropriate request class, constraints, scope, check times and failure policy under v1.0–v2.1.
6. **Construction bridge:** demonstrate an evidenced mapping from the requested state change to valid Construction references, Feet, couplings, quantities, control and release. If a mapping is missing, record the blocker; do not invent a mechanism.
7. **Performed conversion:** convert only using recovered forms; parse the Performed form back and compare its request AST with the Formal source.
8. **Lifecycle:** feed only supported evidence into the existing lifecycle model; distinguish validation, contract acceptance, authority, readiness, attempt, report and verified outcome.
9. **Failure cases:** test unresolved target, unsupported Construction, invalid dimensions, missing measurement evidence, limit violation, interruption and unknown outcome. No failure may silently become success.
10. **Evidence and release:** record fixture results, source links, implementation status and test provenance. A passing syntax test alone is not a completed reference spell.

The reference case is complete only when each stage has a source-backed contract or an explicitly documented unresolved result. It must not be called end-to-end executable while the Construction bridge or executor contract is absent.

## 7. Open questions deliberately not decided

These remain owner/source decisions, not additions to canon:

1. **/z/ phonology:** `za` and `zet` contain /z/, absent from the v3.0-L consonant inventory. Do not add /z/ or rename either form without source reconciliation.
2. **Performed listening test:** test whether listeners reliably distinguish `re` and `ra` in natural performed speech, not merely whether a typed parser distinguishes their slots.
3. **`vobi` mathematics:** determine whether tolerance is absolute, relative, symmetric, asymmetric or tied to measurement uncertainty; define boundary and comparison behaviour before semantic validation.
4. **REPORT-ONLY safety classification:** define how a postcondition is proven to be a non-safety-critical diagnostic and prevented from satisfying a guard.
5. **Construction mapping:** recover exact macro/Foot contracts, signatures, argument slots, cardinality, sequencing, resource requirements, side effects and termination behaviour.
6. **Lifecycle integration:** reconcile the supplied lifecycle candidate with the repository lifecycle model and gate sequence; do not replace existing resource-ledger or preflight authority with duplicated state.
7. **Resource semantics:** map spoken resource declarations to v1.9 resource accounts and explicit unit contracts without inferring a mapping from H-series category words.

## 8. Explicit non-goals for this increment

Do not add new conditional or loop syntax, temporal vocabulary, set operations, gesture/sigil encodings, additional lexical forms or speculative Construction expansions as part of this milestone. Do not enable a compiler, executor or production casting path. Reconsider these after the temperature reference case exposes the actual gaps.

## 9. Acceptance and provenance

- Revised ZIP: accepted as the current provisional review candidate, replacing the earlier spoken-syntax ZIP for further evaluation.
- Parser corrections and fuzz-test additions: accepted as requirements to preserve.
- Six lexical additions and performance protocol: proposed, not canon.
- Temperature reference spell: approved as the next integration milestone; candidate surface form remains unvalidated.
- /z/, `re`/`ra` listening and `vobi`: unresolved.
- Author-reported verification: 142 tests passed across lifecycle and spoken-syntax suites; type-check clean; full repository suite and CI not run. Not independently reproduced by this project increment.
- This record changes no locked language canon and makes no claim of physical or supernatural efficacy.
