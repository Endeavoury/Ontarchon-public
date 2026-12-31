# Steward

Turn a quality report into a decision with an accountable owner, acceptance criteria and a way to verify the result.

## Assign responsibility

Steward describes governance responsibilities and quality controls across domains. The following is a review procedure you can adopt with the relevant teams. It assumes no particular approval screen or automated workflow.

A buyer reports that one supplier's invoices go to a warehouse. The address itself is valid. Before asking the address team to change anything, identify who decides where invoices go.

- The **business owner** agrees the meaning of the billing relationship and acceptable evidence for changing it.
- The **steward** investigates the example, checks the source and records the decision.
- The **operator** applies an authorised correction in the owning system.
- The **consumer** confirms what happens to pending invoices.

## Make the rule measurable

For this example, assume each active supplier must have one current billing address. At an agreed cutoff, count active suppliers and split exceptions into missing and multiple current links.

```text
100 active suppliers
  3 missing a current billing address
  2 with multiple current billing addresses
 95 meeting the rule
```

Do not count suppliers twice when several links are wrong. Even the 95 passing records can point to the wrong destination. Inspect the reported supplier individually and compare the selected relationship with the agreed definition in [Lexicon](../applications/lexicon.md).

## Close or escalate

Record the source reference, decision, responsible person, verification date and outcome. Check both the corrected link and a sample invoice with the consumer. Recalculate the measure using the same scope.

If procurement and finance disagree, preserve the current records and route the policy question to the owners identified through [Registry](registry.md). For a suspected duplicate supplier, review [Resolve](resolve.md) before merging anything. Retain the relevant [version references](chronicle.md) for later review.
