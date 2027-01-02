# Phase 5 Vernacular source inventory — versioned specification traceability audit

**Audit date:** 2027-01-02  
**Status:** RESEARCH / TRACEABILITY AUDIT — NO CANON CHANGE  
**Source snapshot:** `sources/originals/Arcane_Lexicon_v5_draft.csv` on `main`, blob `2ec3b66ccdcecf517fa236ff06b88f1c5faaed96`  
**Specification snapshot:** Modern Vernacular v1.0–v2.7 on `main`  
**Authority:** The source CSV and versioned specifications retain their own authority and statuses. This report does not promote entries or alter grammar.

## 1. Purpose and method

PR #21 already indexes forms used by the Modern Vernacular specifications. This audit adds a complete, row-preserving view of all source CSV records whose `register` field is exactly `Vernacular`, and records which versioned specification files contain an exact token occurrence.

The CSV was read with a quote-aware seven-column parser using its declared header: `form, gloss, cls, register, status, source, note`. The scan found **255 total source records** and **115 records labelled Vernacular**. All 18 versioned Modern Vernacular specification files from v1.0 through v2.7 were fetched for the occurrence scan.

**Critical interpretation limit:** an exact token occurrence in a specification is only a traceability lead. It can occur in an example, a rejection, a blocked construction, a historical note or an explanatory mention. It does not by itself prove that the form is licensed. Conversely, no exact occurrence in these 18 files does not prove that the form is absent from every source or approved document. The versioned specification's explicit positive/negative rules decide status.

The occurrence scan is case-sensitive and token-boundary based. The results are therefore useful for locating review targets, not a substitute for contextual reading.

## 2. Complete Vernacular source inventory

Every row below preserves the source CSV's form, gloss, lexical class and source status. The final column lists versioned specifications in which the exact token was found; `—` means no exact token occurrence was found in this bounded scan.

