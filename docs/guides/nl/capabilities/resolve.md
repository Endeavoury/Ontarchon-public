# Resolve

Beoordeel mogelijke dubbelen, bepaal welke waarden behouden blijven en bewaar de onderbouwing van een besluit om records samen te voegen of gescheiden te houden.

## Bepaal wat dezelfde entiteit is

Resolve gaat over het herkennen van overeenkomsten en het kiezen van te behouden gegevens. Dit is een oefening op papier voor een beoordelingsteam. De openbare demo’s voeren de beschreven samenvoeging niet uit.

Stel dat Inkoop één leveranciersrecord per geregistreerde rechtspersoon wil. Een vestiging, handelsnaam en factuurrekening kunnen elk een eigen relatie met die rechtspersoon verdienen. Spreek eerst af wat je identificeert en vergelijk daarna de namen.

## Beoordeel drie kandidaten

```text
S-11   Noordmolen      Register A / 741   Magazijn 5
S-12   Noordmolen BV   Register A / 741   Magazijn 8
S-13   Noordmolen      Register B / 741   Magazijn 5
```

1. S-11 en S-12 hebben dezelfde registratieverwijzing. Controleer of register A die uniek aan een rechtspersoon toekent en of de registratie geldt voor de onderzochte periode. De verschillende magazijnen kunnen twee afleverlocaties zijn.
2. S-13 deelt de schrijfwijze, het adres en de cijfers `741` met S-11. Het uitgevende register verschilt. Houd de records apart terwijl je aanvullend bewijs zoekt.
3. Noteer welk bewijs je besluit zou veranderen. Hergebruik van een registratienummer zou bijvoorbeeld de eerste overeenkomst minder overtuigend maken.

## Kies de te behouden waarden

Bevestigt de eigenaar de eerste overeenkomst, spreek dan af welke identificatie afnemers gaan gebruiken. Neem de officiële naam uit de aangewezen bron en bewaar een bruikbare handelsnaam als alternatief. Behoud beide magazijnrelaties als ze nog geldig zijn. Leg de herkomst van elke gekozen waarde vast.

## Controleer de gevolgen

Zoek met [Graph](graph.md) de verwijzingen van afnemers. Controleer openstaande orders, oude identificaties en auditgegevens in een proef voordat je een echte wijziging goedkeurt. Verliest een geldige order zijn bestemming, stop dan en bekijk de omzetting van relaties opnieuw. Laat bij [Steward](steward.md) het besluit en het herstelplan vastleggen.
