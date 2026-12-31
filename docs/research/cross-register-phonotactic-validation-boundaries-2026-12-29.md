# Cross-register phonotactic validation boundaries

**Date:** 2026-12-29  
**Status:** INTEGRATION RESEARCH / NO CANON CHANGE  
**Owner:** Language architecture and QA integration  
**Scope:** Shared linguistic foundations, Formal Arcane surface phonology, Modern Vernacular, and the separate formal Construction-foot evidence stream.

## Executive finding

The repository contains several related but non-identical statements about sound structure. They must not be collapsed into one validator or one universal syllable rule.

1. Arcane v3.0-L lists a segment inventory and the broad syllable template `(C)(C)V(V)(C)`, with default penultimate stress.
2. The Modern Vernacular v2.6–v2.7 specifications license a bounded quantity and comparison grammar. They reuse selected unit and number forms, but do not state that all Modern Vernacular words inherit every Arcane phonotactic restriction.
3. The recovered Phase 4 Construction-foot evidence describes a separate formal construction morphology. Its coda inventory and semantic relation-coda subset are not a general spoken-word coda inventory.
4. Existing Phase 8CY-Q work explicitly separates phonotactic coda legality from semantic coda classification, and existing Phase 8AD/8AH records preserve unresolved CVC/optional-coda and CV-recognition conflicts.

**Conclusion:** no global phonotactic validator, universal sonority filter, or cross-register inheritance rule should be introduced until the applicable strata and source inventories are explicit. This is an integration boundary, not a proposal to alter canon.

## 1. Source-backed architecture snapshot

### 1.1 Arcane v3.0-L

Source: `docs/canon/arcane-language-v3.0-L.md`, §14 and §§17–20.

The document lists:

- Vowels: /a, e, i, o, u, ə/
- Consonants: /p, b, t, d, k, g, m, n, ŋ, f, v, s, ʃ, h, l, r, w, j/
- Syllable template: `(C)(C)V(V)(C)`
- Default stress: penultimate syllable.

The same document describes Vernacular, Technical, Formal, and Performed Arcana as registers within Arcane, and distinguishes language representation from spell construction and physical mechanism.

The template states a broad maximum shape. It does **not**, by itself, enumerate which consonants may occupy each onset or coda position, which two-consonant onsets are licensed, whether all VV sequences are permitted, or how morpheme boundaries interact with syllabification. Do not turn the template into a Cartesian product of every segment slot.

### 1.2 Modern Vernacular v2.6–v2.7

Sources:

- `docs/canon/arcane-modern-vernacular-v2.6-typed-measurement-quantities.md`
- `docs/canon/arcane-modern-vernacular-v2.7-quantity-comparison.md`

These versions explicitly license a narrow set of quantity and comparison constructions. They reuse the five unit forms `ma, se, ke, ra, ku`, the decimal marker `shi`, and defined numeral material. They explicitly preserve a boundary between Modern Vernacular comparison forms (`nari, dori, gari`) and Formal / PROPOSED comparison forms (`nadi, dofa, guwi, vobi`).

Neither specification states that the full Arcane segment inventory, syllable template, stress rule, or Construction-foot morphology is automatically inherited by every Modern Vernacular stratum. Shared lexical provenance for selected forms is not proof of total phonotactic identity.

### 1.3 Formal Construction-foot evidence

Relevant existing research records on the Formal Arcane workstream:

- `phase8cy-q-phonotactic-coda-validation.md`: distinguishes the recovered Phase 4 phonotactic coda list `m n ng p t k s sh l r` from the smaller semantic relation-coda subset `m n ng s sh`.
- `phase8ad-construction-foot-coda-optionality-discrepancy.md`: preserves a CVC versus optional-coda discrepancy between recovered matrices.
- `phase8ah-canonical-cv-recognition-boundary.md`: recognises only the six source-backed CV forms `pa, ba, ta, da, ka, ga`; other combinations remain unresolved.

