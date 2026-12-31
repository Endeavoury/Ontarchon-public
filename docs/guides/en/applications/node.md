# Node

Read an address through its owning Node. Compare the model, a page of records and a single record to decide which identifier to keep.

## What belongs to a Node

A Node runs one domain's model. Its object types describe which records it manages, their identifiers, attributes and relationships. The same boundary applies to validation, changes and history. Two Nodes can both show an address while only one maintains the official number designation.

The [Node demo](https://ontarchon.com/demo/node/) exposes fictional examples through a viewer and simulated API. Choose BAG, the Dutch register of addresses and buildings. Find **Nummeraanduiding**. Look for its identifier `nummeraanduidingId`, its house number `huisnummer` and its `postcode`. Treat the house number as a value that can occur on many streets.

## Read a collection and one item

1. Open the [API explorer](https://ontarchon.com/demo/api-docs/) and confirm BAG is selected. Expand `GET /v1/nummeraanduidingen`.
2. Select **Try it out**, then **Execute**. Look inside `items`. Record one item's `id` and the values in `data`. Check `totalCount` against the number of items on this page.
3. Open `GET /v1/nummeraanduidingen/{id}`. Use the returned record ID in the path. Compare the result with your original item.
4. Repeat with another ID. You should be able to predict which record will be read without knowing its current postcode.

The resource ID used by an operation and a named identifier in a business model serve different purposes. Check the contract before substituting one for the other.

## Design a reference

Imagine a dispatch system stores only `1234AB`. A second house on that postcode makes the destination ambiguous. Keep the source, object type and record reference together, or use the stable URI supplied by the source. Save a separate snapshot when a historical document must reproduce the address as printed.

## Diagnose an unexpected result

If the operation is missing, check the selected register and the plural resource name. If the item differs, compare the ID with the path parameter and check for a reset. Demo tabs have independent data; changes disappear on reload. A successful simulation says nothing about write access to another installation.

Continue with [Gateway](../capabilities/gateway.md) for client behaviour or [Studio](studio.md) to review a correction.
