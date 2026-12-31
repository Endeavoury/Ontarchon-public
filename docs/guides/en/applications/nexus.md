# Nexus

Use the landscape to locate the source of a disputed address and prepare a precise handover to the right domain team.

## Start with a question

A service desk sees an incorrect postcode next to a person. The screen combines information from population and address registers. Which team should receive the report? Nexus helps you compare systems and dependencies across Nodes. The place where a value appears is only your starting point.

Open the [Nexus demo](https://ontarchon.com/demo/nexus/). The landscape uses fictional records based on Dutch registry models. This exercise examines object types; you can do it without collecting personal details.

## Follow the dependency

1. Find **Basisregistratie Personen (BRP)**. Locate `Persoon` and `Verblijfplaats`. The latter represents a person's place of residence.
2. Look for the dependency on **Basisregistratie Adressen en Gebouwen (BAG)**. Open BAG and find `Nummeraanduiding`, the number designation.
3. Compare the types in both registers. Which one holds a postcode? Which one describes a residence? Use the [Graph exercise](../capabilities/graph.md) to check the direction of the relationship.
4. Where search is available, compare a result with its originating system and type. Defer any edit until the reference and the responsible team have been confirmed.

## Route two different reports

- **The designation has the wrong postcode.** Send the BAG reference and the reported discrepancy to the address team. Other people may reference the same designation.
- **The person lives elsewhere.** Verify the destination in BAG. Ask the population team to review the residence association. The old address may still be correct.

For either route, include the observed time, the source system and the specific fact in dispute. Avoid copying a full person record into a ticket.

## When the landscape is incomplete

An empty result can reflect the search scope, access or an unavailable source. Check whether the expected system appears in the landscape before drawing conclusions about its records. If ownership is disputed, compare [Registry](../capabilities/registry.md) declarations. Once the source is clear, continue in [Studio](studio.md).
