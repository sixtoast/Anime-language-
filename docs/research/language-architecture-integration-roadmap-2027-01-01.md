# Language architecture integration roadmap and QA handoff

**Date:** 2027-01-01  
**Status:** Integration roadmap / evidence snapshot; no canon amendment  
**Owner:** Language architecture, research and QA integration  
**Scope:** Shared linguistic foundations, Formal Arcane surface language, Modern Vernacular, and the modern Formal Incantation layer  
**Website scope:** Excluded. Website/workbench implementation and deployment remain with the outsourced team.

## 1. Current repository snapshot

Snapshot is based on `main` at `b1bcbb26b7056dd796a812109c9ef3e100535c19` and the open specialist branches inspected on 2027-01-01. This is a source-control snapshot, not a claim that open PRs are integrated.

- **Formal Arcane v3.0-L:** the canonical document states the segment inventory, broad `(C)(C)V(V)(C)` syllable template and default penultimate stress. It does not provide a complete position-by-position onset, nucleus and coda sequence table. Its broad shape must not be expanded into every possible segment combination.
- **Modern Vernacular:** versioned specifications v1.0–v2.7 define bounded grammar and lexical/constructional forms. The reviewed versions do not state blanket inheritance of all Arcane phonotactic and prosodic rules. Shared lexical provenance is not proof of total phonological identity.
- **Formal Incantations v1.0–v1.4:** source-backed typed semantic and plan structures are richer than the recovered spoken/written surface grammar. Semantic record validity does not establish that a canonical surface encoding exists.
- **Formal Construction-foot research:** recovered Phase 4/5 evidence is a separate formal morphological stratum. Its coda and CV claims must not be treated as general spoken Arcane or Modern Vernacular rules without an explicit source crosswalk.
- **Resource accounting:** v1.9 has a separate resource-accounting/reconciliation implementation stream. It is not a phonology or grammar task and should not be duplicated by this integration work.

## 2. Open workstreams and ownership

