# Gateway

Ontwerp een toepassing die een adres kan vinden, één record kan lezen en fouten kan uitleggen aan de hand van het API-contract.

## Zoek de bewerking

Gateway beschrijft de toegang via REST. Probeer een gesimuleerd verzoek in de [API-verkenner van Node](https://ontarchon.com/demo/api-docs/). Kies BAG en zoek de twee GET-bewerkingen onder `Nummeraanduiding`. De onderstaande paden zijn relatief aan de gekozen server in de OpenAPI-beschrijving van de demo.

```text
GET /v1/nummeraanduidingen
GET /v1/nummeraanduidingen/{id}
```

De eerste bewerking levert een lijst met records. Voor de tweede is een padparameter verplicht. Voer de lijstbewerking uit en kopieer de `id` van een item naar de bewerking voor één record. Vergelijk de ontvangen `data` met het item in de lijst. Bewaar bij de ID de bron, zodat je later de juiste server raadpleegt.

## Ontwerp controles voor de afnemer

1. **Meerdere pagina’s:** vergelijk het ontvangen aantal met `totalCount`. Volg de pagineringsregels van het actuele contract. Uit de eerste pagina alleen kun je niet afleiden dat een adres ontbreekt.
2. **Ontbrekende postcode:** bepaal of het proces verder kan. Een verzendlabel kan handmatige controle vereisen, zelfs als het record aan het bronschema voldoet.
3. **Gewijzigd record:** vraag wat een conflicterende wijziging oplevert. Haal bij een versieconflict de actuele stand op en toon het verschil voordat de beheerder besluit het opnieuw te proberen.
4. **Geen antwoord:** als het antwoord na een schrijfactie verloren gaat, is het resultaat onzeker. Controleer eerst de bron voordat je een bewerking herhaalt die een tweede record kan maken.

## Interpreteer een fout

Controleer eerst de HTTP-status en het inhoudstype. Gebruik bij `application/problem+json` het probleemtype voor de programmalogica en de details voor de uitleg. Houd gevoelige antwoorden buiten algemene logbestanden.

De demo illustreert de vorm van verzoeken. Controleer authenticatie, limieten en foutafhandeling bij bulkbewerkingen voor de beoogde installatie. Zie [API-contracten](../contracts.md) voor een schemaoefening en [Relay](relay.md) voor de bijbehorende wijzigingsmelding.
