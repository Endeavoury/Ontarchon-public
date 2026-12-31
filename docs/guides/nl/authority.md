# Eigenaarschap

Een leverancier meldt bij Inkoop dat de postcode niet klopt. Onderzoek eerst of het om een adrescorrectie of een verhuizing gaat.

## Zoek de records

In dit fictieve voorbeeld hebben de leverancier en het adres elk een eigen identificatie. Inkoop bewaart een verwijzing naar het adres.

```text
Leverancier S-42  →  afleveradres A-17
Adres       A-17  →  postcode 1234 AB
```

Inkoop bepaalt welk afleveradres bij de leverancier hoort. Het adressenteam beheert de postcode van A-17. Beide teams kunnen de postcode in hun werkruimte tonen.

## Kies de juiste wijziging

- **Typefout:** de leverancier ontvangt goederen nog steeds op A-17. Vraag de adresbeheerder de onderbouwing te controleren en A-17 te corrigeren. Ook andere verwijzingen naar A-17 kunnen de nieuwe postcode tonen.
- **Verhuizing:** A-17 klopt, maar de leverancier ontvangt goederen nu op A-28. Vraag Inkoop de verwijzing aan te passen. Andere gebruikers van A-17 houden hun adres.
- **Ander doel:** het nieuwe adres is alleen voor facturen. Controleer de [definitie van de relatie](vocabulary.md) voordat je aflevergegevens vervangt.

## Vind het verantwoordelijke team

Begin bij het objecttype in Nexus. Zoek via Registry welke Node de bron is en wie het gegeven beheert. Controleer de identificatie in Studio. Wijzen twee Nodes zichzelf als bron aan? Laat de eigenaren dat eerst oplossen.

## Controleer het gebruik

Maak onderscheid tussen toepassingen die het actuele adres lezen en toepassingen die een momentopname bewaren, zoals een afgedrukt verzendlabel. Spreek af of de correctie ook openstaande bestellingen raakt. Leg dat besluit vast bij de [controle van de wijziging](history.md).
