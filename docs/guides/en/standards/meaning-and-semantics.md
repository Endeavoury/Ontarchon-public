# Meaning and semantics

Follow a delivery address from its business definition to an information model and a graph. Check where each standard captures a decision.

## Agree on a concept

An order form asks for an address. The warehouse expects a delivery destination while finance expects a billing address. Ask both teams for a definition, a source and a counterexample. An invoice sent to the head office for goods delivered to a depot makes the distinction visible.

Use the Dutch [NL-SBB standard](https://docs.geostandaarden.nl/nl-sbb/nl-sbb/) to describe the concepts. In [Lexicon](../applications/lexicon.md), review the preferred term, alternative terms and source. [SKOS](https://www.w3.org/TR/skos-reference/) lets other systems reuse concept identifiers and labels in different languages. Two terms in different languages can denote the same concept. A shared spelling can also hide two distinct concepts.

## Locate the relationship

Use [MIM](https://docs.geostandaarden.nl/mim/mim/) to review the object types, identifiers and relationships in the information model. Compare a supplier's default delivery address with the address chosen on an order. Which object owns that choice?

```text
Supplier S-7 → default destination → Address A-9
Order O-42   → delivery address    → Address A-17
```

Changing the supplier's default should leave this order's agreed destination intact. If a single order can be split, review the cardinality with the owner. A destination per shipment may describe the process more accurately. Sketch the alternatives in [Ontology](../applications/ontology.md).

## Check the data graph

[RDF](https://www.w3.org/TR/rdf11-concepts/) expresses facts as subject, predicate and object. [OWL](https://www.w3.org/TR/owl2-overview/) describes classes, properties and their logical implications. With [SHACL](https://www.w3.org/TR/shacl/), a team can state a concrete validation rule for the supplied graph.

1. Define a dispatch check requiring a postcode on each delivery address.
2. Remove the postcode from A-17 in a test graph. Look for A-17 and the missing property in the report.
3. If the check passes, verify that the shape targets A-17 and uses the same property URI as the data.

Try the [Semantics exercise](../capabilities/semantics.md) to compare a missing link with too many destinations.
