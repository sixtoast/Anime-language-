# Phase 9A — Six operational incantation forms: cross-document reconciliation

**Date:** 2026-12-29  
**Status:** EVIDENCE-BASED RECONCILIATION; no change to Arcane v3.0-L canon  
**Finding:** The apparent six-form inventory gap is resolved at the bounded incantation-layer design level, but not as a general v3.0-L core-operator inventory or executable runtime contract.

## 1. Question

Reconcile `KREN`, `TRAK`, `FREM`, `SHREN`, `BRAN`, and `VARE`, which appear in Magic System v3.0 but not in the main operator inventory of `docs/canon/arcane-language-v3.0-L.md`.

## 2. Repository inspection

The default-branch Git tree was inspected recursively: 362 entries, with GitHub reporting `truncated=false`. The root README and the target v3.0-L specification were read. Relevant canonical incantation documents, magic-system canon, operator-registry research, lexicon source data, lexicon-loader/registry code and tests were inspected.

Relevant source map:

- `docs/canon/arcane-language-v3.0-L.md`: general Arcane language and core operator inventory.
- `docs/canon/magic-system-v3.0.md` §13: six operational glosses.
- `sources/originals/Arcane_Lexicon_v5_draft.csv` rows 73–78: six exact Formal/CANON lexicon records, all sourced to Magic v3.0 §26.
- `docs/canon/arcane-incantations-v1.0-foundation.md`: later locked design canon for the bounded Formal incantation layer; explicitly cites the v5 draft lexicon and Magic v3.0 §26.
- `docs/research/phase7a-operator-inventory-reconciliation.md` and `phase7x-incantation-operator-contract-registry.md`: earlier dated reconciliation records, written before the v1.0 incantation foundation.
- `src/engine/bundledLexicon.ts`: loads the v5 draft lexicon as source data and explicitly sets `canonEffect: "none"`.
- `src/engine/operatorContracts.ts` and `src/engine/incantationContractRecords.ts`: no entries named for these six forms were found in the inspected source.
- `src/engine/bundledLexicon.test.ts`: verifies source identity, row counts and known collisions, but does not individually assert these six entries or define their execution semantics.

The v5 CSV records are source evidence, not independent proof that every row has been promoted into the v3.0-L general operator inventory.

## 3. Reconciliation result

| Form | Attested gloss | v1.0 incantation-layer role | Bounded schema in v1.0 | Remaining limit |
|---|---|---|---|---|
| KREN | establish | Establish a specified target state/structure | `kren TARGET STATE-SPECIFICATION` | Does not mean create matter/energy; target and state must resolve. |
| TRAK | alter | Change a specified existing target state/structure | `trak TARGET CURRENT-STATE NEW-STATE` | Existing state and transition must be identifiable. |
| FREM | maintain | Maintain a specified existing state | `frem TARGET STATE-SPECIFICATION` | Duration, resources, termination and disturbance handling are not inferred. |
| SHREN | release | Release a specified attachment, constraint or maintained state | `shren TARGET RELEASE-SPECIFICATION` | The release object/mode must be specified; not a universal dispel/cancel. |
| BRAN | couple | Request coupling between explicit participants | `bran COUPLING-CATEGORY PARTICIPANT-A PARTICIPANT-B` | Category and distinct resolvable participants required; no guarantee of feasible coupling. |
| VARE | prefer | Preference/selection only | No complete operand schema supplied | Signature, ranking/tie behaviour and unknown/infeasible candidate handling remain unresolved. |

**Important distinction:** v1.0 establishes a bounded incantation operation-selector role for all six forms. It supplies concrete typed schemata for KREN, TRAK, FREM, SHREN and BRAN. For VARE it locks the semantic boundary (preference, not hard requirement or guarantee), but does not provide a complete operand signature. None of these schemata proves physical feasibility or execution.

## 4. Status by specification layer

