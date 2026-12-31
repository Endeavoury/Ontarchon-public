# Studio

Onderzoek een gemelde typefout binnen één Node, pas in de demo één veld aan en controleer het resultaat in de versiegeschiedenis.

## Bepaal de reikwijdte

Studio is de werkruimte van de beheerder voor een gekozen Node. Begin met een verwijzing naar het record en de reden voor het verzoek. Staat er alleen ‘pas het adres van deze klant aan’? Zoek dan eerst uit of de klant is verhuisd of dat een bestaand adres een fout bevat. Bij een verhuizing moet mogelijk een relatie in een ander domein veranderen.

Open [Studio](https://ontarchon.com/demo/studio/) en kies BAG. De registerkeuze bepaalt de context van deze oefening. Alle gegevens zijn fictief. Gebruik verzonnen waarden en houd het tabblad open terwijl je versies vergelijkt.

## Voer een gerichte correctie uit

1. Open **Nummeraanduiding** en kies een record met een postcode. Noteer de record-ID, het huisnummer en de postcode.
2. Lees de objectdefinitie en controleer de veldnamen. Een straatnaam hoort bij het gerelateerde object **OpenbareRuimte**. Laat die relatie ongemoeid.
3. Bewerk alleen de postcode. Verander bijvoorbeeld `1234AB` in `1234AC` als je het eerste voorbeeld hebt gekozen. Houd het bestaande formaat aan en sla op.
4. Open het record opnieuw via de ID. Vergelijk de twee recentste versies in de historie. Maak onderscheid tussen de gewijzigde bedrijfswaarde en gegevens als versienummers en tijdstippen.

## Controleer het resultaat

Uit je aantekeningen moet blijken welk record je hebt bewerkt, wat gelijk bleef en waarop de correctie berust. In deze oefening is de aanleiding een verzonnen correctieverzoek. Verwijs bij een echte controle naar een goedgekeurde bron zonder vertrouwelijke correspondentie over te nemen.

Is de ID veranderd? Misschien heb je een tweede record geopend. Zijn er meer bedrijfsvelden gewijzigd? Bekijk de tussenliggende versies voordat je iets terugdraait. Een andere beheerder kan intussen een geldige wijziging hebben gedaan.

## Herstel een mislukte oefening

Lukt opslaan niet, vergelijk dan het veldtype en de verplichte waarden met het actuele model. Verdwijnt de wijziging na verversen, herhaal dan de stappen in één tabblad. Herladen herstelt de oorspronkelijke demogegevens. De verkenner van [Node](node.md) werkt met een eigen kopie.

Lees [Chronicle](../capabilities/chronicle.md) om een tijdlijn te reconstrueren of [Steward](../capabilities/steward.md) om te bepalen wie een correctie mag goedkeuren.
