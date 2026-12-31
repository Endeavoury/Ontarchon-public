# Change history

Someone reports that a delivery went to the wrong postcode. Reconstruct the address at the time the label was printed before deciding what to correct.

## Establish the timeline

Collect the order reference, the address identifier and the time the label was created. Include the time zone. Open the authoritative Node in Studio and find the record by identifier.

## Compare two versions

Suppose the label was printed at 09:00 and the address history shows these fictional versions on the same day, in the same time zone:

```text
08:30   A-17   v4   1234 AB
09:15   A-17   v5   1234 AC
```

Version 4 was current at print time. Check the actual label or order snapshot too: a client might have cached an earlier value.

## Check the audit trail

Look for the change to A-17 around 09:15. Compare the actor, action and time with the correction request. A field difference shows what changed; the reason may live in the original request.

## Close the request

1. Verify the corrected value with the address owner.
2. Check whether an open order needs a new label.
3. Record the version references and outcome. Keep private customer details out of public issue reports.

To practise comparing versions with fictional records, return to the [Studio exercise](tour.md).
