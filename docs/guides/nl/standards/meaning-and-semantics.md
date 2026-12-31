# Betekenis en semantiek

Volg een afleveradres van de bedrijfsdefinitie naar een informatiemodel en een graaf. Bekijk welke beslissing je met welke standaard vastlegt.

## Spreek een begrip af

Een bestelformulier vraagt om een adres. Het magazijn verwacht een afleverlocatie en de financiële administratie een factuuradres. Vraag beide teams om een definitie, een bron en een tegenvoorbeeld. Een factuur aan het hoofdkantoor voor goederen die bij een depot aankomen, maakt het verschil zichtbaar.

Gebruik de Nederlandse [standaard NL-SBB](https://docs.geostandaarden.nl/nl-sbb/nl-sbb/) om de begrippen te beschrijven. Controleer in [Lexicon](../applications/lexicon.md) de voorkeursterm, alternatieve termen en bron. Met [SKOS](https://www.w3.org/TR/skos-reference/) kunnen andere systemen begripsidentificaties en termen in verschillende talen hergebruiken. Twee termen in verschillende talen kunnen hetzelfde begrip aanduiden. Achter dezelfde schrijfwijze kunnen ook twee verschillende begrippen schuilgaan.

## Bepaal waar de relatie hoort

Bekijk met [MIM](https://docs.geostandaarden.nl/mim/mim/) de objecttypen, identificaties en relaties in het informatiemodel. Vergelijk het standaardafleveradres van een leverancier met het adres op een bestelling. Bij welk object hoort die keuze?

```text
Leverancier S-7 → standaardbestemming → Adres A-9
Bestelling O-42 → afleveradres       → Adres A-17
```

Een wijziging van het standaardadres van de leverancier hoort de afgesproken bestemming van deze bestelling intact te laten. Kan een bestelling worden gesplitst, toets dan de kardinaliteit met de eigenaar. Een bestemming per zending kan beter bij het proces passen. Schets de alternatieven in [Ontology](../applications/ontology.md).

## Controleer de gegevensgraaf

[RDF](https://www.w3.org/TR/rdf11-concepts/) legt feiten vast als onderwerp, predicaat en object. [OWL](https://www.w3.org/TR/owl2-overview/) beschrijft klassen, eigenschappen en hun logische gevolgen. Met [SHACL](https://www.w3.org/TR/shacl/) kan een team een concrete validatieregel vastleggen voor de aangeleverde graaf.

1. Stel voor verzending een controle in die bij elk afleveradres een postcode vereist.
2. Verwijder in een testgraaf de postcode van A-17. Zoek A-17 en de ontbrekende eigenschap in het rapport.
3. Slaagt de toets toch? Controleer of de vorm A-17 selecteert en dezelfde eigenschaps-URI gebruikt als de gegevens.

Vergelijk in de [oefening over Semantics](../capabilities/semantics.md) een ontbrekende koppeling met te veel bestemmingen.
