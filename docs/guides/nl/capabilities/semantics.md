# Semantics

Vergelijk een informatiemodel, linked data en validatieregels. Bepaal welke weergave de vraag van een afnemer beantwoordt.

## Kies een weergave

Semantics omvat verschillende weergaven van het operationele model. Begin in [Studio](../applications/studio.md) met een bekend objecttype. Bewaar bij een beoordeling de modelversie en aanmaakdatum bij de bestanden die je vergelijkt.

- Gebruik **MIM** voor identificaties, attributen, relaties en kardinaliteit.
- Gebruik **RDF** om een feit uit te drukken als onderwerp, predicaat en object.
- Gebruik **OWL** om klassen, eigenschappen en hun logische gevolgen te beschrijven.
- Gebruik **SHACL** om een gegevensgraaf aan expliciete beperkingen te toetsen.

Raadpleeg voor de terminologie de achterliggende definitie in [Lexicon](../applications/lexicon.md). Alleen een label vertelt de afnemer weinig over de reikwijdte.

## Probeer een validatievoorbeeld

Stel dat een lokale verzendregel precies één bestemming per zending eist. Dit Turtle-fragment beschrijft twee zendingen en één adres. De termen onder `example.org` zijn voor deze oefening bedacht.

```turtle
@prefix ex: <https://example.org/> .
ex:h1 a ex:Shipment ; ex:destination ex:a17 .
ex:h2 a ex:Shipment .
```

Neem een vorm die `ex:Shipment` controleert met een minimum en maximum van één op `ex:destination`. H1 voldoet. H2 faalt omdat de bestemming ontbreekt. Geef H2 twee verschillende bestemmingen en de bovengrens wordt overschreden. Geen van beide tellingen bewijst dat een bestelbus bij het adres kan komen.

## Onderzoek een onverwacht geslaagde toets

Controleer eerst de doelklasse. Ontbreekt bij H2 de klasseaanduiding en kan de validator die niet afleiden, dan wordt H2 mogelijk helemaal niet getoetst. Vergelijk vervolgens de URI’s van de naamruimten, de richting van de eigenschap en de daadwerkelijk aangeleverde graaf.

Noteer bij een fout de getoetste knoop, de eigenschap en de regel. Bespreek bij [Forge](forge.md) of de beperking ook in het operationele model thuishoort of alleen bij verzending geldt. De [SHACL-specificatie van W3C](https://www.w3.org/TR/shacl/) beschrijft de precieze validatietermen.
