# Registry

Identify the system that can answer a question about a record. Separate ownership, reachability and permission when reviewing a source declaration.

## Read a declaration

Registry is the discovery capability used by [Nexus](../applications/nexus.md). A useful catalogue entry identifies a system, the object types for which it has authority, the owner, the service location and its dependencies. Use this review exercise with the landscape; there is no separate Registry demo.

Imagine that two systems return the same postcode. One maintains the address, while the other stores an order snapshot. A search result from either system looks convincing. Write down the exact question before choosing a source.

## Build a source map

```text
Current designation  → BAG → Nummeraanduiding
Registered residence → BRP → Verblijfplaats → BAG
Label at dispatch    → order archive → shipment snapshot
```

The order archive is a fictional consumer added to this exercise. Each line answers a different question. A current address cannot reconstruct what was on a parcel three weeks ago.

1. Choose one line and identify its root object and responsible team.
2. Record the service reference separately from the identifier of an individual record. A service can move while the identity of the address stays the same.
3. Check whether a second system is needed to interpret the answer. Follow that dependency in [Graph](graph.md).

## Handle conflicting evidence

An available endpoint might serve a copy. A temporarily unavailable endpoint can still be the designated authority. A permission denial says something about the caller's access. Keep these three observations separate in the handover.

If two entries claim the same authority, compare their scopes, such as geographical coverage and effective dates. Ask both owners to document the boundary before redirecting writes. Preserve the disputed examples and the decision for [Steward](steward.md) review.
