# Formats and specifications

Select the right document for a review, recognise common wire formats and agree on a small set of examples that both sides can reproduce.

## Choose the question first

A supplier portal needs to show a delivery destination in two languages. A developer asks for “the schema”. Find out which decision is blocking the work.

- **Which word should the screen use?** Check the concept definition in NL-SBB and its preferred labels in [SKOS](https://www.w3.org/TR/skos-reference/). Keep the concept identifier when changing languages.
- **How many destinations can an order have?** Compare the source and target types and cardinalities in [MIM](https://docs.geostandaarden.nl/mim/mim/). Confirm whether the destination belongs to the order or to each shipment.
- **Which call returns a destination?** Inspect the [OpenAPI document](https://spec.openapis.org/oas/v3.1.0.html) for the path and response media type. Check the required fields in its schema.
- **Will a graph pass validation?** Ask for the RDF data and the relevant [SHACL shapes](https://www.w3.org/TR/shacl/). Keep the validation report with both versions.

## Compare representations

The following illustrative Turtle statement gives one concept two preferred labels:

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
<https://example.org/concepts/delivery>
  skos:prefLabel "Delivery address"@en, "Afleveradres"@nl .
```

In [JSON-LD](https://www.w3.org/TR/json-ld11/), the same concept can be represented as:

```json
{
  "@id": "https://example.org/concepts/delivery",
  "http://www.w3.org/2004/02/skos/core#prefLabel": [
    { "@value": "Delivery address", "@language": "en" },
    { "@value": "Afleveradres", "@language": "nl" }
  ]
}
```

Compare the subject URI, predicate, label text and language tags. The order of the labels can differ. These examples describe vocabulary; neither identifies the destination of a specific order.

## Prepare a handover

Record the source, specification version, media type, retrieval date and a fictional example. Include an expected failure, such as a missing language tag. Confirm whether the exchange uses [Turtle](https://www.w3.org/TR/turtle/), JSON-LD or ordinary API JSON. Check the actual service's supported representations before requesting one. Continue with [data exchange](data-exchange.md) to review a response.