These records concern formal Construction morphology and recovered Phase 4 evidence. They must not be silently treated as a complete specification of ordinary Arcane spoken syllables or Modern Vernacular phonotactics.

## 2. Linguistic research: sonority is evidence, not a substitute for an inventory

### Finding A — syllables are useful phonotactic domains

Cooper and Zec's Oxford Bibliographies overview describes syllables as recurrent phonological groupings and identifies their relevance to segmental phonotactics. It also notes that syllable structure is a phonological level, not a direct statement about morphology or syntax.

Source: https://academic.oup.com/reference/62381/reference-article-abstract/555011237

Applicability: supports treating syllable structure as a distinct layer in the architecture.

Limitation: it does not specify this constructed language's legal clusters or syllabification rules.

### Finding B — sonority sequencing is a cross-linguistic tendency with language-specific behaviour

Parker's Oxford Bibliographies overview presents a commonly used hierarchy (vowels, glides, liquids, nasals, obstruents) and describes sonority as useful for modelling segment placement around syllable peaks. The overview also notes that the phonetic basis and exact hierarchy are debated.

Source: https://academic.oup.com/reference/62381/reference-article-abstract/555018249

Morelli's Cambridge chapter surveys /s/+stop and other obstruent clusters that complicate simple onset predictions. It explicitly discusses multiple cluster types rather than treating a single rising-sonority pattern as a complete inventory.

Source: https://www.cambridge.org/core/books/abs/syllable-in-optimality-theory/relative-harmony-of-sstop-onsets-obstruent-clusters-and-the-sonority-sequencing-principle/E12AC7921847644489201B7AF376493A

The Japhug description in the Journal of the International Phonetic Association discusses a particular language's sonority sequencing patterns and hierarchy, illustrating why a language-specific analysis is required.

Source: https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/japhug/43655E5173C6EB3D264F9512E64B8904

Applicability: sonority can guide a diagnostic review of proposed clusters once the language's segment classes and syllabification are known.

Limitation: these sources do not authorise rejecting every cluster that fails a simplified sonority rise, nor do they supply the Anime language's onset/coda tables. A validator must encode the language's own attested or explicitly specified distribution, including documented exceptions.

### Finding C — there is no single universally agreed numeric sonority scale

The Cambridge Phonology article on nasal consonants notes that there is no single sonority scale generally agreed upon. This is especially relevant if a future validator attempts to encode numeric sonority distances or automatic cluster scoring.

Source: https://www.cambridge.org/core/journals/phonology/article/nasal-consonants-sonority-and-syllable-phonotactics-the-dual-nasal-hypothesis/3F2E6D33E0A42D6E56C096B55A5CFCBC

Applicability: argues against inventing numeric sonority scores as a canonical language rule.

Limitation: does not rule out using a declared descriptive hierarchy as a research aid.

## 3. Alternatives considered

| Option | Benefit | Risk / limitation | Current disposition |
|---|---|---|---|
| Apply one universal SSP hard filter to every register | Simple automated rejection | Overgeneralises typological tendency; may reject language-specific clusters and conflates strata | REJECT as current implementation |
| Treat `(C)(C)V(V)(C)` as a complete legal sequence generator | Easy exhaustive test generation | Template gives slot maxima, not a complete positional inventory | REJECT |
| Reuse Construction-foot coda list as all Arcane/Modern codas | Reuses existing evidence | Wrong domain unless a source explicitly establishes inheritance | REJECT |
| Maintain versioned, register/stratum-specific inventories with provenance | Precise and auditable | Requires source recovery and explicit data model | RECOMMENDED research direction; not canon |
| Use sonority as a diagnostic annotation over declared candidate clusters | Helps prioritise human review | Does not decide legality or naturalness alone | ACCEPT as research method only |

## 4. Proposed experiment and future validation contract

No experiment is claimed to have run. The following is the minimum evidence needed before implementing an executable validator.

### Inventory evidence

For each applicable register and historical/formal stratum, collect:

