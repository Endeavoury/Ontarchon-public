# Formaten en specificaties

Kies het juiste document voor een beoordeling, herken gangbare uitwisselingsformaten en spreek voorbeelden af die beide partijen kunnen reproduceren.

## Begin met de vraag

Een leveranciersportaal moet een afleverbestemming in twee talen tonen. Een ontwikkelaar vraagt om ‘het schema’. Zoek uit welke beslissing het werk ophoudt.

- **Welke term hoort op het scherm?** Bekijk de begripsdefinitie volgens NL-SBB en de voorkeurstermen in [SKOS](https://www.w3.org/TR/skos-reference/). Behoud de begripsidentificatie bij een taalwissel.
- **Hoeveel bestemmingen mag een bestelling hebben?** Vergelijk de bron- en doeltypen en de kardinaliteiten in [MIM](https://docs.geostandaarden.nl/mim/mim/). Ga na of de bestemming bij de bestelling of bij elke zending hoort.
- **Welke aanroep levert een bestemming?** Zoek in het [OpenAPI-document](https://spec.openapis.org/oas/v3.1.0.html) het pad en het mediatype van het antwoord. Controleer de verplichte velden in het schema.
- **Komt de graaf door de validatie?** Vraag de RDF-gegevens en de bijbehorende [SHACL-vormen](https://www.w3.org/TR/shacl/) op. Bewaar het validatierapport bij beide versies.

## Vergelijk weergaven

Dit voorbeeld in Turtle geeft één begrip twee voorkeurstermen:

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
<https://example.org/concepts/delivery>
  skos:prefLabel "Delivery address"@en, "Afleveradres"@nl .
```

In [JSON-LD](https://www.w3.org/TR/json-ld11/) kun je hetzelfde begrip zo weergeven:

```json
{
  "@id": "https://example.org/concepts/delivery",
  "http://www.w3.org/2004/02/skos/core#prefLabel": [
    { "@value": "Delivery address", "@language": "en" },
    { "@value": "Afleveradres", "@language": "nl" }
  ]
}
```

Vergelijk de URI van het onderwerp, het predicaat, de tekst en de taalcodes. De volgorde van de termen mag verschillen. Beide voorbeelden beschrijven een begrip. De bestemming van een specifieke bestelling staat er los van.

## Bereid de overdracht voor

Noteer de bron, specificatieversie, het mediatype, de ophaaldatum en een fictief voorbeeld. Voeg een verwachte fout toe, zoals een ontbrekende taalcode. Spreek af of de uitwisseling [Turtle](https://www.w3.org/TR/turtle/), JSON-LD of gewone JSON via de API gebruikt. Controleer eerst welke weergaven de dienst ondersteunt. Ga verder met [gegevensuitwisseling](data-exchange.md) om een antwoord te beoordelen.
