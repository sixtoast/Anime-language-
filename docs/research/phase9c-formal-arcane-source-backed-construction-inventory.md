# Phase 9C — Formal Arcane source-backed construction inventory

**Date:** 2026-12-31  
**Status:** Research inventory; no canon amendment  
**Scope:** Formal Arcane and the modern Formal Incantation layer  
**New forms:** 0  
**New grammatical rules:** 0  
**Executable tests run:** 0

## 1. Purpose

Phase 9B identified a boundary between the general Arcane surface grammar, the modern incantation layer's typed construction schemata, and semantic-plan records. This inventory takes the next step: it records constructions and lexical forms that are actually attested in the inspected source documents, while keeping their source layer and evidence status visible.

This is an inventory, not a claim that every listed form can already be combined into an executable incantation. A source gloss does not by itself establish a complete argument signature, productive morphology, or unrestricted combinability.

## 2. Sources inspected

The following files were retrieved from the repository's `main` branch on 2026-12-31:

- `docs/canon/arcane-language-v3.0-L.md`
- `docs/canon/arcane-incantations-v1.0-foundation.md`
- `docs/canon/arcane-incantations-v1.1-target-resolution-and-binding.md`
- `docs/canon/arcane-incantations-v1.2-preconditions-constraints-and-failure.md`
- `docs/canon/arcane-incantations-v1.3-mechanism-and-effect-semantics.md`
- `docs/canon/arcane-incantations-v1.4-spell-composition-and-sequencing.md`
- `docs/research/phase7x-incantation-operator-contract-registry.md`
- `docs/research/phase8b-surface-expression-boundaries-and-nesting-audit.md`
- `docs/research/phase8e-expression-boundary-control-decision-docket.md`

The versioned v1.0–v1.4 documents are marked locked design canon for their bounded modern incantation layer. The v3.0-L document describes the broader Arcane language and explicitly records incomplete lexicography and formalisation areas. Research and prototype observations remain separate from those canon statuses.

## 3. Inventory conventions

- **Source-attested form:** a form explicitly present in a source document.
- **Construction schema:** an abstract pattern licensed by a specification; uppercase slot labels are not necessarily spoken words.
- **Conceptual example:** an example used to explain a relation, not necessarily a complete surface string.
- **Prototype observation:** behaviour documented for a provisional parser; not canonicality evidence.
- **Incomplete signature:** the source records a form or role but does not establish all arguments, ordering, or interpretation needed for execution.
- **Unresolved:** the source does not establish the relevant form or rule. This is not equivalent to grammatical rejection.

No example below converts an uppercase placeholder into a new Arcane word.

## 4. General Arcane construction resources (v3.0-L)

| Family | Attested forms | Source-established contribution | Boundary |
|---|---|---|---|
| Reference roles | MI, NI, RI, SU, WO, FE | Self, field, target, current, world, frame | Roles are not grammatical persons; reference resolution remains contextual/typed |
| Spatial axes | PA, BA, TA, DA, KA, GA | −X, +X, −Y, +Y, −Z, +Z | Coordinate convention is specified; full composition of arbitrary spatial descriptions is not established here |
| Spatial relations | JO, JUR, JA, JE, JI | Toward, away, along, parallel, aligned/coincident | Relations are not independent magical forces |
| Geometry | PI, LEN, PLA, SUR, VOM, PAR, REN, NET | Point, line, plane, surface, volume, path, region, network | Full argument signatures for arbitrary geometry expressions are not supplied by this inventory |
| Physical quantities | PALA, VANU, MORU, KERA, FETA, ENRA, TEVA, PURA, POMA | Position, velocity, mass, acceleration, force, energy, temperature, pressure, momentum | A quantity/property is distinct from a particular value |
| Information functions | NES, SIMA, GAMA, DAVE | Retrieve, measure, assign, infer | NES ≠ SIMA ≠ DAVE; GAMA assigns a representation and does not cause the represented state |
| Mathematical operations | FRAPA, FRATA, FRAKA, FRALA, FRASHA, DRAN, DREM, DRIM, DRAL | Add, subtract, multiply, divide, negate, magnitude, dot product, cross product, compare | Core operators have fixed argument counts; exact nested surface grouping must remain recoverable |
| Logic/control | GRAN, GRAT, GRAK, BEK, ZET | AND, OR, NOT, IF, WHILE | These are control operators, not effects; detailed surface control-block syntax is not fully settled by this list |
| Bindings | KWAM, KWAT, KWAK | Create binding, reference binding, live evaluation | v3.0-L gives conceptual examples but leaves identifier representation and evaluation semantics for formalisation |
| Digits | ZA, KI, TO, MU, RE, SA, FI, DU, GO, PE | 0–9 | Digit vocabulary does not alone specify all numeral, identifier or typed-value constructions |
| Decimal/negative | SHI, FRASHA | Decimal marker, negative | FRASHA is also glossed as mathematical negate; context and signature must be retained |
| Units | MA, SE, KE, RA, KU | Metre, second, kilogram, radian, kelvin | MA is metre, not SELF; quantity/value/unit distinctions must be preserved |
| Temporal concepts | NOW, BEFORE, AFTER, DURATION, DELAY, RATE, UNTIL, DEADLINE, INTERVAL | Named semantic concepts | Complete forms and operator signatures for all are not recovered in v3.0-L |