- phonemic inventory and orthographic representation;
- permitted onset patterns, including singleton and cluster order;
- nucleus patterns, including vowel sequences and any length distinction;
- permitted codas;
- morpheme-boundary and resyllabification behaviour, if defined;
- source citation and evidence status for each pattern;
- attested examples and counterexamples;
- unresolved source conflicts.

### Test classes

Once the inventory is source-backed, add independent fixtures for:

1. every listed legal singleton onset and coda;
2. every listed legal cluster;
3. reversed cluster pairs where only one order is documented;
4. illegal segments in each position;
5. legal phonotactic form with unknown morphology/semantics;
6. known semantic morpheme with invalid phonological shape;
7. morpheme-boundary sequences versus within-morpheme clusters;
8. orthographic digraphs (for example `ng`, `sh`) versus single phonemes;
9. historical/Performed forms versus modern forms;
10. explicit register-crossing attempts that must remain unlicensed.

Each fixture should carry `register`, `stratum`, `sourceRule`, `evidenceStatus`, `expectedStatus`, and `executionStatus`. Keep `BLOCKED/UNRESOLVED` distinct from `REJECT`; a missing rule is not evidence of an illegal form.

### Naturalness review

Formal validity and linguistic naturalness must be reported separately. A mechanically valid cluster inventory is not evidence that a lexicon or spoken corpus is natural. Naturalness review requires pronounceability trials, rhythm/stress review, lexical collision analysis, and independent-speaker evaluation where feasible. Do not invent those results.

## 5. Cross-register dependency and ownership map

| Layer | Formal Arcane | Modern Vernacular | Integration rule |
|---|---|---|---|
| Segment inventory | v3.0-L inventory stated | Not established as globally inherited by the inspected v2.6–v2.7 specifications | Preserve separate source declarations until inheritance is explicit |
| Syllable template | `(C)(C)V(V)(C)` stated | No general inheritance statement in v2.6–v2.7 | Do not generate legal sequences from slot maxima |
| Stress/prosody | Penultimate default in v3.0-L | Version-specific evidence required | Do not apply Arcane stress rule to all Vernacular clauses by assumption |
| Lexical forms | Arcane lexicon with historical/proposed distinctions | Bounded modern forms and selected shared units | Lexical overlap does not erase register status |
| Construction morphology | Separate formal-foot evidence and unresolved source conflicts | Not part of the v2.6–v2.7 quantity/comparison grammar | Keep morphology and spoken phonotactics separate |
| Semantic typing | Formal typed operators and argument contracts | Bounded quantity/comparison types | Do not mechanically substitute operators across registers |
| Validation | Formal construction/contract validators | Modern grammar acceptance and quantity/comparison fixtures | Shared QA metadata may be reused; grammar rules may not |

Ownership:

- **Language architecture/integration:** cross-register dependency map, provenance requirements, common QA metadata and decision briefs.
- **Formal Arcane specialist:** Construction-foot, incantation morphology, formal operators, and source recovery in the Formal Arcane workstream.
- **Modern Vernacular specialist:** modern lexical forms, clause grammar, quantity/comparison and acceptance fixtures.
- **Independent QA:** check that each validator's accepted/rejected/unresolved outcomes are supported by the correct versioned source.

Do not edit specialist-owned files merely to consolidate presentation.

## 6. Specialist PR integration review

### Modern Vernacular PR #14

The branch adds a learner worksheet for v2.6–v2.7. Cross-check against both locked canon documents found the worksheet's principal distinctions consistent:

- one unit token per quantity phrase;
- no implicit conversion or derived-unit formation;
- same unit token required for the bounded comparison;
- approximate quantities excluded from exact comparison;
- well-formed-but-false comparisons remain distinct from rejected expressions;
- Formal / PROPOSED `dofa` is not substituted for Vernacular `dori`.

This is a document-level consistency review only. It does not establish independent-speaker naturalness or parser execution.

PR: https://github.com/sixtoast/Anime-language-/pull/14

### Modern Vernacular PR #3