1. **General Arcane v3.0-L core inventory:** the six forms remain absent. Do not insert them into its general arithmetic, logic, information or binding operator lists merely because they occur in the magic-system and incantation documents.
2. **Magic System v3.0 vocabulary:** all six glosses are directly attested in §13 and remain valid source vocabulary.
3. **Lexicon v5 draft:** all six appear as lowercase forms in the Formal register with source status `CANON`, class `VERB`, and source `Magic v3.0 §26`. The file is explicitly a draft lexicon and must retain that source/version metadata.
4. **Incantation v1.0:** the six are licensed as operation selectors in a distinct bounded formal-incantation layer. This document is marked LOCKED DESIGN CANON, while expressly limiting what is specified and validated.
5. **Runtime implementation:** no executable operator contracts for these forms were found in the inspected engine modules. Lexicon loading is not operator implementation. No parser, semantic evaluator, physical feasibility validator or spell executor is thereby established.

## 5. Architectural interpretation

The apparent contradiction is resolved by keeping the layers separate:

- v3.0-L describes the general language's core operator inventory.
- Magic System v3.0 supplies operational vocabulary used in spell design.
- Incantations v1.0 defines how five of those forms can act as bounded operation selectors, and constrains VARE's meaning.
- A source lexicon record provides lookup evidence; it does not itself supply a complete signature or runtime behaviour.

Therefore, the six forms are **not deleted, rejected, or globally promoted into the v3.0-L core list**. They are Formal source vocabulary with a separately specified incantation-layer role.

## 6. Canon-safe conclusions

- Preserve all six forms and their source glosses.
- Preserve the distinction between the general surface syntax `HEAD + ARGUMENTS + MODIFIERS` and the incantation construction frame in v1.0.
- Treat the v1.0 operation-selector schemata as locked design canon for that layer, not as proof of general spoken syntax or runtime execution.
- Do not infer universal signatures for VARE.
- Do not equate KREN with material creation, TRAK with unrestricted transformation, FREM with free indefinite sustain, SHREN with reversal of consequences, BRAN with guaranteed effect, or VARE with feasibility.
- Do not modify `arcane-language-v3.0-L.md` solely to add these six to its core operator inventory.

## 7. Outstanding work

1. Specify VARE's operand/value model, ranking semantics, tie handling, unknown candidates and infeasible-candidate behaviour. Keep it non-executable until complete.
2. Add explicit source-backed regression assertions that the bundled v5 lexicon retains all six exact forms, glosses, Formal register, CANON source status and Magic v3.0 §26 provenance.
3. If runtime support is later requested, define separate typed operator contracts and negative fixtures for the six forms. Do not derive implementation signatures from the lexicon gloss alone.
4. Review whether the older Phase 7A/7X research tables should be amended with a dated supersession note; retain their historical findings rather than silently rewriting their 2026-10-15 state.

## 8. Validation and evidence limits

- Repository tree inspection: 362 entries; not truncated.
- README, v3.0-L, Magic System v3.0, incantation v1.0, Phase 7A, Phase 7X, continuity register, v5 lexicon source, loader/registry modules and selected tests were inspected.
- Exact CSV records: rows 73–78.
- GitHub code-search queries for the six terms returned no results; this is not treated as proof of absence. Direct file inspection and tree/path inspection were used instead.
- No test command was executed. No source code or existing canonical specification was changed by this audit.
- No physical spell execution or feasibility validation is claimed.

## 9. Decision record

- **ID:** P9A-01
- **Decision:** RECONCILED AT INCANTATION-LAYER DESIGN LEVEL; GENERAL CORE-INVENTORY GAP REMAINS BY SCOPE.
- **Evidence:** Magic System v3.0 §13; v5 draft lexicon rows 73–78; Arcane Incantations v1.0 §§0, 3–10; v3.0-L §§13 and 20.
- **Canon effect:** none to v3.0-L. Incantation v1.0 remains the authority for its bounded operation-selector design.
- **Implementation status:** NOT IMPLEMENTED as six runtime operator contracts in the inspected modules.
- **Verification status:** DOCUMENT AUDIT COMPLETE; automated regression tests not run.
