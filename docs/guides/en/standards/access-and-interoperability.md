# Access and interoperability

Agree how a client signs in, requests access and handles a denied action when one screen combines records from several domains.

## Separate the decisions

An operator can look up an order and see its delivery address. Does that mean the operator can correct the postcode in the source register? Trace three decisions before answering:

1. [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html) lets an application establish the signed-in user's identity. The ID token is intended for the client.
2. [OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749) provides a framework for obtaining delegated access. An application presents an access token meant for the resource server when calling a protected API.
3. The receiving service checks whether the requested action is allowed for the resource in question. Confirm the local policy for the selected Node, object type and operation.

For browser clients using the authorization code flow, [PKCE](https://www.rfc-editor.org/rfc/rfc7636) binds code redemption to the client that initiated the flow. Use a maintained identity library and follow the provider's documented configuration. PKCE does not grant data permissions.

## Review a cross-domain handover

Suppose procurement may change a supplier's delivery reference while the address team maintains postcodes. Agree a small test matrix with both owners. Use fictional records and approved test accounts in a controlled environment.

- A reader opens the permitted address. Confirm it can read the expected fields.
- The same reader attempts an edit. Expect a denial and verify the source version remains unchanged.
- An authorised procurement operator selects another existing address. Check that the supplier reference changes and the address records remain intact.

The public demo simulates requests. Use it to understand the [ownership boundaries](../authority.md); verify permissions in your actual test environment.

## Interpret a partial result

If one part of a combined screen fails, keep the available information identifiable by source. Explain which section is unavailable. A missing permission can leave address details unknown even when the order exists. Check the HTTP status and documented error type with [Gateway](../capabilities/gateway.md). Share a request reference with support and keep tokens and personal data out of reports.
