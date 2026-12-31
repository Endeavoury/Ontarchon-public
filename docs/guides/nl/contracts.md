# API-contracten

Zoek de bewerking op in het gepubliceerde contract. Vergelijk het antwoord daarna met de betekenis die je met de gegevenseigenaar hebt afgesproken.

## Lees een bewerking

Open de [API-verkenner](https://ontarchon.com/demo/api-docs/) en zoek de GET-bewerking voor `nummeraanduidingen`. Lees de parameters voordat je de bewerking uitvoert. Bekijk het schema voor een geslaagd antwoord en zoek de identificatie van elk item.

## Controleer de vorm

Dit voorbeeld in JSON Schema beschrijft één veld voor een toepassing die een spatie verwacht. Het gaat om een lokale eis. Raadpleeg het schema van de Node voor het werkelijke formaat.

```json
{
  "type": "object",
  "required": ["postcode"],
  "properties": {
    "postcode": { "type": "string", "pattern": "^[1-9][0-9]{3} [A-Z]{2}$" }
  }
}
```

`1234 AB` voldoet. `1234AB` wijkt af van het patroon. Een leeg object mist het verplichte veld. Een waarde die aan het patroon voldoet, moet nog wel bij het juiste adres horen.

## Verwerk een fout

Begin met de HTTP-status. Gebruik bij een foutmelding volgens RFC 9457 de URI in `type` om het probleem te herkennen en `detail` om de gebruiker uitleg te geven. Gebruik vertaalde tekst nooit als foutcode.

- **400:** controleer de parameters en veldtypen aan de hand van het contract.
- **403:** vraag de beheerder de rechten voor deze handeling en dit objecttype na te gaan.
- **409:** haal de laatste stand op en vergelijk die met de gewenste wijziging voordat je het opnieuw probeert.

## Bewaar een verwijzing

Bewaar de identificatie of URI van de bron bij het gebruikende record. Een postcode kan veranderen en bij meerdere adressen horen. Lees over [eigenaarschap](authority.md) om te bepalen waar een correctie thuishoort.
