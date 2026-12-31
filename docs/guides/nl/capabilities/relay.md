# Relay

Ontwerp een afnemer voor adreswijzigingen die dubbele en late meldingen kan verwerken zonder twee keer een vervangend label af te drukken.

## Spreek het aflevergedrag af

Relay gaat over de verspreiding van gebeurtenissen en integraties. De openbare site noemt Kafka, Service Bus en RabbitMQ als integratiemogelijkheden. Controleer welk transport, welke aflevergaranties en welke bewaartermijn voor je installatie gelden. De openbare demo draait lokaal en kan de aflevering via een berichtenbroker niet aantonen.

Bepaal of het verzendsysteem elke historische overgang of alleen het recentste adres nodig heeft. Een afnemer die een nieuw label voorbereidt, kan de actuele gegevens ophalen. Voor een audit is voldoende bewijs nodig om elke wijziging te reconstrueren.

## Oefen een reeks meldingen

Dit verzonnen logboek gebruikt een vaste gebeurtenis-ID en een volgnummer per record. Controleer eerst of het werkelijke berichtencontract beide biedt.

```text
Ontvangst   Gebeurtenis   Adres   Versie
09:02       E-52          A-17    5
09:03       E-52          A-17    5
09:05       E-51          A-17    4
09:07       E-54          A-17    7
```

1. Verwerk E-52 en leg de uitkomst vast. Bewaar een vaste sleutel voor de labelopdracht zodat een herstart niet ongemerkt tot herhaling leidt.
2. Herken de tweede E-52 als herhaalde aflevering. Controleer of er maar één vervangingsopdracht bestaat.
3. Voorkom dat de late versie 4 versie 5 overschrijft. Bewaar de waarneming als de audit dat vereist.
4. Versie 6 ontbreekt. Onderzoek het gat als het contract opeenvolgende versies belooft. Een gefilterd abonnement kan sommige wijzigingen terecht overslaan.

## Herstel na een onderbreking

Onderbreek de oefening tussen het afdrukken van een label en het vastleggen van de voltooiing. Hoe stelt de afnemer na de herstart vast of de afdruk gelukt is? Vergelijk de opdrachtreferentie met het afdruksysteem voordat je een onzekere handeling herhaalt.

Controleer de actuele stand bij de beherende [Node](../applications/node.md) via [Gateway](gateway.md). Raadpleeg [Chronicle](chronicle.md) voor ontbrekende historie. Houd het tijdstip van de gebeurtenis en dat van ontvangst bij het onderzoek gescheiden.
