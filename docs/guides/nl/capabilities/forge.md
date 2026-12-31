# Forge

Bereid een modelwijziging voor deelleveringen voor. Toets de nieuwe relatie aan bestaande records, afnemers en de regels van het domein.

## Benoem het besluit

Forge gaat over modelconfiguratie: hoofdobjecten, identificaties, velden, beperkingen en relaties. Dit is een ontwerpoefening voor het model van een [Node](../applications/node.md). De schetsen zijn bedoeld voor overleg en bevatten geen uitvoerbare configuratie of migratieopdracht.

Een bestelling heeft nu één afleveradres. Een inkoper vraagt om twee bestemmingen. Alleen meerdere adressen toestaan laat een vraag open: welke goederen gaan waarheen? Vraag de eigenaar een concrete gesplitste bestelling te beschrijven.

## Vergelijk twee modellen

```text
Eerst: Bestelling O-7 → Adres A-17
Straks: Bestelling O-7 → Zending H-1 → Adres A-17
                       → Zending H-2 → Adres A-28
```

Geef elke zending een stabiele identificatie. In dit voorbeeld mag een conceptbestelling nul zendingen hebben. Een verzendklare zending vereist precies één bestemming. Bespreek het woord ‘verzendklaar’ met de eigenaar: een regel die van de procesfase afhangt, vraagt mogelijk meer dan alleen een kardinaliteitsbeperking.

## Oefen de overgang

1. Test een onverdeeld concept, één zending, een gesplitste bestelling en een zending zonder doeladres. Noteer voor elk geval het verwachte resultaat.
2. Bepaal bij oude orders met één adres of er bewijs van een zending bestaat. Verzin geen historische zendingen om aan een nieuwe regel te voldoen.
3. Controleer de aanname van de oude toepassing dat elke order één bestemming heeft. Spreek af hoe ze met twee bestemmingen moet omgaan voordat je het nieuwe formaat aanbiedt.
4. Vergelijk het bijgewerkte model met de [semantische beschrijving](semantics.md) en het [API-contract](gateway.md).

## Stop bij onduidelijke gegevens

Levert een proef onverklaarbare ontbrekende verwijzingen of dubbele zendingen op, zet die records dan apart en vergelijk bronaantallen en identificaties. Maak samen met de eigenaar een herstelplan. Een betekeniswijziging vereist een expliciet omzettingsbesluit, ook als een hulpmiddel een compatibele structuurwijziging kan uitvoeren.
