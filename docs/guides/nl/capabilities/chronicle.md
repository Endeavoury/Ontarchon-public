# Chronicle

Reconstrueer de bestemming van een zending op een bepaald tijdstip met recordversies, relatiehistorie en gegevens uit het auditlog.

## Kies het relevante tijdstip

Chronicle omvat versiehistorie en auditgegevens. In [Studio](../applications/studio.md) kun je oefenen met het vergelijken van twee versies. Vraag bij een echt onderzoek eerst of je wilt weten wat het systeem destijds had vastgelegd, wat in de praktijk geldig was of wat een afnemer werkelijk zag. Die vragen kunnen verschillende antwoorden hebben.

Stel dat een levering vertraagd is. Alle onderstaande tijdstippen zijn fictief en vallen in dezelfde tijdzone. De bestelling verwijst naar een adres met een eigen historie.

```text
08:10  O-7 v2   bestemming A-17
08:15  A-17 v4  postcode 1234AB
08:45  Label L-9 afgedrukt voor O-7
09:00  O-7 v3   bestemming A-28
09:20  A-17 v5  postcode 1234AC
```

## Reconstrueer eerst de verwijzing

1. Kies de recentste orderversie die om 08:45 al was vastgelegd. Versie 2 wijst naar A-17. De huidige verwijzing zou je bij A-28 brengen.
2. Kies met dezelfde peiltijd de adresversie. Versie 4 geeft `1234AB`.
3. Vergelijk de reconstructie met het werkelijke label of de opgeslagen zending. Een waarde uit een tijdelijke opslag of een eerdere afdrukopdracht kan een verschil verklaren.

## Leg de bevinding vast

Noteer peiltijd, tijdzone, de twee versieverwijzingen en de onderbouwing. Controleer uitvoerder en handeling in het auditlog voordat je de wijziging aan een team toeschrijft. Houd een onbevestigde reden apart van het waargenomen verschil.

Is een relatieversie ontoegankelijk, vermeld dan dat de bestemming op het afdruktijdstip onzeker blijft. Vraag de eigenaar om de ontbrekende onderbouwing. Gebruik [Steward](steward.md) voor de correctiebeslissing en [Relay](relay.md) bij een vermoeden van een vertraagde melding.
