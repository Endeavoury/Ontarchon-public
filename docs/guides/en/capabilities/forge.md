# Forge

Plan a model change for split deliveries. Test the new relationship against existing records, consumers and the rules of the domain.

## Name the decision

Forge describes model configuration: root objects, identifiers, fields, constraints and relationships. This is a design exercise for a [Node](../applications/node.md) model. It uses sketches, not configuration syntax or a migration command.

An order currently has one delivery address. A buyer asks for two destinations. Simply allowing multiple addresses leaves a question unanswered: which goods go where? Ask the owner to describe a real split order.

## Compare two models

```text
Before: Order O-7 → Address A-17
After:  Order O-7 → Shipment H-1 → Address A-17
                  → Shipment H-2 → Address A-28
```

Give each shipment a stable identifier. In this example a draft order may have zero shipments, while a shipment ready for dispatch requires exactly one destination. Check the word “ready” with the owner: a rule that depends on a lifecycle stage may require more than a cardinality constraint.

## Rehearse the transition

1. Test an unassigned draft, a single shipment, a split order and a shipment with a missing target. Record the expected result for each.
2. For old orders with one address, decide whether evidence exists for a shipment. Avoid fabricating historical shipments just to satisfy a new rule.
3. Check the old client's assumption that an order has one destination. Define how it should handle two before exposing the new shape.
4. Compare the updated model with its [semantic description](semantics.md) and [API contract](gateway.md).

## Stop on ambiguous data

If a rehearsal produces unexplained missing references or duplicate shipments, isolate those records and compare source counts and identifiers. Agree a recovery plan with the owner. A change that alters the business meaning needs an explicit conversion decision even when a tool can apply a compatible structural migration.