This table is a lexical and functional inventory, not a complete grammar. The v3.0-L head-initial pattern remains the general surface principle: `HEAD + ARGUMENTS + MODIFIERS`. Fixed arity and recoverable grouping are important constraints; the table does not supply unrecorded signatures.

## 5. Formal Incantation v1.0 construction family

### 5.1 Operation selectors

| Form | Source gloss | Bounded v1.0 incantation interpretation | Known restriction |
|---|---|---|---|
| KREN / kren | Establish | Request establishment of a specified target state or structure | Does not mean “make anything happen”; target and state must be resolvable |
| TRAK / trak | Alter | Request change to a specified existing target state or structure | Presupposes an identifiable existing state/structure |
| FREM / frem | Maintain | Request maintenance of a specified existing state | Presupposes a maintainable state |
| SHREN / shren | Release | Request release of a specified attachment, constraint or maintained state | Requires something specifically releasable |
| BRAN / bran | Couple | Request a specified coupling between distinguishable participants | Requires participants and a coupling category; does not guarantee feasibility |
| VARE / vare | Prefer | Preference/selection operator | Not a hard requirement or guarantee; full signature remains unresolved in operator reconciliation |

The v1.0 specification gives these bounded typed schemata:

- `kren TARGET STATE-SPECIFICATION`
- `trak TARGET CURRENT-STATE NEW-STATE`
- `frem TARGET STATE-SPECIFICATION`
- `shren TARGET RELEASE-SPECIFICATION`
- `bran COUPLING-CATEGORY PARTICIPANT-A PARTICIPANT-B`

These are construction schemata. The uppercase slot names are not necessarily literal tokens, and the schemas do not fill in the missing encodings for arbitrary target or state values.

### 5.2 Coupling categories

| Form | Category | Status and limit |
|---|---|---|
| hə | Mana | Source-recorded category; does not prove a source or sufficient resource |
| he | Matter | Source-recorded category; does not establish a complete physical relation |
| ha | Energy | Source-recorded category; does not establish a complete physical relation |
| hu | Living | Source-recorded category; does not establish safety or feasibility |
| hi | Information | Source-recorded category; does not establish a complete information-transfer model |
| ho | Field | Source-recorded category; does not establish a complete field interaction model |

The v1.0 schema is `bran + COUPLING-CATEGORY + PARTICIPANT-A + PARTICIPANT-B`. Its order is explicitly a new incantation-layer design decision, not recovered historical argument order. Participants must be independently resolvable; proximity alone is not sufficient.

### 5.3 Spatial role markers

| Form | Role introduced | Not interchangeable with |
|---|---|---|
| po | Position | Direction or movement |
| fo | Direction | Position or trajectory |
| lo | Movement value/specification | A position or proof that movement is possible |

The v1.0 source explicitly declines to invent a universal coordinate system, trajectory representation or collision solver. A bare role marker with no resolvable value is invalid under this bounded design.

## 6. v1.1–v1.4 construction and semantic families

| Version | Family | Source-established abstraction | Surface-language status |
|---|---|---|---|
| v1.1 | Target reference and resolution | Typed reference records and abstract KWAT/KWAM-related schemata; scope and lifetime distinctions | Not a complete lexical encoding of every reference field |
| v1.1 | Binding lifecycle | Distinguishes binding/reference concepts and resolution states | Exact surface realisation for all fields remains incomplete |
| v1.2 | Preconditions and conditions | Typed condition records, predicate/subject fields, check ordering and failure distinctions | Not a complete spoken predicate grammar |
| v1.2 | Constraints and invariants | Explicit constraints and invariants as semantic obligations | Dedicated spoken operators for every field are not established |
| v1.3 | Mechanism | Conceptual mechanism records with participants and inputs | No generic surface operator for arbitrary mechanism models is established |
| v1.3 | Effect | Distinguishes requested/constructed mechanism from resulting effect | A desired effect is not proof of an achieved effect |
| v1.4 | Plan and step composition | PLAN/STEP records, dependency graph, deterministic serial topological order, binding scope and failure policies | Record notation is specification metalanguage, not literal incantation |
| v1.4 | Completion evidence | Separates step/plan completion from evidence and postcondition verification | No surface form for every evidence field is established |

These layers add semantic obligations and construction models. They must not be treated as proof that a complete surface grammar for every field already exists.

## 7. Provisional parser constructions: separate evidence stratum

Phase 8B records the following behaviours in the Phase 6G surface-like prototype and its test source:

