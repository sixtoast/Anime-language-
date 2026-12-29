# Assurance Schema Migration: v1 to v2 and Provenance Extension

## Contract boundaries

- **v1** (assurance-argument-model-v1.schema.json) remains the flat argument/evidence contract and retains its original schema identifier.
- **v2** (assurance-argument-model-v2.schema.json) is the recursive claim-support graph and decision-policy contract. Its canonical project identifier uses the repository main path. The previous branch-qualified identifier is retained in x-legacyIds.
- **Provenance/taxonomy v1** (assurance-provenance-taxonomy-v1.schema.json) is a separate extension contract. It does not replace either assurance argument schema.

## Migration principles

1. Preserve source records and their original identifiers.
2. Never infer claim references from matching strings across namespaces.
3. Map evidence records to provenance entities explicitly.
4. Recover derivation, dataset, assumption, model, calibration and method ancestry where source material supports it.
5. Mark unrecoverable lineage PARTIAL or UNKNOWN. Do not award independence because ancestry is absent.
6. Create a controlled taxonomy with stable class IDs, definitions, inclusion/exclusion criteria, owner, authority and source record.
7. Bind policies to exact taxonomy versions. Do not silently resolve to latest.
8. Keep old evaluator entry points available until consumers are deliberately migrated and conformance-tested.

## Compatibility rule

Schema validation establishes structural conformance only. Semantic graph checks, provenance completeness, policy authority and real-world validity remain separate checks. A v1 or v2 record may remain valid under its original contract while being incomplete under the provenance extension.

## Canonical schema identifiers

- https://github.com/sixtoast/Anime-language-/blob/main/docs/schemas/assurance-argument-model-v1.schema.json
- https://github.com/sixtoast/Anime-language-/blob/main/docs/schemas/assurance-argument-model-v2.schema.json
- https://github.com/sixtoast/Anime-language-/blob/main/docs/schemas/assurance-provenance-taxonomy-v1.schema.json

The identifiers are project schema resource identifiers. Their use does not assert that GitHub serves them as a dedicated JSON Schema registry endpoint.
