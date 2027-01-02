# Modern Vernacular bounded dialogue corpus: licensed clause and response combinations

**Date:** 2027-01-01  
**Status:** RESEARCH / TEACHING CORPUS — NO CANON CHANGE  
**Scope:** Short dialogue-shaped examples assembled exclusively from constructions already licensed in Modern Vernacular v1.0, v1.1 and v1.7.  
**Authority:** Versioned canon documents remain authoritative. This corpus does not create turn-taking, quotation, addressee, politeness, discourse-particle or response-selection rules.

## 1. Purpose and method

The lexical inventories in this PR document what forms and frames are licensed. This companion corpus tests whether a small selection can be placed in short speaker exchanges without silently extending their grammar.

Every Arcane utterance below is either an exact canonical example or a direct use of a canonical frame with an already licensed lexical item. Speaker labels (A and B) are editorial labels, not Arcane words. Line order is a presentation device only: it does not establish a grammatical adjacency-pair rule, shared reference, quotation, social relationship, or expected response.

The corpus is intentionally narrow. It uses:
- v1.0 simple wish clauses, pun polar questions and standalone wang, kor, gep responses;
- v1.1 licensed transitive frames and the same bounded question/response resources;
- v1.7 directive markers only in isolated examples, not as if they had a canonised response pattern.

## 2. Short exchange set

### DLG-01 — perception question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | teshi wish fezo pun | Does the person see the friend? |
| B | wang | Yes. |

Both lines are independently licensed: the first is the v1.0 simple polar question; the second is a standalone affirmative response. The corpus does not encode why B knows the answer.

### DLG-02 — hearing question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | teshi nak rawu pun | Does the person hear a word? |
| B | kor | No. |

nak retains its v1.1 HEARER + AUDITORY THEME frame. kor is a response, not a clause negator. The response does not turn the question into a negative clause.

### DLG-03 — learning question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | fezo mos rawu pun | Does the friend learn/acquire a word? |
| B | gep | Maybe. |

The mos complement remains an identifiable item of acquired content. The response is deliberately non-committal; no evidential or probability scale is defined.

### DLG-04 — eating question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | teshi mol gisho pun | Does the person eat food? |
| B | wang | Yes. |

The mol frame remains EATER + FOOD. The question does not establish habitual eating, quantity, completion, or a time reference.

### DLG-05 — drinking question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | fezo tut losa pun | Does the friend drink liquid/water? |
| B | kor | No. |

The tut frame remains DRINKER + LIQUID. The response does not encode refusal, inability, prohibition or lack of permission.

### DLG-06 — utterance question

| Speaker | Utterance | Canonical reading |
|---|---|---|
| A | teshi zir rawu pun | Does the person say/utter a word? |
| B | wang | Yes. |

zir means utter a word/message-token in this frame. This exchange does not license an addressee, a quotation, an embedded proposition, or successful communication.

## 3. Speech-act contrast examples

The following are isolated examples rather than dialogue-response pairs. They demonstrate the v1.7 distinction without inventing a response convention.

| Form | Licensed function | What it does not establish |
|---|---|---|
| dema ful tava gezi | Direct command: go home | Speaker authority or compliance |
| sori ful tava gezi | Request: go home | Guaranteed politeness, consent or compliance |
| mira ful tava gezi | Advice/recommendation: consider going home | A command or objective best choice |
| toku ful tava gezi | Procedural instruction: go home as a step | Step number, sequence or safety |

These markers classify the speech act. They do not change the motion verb's licensed goal frame. No answer, acknowledgement or compliance grammar is added here.

## 4. Controlled contrasts and exclusions

| Contrast | Correct treatment |
|---|---|
| wang / kor / gep | Standalone yes / no / maybe responses, not clause operators |
| nava | Negates the simple clause only in the licensed preverbal position; it is not interchangeable with kor |
| pun | Used only with supported positive simple polar questions; do not append it to a negated clause |
| nak / shus | Hearing an auditory theme versus knowing/familiarity with an item; neither licenses an embedded proposition |
| zir | Uttering a word/message-token; it does not mark an addressee or quote a proposition |
| dema / sori / mira / toku | Command / request / advice / procedural instruction; no response or authority system is inferred |

The following are intentionally not supplied as examples because their grammar remains blocked or unresolved:
- negative polar questions;
- a question word combined with pun;
- quoted or embedded propositions after zir, nak, shus or mos;
- explicit addressee marking for speech;
- pronouns, omitted participants or shared-subject deletion;
- response particles for directives or requests;
- politeness, honorifics, register-shifting particles or conversational fillers;
- multi-clause question scope and directive coordination.

A corpus example must not make any of these constructions appear licensed merely because a natural English dialogue would normally contain them.

## 5. Research note: lexical frames and usage

Perek and Sommerer (2026), “Lexical factors in English definiteness marking: a corpus-based investigation”, Corpus Linguistics and Linguistic Theory 22(2), 327–361, use British National Corpus data to show that particular nouns and verbs have different preferences for the definiteness of direct objects, and that semantically similar lexical items can share some preferences. The authors argue that lexical information can be represented with verb argument structure.

Source: https://doi.org/10.1515/cllt-2024-0032

**Applicability:** This supports retaining verb-specific argument-frame information when building a usage corpus, rather than assuming that every transitive verb behaves identically.

**Limitations:** The study concerns English definiteness preferences. Modern Vernacular currently has no general article/definiteness system in the locked v1.0–v1.1 core, so the study does not license an Arcane article, a new object marker, or a change to any existing verb frame. The examples therefore preserve the exact narrow frames and do not infer definiteness marking.

## 6. Corpus QA checklist

The following checks were applied manually to this document:

1. Every utterance is traced to an existing versioned construction.
2. pun occurs only on positive simple polar questions.
3. wang, kor and gep occur as standalone responses.
4. No response word is used as a clause negator.
5. Each v1.1 verb retains its specified A/B semantic roles.
6. No embedded proposition, addressee, omitted participant or quotation is introduced.
7. v1.7 speech-act markers remain distinct and do not acquire authority or compliance semantics.
8. Speaker labels and table ordering are identified as editorial, not Arcane grammar.

No parser tests, automated fixture execution, corpus-frequency analysis or independent-speaker validation were run. These are manual documentary checks only.

## 7. Canon sources

- [Modern Vernacular v1.0 locked core](../canon/arcane-modern-vernacular-v1.0-locked-core.md)
- [Modern Vernacular v1.1 core verb expansion](../canon/arcane-modern-vernacular-v1.1-core-verb-expansion.md)
- [Modern Vernacular v1.7 directives and requests](../canon/arcane-modern-vernacular-v1.7-directives-and-requests.md)
- [Modern Vernacular v1.8 clause linking](../canon/arcane-modern-vernacular-v1.8-clause-linking.md)
- [Modern Vernacular decision ledger](../canon/modern-vernacular-v1.0-decision-ledger.md)

**Conclusion:** The existing Modern Vernacular core supports a small, useful set of question/response exchanges and distinct directive examples. It does not yet provide a general conversational system. The next gap is explicit, owner-reviewed response and turn-taking design, not invented fillers or implied politeness rules.
