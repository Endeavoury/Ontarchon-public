# Chronicle

Reconstruct the destination of a shipment at a particular time by combining record versions, relationship history and audit evidence.

## Decide which time matters

Chronicle covers version and audit history. You can practise comparing two versions in [Studio](../applications/studio.md). For a real investigation, first ask whether you need what the system recorded at the time, what was valid in the business or what a consumer actually displayed. These questions can have different answers.

Imagine a delayed delivery. All times below are fictional and use the same time zone. The order points to an address that also has its own history.

```text
08:10  O-7 v2   destination A-17
08:15  A-17 v4  postcode 1234AB
08:45  Label L-9 printed for O-7
09:00  O-7 v3   destination A-28
09:20  A-17 v5  postcode 1234AC
```

## Reconstruct the reference first

1. Select the most recent order version recorded by 08:45. Version 2 points to A-17. Following today's link would take you to A-28.
2. Select the address version recorded by the same cutoff. Version 4 gives `1234AB`.
3. Compare that reconstruction with the actual label or saved shipment snapshot. A cached value or an earlier print job could explain a difference.

## Write the finding

Record the cutoff, time zone, two version references and the supporting evidence. Review the actor and action in the audit trail before attributing the change to a team. Keep an unverified reason separate from the observed difference.

If a relationship version is inaccessible, state that the destination at print time remains uncertain. Ask the owner for the missing evidence. Use [Steward](steward.md) for the correction decision and [Relay](relay.md) if a delayed notification is suspected.
