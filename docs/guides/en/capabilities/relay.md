# Relay

Design a consumer for address changes that tolerates duplicate and late notifications without printing a replacement label twice.

## Agree on delivery behaviour

Relay covers event distribution and integrations. The public site names Kafka, Service Bus and RabbitMQ as integration options. Confirm the available transport, delivery guarantees and retention period for your installation. The public demo runs locally and cannot demonstrate broker delivery.

Decide whether the shipping system needs every historical transition or only the latest address. A consumer preparing a new label may refresh the current record. An audit consumer needs enough evidence to reconstruct each change.

## Rehearse a delivery sequence

The following invented event log uses a stable event ID and a per-record sequence number. Check your actual event contract before relying on either.

```text
Arrival   Event    Address   Version
09:02     E-52     A-17      5
09:03     E-52     A-17      5
09:05     E-51     A-17      4
09:07     E-54     A-17      7
```

1. Process E-52 and record its outcome. Use a durable decision key for the label request so a restart cannot silently repeat the effect.
2. Recognise the second E-52 as a redelivery. Confirm that only one replacement request exists.
3. Keep the late version 4 from overwriting version 5. Retain the observation if the audit process needs it.
4. Version 6 is absent. If the contract promises consecutive versions, investigate the gap. A filtered subscription might legitimately omit some changes.

## Recover after interruption

Pause the exercise between printing a label and recording completion. On restart, how will the consumer determine whether printing succeeded? Compare its request reference with the print system before retrying an uncertain operation.

For current state, reconcile with the authoritative [Node](../applications/node.md) through [Gateway](gateway.md). For missing history, consult [Chronicle](chronicle.md). Keep event time and arrival time separate in your investigation.
