# Nexus

Zoek in het landschap de bron van een betwist adres en bereid een gerichte overdracht aan het juiste domeinteam voor.

## Begin met een vraag

Een servicedesk ziet bij een persoon een onjuiste postcode. Het scherm combineert gegevens uit een personenregister en een adressenregister. Welk team moet de melding krijgen? In Nexus vergelijk je systemen en afhankelijkheden tussen Nodes. De plek waar je een waarde ziet, is het begin van het onderzoek.

Open de [Nexus-demo](https://ontarchon.com/demo/nexus/). Het landschap bevat fictieve records op basis van Nederlandse registratiemodellen. Je onderzoekt hier objecttypen. Daarvoor hoef je geen persoonsgegevens te verzamelen.

## Volg de afhankelijkheid

1. Zoek de **Basisregistratie Personen (BRP)**. Bekijk `Persoon` en `Verblijfplaats`. De laatste beschrijft waar iemand verblijft.
2. Zoek de afhankelijkheid van de **Basisregistratie Adressen en Gebouwen (BAG)**. Open de BAG en zoek `Nummeraanduiding`.
3. Vergelijk de typen uit beide registers. Waar staat de postcode? Welk type beschrijft het verblijf? Controleer de richting van de relatie met de [oefening over Graph](../capabilities/graph.md).
4. Vergelijk waar mogelijk een zoekresultaat met het bronsysteem en objecttype. Wacht met wijzigen tot de verwijzing en het verantwoordelijke team vaststaan.

## Stuur twee meldingen naar het juiste team

- **De nummeraanduiding heeft een verkeerde postcode.** Stuur de BAG-verwijzing en de gemelde afwijking naar het adressenteam. Ook andere personen kunnen naar dezelfde nummeraanduiding verwijzen.
- **De persoon woont elders.** Controleer de bestemming in de BAG. Vraag het team van de personenregistratie de koppeling met de verblijfplaats na te kijken. Het oude adres kan nog steeds geldig zijn.

Vermeld het waarnemingstijdstip, het bronsysteem en het specifieke gegeven waarover twijfel bestaat. Neem geen volledig persoonsrecord over in een melding.

## Als het landschap onvolledig is

Een leeg resultaat kan samenhangen met het zoekbereik, de toegangsrechten of de beschikbaarheid van een bron. Controleer of het verwachte systeem in het landschap staat voordat je conclusies trekt. Vergelijk bij twijfel over eigenaarschap de beschrijvingen in [Registry](../capabilities/registry.md). Ga verder in [Studio](studio.md) zodra de bron duidelijk is.
