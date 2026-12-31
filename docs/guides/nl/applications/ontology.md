# Ontology

Volg een begrip naar een klasse en haar relaties. Bepaal waar een gegeven thuishoort voordat je het koppelt aan records in verschillende Nodes.

## Lees een klasse in haar context

Open [Ontology](https://ontarchon.com/demo/ontology/) en zoek **Persoon**. Bekijk de klasse, de beschrijvende attributen en de relaties met andere klassen. Vergelijk de klasse met de definitie van een persoon in [Lexicon](lexicon.md).

Een individuele persoon is een instantie. Een klasse beschrijft wat instanties gemeen hebben. Een begrip levert de afgesproken betekenis. Houd de drie uit elkaar in je aantekeningen: de identificatie van een begrip kan geen individuele inwoner aanwijzen.

## Breng het pad naar een adres in kaart

Gebruik deze vereenvoudigde weergave van het registratiemodel uit de demo om de koppelingen te controleren:

```text
BRP: Persoon → Verblijfplaats
BRP: Verblijfplaats → BAG: Nummeraanduiding
BAG: Nummeraanduiding → OpenbareRuimte
```

1. Markeer de relatie die een registergrens passeert. Benoem expliciet de bron en het doel.
2. Zoek de postcode bij de nummeraanduiding. Leg uit waarom één correctie daar meerdere bewoners kan raken.
3. Neem een persoon met twee verblijfsrecords. Welke extra informatie heeft een toepassing nodig om het juiste verblijf te kiezen? Uit alleen het diagram blijkt niet welk verblijf actueel is.

## Toets een ander ontwerp

Een leverancier verzendt doorgaans naar één magazijn, maar twee bestellingen hebben verschillende bestemmingen. Vergelijk `Leverancier → Adres` met `Bestelling → Adres`. Het eerste pad kan een standaardadres beschrijven. Het tweede kan de keuze per bestelling bewaren. Geef de relaties verschillende namen en definities als je beide nodig hebt.

Vraag bij een gesplitste bestelling of de bestemming bij een afzonderlijke zending hoort. Teken twee zendingen voordat je bepaalt hoeveel koppelingen het model moet toelaten.

## Onderzoek een ontbrekende koppeling

Heeft een klasse geen duidelijk bijpassend objecttype, vergelijk dan de definities en reikwijdte. Eén conceptuele klasse kan meerdere operationele typen omvatten. Leg een ontbrekende koppeling vast als openstaande beslissing. Controleer het [operationele model](../capabilities/forge.md) en de [semantische weergaven](../capabilities/semantics.md) met de domeineigenaar.
