# Phase 9E — Formal Arcane v1.0 construction and negative-example fixture catalogue

**Date:** 2027-01-02  
**Status:** Source-traceable research/QA catalogue; no canon amendment  
**Scope:** Formal Arcane modern incantation v1.0 construction frame  
**New spoken forms:** 0  
**New grammatical rules or signatures:** 0  
**Executable tests run:** 0

## 1. Purpose

Phases 9B–9D established the boundary between general Arcane surface grammar, the bounded modern incantation layer, semantic records, and prototype parser behaviour. This phase narrows the scope to the first layer where the source explicitly provides concrete incantation schemata: Incantations v1.0.

The aim is to turn the v1.0 constructions and its existing acceptance/rejection table into a traceable linguistic fixture catalogue. This is not a new grammar. It does not fill any placeholder with an invented Arcane word, infer unlisted argument order, or claim that an abstract schema is a fully executable surface expression.

## 2. Primary source and scope

Primary source: `docs/canon/arcane-incantations-v1.0-foundation.md`, especially §§1–11.

The source marks v1.0 as locked design canon for the bounded modern incantation layer. It explicitly distinguishes source-recorded Formal/CANON vocabulary from new incantation-layer design decisions, and states that uppercase placeholders are typed schemata rather than necessarily literal Arcane words.

General language constraints remain in `docs/canon/arcane-language-v3.0-L.md`:
- strongly head-initial surface pattern: `HEAD + ARGUMENTS + MODIFIERS`;
- fixed argument counts for core operators where specified;
- grouping must not rely on precedence guessing;
- executable Performed Arcana requires one recoverable interpretation;
- Formal Arcana remains distinct from ordinary Vernacular speech.

The v1.0 incantation frame is separately stated as `ARCANE + OPERATION + TARGET + ROLE-CLAUSES + CONSTRAINT-CLAUSES`, with ARCANE explicitly a metalinguistic label, not a spoken token. Actual spell text begins with the operation selector.

## 3. Evidence and representation labels

Use these labels consistently in any fixture consumer:

| Label | Meaning |
|---|---|
| `SOURCE-FORM` | Exact lexical form recorded by the source |
| `LICENSED-SCHEMA` | Abstract construction pattern explicitly licensed by v1.0 |
| `SCHEMA-EXAMPLE` | Source-provided example using typed placeholders |
| `NEGATIVE-CASE` | Source-defined invalid, incomplete or unsupported construction |
| `UNRESOLVED-SURFACE` | Semantic slot exists but no literal surface encoding is established |
| `PROTOTYPE-ONLY` | Behaviour documented for a provisional parser, not v1.0 canon |

Uppercase values such as `TARGET`, `STATE-SPECIFICATION`, `CURRENT-STATE`, `PARTICIPANT-A` and `RELEASE-SPECIFICATION` are placeholder labels. They must not be tokenised or counted as Arcane lexical items.

## 4. Source-licensed operation schemata

The following forms and bounded roles are stated in v1.0 §3. The schema order is licensed for this modern incantation layer; it is not claimed as a recovered historical signature.

| Operator | Licensed schema | Source-established interpretation | Required caution |
|---|---|---|---|
| `kren` | `kren TARGET STATE-SPECIFICATION` | Request establishment of a specified target state/structure | Not a general “make anything happen” operator |
| `trak` | `trak TARGET CURRENT-STATE NEW-STATE` | Request alteration from an identified current state to a specified new state | Current state cannot be silently omitted |
| `frem` | `frem TARGET STATE-SPECIFICATION` | Request maintenance of a specified existing state | Duration, supply and termination are not inferred |
| `shren` | `shren TARGET RELEASE-SPECIFICATION` | Request release of a specified attachment, constraint or maintained state | Cannot release an unspecified “anything” |
| `bran` | `bran COUPLING-CATEGORY PARTICIPANT-A PARTICIPANT-B` | Request a specified coupling between two independently resolvable participants | Category is not feasibility or effect evidence |
| `vare` | No complete general signature licensed here | Preference/selection only | Do not invent a full argument frame or treat preference as guarantee |

The first five schemata are the bounded construction patterns listed in v1.0 §§3 and 6. VARE is deliberately not given a fabricated signature.

## 5. Source-licensed coupling and spatial roles

### 5.1 Coupling categories

v1.0 §4 records these source forms and gives the schema:

`bran` + COUPLING-CATEGORY + PARTICIPANT-A + PARTICIPANT-B

| Form | Category |
|---|---|
| `hə` | mana |
| `he` | matter |
| `ha` | energy |
| `hu` | living |
| `hi` | information |
| `ho` | field |

The category labels the requested coupling class. It does not establish availability, compatibility, safety, stability, or a later effect. The participants must be independently resolvable and distinct under v1.0.

### 5.2 Spatial-role markers

