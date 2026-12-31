# Gegevensuitwisseling

Ontwerp een toepassing die een stabiele adresverwijzing bewaart, antwoordvelden controleert en de beheerder een bruikbare uitleg geeft als een wijziging mislukt.

## Houd de identiteit stabiel

De [URI-strategie van TOOI](https://standaarden.overheid.nl/tooi/) biedt een kader voor het benoemen van bronnen. Gebruik de identificatie van de aangewezen bron en beschrijf wat die identificeert. Een postcode kan wijzigen of bij meerdere adressen horen.

Vergelijk in [Studio](../applications/studio.md) twee versies van dezelfde nummeraanduiding. Bij een correctie blijft de identificatie van het object doorgaans gelijk terwijl de postcode verandert. Bij een verhuizing kan de verwijzing zelf veranderen. Bewaar versieverwijzingen apart als een document het adres op een bepaald tijdstip moet kunnen reproduceren.

## Lees het contract

Open de [API-verkenner](https://ontarchon.com/demo/api-docs/), kies BAG en vergelijk de GET-bewerkingen voor de verzameling `nummeraanduidingen` en één record. [OpenAPI 3.1](https://spec.openapis.org/oas/v3.1.0.html) beschrijft paden, parameters en mediatypen van antwoorden. [JSON Schema](https://json-schema.org/specification) beschrijft de vorm van de gegevens.

Stel dat de afnemer een verplicht tekstveld `postcode` verwacht. Vergelijk deze drie voorbeelden:

```json
[
  { "postcode": "1234 AB" },
  { "postcode": null },
  {}
]
```

Het eerste bevat tekst. In het tweede is het veld aanwezig, maar klopt het type niet. In het derde ontbreekt de verplichte eigenschap. De aanwezigheid van een veld en het toestaan van een null-waarde zijn afzonderlijke beslissingen. Controleer spaties en formaat in het broncontract voordat je een patroon toevoegt.

## Leg een conflict uit

Voor een antwoord met mediatype `application/problem+json` beschrijft [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) de velden die een afnemer kan gebruiken. Een voorbeeld van de inhoud:

```json
{ "status": 409, "title": "Conflict", "detail": "Het adres is tijdens de controle gewijzigd." }
```

Controleer eerst de HTTP-status. Gebruik de gedocumenteerde URI in `type` als de dienst die levert. Toon de uitleg aan de beheerder. Haal bij een versieconflict het actuele record op en vergelijk de tussentijdse wijziging voordat je het opnieuw probeert. Baseer de programmalogica niet op vertaalde tekst.

Lees [Gateway](../capabilities/gateway.md) voor paginering en schrijfacties met een onzekere uitkomst.