The acceptance matrix is a useful specification artefact, but its branch is 257 commits behind current main and has diverged. It should not be merged directly without a fresh rebase/reconstruction and exact-head validation. The matrix itself correctly distinguishes `BLOCKED` from `REJECTED` and warns against promoting Formal Arcane tokens into Modern Vernacular.

PR: https://github.com/sixtoast/Anime-language-/pull/3

### Formal Arcane integration PR #8

The Formal Arcane branch contains a large body of source-recovery and Construction-foot research. Its branch comparison reports 178 commits ahead and 42 behind main, with a very broad file set. It should be treated as a specialist integration stream, not cherry-picked or merged as one unreviewed unit. In particular, its existing coda and CV-recognition notes should remain linked as evidence rather than be reinterpreted as global spoken phonotactics.

PR: https://github.com/sixtoast/Anime-language-/pull/8

## 7. Next decision and handoff

**Decision status: UNRESOLVED, no canon amendment requested today.**

The next architecture task is to obtain a source-backed crosswalk between:

1. Arcane v3.0-L's spoken syllable template and actual legal onset/nucleus/coda inventories;
2. the Formal Construction-foot Phase 4/5 source tables and their CVC/optional-coda discrepancy;
3. Modern Vernacular's own versioned phonotactic evidence, including whether any shared inventory is explicitly inherited.

Until then, keep the validators separate. Do not add a universal SSP gate, infer a full inventory from the template, or transfer Construction-foot codas into ordinary speech.

## References

- Cooper & Zec, “Syllables”, Oxford Bibliographies (2013): https://academic.oup.com/reference/62381/reference-article-abstract/555011237
- Parker, “Sonority”, Oxford Bibliographies (2016): https://academic.oup.com/reference/62381/reference-article-abstract/555018249
- Morelli, “The Relative Harmony of /s+Stop/ Onsets”, Cambridge University Press: https://www.cambridge.org/core/books/abs/syllable-in-optimality-theory/relative-harmony-of-sstop-onsets-obstruent-clusters-and-the-sonority-sequencing-principle/E12AC7921847644489201B7AF376493A
- Jacques, “Japhug”, Journal of the International Phonetic Association: https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/japhug/43655E5173C6EB3D264F9512E64B8904
- “Nasal consonants, sonority and syllable phonotactics”, Phonology, Cambridge University Press: https://www.cambridge.org/core/journals/phonology/article/nasal-consonants-sonority-and-syllable-phonotactics-the-dual-nasal-hypothesis/3F2E6D33E0A42D6E56C096B55A5CFCBC


## 8. Research update — gradient sonority evidence (2026-12-30)

A recent peer-reviewed-ahead-of-print study provides a useful refinement to the diagnostic discussion above:

Garcia, Rowena, Ludger Paschen and Natalie Boll-Avetisyan (2026), “Gradience in Sonority Sequencing: Evidence From German and Russian”, *Language and Speech*, published online 12 August 2026. DOI: https://doi.org/10.1177/00238309261464575. PubMed record: https://pubmed.ncbi.nlm.nih.gov/42587404/.

The abstract reports corpus-based lexical statistics and attestedness analyses for German and Russian. Greater sonority distance predicted higher cluster type frequency and attestedness probability in the reported analyses, but the relationship differed for sibilant-initial clusters. The authors interpret the results as evidence that sonority sequencing can be gradient even in languages that contain apparent SSP violations.

**Applicability:** this strengthens the case for treating sonority as a graded research diagnostic rather than a binary legality oracle. It also motivates keeping sibilant-initial clusters separately annotated in any future empirical cluster analysis, rather than silently scoring them with an undifferentiated rule.

**Limitations:** the study analyses German and Russian, not this constructed language. Its reported corpus patterns do not supply an Anime-language sonority hierarchy, cluster inventory, syllabification, frequency threshold, or acceptance rule. The result must not be converted into a numeric score or rejection threshold without language-specific evidence and an approved design decision. The study is cited as research evidence only; no canon or implementation change follows.

**Updated research conclusion:** if a source-backed cluster inventory is later assembled, sonority may be recorded as a diagnostic feature alongside register, stratum, position, source provenance and attestation status. It must not replace those fields or determine REJECT when the language-specific inventory is simply unknown.


