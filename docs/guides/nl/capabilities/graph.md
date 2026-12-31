# Graph

Volg een afhankelijkheid van een register tot één relatie. Schat in wie geraakt kan worden als een gedeeld adres verandert.

## Kies het niveau

Graph maakt relaties zichtbaar binnen het platform. Begin in [Nexus](../applications/nexus.md) voor een vraag over het landschap of in [Studio](../applications/studio.md) voor één Node. Noteer bij elke waarneming op welk niveau die geldt.

- **Systemen:** de BRP is afhankelijk van de BAG. Dit laat zien waar een afhankelijkheid een grens passeert.
- **Objecttypen:** een `Verblijfplaats` kan verwijzen naar een `Nummeraanduiding`. Dit beschrijft een toegestaan pad.
- **Records:** een bepaalde verblijfplaats verwijst naar één specifieke nummeraanduiding. Om dit vast te stellen heb je concrete identificaties nodig.

## Volg een gedeeld doel

Teken deze fictieve verbindingen. De pijl loopt van het verwijzende record naar het aangewezen record.

```text
R-11 → A-17 → Straat-6
R-12 → A-17 → Straat-6
R-13 → A-28 → Straat-6
```

Begin bij R-11 en volg twee stappen. Draai nu de vraag om: welke verblijfplaatsen verwijzen naar A-17? Dat zijn R-11 en R-12. Een postcodecorrectie op A-17 kan beide raken. R-13 deelt de straat maar heeft een eigen nummeraanduiding. Een wijziging van de straatnaam kan meer gevolgen hebben.

## Begrens het onderzoek

1. Kies een beginpunt en een maximumaantal stappen. Noteer inkomende en uitgaande relaties apart.
2. Tel unieke identificaties op het niveau van je vraag. Twee paden naar Straat-6 beschrijven nog steeds één straat.
3. Markeer een ontoegankelijk doel als onopgelost. Een begrensde weergave kan verder gelegen of afgeschermde records weglaten.

Lijkt een relatie te ontbreken, controleer dan eerst de gekozen Node, richting en het objecttype. Controleer de bronbeschrijving in [Registry](registry.md). Vergelijk bij een historische relatie eerst de versies met [Chronicle](chronicle.md) voordat je op de huidige graaf vertrouwt.