| Form | Source gloss | Source class | Source status | Exact-token mentions |
|---|---|---|---|---|
| `pun` | question particle (yes/no) | PART | PROPOSED | 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5 |
| `lap` | polite particle | PART | PROPOSED | — |
| `jus` | respectful particle | PART | PROPOSED | — |
| `fut` | emphatic particle | PART | PROPOSED | — |
| `wit` | topic particle | PART | PROPOSED | — |
| `don` | already/done | PART | PROPOSED | 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6 |
| `kok` | ongoing | PART | PROPOSED | 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6 |
| `zis` | hello | INTJ | PROPOSED | — |
| `lal` | goodbye | INTJ | PROPOSED | — |
| `sil` | thanks | INTJ | PROPOSED | — |
| `nong` | sorry | INTJ | PROPOSED | — |
| `val` | please | INTJ | PROPOSED | — |
| `wang` | yes | INTJ | PROPOSED | 1.0 |
| `kor` | no | INTJ | PROPOSED | 1.0 |
| `gep` | maybe | INTJ | PROPOSED | 1.0 |
| `shuk` | who | WH | PROPOSED | 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 1.9, 2.0 |
| `zosh` | what | WH | PROPOSED | 1.0, 1.1, 1.2, 1.4, 1.5, 1.8, 1.9, 2.0 |
| `ving` | where | WH | PROPOSED | — |
| `zul` | when | WH | PROPOSED | — |
| `gir` | why | WH | PROPOSED | — |
| `jup` | how | WH | PROPOSED | — |
| `desh` | in/at | PREP | PROPOSED | — |
| `ding` | with | PREP | PROPOSED | — |
| `push` | for | PREP | PROPOSED | — |
| `buk` | about | PREP | PROPOSED | — |
| `ges` | than | PREP | PROPOSED | — |
| `was` | but | CONJ | PROPOSED | 1.2, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6 |
| `song` | because | CONJ | PROPOSED | — |
| `vil` | so | CONJ | PROPOSED | — |
| `ful` | go | V | PROPOSED | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.2, 2.4 |
| `zem` | come | V | PROPOSED | 1.1, 1.3, 1.4, 2.0, 2.2, 2.3, 2.4 |
| `wish` | see | V | PROPOSED | 1.0, 1.1, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.2, 2.4 |
| `nak` | hear | V | PROPOSED | 1.1, 1.4, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.4 |
| `zir` | say | V | PROPOSED | 1.1, 1.4, 2.0, 2.1, 2.2, 2.4, 2.5, 2.6 |
| `shus` | know | V | PROPOSED | 1.1, 1.4, 2.0, 2.2 |
| `kong` | want | V | PROPOSED | 1.1, 1.4, 1.5, 1.6, 1.7, 2.0 |
| `tek` | need | V | PROPOSED | 1.1, 1.4, 1.5, 1.6, 1.7, 2.0 |
| `fam` | can | V | PROPOSED | 1.0, 1.1, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.2, 2.4 |
| `shan` | make | V | PROPOSED | — |
| `bul` | give | V | PROPOSED | 1.1, 1.2, 1.4, 1.5, 1.7, 2.0, 2.2, 2.4 |
| `lil` | take | V | PROPOSED | 1.2, 1.4, 2.0, 2.2, 2.4 |
| `mol` | eat | V | PROPOSED | 1.1, 1.4, 1.5, 1.6, 1.7, 1.8, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5 |
| `tut` | drink | V | PROPOSED | 1.1, 1.4, 1.8, 2.0, 2.1, 2.2, 2.4 |
| `zop` | sleep | V | PROPOSED | — |
| `wem` | live | V | PROPOSED | — |
| `lus` | die | V | PROPOSED | — |
| `lup` | fight | V | PROPOSED | — |
| `las` | help | V | PROPOSED | 1.1 |
| `gus` | love | V | PROPOSED | — |
| `nash` | fear | V | PROPOSED | — |
| `sish` | think | V | PROPOSED | — |
| `bum` | remember | V | PROPOSED | — |
| `shep` | forget | V | PROPOSED | — |
| `mos` | learn | V | PROPOSED | 1.1, 1.4, 2.0, 2.2, 2.4 |
| `pup` | teach | V | PROPOSED | 1.1 |
| `tir` | laugh | V | PROPOSED | — |
| `shash` | cry | V | PROPOSED | — |
| `war` | run | V | PROPOSED | — |
| `shem` | wait | V | PROPOSED | 1.1 |
| `mop` | find | V | PROPOSED | — |
| `tul` | lose | V | PROPOSED | — |
| `teshi` | person | N | PROPOSED | 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6 |
| `fezo` | friend | N | PROPOSED | 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.3 |
| `samo` | family | N | PROPOSED | — |
| `juwe` | mother | N | PROPOSED | — |
| `woju` | father | N | PROPOSED | — |
| `toga` | child | N | PROPOSED | — |
| `reki` | teacher | N | PROPOSED | — |
| `shefo` | student | N | PROPOSED | — |
| `dase` | name | N | PROPOSED | — |
| `gezi` | home | N | PROPOSED | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.2, 2.4 |
| `dosu` | door | N | PROPOSED | — |
| `wipo` | road | N | PROPOSED | — |
| `dine` | town | N | PROPOSED | — |
| `gisho` | food | N | PROPOSED | 1.1, 1.2, 1.4, 1.5, 1.6, 1.7, 1.8, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5 |
| `losa` | water | N | PROPOSED | 1.1, 1.4, 1.8, 2.0, 2.1 |
| `mije` | fire | N | PROPOSED | — |
| `vuda` | rain | N | PROPOSED | — |
| `diba` | wind | N | PROPOSED | — |
| `tedi` | sun | N | PROPOSED | — |
| `zoge` | moon | N | PROPOSED | — |
| `zujo` | night | N | PROPOSED | — |
| `domu` | day | N | PROPOSED | — |
| `mawo` | money | N | PROPOSED | — |
| `fape` | book | N | PROPOSED | 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 2.0 |
| `rawu` | word | N | PROPOSED | 1.1, 1.3, 1.4, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.4, 2.5, 2.6 |
| `wule` | story | N | PROPOSED | — |
| `viso` | joke | N | PROPOSED | — |
| `zeba` | song | N | PROPOSED | — |
| `rora` | face | N | PROPOSED | — |
| `tore` | hand | N | PROPOSED | — |
| `lefi` | eye | N | PROPOSED | — |
| `mubi` | heart | N | PROPOSED | — |
| `vusi` | mage | N | PROPOSED | — |
| `mewa` | spell (a construction) | N | PROPOSED | — |
| `sopu` | mana | N | PROPOSED | — |
| `zufo` | NULL (unclassified) | N | PROPOSED | — |
| `wire` | good | ADJ | PROPOSED | — |
| `meka` | bad | ADJ | PROPOSED | — |
| `wavo` | big | ADJ | PROPOSED | — |
| `lovi` | small | ADJ | PROPOSED | — |
| `dinu` | new | ADJ | PROPOSED | — |
| `maso` | old | ADJ | PROPOSED | — |
| `dani` | fast | ADJ | PROPOSED | — |
| `veju` | slow | ADJ | PROPOSED | — |
| `jashi` | strong | ADJ | PROPOSED | — |
| `wesho` | weak | ADJ | PROPOSED | — |
| `geno` | hot | ADJ | PROPOSED | — |
| `popa` | cold | ADJ | PROPOSED | — |
| `podu` | difficult | ADJ | PROPOSED | — |
| `foki` | easy | ADJ | PROPOSED | — |
| `zori` | true | ADJ | PROPOSED | — |
| `pufi` | funny | ADJ | PROPOSED | — |
| `tibu` | strange | ADJ | PROPOSED | — |
| `gaje` | tired | ADJ | PROPOSED | — |