| Workstream | Current review target | Owner | Integration boundary |
|---|---|---|---|
| Cross-register phonotactic evidence | [PR #18](https://github.com/sixtoast/Anime-language-/pull/18) | Language architecture | Research map only; no universal validator or canon change |
| Modern lexical readiness and bounded dialogue corpus | [PR #21](https://github.com/sixtoast/Anime-language-/pull/21) | Modern Vernacular specialist | Index and teaching corpus only; no productive morphology or unrestricted discourse rules |
| Formal incantation surface/semantic boundary | [PR #22](https://github.com/sixtoast/Anime-language-/pull/22) | Formal Arcane specialist, with integration review | Keep surface grammar, typed semantic records and PLAN/STEP metalanguage distinct |
| Six Formal operational forms | [PR #20](https://github.com/sixtoast/Anime-language-/pull/20) | Formal Arcane specialist | Cross-document source reconciliation; no inferred signatures or silent v3.0-L amendment |
| v1.9 resource accounting and reconciliation | Existing resource PR series, including #4 and later boundary/evidence follow-ups | Formal Incantation/resource specialist | Keep accounting evidence and language well-formedness as separate gates |

Do not create duplicate lexical inventories, repeat the phonotactic research already in PR #18, or edit specialist-owned canon/fixtures merely to consolidate presentation. Review PRs against their exact head SHA and re-check after any subsequent push.

## 3. Integration findings and unresolved dependencies

### 3.1 Phonological architecture

The v3.0-L template is a statement of broad syllable shape, not a complete phonotactic grammar. The next specification dependency is a source-backed inventory for each applicable stratum:

1. segment inventory and orthographic mapping;
2. legal singleton onsets and codas;
3. legal two-consonant onsets with order preserved;
4. nucleus patterns and the status of VV sequences;
5. word-edge versus medial distributions;
6. morpheme-boundary behaviour, only where specified;
7. examples, counterexamples and source provenance.

Until these are recovered, an unknown cluster must be **UNRESOLVED**, not automatically rejected. A documented violation of an established positional rule may be **REJECTED**. Sonority can annotate a candidate for human review, but it cannot replace the language-specific inventory.

### 3.2 Cross-register inheritance

Treat inheritance as an explicit relation, not an assumption. A shared token may have the same spelling and broad phonetic form while retaining different semantic roles or register restrictions. The `du` transfer-source/digit-7 overlap documented in Modern Vernacular research is a useful lexical-context collision test; it does not itself establish a phonological conflict. Likewise, the possible `ka` / `KA` issue is unresolved until orthographic case policy and tokenisation are sourced.

Recommended future data fields for shared QA metadata (not a new grammar rule):

- `register`, `stratum`, `version`;
- `surfaceForm`, `phonemicForm` (only when source-backed);
- `sourceRule`, `evidenceStatus`;
- `expectedStatus` (`ACCEPT`, `REJECT`, `UNRESOLVED`);
- `executionStatus` (`NOT_RUN`, `PASS`, `FAIL`, `BLOCKED`);
- `reason` and any explicit collision context.

A common test-record schema may be shared. Register-specific phonological and grammatical rules must remain separate.

### 3.3 Surface form versus semantic plan

The architecture chain in v3.0-L distinguishes phonology, morphology, syntax, semantics and pragmatics from neural encoding and mana construction. Formal Incantations adds typed operation/constraint/mechanism and multi-step plan records. These are not interchangeable representations.

A future mapping should be expressed as a versioned, source-backed relation from an attested surface construction to a semantic record. It must not be inferred from a typed placeholder or a PLAN/STEP example. A semantic record with no recovered surface encoding remains semantically documented but linguistically UNRESOLVED.

## 4. Research method and source notes

The following current public references support the *method*, not any new Anime-language rule:

- Ian Maddieson, [WALS Chapter 12: Syllable Structure](https://wals.info/chapter/12). The chapter compares cross-linguistic complexity in segment sequencing and syllable structure. Applicability: supports treating syllable sequencing as a language-specific empirical domain. Limitation: WALS does not specify Anime-language inventories or exceptions.
- Macquarie University, [Introduction to phonology](https://www.mq.edu.au/faculty-of-medicine-health-and-human-sciences/departments-and-schools/school-of-linguistics-and-human-communication/our-research/phonetics-and-phonology/speech/phonetics-and-phonology/introduction-to-phonology). It describes syllabic organisation and language-specific restrictions on segment order. Applicability: supports keeping segment inventory distinct from positional combination rules. Limitation: its examples are not evidence for Anime-language.
- Matthew K. Gordon, [Phonological Typology](https://academic.oup.com/book/27211), Oxford University Press (2016), especially the chapters on inventories, syllables and stress. Applicability: supports separate examination of inventory, syllable structure and prosody. Limitation: typological tendencies are not categorical rules for this language.
- Gordon, [Chapter 4: Syllables](https://doi.org/10.1093/acprof:oso/9780199669004.003.0004), Oxford University Press (2016). It discusses onset/coda complexity and sonority while emphasising cross-linguistic distributions. Applicability: useful when reviewing proposed cluster analyses. Limitation: it does not license a universal sonority filter.

No numeric sonority scale, frequency threshold, phonotactic legality rule or speaker-naturalness claim is adopted from these sources.

## 5. Validation plan

### Phase A — source-backed phonological inventory

- Recover the primary source tables for each stratum before encoding rules.
- Record positive and negative examples with exact source locations.
- Preserve order-sensitive cluster pairs; do not infer a missing reverse form.
- Keep orthographic digraphs distinct from phoneme counts (for example, `ng` and `sh` require source-backed mapping).
- Mark source conflicts as BLOCKED/UNRESOLVED until resolved by authority.

### Phase B — adversarial cross-register fixture matrix

Once the source inventories are complete, add tests for:

1. legal singleton onset and coda examples in each declared stratum;
2. legal cluster versus reversed, unattested cluster;
3. a segment legal in the inventory but not licensed in the tested position;
4. a phonotactically shaped but lexically unattested form;
5. an attested morpheme in an invalid phonological position;
6. orthographic digraph counting and case normalisation;
7. identical surface token with distinct register-specific semantic roles;
8. a Modern Vernacular form presented in Formal Arcane context without an authorising mapping;
9. a Formal semantic record lacking a source-backed surface encoding;
10. unknown evidence that must return UNRESOLVED rather than REJECT.

Do not add tests that encode speculative rules. Test expected outcomes only after each outcome has a source and an evidence status.

### Phase C — naturalness and usage

Formal consistency is not naturalness. After structural tests, collect a bounded corpus with source and construction provenance, measure lexical/type coverage separately from token frequency, inspect collocations and contrasts, and arrange independent-speaker pronounceability/interpretation trials if suitable speakers are available. A teaching corpus or generated dialogue is not evidence of conversational frequency or community acceptance.

## 6. Specialist review status at this snapshot

- **PR #18:** the cross-register phonotactic document correctly separates broad syllable shape, legal inventories, Construction-foot evidence, sonority diagnostics and naturalness. Its latest exact-head CI run is recorded as successful on 2026-12-31 (run 834). The PR description's older “queued” note should be refreshed to avoid stale status.
- **PR #21:** lexical inventories and the bounded dialogue-shaped corpus preserve source/version provenance and explicitly avoid inventing turn-taking or productive derivation. Its latest exact-head CI run is successful on 2027-01-01 (run 836). The run includes tests, type-check/build and browser acceptance; this verifies repository checks, not independent linguistic naturalness.
- **PR #22:** Phase 9B and 9C distinguish surface constructions from semantic records and identify a source-backed construction inventory as the next step. The review requirement is to preserve the distinction and avoid promoting the inventory to a combinatorial grammar. The PR head has a successful Vercel feedback check; this is not a language test.
- **PR #20:** the six operator forms are treated as a cross-document gap rather than silently inserted into v3.0-L. The review requirement is to retain unresolved signatures and source-locator discrepancy as open evidence. The PR head has a successful Vercel feedback check; no executable tests are claimed.

These are evidence snapshots, not merge approvals. No PR is merged by this document.

## 7. Roadmap and next concrete milestones

| Priority | Milestone | Exit evidence | Owner |
|---|---|---|---|
| P0 | Reconcile open specialist PRs with current main and refresh stale run metadata | Exact-head CI/check status and source references recorded; duplicate scopes identified | Integration |
| P1 | Complete stratum-specific phonotactic source crosswalk | Position tables, examples, counterexamples and unresolved conflicts with citations | Language architecture + specialists |
| P2 | Define shared QA metadata contract without shared grammar assumptions | Schema and fixtures demonstrate ACCEPT/REJECT/UNRESOLVED and NOT_RUN/PASS/FAIL/BLOCKED separation | Integration |
| P3 | Build register-specific adversarial fixture suites | Exact-source positive/negative/unknown cases and executed test evidence | Each specialist; integration review |
| P4 | Map attested Formal surface constructions to semantic contracts | Versioned surface-to-semantic mappings, no unsupported signatures | Formal Arcane specialist + integration |
| P5 | Expand Modern Vernacular usage evidence | Source-grounded corpus and separate frequency/naturalness assessment | Modern Vernacular specialist + integration |

### Immediate next run

1. Re-check whether PRs #18, #20, #21 and #22 have moved or been merged.
2. If the source-backed onset/nucleus/coda tables remain incomplete, recover primary Phase 4/5 source evidence with the Formal Arcane specialist rather than deriving rules from `(C)(C)V(V)(C)`.
3. Audit the current test registry for status-field compatibility before adding cross-register fixtures.
4. Keep the resource-accounting and website workstreams out of this language-architecture scope.

**Decision status:** no canon change proposed or made.  
**Naturalness status:** not independently established.  
**Executable tests:** no new tests added by this documentation-only increment.


## 8. Research update — source-backed phonotactic inventory method (2027-01-02)

### 8.1 New reference

Joo, I. & Hsu, Y. (2025). “Phonotacticon: a cross-linguistic phonotactic database.” *Linguistic Typology* 29(2), 405–431. DOI: https://doi.org/10.1515/lingty-2023-0094

Publisher record: https://www.degruyterbrill.com/document/doi/10.1515/lingty-2023-0094/html

The study describes Phonotacticon 1.0, a database of syllabic phonotactic profiles for 516 Eurasian spoken lects. Its profile separates:
- phonemic inventory;
- tonemic inventory;
- onset forms;
- nucleus forms;
- coda forms.

The authors treat onset, nucleus and coda sequences as separate inventory fields, rather than deriving all legal combinations from a maximum syllable template. They also document how source grammars are interpreted when they provide only word-edge clusters or positional segment sets.

### 8.2 Methodological details relevant to Anime Language

The paper records several evidence-coding decisions that are important warnings for our own crosswalk:

1. If a source says a consonant occurs word-initially or in onset position, the database generally assumes it can occur as a singleton onset unless the source says otherwise. The authors explicitly acknowledge this assumption can be false.
2. If a source gives two sets of consonants that may combine into a complex onset but does not enumerate all pairings, the database records a bracketed class pattern rather than claiming every Cartesian-product combination is attested.
3. Where syllable-level information is absent, the authors interpret word-initial, word-medial and word-final evidence using a stated procedure. That is a methodological reconstruction, not direct source wording.
4. Null onset and null coda are represented distinctly. Absence of a coda must not be conflated with missing coda evidence.
5. The database's first version covers the Eurasian macroarea, so it is a valuable comparative method but not a universal sample of all spoken lects.

### 8.3 Applicability and limitations

**Applicable:** the Anime Language crosswalk should record each source's exact granularity: explicit sequence, segment class, word-edge observation, syllable-position statement, or inference. It should not turn a class-level statement into a list of every possible cluster.

**Not applicable as direct canon:** Phonotacticon does not provide any Anime Language phoneme distribution, legal cluster, syllabification, stress rule, or register inheritance. Its coding assumptions must not be silently imported as project rules.

**Limitation:** a descriptive database can make explicit coding choices to achieve comparability. Our canon-recovery task has a stricter requirement: preserve what the source actually states and label any reconstruction as an inference requiring approval.

### 8.4 Revised evidence-record proposal

For each stratum-specific onset, nucleus or coda claim, record:

| Field | Meaning |
|---|---|
| `register` | Formal Arcane, Modern Vernacular, or another explicitly named register |
| `stratum` | Exact historical/morphological/design layer |
| `sourcePath` and `sourceVersion` | Repository source and version |
| `sourceLocator` | Exact section, table, row or page |
| `position` | ONSET, NUCLEUS, CODA, WORD_INITIAL, WORD_MEDIAL or WORD_FINAL |
| `sequence` | Exact ordered phoneme sequence, only if supplied |
| `evidenceKind` | EXPLICIT_SEQUENCE, EXPLICIT_CLASS, EXAMPLE, COUNTEREXAMPLE, WORD_EDGE or INFERENCE |
| `inferenceRule` | Required when the record is an inference; otherwise absent |
| `evidenceStatus` | CONFIRMED, CONFLICTED or UNRESOLVED |
| `reviewStatus` | NOT_REVIEWED, REVIEWED or APPROVAL_REQUIRED |

This is a research-record proposal, not a new runtime schema or phonological rule. In particular, an EXPLICIT_CLASS record must not be expanded into all member combinations unless the source explicitly licenses that expansion.

### 8.5 Experiments and exit criteria

Before building a validator, run a source-recovery pilot on one bounded stratum:
- extract only claims with exact source locators;
- include positive and negative examples where the source provides them;
- retain class-level statements without expanding them;
- separate syllable-position evidence from word-edge evidence;
- record unresolved source contradictions without choosing a preferred form;
- have the relevant specialist verify the extraction.

The pilot succeeds only when another reviewer can trace each inventory row to its source and distinguish direct evidence from inference. It does not require inventing missing forms or achieving exhaustive coverage.

### 8.6 Updated next-run handoff

1. Recover the Phase 4/5 Construction-foot source records from the Formal Arcane specialist branch and preserve their narrower stratum.
2. Build the pilot crosswalk with explicit evidence granularity and exact source locators.
3. Compare that pilot against the Arcane v3.0-L broad template without treating either as a substitute for the other.
4. Keep Modern Vernacular inventory claims separate until its own primary sources supply equivalent evidence.
5. Only after review, derive source-backed positive, negative and unresolved fixtures. Do not create a universal cluster generator from the template.

**Decision:** adopt the Phonotacticon paper as a methodological reference only. No Anime Language phonotactic canon or implementation rule is changed.


### 8.7 Canon-status discrepancy: “locked phonotactics” versus recovered detail

The v3.0-L document's §19 lists phonotactics among the areas labelled locked or structurally locked. However, its §14, as currently recovered in the repository, supplies the phoneme inventory and broad syllable template but not a full positional inventory of legal onset, nucleus and coda sequences.

These statements must both be preserved:

- **Canon status claim:** the source labels phonotactics locked/structurally locked.
- **Recovered-document coverage:** the checked-in v3.0-L text does not expose a complete sequence-by-position table.

This is a source-recovery/coverage discrepancy, not permission to declare phonotactics non-canonical, reopen the whole phonology, or invent missing distributions. The next audit must determine whether the detailed table exists in an earlier source, an attached appendix, a separate canon file, or was never included in the recovered v3.0-L document. Until then, record the missing positional detail as **NOT RECOVERED**, not as a proposed canon change or proof that no rule exists.

**Required review question:** Can the Formal Arcane source owner provide the primary source location for the locked positional phonotactic inventory (or confirm that only the broad template was supplied in the recovered canon)? This is a provenance question before it is a design question.