| Form | Typed role | Source-established contribution |
|---|---|---|
| `po` | position | Introduces a position value |
| `fo` | direction | Introduces a direction value |
| `lo` | movement | Introduces a movement value/specification |

These are typed role markers, not ordinary prepositions. Position, direction and movement are not interchangeable. The complete coordinate, trajectory and geometry composition rules are outside v1.0 and must not be inferred from the marker alone.

## 6. Traceable fixture catalogue

This catalogue preserves source fixture identity. It is not a second executable suite. A future test implementation should map to the existing INC10 IDs rather than silently creating duplicate normative cases.

| Fixture ID | Representation | Source pattern or condition | Expected source status | Main linguistic distinction |
|---|---|---|---|---|
| INC10-01 | SCHEMA-EXAMPLE | `kren TARGET STATE`, both slots resolved and typed | STRUCTURALLY ACCEPTABLE schema | Establishment requires target and state |
| INC10-02 | SCHEMA-EXAMPLE | `trak TARGET CURRENT NEW`, all slots resolved | STRUCTURALLY ACCEPTABLE schema | Alteration requires current and new states |
| INC10-03 | SCHEMA-EXAMPLE | `frem TARGET STATE`, maintenance requirements supplied separately | STRUCTURALLY ACCEPTABLE schema | Maintenance is not duration-free by implication |
| INC10-04 | SCHEMA-EXAMPLE | `shren TARGET RELEASE-SPECIFICATION` | STRUCTURALLY ACCEPTABLE schema | Release target is specified |
| INC10-05 | SCHEMA-EXAMPLE | `bran hə A B`, distinct resolved participants | STRUCTURALLY ACCEPTABLE coupling request | Category plus two participants |
| INC10-06 | SCHEMA-EXAMPLE | `bran he A B` | STRUCTURALLY ACCEPTABLE matter-coupling request | Structural acceptability does not prove feasibility |
| INC10-07 | NEGATIVE-CASE | `kren` without target or state | UNDERSPECIFIED | Required semantic slots absent |
| INC10-08 | NEGATIVE-CASE | `trak TARGET NEW-STATE` without current-state rule | UNDERSPECIFIED | Alteration cannot invent its source state |
| INC10-09 | NEGATIVE-CASE | `frem TARGET STATE` where target cannot maintain state | INFEASIBLE or unresolved under applicable model | Grammar and feasibility are separate |
| INC10-10 | NEGATIVE-CASE | `shren TARGET` without release specification | UNDERSPECIFIED | Release object is not recoverable |
| INC10-11 | NEGATIVE-CASE | `bran hə A` | MALFORMED/UNDERSPECIFIED | Only one participant supplied |
| INC10-12 | NEGATIVE-CASE | `bran hə A A` where self-coupling is not licensed | REJECT | Participants must be distinct |
| INC10-13 | NEGATIVE-CASE | `bran` without coupling category | UNDERSPECIFIED | Required category missing |
| INC10-14 | NEGATIVE-CASE | `po` without position value | UNRESOLVED | Role marker has no resolvable value |
| INC10-15 | NEGATIVE-CASE | Direction role `fo` supplied where position value is required | TYPE ERROR | Role/type distinction |
| INC10-16 | NEGATIVE-CASE | `lo` without movement specification | UNRESOLVED | Role marker does not supply its value |
| INC10-17 | NEGATIVE-CASE | Desired effect supplied without mechanism | UNDERSPECIFIED | Effect is not mechanism |
| INC10-18 | SEMANTIC-NEGATIVE | Required energy exceeds available energy | RESOURCE-INSUFFICIENT | Not a phonological or word-order error |
| INC10-19 | SEMANTIC-NEGATIVE | Declared invariant is violated | PRECONDITION-FAILED or INFEASIBLE, as model determines | Keep status vocabulary source-defined |
| INC10-20 | VALIDATION-NEGATIVE | Syntactically valid construction not checked by evaluator | NOT VALIDATED | Syntax does not imply validation |
| INC10-21 | STATUS-DISTINCTION | Evaluator validates, executor has not run | VALIDATED, not EXECUTED | Validation/execution distinction |
| INC10-22 | STATUS-DISTINCTION | Execution attempted; postcondition not met | POSTCONDITION-FAILED | Execution is not success |
| INC10-23 | PERFORMANCE-NEGATIVE | Dramatic rhythm with invalid operands | Still invalid | Prosody does not repair argument structure |
| INC10-24 | REGISTER-NEGATIVE | Modern Vernacular `kong` used as an operation selector | REJECT | Vernacular vocabulary is not automatically an operator |
| INC10-25 | SEMANTIC-NEGATIVE | Coupling category treated as guarantee of effect | REJECT | Coupling and effect are distinct |

The source's expected labels must be preserved as written. In particular, MALFORMED, UNRESOLVED, UNDERSPECIFIED, PRECONDITION-FAILED, RESOURCE-INSUFFICIENT, INFEASIBLE, VALIDATED, EXECUTED and POSTCONDITION-FAILED are not interchangeable.