## 10. Research update — empirical gradience and measurement scope (2026-12-31)

### Source

Rowena Garcia, Ludger Paschen and Natalie Boll-Avetisyan, “Gradience in Sonority Sequencing: Evidence From German and Russian”, *Language and Speech*, first published online **12 August 2026**.

- DOI: https://doi.org/10.1177/00238309261464575
- Publisher record: https://journals.sagepub.com/doi/10.1177/00238309261464575
- PubMed record: https://pubmed.ncbi.nlm.nih.gov/42587404/

### What the study tested

The authors examined word-initial two-consonant (CC) clusters in German and Russian. They used two different lexical measures:

1. **Type frequency:** how many lexical types occur with a cluster type.
2. **Probability of attestedness:** whether a logically possible cluster type is represented in the language's lexical data.

The distinction matters. These are not interchangeable outcomes and neither is a direct speaker-judgement measure of acceptability.

The reported results are also more specific than a blanket claim that sonority is simply gradient:

- For type frequency, greater sonority difference predicted higher frequency among non-sibilant-initial clusters in both languages; the same relationship was not significant for sibilant-initial clusters.
- For attestedness, greater sonority difference predicted a higher probability of a cluster being attested in both sibilant- and non-sibilant-initial groups, with a weaker effect for sibilant-initial clusters.
- The authors therefore treat initial sibilant status as a relevant factor, and the two outcome measures do not produce identical patterns.

### Applicability to Anime Language

This is evidence that a sonority-based tendency can be quantitatively gradient within languages that also contain cluster types that do not conform to a simple rising-sonority generalisation. It supports keeping a descriptive sonority diagnostic separate from a categorical legality inventory.

It does **not** supply Anime Language's permitted clusters, nor does it establish a universal numeric scoring rule. The study is limited to word-initial CC clusters in German and Russian. It does not directly establish rules for:

- word-final codas or medial clusters;
- CCC or more complex clusters;
- vowel sequences;
- morpheme-boundary resyllabification;
- Formal Construction-foot morphology;
- Formal Arcane or Modern Vernacular acceptability.

Its results also do not authorise a universal exemption for sibilant-initial clusters: the attestedness analysis still found a sonority-difference effect in that group, although weaker.

### Revised validation separation

Future language QA should keep at least these outputs distinct:

| Output | Question answered | Evidence needed |
|---|---|---|
| LEGALITY | Is this form licensed by the applicable versioned inventory/rule? | Canonical positional and cluster rules |
| ATTESTATION | Is this cluster actually represented in the documented lexicon/corpus? | Versioned, stratum-tagged lexical/corpus data |
| FREQUENCY | How often does the pattern occur in a defined dataset? | Reproducible corpus counts and denominator |
| SONORITY_PROFILE | What descriptive sonority contour does the candidate have under a declared analysis? | Declared segment classes/scale and syllabification |
| NATURALNESS_REVIEW | How acceptable or pronounceable is it to speakers? | Explicit elicitation or speaker-review evidence |

A missing attestation is not automatically a phonotactic violation. A sonority profile is not a legality verdict. A high frequency in a small or curated lexicon is not evidence of broad naturalness. A mechanically accepted form is not proof of pronounceability.

### Alternatives and disposition

| Approach | Disposition |
|---|---|
| Use a universal SSP hard filter to accept/reject all clusters | **Do not implement**; the study and broader literature show language-specific behaviour and outcome-sensitive effects |
| Use one numeric sonority scale as canon | **Do not implement**; the study's analysis depends on a declared hierarchy, and competing scales remain in the literature |
| Add sonority as a descriptive annotation after a candidate's segments and syllable position are known | **Potential research tool**, not a canon rule |
| Build categorical validation from recovered, register/stratum-specific inventories | **Preferred implementation path**, once source evidence is complete |
| Infer Modern Vernacular legality from selected shared unit/digit forms | **Do not infer**; lexical sharing does not establish full phonotactic inheritance |

