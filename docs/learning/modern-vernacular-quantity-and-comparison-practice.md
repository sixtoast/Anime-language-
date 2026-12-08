# Modern Vernacular v2.6–v2.7 — Quantity and Comparison Practice

**Status:** Learner practice material; not canon and not a grammar amendment  
**Scope:** The bounded quantity and comparison constructions in the locked Modern Vernacular v2.6 and v2.7 specifications  
**Source of truth:** [v2.6 Typed Measurement Quantities](../canon/arcane-modern-vernacular-v2.6-typed-measurement-quantities.md) and [v2.7 Quantity Comparison](../canon/arcane-modern-vernacular-v2.7-quantity-comparison.md)

This worksheet reuses canonical forms and specification fixtures. It introduces no vocabulary, syntax, conversion rule, tolerance, or physical interpretation. A quantity phrase is not automatically a complete sentence; a comparison is a relation expression, not a command.

## 1. Recognise the quantity type

For each expression, identify the numeric value, unit token, and dimension. Then state whether the quantity is exact or approximate.

1. `ki ma`
2. `mu shi sa ma`
3. `nela to ma`
4. `ki to se`
5. `to shi sa ke`
6. `mu ra`
7. `ki shi za ku`

### Check your answers

| Expression | Value | Unit | Dimension | Status |
|---|---:|---|---|---|
| `ki ma` | 1 | `ma` | LENGTH | Exact |
| `mu shi sa ma` | 3.5 | `ma` | LENGTH | Exact |
| `nela to ma` | about 2 | `ma` | LENGTH | Approximate |
| `ki to se` | 12 | `se` | TIME | Exact |
| `to shi sa ke` | 2.5 | `ke` | MASS | Exact |
| `mu ra` | 3 | `ra` | PLANE ANGLE | Exact |
| `ki shi za ku` | 1.0 | `ku` | THERMODYNAMIC TEMPERATURE | Exact |

## 2. Decide whether a quantity is licensed

Classify each item as **ACCEPT** or **REJECT** under v2.6. Give the specific reason for every rejection.

1. `za ma`
2. `ki ma se`
3. `to shi ma`
4. `nela`
5. `to ma` interpreted as two seconds
6. `to ma se` interpreted as metres per second

### Answer key

| Item | Result | Reason |
|---|---|---|
| 1 | REJECT | Zero-valued quantities are blocked |
| 2 | REJECT | One quantity phrase cannot take two unit tokens |
| 3 | REJECT | `shi` requires fractional digits |
| 4 | REJECT | `nela` requires a complete quantity |
| 5 | REJECT | The unit token determines the dimension; `ma` is LENGTH |
| 6 | REJECT | Compound units and rates are not defined |

## 3. Read a comparison

A v2.7 comparison has exactly this structure:

**RELATION + QUANTITY-A + QUANTITY-B**

The relation forms are `nari` (equal), `dori` (less than), and `gari` (greater than). Both operands must be complete v2.6 quantities using the same unit token. No conversion is performed.

For each expression, classify it as **well-formed and true**, **well-formed and false**, or **rejected**.

1. `dori to ma mu ma`
2. `nari to ma mu ma`
3. `dori mu ma to ma`
4. `gari mu se to se`
5. `nari to shi za ma to ma`
6. `nari nela to ma to ma`
7. `dori to ma mu se`
8. `dori to ma mu ma ki ma`
9. `dofa to ma mu ma`

### Answer key

| Expression | Classification | Explanation |
|---|---|---|
| 1 | Well-formed and true | 2 m is less than 3 m |
| 2 | Well-formed and false | 2 m is not equal to 3 m |
| 3 | Well-formed and false | 3 m is not less than 2 m |
| 4 | Well-formed and true | 3 s is greater than 2 s |
| 5 | Well-formed and true | Trailing decimal zeroes do not change value |
| 6 | Rejected | Approximate operands are excluded from comparison |
| 7 | Rejected | The operands use different unit tokens and dimensions |
| 8 | Rejected | A comparison has exactly two operands; a third is not licensed |
| 9 | Rejected | `dofa` remains Formal / PROPOSED and is not a v2.7 Vernacular relation form |

## 4. Keep grammar, truth and evidence separate

A comparison can be grammatically well-formed while its proposition is false. Conversely, a rejected expression has no licensed v2.7 comparison interpretation.

A well-formed comparison also does **not** establish:
- that either measurement was accurately observed;
- that a physical state is achievable or safe;
- that a quantity can be converted to another unit;
- that a comparison is an instruction to change a system.

## 5. Self-check

You have understood this bounded layer if you can explain all five distinctions:

- A unit token determines the quantity's dimension.
- Approximation is not a defined tolerance interval.
- Same-dimension quantities are not automatically comparable when their unit tokens differ.
- A false comparison is not the same as a malformed comparison.
- Vernacular comparison forms are not interchangeable with similar-looking Formal / PROPOSED forms.

**Validation boundary:** This worksheet is derived from locked design canon and its documented fixtures. It does not claim independent-speaker validation or replace parser tests.