# Graph

Trace a dependency from a register down to a single relationship. Estimate who could be affected if a shared address changes.

## Choose the scale

Graph is the relationship viewing capability across the suite. Start in [Nexus](../applications/nexus.md) for a landscape question or [Studio](../applications/studio.md) for a particular Node. Write down which level each observation describes.

- **Systems:** BRP depends on BAG. This tells you where the dependency crosses a boundary.
- **Object types:** a `Verblijfplaats` can refer to a `Nummeraanduiding`. This describes a permitted path.
- **Records:** a specific residence refers to a particular designation. You need actual identifiers to establish this fact.

## Trace a shared target

Sketch these fictional edges. The arrow points from the referring record to the referenced record.

```text
R-11 → A-17 → Street-6
R-12 → A-17 → Street-6
R-13 → A-28 → Street-6
```

Start at R-11 and follow two steps. Now reverse the question: which residences reference A-17? R-11 and R-12 do. A postcode correction on A-17 can affect both. R-13 shares the street, yet its designation is different. A street rename has a wider potential impact.

## Bound the investigation

1. Pick a starting identifier and a maximum number of steps. Record incoming and outgoing edges separately.
2. Count unique identifiers at the level you care about. Two paths reaching Street-6 still describe one street.
3. Mark any inaccessible target as unresolved. A bounded view can omit distant or restricted records.

If a link seems missing, check the selected Node, direction and object type before concluding that a record is orphaned. Verify the source declaration in [Registry](registry.md). For a historical link, compare versions in [Chronicle](chronicle.md) before relying on today's graph.