- KWAM reads an identifier followed by one expression.
- KWAT reads an identifier.
- The prototype identifier is a digit-token sequence closed by SHO.
- METO/DOGU delimit certain control blocks in that prototype.
- Nested registered fixed-arity calls are parsed recursively.

Phase 8E records that identifier closure by SHO and METO/DOGU block delimitation are not established as canonical tokens by the inspected source. These behaviours therefore belong in a **prototype-only** inventory, not in the canonical construction list.

Phase 8B's example strings are retained as test-source observations only. They are not promoted here as approved incantations. Parser acceptance does not establish semantic validity, canonicality or physical feasibility.

## 8. Cross-layer construction map

The following map records what can currently be linked without inventing surface forms:

| Semantic requirement | Source-backed resource | Remaining mapping |
|---|---|---|
| Select operation | KREN, TRAK, FREM, SHREN, BRAN; VARE preference | Full signatures/field encodings, especially VARE |
| Identify target | RI and v1.1 typed reference model | Complete target/reference surface construction |
| Specify state/property | Quantity and geometry vocabulary; typed state slots | General state-value encoding and typed composition |
| Declare coupling | BRAN plus one of hə/he/ha/hu/hi/ho | Detailed relation model and feasibility remain separate |
| Specify spatial role | po, fo, lo and v3.0-L spatial vocabulary | General role-value construction and trajectory model |
| Express conditions | v1.2 semantic condition records; GRAN/GRAT/GRAK/BEK/ZET at general Arcane level | Complete predicate grammar and surface field mapping |
| Specify mechanism | v1.3 mechanism record | Source-backed surface construction for mechanism participants/inputs |
| Compose steps | v1.4 PLAN/STEP/dependency records | Spoken/written sequencing construction |
| Verify outcome | v1.2–v1.4 outcome and evidence distinctions; v3.0-L NES/SIMA/DAVE distinctions | Complete evidence/report surface encoding |

The map deliberately allows an abstract semantic requirement to have no established surface construction yet.

## 9. Construction-analysis template for future entries

Any newly recovered or proposed construction should be recorded with:

1. **Construction ID and version**
2. **Exact source location**
3. **Evidence stratum:** canon, source-attested historical form, approved modern design, proposal, prototype observation, unresolved
4. **Surface form:** only when actually attested or explicitly approved
5. **Formal pattern:** including argument count/order only when sourced
6. **Typed slots:** source-defined types and restrictions
7. **Meaning/function:** compositional interpretation and any construction-specific meaning
8. **Selection restrictions:** which arguments or categories are licensed
9. **Positive examples:** source-attested or explicitly labelled constructed examples
10. **Negative examples:** violations of an established rule, with the exact rule cited
11. **Cross-register note:** any genuine shared foundation or explicit non-transfer rule
12. **Validation evidence:** fixture ID, exact command/run, observed result, or “not executed”

A constructed example must never be presented as source-attested. A proposed schema must never be labelled canon before approval.

## 10. Research basis and applicability

Construction Grammar analyses constructions as conventional form–meaning/function pairings, including patterns at syntactic and argument-structure levels:

- Goldberg, Adele & Laura Suttle (2010), “Construction grammar”, *WIREs Cognitive Science* 1(4), 468–477. https://doi.org/10.1002/wcs.22
- Fried, Mirjam (2012), “Construction Grammar”, *The Oxford Handbook of Cognitive Linguistics*. https://academic.oup.com/edited-volume/34552/chapter-abstract/293165901

Construction Morphology treats complex words as constructions and represents productive morphological patterns as schemas:

- Booij, Geert (2010), “Construction Morphology”, *Language and Linguistics Compass* 4(7), 543–555. https://doi.org/10.1111/j.1749-818X.2010.00213.x

**Applicability:** these frameworks support the inventory's decision to record a construction's form and interpretation together, and to distinguish a productive schema from an isolated lexical item.

**Limitations:** these sources do not establish any missing Arcane forms, phonological rules, operator signatures or argument order. They are methodological references, not evidence for Arcane canon.

## 11. Prioritised next work

1. Recover primary-source evidence for any missing surface constructions and record exact source locations.
2. Reconcile the six operation forms against the existing Phase 9A and Phase 7X operator registries, especially VARE's unresolved signature. Do not create a duplicate operator audit.
3. Link every source-attested construction to its existing semantic-layer requirements.
4. Separate actual positive/negative surface examples from abstract semantic fixtures and prototype-only strings.
5. Build an executable fixture set only after each case has a source rule and a known expected linguistic outcome.
6. Send cross-layer or register-wide decisions to the language architect; do not settle them within this inventory.

## 12. Completion record

- Canon files changed: 0
- New forms or rules: 0
- Source-backed families indexed: general Arcane resources, v1.0 operation/coupling/spatial roles, v1.1–v1.4 semantic families, and prototype-only parser constructions
- Executable tests run: 0
- Independent-speaker validation: not performed
- Website/workbench/UI/deployment files changed: 0
- Status: research inventory for review; not a canonical grammar amendment
