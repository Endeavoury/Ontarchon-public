# Lexicon

Review a concept, distinguish synonyms from different meanings and prepare a definition another team can reuse.

## Inspect a published term

Lexicon manages concepts and their labels, definitions, sources and relationships. A concept scheme groups them in a particular context. The same spelling can occur in two schemes with different scopes.

Open [Lexicon](https://ontarchon.com/demo/lexicon/). The public interface uses Dutch labels. Search for **Persoon** and inspect the preferred term, definition and source. Look for the explanation that connects a person with other concepts. Record the scheme and concept identifier alongside the term.

Ask whether this definition includes a company. The example describes a natural person. A purchasing system may use “party” for either a person or a company. Mapping that broader term directly to `Persoon` would exclude valid suppliers.

## Draft two related concepts

Try this exercise in your notes. Start with the ambiguous label “address” and describe two roles.

- **Delivery address:** location designated to receive the goods for a particular order. A warehouse is a possible example.
- **Billing address:** address designated for correspondence about an invoice. This may be a head office even when goods go elsewhere.

For each definition, name an owner and an agreed source. Add the Dutch labels `afleveradres` and `factuuradres` to the corresponding concepts. Check whether “shipping address” always means the same thing as “delivery address” in the target process before accepting it as a synonym.

## Prepare a vocabulary review

1. Give a reviewer three orders: delivery and billing at one location, different locations and collection by the buyer.
2. Ask the reviewer to assign the roles and flag where neither definition fits.
3. Compare the proposed terms with the preferred labels and language tags in a SKOS publication. Check that each reference still resolves to the intended concept after a label change.

## Resolve disagreements

If two teams insist on different definitions, document the distinguishing condition and retain separate identifiers until they agree. If the issue is how many destinations one order may have, take it to [Ontology](ontology.md) and [Forge](../capabilities/forge.md). A vocabulary alone cannot enforce that rule.
