# Gateway

Plan a client that can find an address, read one record and explain a failure without guessing at the API contract.

## Find the operation

Gateway describes the REST access capability. Use the [Node API explorer](https://ontarchon.com/demo/api-docs/) for a simulated request. Choose BAG and locate the two GET operations under `Nummeraanduiding`. The paths below are relative to the selected server in the demo's OpenAPI description.

```text
GET /v1/nummeraanduidingen
GET /v1/nummeraanduidingen/{id}
```

The first operation lists records. The second requires a path parameter. Execute the list request and copy an item's `id` into the single-record operation. Compare the returned `data` with the list item. Keep the source alongside that ID so a later lookup uses the right server.

## Write the client checks

1. **Several pages:** compare the count received with `totalCount`. Follow the deployed contract's paging rules. A first page is insufficient evidence that an address is absent.
2. **Missing postcode:** decide whether the workflow can continue. A delivery label may need manual review even if a record satisfies the source schema.
3. **Changed record:** ask what a conflicting update returns. For a version conflict, reload the current state and show the difference before the operator decides to retry.
4. **Unavailable response:** a lost response after a write leaves its outcome uncertain. Check the source before repeating an operation that could create a second record.

## Interpret an error

Check the HTTP status and response content type first. If the service returns `application/problem+json`, use the problem type for program logic and the details for explanation. Keep sensitive response bodies out of general logs.

The demo illustrates request shapes. Check authentication, limits and bulk failure behaviour against the actual deployment before integrating. See [API contracts](../contracts.md) for a schema exercise and [Relay](relay.md) for the corresponding change notification.
