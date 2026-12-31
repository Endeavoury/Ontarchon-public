# Begrippen en modellen

Op een formulier staat ‘adres’. Het magazijn denkt aan de bestemming van goederen. De financiële administratie denkt aan de bestemming van facturen. Achter één veldnaam gaan twee beslissingen schuil.

## Schrijf de definitie

Begin in Lexicon met een voorkeursterm, een definitie en een bron. Omschrijf **afleveradres** bijvoorbeeld als het adres waar een leverancier de goederen voor een bepaalde bestelling ontvangt. Geef een tegenvoorbeeld: een factuur aan het hoofdkantoor bepaalt de afleverlocatie niet.

Geef elke betekenis een eigen identificatie. Gebruik synoniemen voor andere namen met dezelfde betekenis. Via SKOS kunnen andere systemen die termen overnemen.

## Beschrijf de relatie

Zoek in Ontology de klassen aan beide kanten. Verbindt **heeft afleveradres** een leverancier met een adres of een bestelling met een adres? Met een bestemming per bestelling kunnen twee orders voor dezelfde leverancier naar verschillende locaties.

## Controleer het operationele model

Vergelijk de relatie met de objecttypen en identificaties in het Node-model. Bekijk de kardinaliteit in de MIM-weergave: mag een bestelling nul, één of meerdere bestemmingen hebben?

1. Neem een bestelling waarvan de bestemming nog onbekend is.
2. Neem een bestelling voor twee magazijnen.
3. Bepaal voor elk geval of het model het moet ondersteunen of afwijzen.

## Toets met een afnemer

Vraag een ontwikkelaar de relatie in het [API-contract](contracts.md) aan te wijzen. Is het adres verplicht in het schema maar optioneel in de definitie? Spreek dan af in welke fase van de bestelling het verplicht wordt.
