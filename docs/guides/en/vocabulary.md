# Terms and models

A form says “address”. A warehouse reads it as the destination for goods. Finance reads it as the destination for invoices. A single label hides two decisions.

## Write the definition

In Lexicon, start with a preferred label, a definition and a source. For example, define **delivery address** as the address where a supplier receives goods for a particular order. Include a counterexample: an invoice sent to the head office does not determine the delivery location.

Give each meaning a separate concept identifier. Use synonyms for alternative names with the same meaning. A SKOS vocabulary can carry these labels to other systems.

## Describe the relationship

In Ontology, identify the classes at either end. Does **has delivery address** connect a supplier to an address, or an order to an address? An order-specific destination lets two orders for one supplier go to different places.

## Check the operational model

In the Node model, compare the relationship with the object types and their identifiers. In the MIM view, check the cardinality: can an order have zero, one or several destinations?

1. Try an order awaiting a destination.
2. Try an order split between two warehouses.
3. For each case, decide whether the model should represent it or reject it.

## Review with a consumer

Ask a client developer to locate the relationship in the [API contract](contracts.md). If a required address in the schema is optional in the business definition, agree at which stage of the order it becomes mandatory.
