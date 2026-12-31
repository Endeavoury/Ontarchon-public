# Resolve

Assess suspected duplicates, choose which values to retain and preserve the evidence behind a decision to merge or keep records separate.

## Define what counts as the same entity

Resolve covers matching and survivorship decisions. This is a paper exercise for a review team. The public demos do not perform the merge described here.

Suppose procurement wants one supplier record per registered legal entity. A branch, a trading name and a billing account may each deserve their own relationship to that entity. Agree the unit of identity before comparing names.

## Review three candidates

```text
S-11   North Mill      Register A / 741   Warehouse 5
S-12   North Mill BV   Register A / 741   Warehouse 8
S-13   North Mill      Register B / 741   Warehouse 5
```

1. S-11 and S-12 have the same registration reference. Verify that Register A assigns it uniquely to a legal entity and that it covers the relevant period. The warehouse difference may indicate two delivery sites.
2. S-13 shares a spelling, an address and the digits `741` with S-11. The issuing register differs. Keep the records separate while you seek corroborating evidence.
3. Record the evidence that would reverse your decision. For example, a reused registration number would weaken the first match.

## Choose surviving values

If the owner confirms the first match, agree which identifier consumers should use. Take the legal name from the designated source and preserve any useful trading name as an alternative. Keep both warehouse relationships if each remains valid. Document the source of every chosen value.

## Verify the impact

Use [Graph](graph.md) to identify downstream references. Check open orders, old identifiers and audit evidence in a rehearsal before approving a real change. If a valid order loses its destination, stop and revisit the relationship mapping. Have [Steward](steward.md) record the decision and the recovery plan.
