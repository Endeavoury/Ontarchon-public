# Product tour

Use the five public demos to investigate a postcode. Keep the identifier beside you: several addresses can share the same postcode.

> Each demo uses its own fictional data. Reloading resets edits. API requests are simulated, and a change in Studio will stay in that tab.

## Find the source in Nexus

1. Open [Nexus](https://ontarchon.com/demo/nexus/) and select BAG, the Dutch register of addresses and buildings.
2. Find **Nummeraanduiding**, the official designation that includes the house number and postcode.
3. Compare BAG with the population register, BRP. Decide which register you would contact about a typo in a postcode.

## Edit a record in Studio

In [Studio](https://ontarchon.com/demo/studio/), choose BAG and open **Nummeraanduiding**. Select one record. Write down its identifier and original postcode.

Change a letter of the postcode while preserving its format. Save the record and compare the latest two versions in history. Check that the identifier stayed the same. If validation fails, compare your entry with the original spacing and letter case.

## Inspect a response in Node

Open the API explorer in [Node](https://ontarchon.com/demo/node/). In Swagger UI, expand the GET operation for `nummeraanduidingen`, choose **Try it out**, then **Execute**. Locate the identifiers and postcodes in the response. Compare the field names with Studio.

## Check the vocabulary in Lexicon

Search for **Persoon** (person) in [Lexicon](https://ontarchon.com/demo/lexicon/). Read the definition and its source. Look for a link to an address. Which part describes the person and which describes where that person lives?

## Follow a class in Ontology

Open **Persoon** in [Ontology](https://ontarchon.com/demo/ontology/). Compare its attributes with its relationships. Follow the mappings to object types and identify the point where a second register becomes involved.

Lexicon and Ontology use Dutch labels. Keep the original label with your notes when [mapping the concept](vocabulary.md).
