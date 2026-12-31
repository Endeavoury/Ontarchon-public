# Data exchange

Build a client that keeps a stable address reference, checks response fields and gives an operator a useful explanation when an update fails.

## Keep identity stable

The [TOOI URI strategy](https://standaarden.overheid.nl/tooi/) provides a framework for naming resources. Use the identifier supplied by the authoritative source and document what it identifies. A postcode can change or belong to several addresses.

Compare two versions of the same designation in [Studio](../applications/studio.md). For a correction, expect the resource identifier to stay stable while the postcode changes. A move can change the reference itself. Keep version references separately when a document must reproduce the address at a particular time.

## Read the contract

Open the [API explorer](https://ontarchon.com/demo/api-docs/), select BAG and compare the collection and single-record GET operations for `nummeraanduidingen`. [OpenAPI 3.1](https://spec.openapis.org/oas/v3.1.0.html) describes paths, parameters and response media types. [JSON Schema](https://json-schema.org/specification) describes the shape of the data.

Suppose a client requires a string field named `postcode`. Compare three example payloads:

```json
[
  { "postcode": "1234 AB" },
  { "postcode": null },
  {}
]
```

The first has a string value. The second includes the field but fails its type check. The third lacks the required property. A required field and a nullable value are separate decisions. Confirm the exact spacing and format against the source contract before adding a pattern.

## Explain a conflict

For a response with media type `application/problem+json`, [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) defines fields a client can use. An illustrative response body:

```json
{ "status": 409, "title": "Conflict", "detail": "The address changed during review." }
```

Check the HTTP status first. Use a documented problem `type` URI when the service supplies one. Present the explanation to the operator. For a version conflict, retrieve the current record and compare the intervening change before retrying. Avoid branching on translated text.

Continue with [Gateway](../capabilities/gateway.md) for paging and uncertain write outcomes.
