# Ontology

Trace a concept to a class and its relationships. Decide where a fact belongs before mapping it to records in different Nodes.

## Read a class in context

Open [Ontology](https://ontarchon.com/demo/ontology/) and find **Persoon**. The demo uses Dutch labels. Inspect the class, the attributes that describe it and the relationships pointing to other classes. Compare the class with the [Lexicon](lexicon.md) definition of a person.

An individual person is an instance. A class describes what instances have in common. A concept supplies the agreed meaning. Keep the three separate in your notes: a concept identifier cannot identify a particular resident.

## Map the path to an address

Use this simplified reading of the demo registry model to check the mappings you see:

```text
BRP: Persoon → Verblijfplaats
BRP: Verblijfplaats → BAG: Nummeraanduiding
BAG: Nummeraanduiding → OpenbareRuimte
```

1. Mark the relationship that crosses a register boundary. Label its source and target explicitly.
2. Locate the postcode on the designation. Explain why one correction there can affect several residents.
3. Try a person with two residence records. Determine what extra information a client needs to select the relevant one. The diagram alone does not establish which residence is current.

## Test another design

A supplier normally ships to one warehouse, but two orders have different destinations. Compare `Supplier → Address` with `Order → Address`. The first path can describe a default. The second can preserve the choice for each order. Give the relationships distinct names and definitions if both are needed.

For a split order, ask whether the destination belongs on an individual shipment. Draw two shipments before deciding how many links the model should permit.

## Diagnose a mapping gap

When a class has no obvious matching object type, compare definitions and scope. A single conceptual class can span several operational types. Record any missing mapping as an open decision; avoid inventing a field to fill the gap. Check the [operational model](../capabilities/forge.md) and [semantic representations](../capabilities/semantics.md) with the domain owner.