## 7. What this catalogue can and cannot validate

### It can validate, at the schema/design level

- Presence of the operation selector and source-specified slots.
- The v1.0 order of the bounded operation schemata.
- Presence of a coupling category and two distinct participants for the coupling schema.
- Presence of values after spatial-role markers.
- Preservation of role distinctions between position, direction and movement.
- Preservation of the separation between syntax, semantic completeness, feasibility, validation and execution.
- Register leakage where a Vernacular form is substituted for an operation selector.

### It cannot validate

- The literal surface encoding of arbitrary targets, states, participant identifiers or spatial values.
- General morphology, inflection, compounding or productive derivation.
- A universal numeric, geometry, trajectory or mechanism constructor.
- Complete VARE syntax or semantics beyond its preference-only boundary.
- All legal phoneme sequences or word forms.
- Historical grammar or unrestricted combinability.
- Physical feasibility, resource sufficiency, authorisation, execution or actual effects.

A missing surface realisation is UNRESOLVED, not REJECTED. A negative example is justified only where the cited source establishes the violated condition.

## 8. Phonotactic evidence boundary

This catalogue must be integrated with, not substituted for, the cross-register phonotactic evidence work in PR #18 and the language-architecture roadmap in PR #23.

Arcane v3.0-L gives the broad syllable template `(C)(C)V(V)(C)`. That template is not a complete positional sequence inventory. A phonotactic plausibility or sonority heuristic cannot establish lexical attestation, source legality, or grammatical well-formedness.

The 2027-01-02 architecture roadmap reports a source-recovery discrepancy: v3.0-L describes phonotactics as locked, while the recovered §14 text does not provide a complete positional inventory. Keep the distinction visible; do not generate forms from the template alone.

Relevant methodological source:
- Joo, I. & Hsu, Y. (2025), “Phonotacticon: a cross-linguistic phonotactic database”, *Linguistic Typology* 29(2), 405–431. https://doi.org/10.1515/lingty-2023-0094

Applicability is limited to evidence organisation and cross-linguistic phonotactic comparison. It does not provide Anime-language legality judgments or license new forms.

## 9. Suggested fixture metadata for future implementation

The existing source fixture IDs should be retained. Any implementation mapping should add metadata without altering normative expected outcomes:

| Field | Requirement |
|---|---|
| `fixtureId` | Existing stable ID, e.g. INC10-05 |
| `sourcePath` | Exact canonical document path |
| `sourceSection` | Exact section and table/row |
| `register` | Formal Arcane / modern incantation layer |
| `representationLayer` | Surface-attested, licensed schema, semantic status, or prototype |
| `inputRepresentation` | Exact schema notation; explicitly mark placeholders |
| `expectedStatus` | Exact v1.0 status |
| `actualStatus` | NOT_RUN until executed |
| `testEvidence` | Exact command/workflow and result, or NOT_RUN |

This is a QA metadata proposal, not a runtime schema and not a new grammar rule.

## 10. Handoffs

### Language architect
1. Decide whether the modern incantation schema order in v1.0 is to be documented as an explicit surface construction template in a future grammar chapter, or remains a typed schematic layer over the general `HEAD + ARGUMENTS + MODIFIERS` syntax.
2. Resolve the source-recovery discrepancy between the v3.0-L phonotactic lock statement and the incomplete recovered positional inventory, coordinating with PR #18 and #23.
3. Review whether and how arbitrary target/state values receive a general surface encoding. Do not infer it from English placeholder labels.

### Formal Arcane specialist
1. Preserve all existing INC10 fixture IDs and source statuses.
2. Recover source-backed encodings for typed values before constructing new surface examples.
3. Do not supply a VARE signature without explicit source/approval.
4. Keep positive schema examples distinct from fully lexicalised spoken incantations.

### QA/integration
1. Map these cases to the existing v1.0 fixture source; do not duplicate normative tests.
2. Keep linguistic structure, semantic completeness, feasibility and execution as separate result dimensions.
3. Record all unexecuted cases as NOT_RUN.

## 11. Completion record

- Canon documents changed: 0
- New spoken forms: 0
- New grammatical rules/signatures: 0
- Existing v1.0 construction patterns catalogued: 5 bounded operation schemas plus the preference-only VARE boundary
- Coupling categories catalogued: 6
- Spatial role markers catalogued: 3
- Existing source fixture IDs mapped: INC10-01 through INC10-25
- Executable tests run: 0
- Runtime/parser files changed: 0
- Website/workbench/UI/deployment files changed: 0
- Status: source-traceable research/QA catalogue for review
- Next milestone: architect decision on the relationship between the v1.0 incantation frame and general Arcane surface syntax, followed by source-backed value/target encodings and a separate executable surface test plan.
