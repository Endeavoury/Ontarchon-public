# API contracts

Use the published contract to discover the operation, then compare its response with the meaning agreed by the data owner.

## Read an operation

Open the [API explorer](https://ontarchon.com/demo/api-docs/) and find the GET operation for `nummeraanduidingen`. Read the parameter list before executing it. Check the successful response schema and where each item’s identifier appears.

## Check the shape

This illustrative JSON Schema fragment describes one field for a client that expects a space. It is an example of a local requirement. Check the actual Node schema for the accepted format.

```json
{
  "type": "object",
  "required": ["postcode"],
  "properties": {
    "postcode": { "type": "string", "pattern": "^[1-9][0-9]{3} [A-Z]{2}$" }
  }
}
```

`1234 AB` matches. `1234AB` fails this pattern. An empty object fails because the field is required. A matching value still needs to belong to the correct address.

## Handle an error

Start with the HTTP status. For an RFC 9457 problem response, use the `type` URI to identify the problem and `detail` to help a person understand this instance. Avoid parsing translated prose as an error code.

- **400:** check the request parameters and field types against the contract.
- **403:** ask the owner to check access for this action and object type.
- **409:** retrieve the latest state and compare it with the intended change before retrying.

## Keep a reference

Retain the source identifier or URI with the consuming record. A postcode can change and several addresses can share one. Use the [ownership guide](authority.md) to decide where corrections belong.
