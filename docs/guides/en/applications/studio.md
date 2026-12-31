# Studio

Investigate a reported typo inside one Node, change one field in the demo and use the version history to check your work.

## Establish the scope

Studio is the operator's workspace for a selected Node. Start with a record reference and the reason for the request. If the request says only “change this customer's address”, first establish whether the customer moved or an existing address contains an error. A move can require changing a relationship in a different domain.

Open [Studio](https://ontarchon.com/demo/studio/) and choose BAG. The registry selector changes the context for this exercise. All data is fictional; use invented values and keep the tab open while comparing versions.

## Make a controlled correction

1. Open **Nummeraanduiding** and choose a record with a postcode. Copy the record ID to your notes. Record the house number and postcode.
2. Read the object definition and check the field names. A street name belongs to a related object, **OpenbareRuimte**. Leave that relationship alone.
3. Edit only the postcode. For example, change `1234AB` to `1234AC` if you chose the first example. Keep the existing format and save.
4. Reopen the record by ID. Compare the two most recent versions in history. Identify the changed business value separately from version numbers and timestamps.

## Review the result

Your notes should explain which record you touched, what stayed constant and what evidence supported the change. For this exercise the evidence is an invented correction request. In a real review, use an approved source and refer to it without copying sensitive correspondence.

If the ID changes, check whether you opened a second record. If several business fields changed, inspect the intervening versions before trying to undo anything. A second operator may have made a valid update.

## Recover from a failed exercise

If saving fails, compare the field type and required values with the current model. If the edit vanishes after a refresh, repeat it in one tab. Reloading deliberately resets the public demo. The [Node](node.md) explorer uses a separate copy.

Read [Chronicle](../capabilities/chronicle.md) to reconstruct a timeline or [Steward](../capabilities/steward.md) to decide who should approve a correction.
