# Record ownership

A supplier tells procurement that its postcode is wrong. Before editing anything, distinguish a correction to an address from a move to a new address.

## Identify the records

Consider this fictional example. The supplier and the address have separate identifiers. Procurement stores a reference to the address.

```text
Supplier S-42  →  delivery address A-17
Address  A-17  →  postcode 1234 AB
```

The supplier team owns the delivery address selection. The address team maintains the postcode on A-17. Both teams can display the postcode in their workspaces.

## Choose the right change

- **Typo:** the supplier still receives goods at A-17. Ask the address owner to verify the evidence and correct A-17. Other references to A-17 may show the new postcode too.
- **Move:** A-17 is correct, but the supplier now receives goods at A-28. Ask procurement to update the supplier’s delivery reference. Other users of A-17 keep their address.
- **Different purpose:** the new address is for invoices only. Check the [definition of the relationship](vocabulary.md) before replacing any delivery information.

## Find the responsible team

Start with the object type in Nexus. Use the Registry description to identify its authoritative Node and owner. Confirm the identifier in Studio before proposing an edit. If two Nodes claim authority, ask the owners to resolve the conflict first.

## Check downstream use

List applications that read the current address and those that keep a historical snapshot, such as a printed shipping label. Agree whether a correction affects open orders. Record that decision alongside the [change review](history.md).
