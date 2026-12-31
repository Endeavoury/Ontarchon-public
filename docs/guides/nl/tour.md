# Productrondleiding

Onderzoek een postcode in de vijf openbare demo’s. Houd de identificatie bij de hand: meerdere adressen kunnen dezelfde postcode hebben.

> Elke demo gebruikt eigen fictieve gegevens. Herladen maakt wijzigingen ongedaan. De API simuleert verzoeken en een wijziging in Studio blijft in dat tabblad.

## Zoek de bron in Nexus

1. Open [Nexus](https://ontarchon.com/demo/nexus/) en kies de Basisregistratie Adressen en Gebouwen (BAG).
2. Zoek **Nummeraanduiding**, de officiële aanduiding met onder meer het huisnummer en de postcode.
3. Vergelijk de BAG met de Basisregistratie Personen (BRP). Bij welk register zou je een typefout in een postcode melden?

## Bewerk een record in Studio

Kies in [Studio](https://ontarchon.com/demo/studio/) de BAG en open **Nummeraanduiding**. Selecteer een record. Noteer de identificatie en de oorspronkelijke postcode.

Wijzig één letter van de postcode en behoud het formaat. Sla op en vergelijk de laatste twee versies in de geschiedenis. Controleer of de identificatie gelijk bleef. Mislukt de validatie? Vergelijk dan spaties en hoofdletters met het origineel.

## Bekijk het antwoord in Node

Open de API-verkenner in [Node](https://ontarchon.com/demo/node/). Klap in Swagger UI de GET-bewerking voor `nummeraanduidingen` open. Kies **Try it out** en daarna **Execute**. Zoek de identificaties en postcodes in het antwoord. Vergelijk de veldnamen met Studio.

## Controleer de begrippen in Lexicon

Zoek **Persoon** in [Lexicon](https://ontarchon.com/demo/lexicon/). Lees de definitie en bekijk de bron. Zoek een relatie met een adres. Welk deel beschrijft de persoon en welk deel de woonplaats?

## Volg een klasse in Ontology

Open **Persoon** in [Ontology](https://ontarchon.com/demo/ontology/). Vergelijk de attributen met de relaties. Volg de koppelingen naar objecttypen en kijk waar een tweede register in beeld komt.

Noteer de oorspronkelijke term wanneer je [het begrip aan het model koppelt](vocabulary.md).