## 3. What this audit establishes

1. The Phase 5 CSV labels all 115 listed Vernacular rows `PROPOSED`; the source status must not be rewritten merely because a later Modern Vernacular specification uses a form.
2. Later versioned design canon can authorise a form for a bounded construction while preserving its original Phase 5 source provenance. This is the distinction between **source status** and **modern design authorisation**.
3. Forms with no exact-token hit in v1.0–v2.7 remain untraced by this scan. They are candidates for a future contextual audit, not automatically rejected, deprecated or available for use.
4. Forms with hits require contextual classification into positive example, definition, permitted frame, blocked/rejected example, or incidental mention before a definitive authorisation matrix can be produced.
5. Lexical class in the CSV is source metadata, not proof that the modern grammar has licensed every use of that class.

## 4. Priority contextual review queue

The next audit should review these groups in this order:

- **Core forms with clear v1.0/v1.1 positive examples:** `wish`, `teshi`, `fezo`, `shuk`, `zosh`, `pun`, `wang`, `kor`, `gep`, and the six v1.1 verbs `nak`, `zir`, `shus`, `mos`, `mol`, `tut`. Confirm each against the exact positive and negative fixtures, not mention counts.
- **Construction-specific forms:** `bul`, `lil`, `ful`, `zem`, `fam`, `kong`, `tek`, `las`, `shem`, and the v1.2–v2.7 markers. Their status depends on the exact frame, scope and version.
- **Source-proposed forms without an exact specification hit:** investigate only where a real everyday-language gap justifies the work. Do not fill every English gloss mechanically.
- **Social/discourse forms:** `lap`, `jus`, `zis`, `lal`, `sil`, `nong`, `val`, `wit`, and related items need an explicit owner decision and discourse design before they are used in dialogue. A source gloss such as “polite particle” does not establish where it occurs or what social relation it encodes.

## 5. Context-sensitive collision note

The source inventory must not be flattened into a single global spelling-to-meaning dictionary. The repository already documents context-specific overlaps, including `du` as the digit 7 and as the transfer SOURCE particle in a restricted v1.2 construction. A future authorisation matrix must therefore key interpretation by construction/version/register, retaining both records rather than treating every repeated spelling as a contradiction.

## 6. Research implications

Recent corpus-based work supports separating the possible inventory of grammatical distinctions from their usage distribution. Skirgård and Mann (published online 26 August 2026) measure morphological information in 154 datasets across 72 language varieties using annotated corpus data. Their paper also discusses comparability and uneven coverage limitations. This is relevant to a future usage corpus: token frequency and construction coverage should be recorded separately from the list of rules that the grammar permits.

- Skirgård, H. & Mann, S. (2026), “An improved metric for estimating morphological information in corpora”, *Linguistics Vanguard*. https://doi.org/10.1515/lingvan-2025-0142
- Keogh, A., Culbertson, J. & Kirby, S. (2026), “The lexicon adapts to competing communicative pressures: Explaining patterns of word similarity”, *Cognition* 267, 106372. https://doi.org/10.1016/j.cognition.2025.106372
- Khishigsuren, T. et al. (2025), “A computational analysis of lexical elaboration across languages”, *PNAS* 122(15), e2417304122. https://doi.org/10.1073/pnas.2417304122

These studies inform audit methodology only. They do not establish Anime Language forms, meanings, phonotactics or derivational rules.

## 7. Next acceptance gate

Before calling the source-to-modern lexicon reconciliation complete, create a contextual matrix with at least these fields:

- source form and complete source row;
- modern register and target version;
- exact specification section and fixture ID;
- context-specific meaning and argument frame;
- status: `LOCKED`, `LICENSED-BOUNDED`, `BLOCKED`, `PROPOSED-ONLY`, `UNRESOLVED`;
- evidence type: positive example, rule definition, negative example, incidental mention;
- collisions and source-provenance notes.

Every proposed-only entry should remain out of teaching dialogue until a versioned owner decision authorises it. Every bounded form should be tested only in its licensed construction. Any new word or derivational family requires a separate evidence-backed decision and must not be inferred from this inventory.

## 8. Canon and implementation boundary

- No canon document was modified.
- No source CSV row or status was modified.
- No parser, test fixture, website or deployment code was modified.
- This is a documentary traceability aid, not a claim of parser validation, corpus-frequency measurement, or independent-speaker naturalness testing.

**Conclusion:** the repository has a finite and inspectable Phase 5 Vernacular source inventory of 115 entries. The next step is contextual authorisation mapping, not bulk promotion of proposed words.
