# Semantics

Compare an information model, linked data and validation rules. Identify exactly which representation answers a consumer's question.

## Choose an artefact

Semantics covers representations of the operational model. Start in [Studio](../applications/studio.md) with an object type you recognise. For a review, keep the model version and generation date with any files you compare.

- Use **MIM** to inspect identifiers, attributes, relationships and cardinality.
- Use **RDF** to express a particular fact as a subject, predicate and object.
- Use **OWL** to describe classes and properties and their logical implications.
- Use **SHACL** to check a data graph against explicit constraints.

For terminology, consult the underlying [Lexicon](../applications/lexicon.md) definition. A label alone gives a consumer very little information about scope.

## Try a validation example

Suppose a local dispatch policy requires exactly one destination per shipment. The following Turtle fragment describes two shipments and one shared address. The `example.org` vocabulary is invented for this exercise.

```turtle
@prefix ex: <https://example.org/> .
ex:h1 a ex:Shipment ; ex:destination ex:a17 .
ex:h2 a ex:Shipment .
```

Imagine a shape targeting `ex:Shipment` with minimum and maximum counts of one on `ex:destination`. H1 satisfies the count. H2 fails because it lacks a destination. Give H2 two distinct destinations and it fails the maximum instead. Neither count establishes whether a delivery van can reach the address.

## Investigate a surprising pass

Check the target class first. If H2 lacks the class assertion and the validator cannot infer it, the shape may never run against H2. Then compare namespace URIs, property direction and the graph actually supplied to the validator.

Record the failing focus node, property and rule. Ask [Forge](forge.md) reviewers whether the constraint also belongs in the operational model or applies only to dispatch. See the [W3C SHACL specification](https://www.w3.org/TR/shacl/) for the precise validation terms.