### Experiment proposal — not yet run

After the applicable inventories and a sufficiently representative corpus are recovered, a future analysis may report onset-cluster counts by register/stratum and initial-sibilant status. It should publish:

- the exact corpus snapshot and inclusion/exclusion rules;
- unique cluster types and token counts separately;
- attested versus merely combinatorially possible clusters;
- the declared sonority hierarchy and sensitivity to alternative hierarchies;
- sample-size limitations and missing-data treatment;
- results separately for each stratum rather than pooling them.

No such corpus analysis or speaker experiment is claimed in this update.

### Architecture conclusion

The earlier recommendation is retained but sharpened: **sonority is a diagnostic dimension, not a substitute for source-backed phonotactic legality**. If a future dataset is large enough, gradient frequency/attestation analysis may be useful as a separate research layer. It must not silently change the expected status of a canonical fixture.


## 11. Orthographic overlap, lexical identity and constructional interpretation

The Modern Vernacular lexical index in PR #21 exposes an additional integration concern: a repeated written form is not necessarily one unrestricted lexical entry, and a shared source form does not by itself prove shared grammar.

Examples grounded in the inspected canon:

| Form | Source-backed uses | Required boundary |
|---|---|---|
| du | Modern v1.2 transfer SOURCE particle; digit 7 in the bounded v2.4–v2.6 numeric constructions | Resolve by licensed construction and slot; do not globally classify every occurrence as a particle or numeral |
| ka | Modern v1.2 RECIPIENT particle; Formal v3.0-L spatial axis label KA (−Z) | Keep register and construction provenance; do not infer a cross-register bridge |
| ma / MA | Modern v2.6 LENGTH unit and the v3.0-L unit MA (metre); v3.0-L explicitly rules out using MA for SELF | Preserve the shared metre source and the explicit lexical collision decision; do not introduce a self reading |

The ka comparison is a **potential orthographic overlap**, not a claim that case is phonemic or that upper/lower case is semantically contrastive. The inspected specifications do not establish a general case-sensitivity policy. A future orthographic specification must state how display capitalisation, canonical spelling and token normalisation interact before a validator can treat ka and KA as distinct or identical.

### Validation implications

A future lexical/orthographic audit should retain separate fields for:

- surface spelling;
- phonemic representation, when source-backed;
- register and historical/formal stratum;
- lexical or grammatical category;
- construction/slot licensing;
- source rule and version;
- source-provenance status;
- case/normalisation policy, where specified;
- attested examples and counterexamples.

Do not key lexical identity on spelling alone. Do not resolve a collision by renaming a form when the existing canon already licenses context-bounded uses. Conversely, do not assume context will always disambiguate: a fixture must test any real ambiguity in a fully specified construction.

### Proposed adversarial fixtures — not executed

| ID | Scenario | Expected QA treatment |
|---|---|---|
| ORTH-COLL-01 | du appears in the v1.2 transfer-item/source construction | Interpret only under the v1.2 licensed role frame |
| ORTH-COLL-02 | du appears in the v2.4/v2.6 numeric slot | Interpret as digit 7 only in the specified numeric construction |
| ORTH-COLL-03 | du occurs outside either licensed construction | Do not guess; mark unresolved or reject only if a governing rule explicitly requires rejection |
| ORTH-COLL-04 | ka appears in Modern Vernacular transfer syntax | Keep the Modern RECIPIENT role; do not substitute Formal spatial-axis semantics |
| ORTH-COLL-05 | ka/KA are normalised across case | Do not decide equivalence until orthographic case policy is recovered or approved |
| ORTH-COLL-06 | ma appears as a Modern quantity unit | Interpret as the metre unit in the licensed quantity phrase; never infer SELF |
| ORTH-COLL-07 | A shared unit token appears in a Modern quantity phrase | Preserve its source provenance while applying the Modern construction's bounded syntax |

These are proposed QA cases derived from current source rules. They have not been added to an executable suite and do not change any lexical or orthographic canon.
