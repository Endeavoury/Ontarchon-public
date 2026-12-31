# Steward

Maak van een kwaliteitsmelding een besluit met een verantwoordelijke eigenaar, toetsbare voorwaarden en een controle van de uitkomst.

## Verdeel de verantwoordelijkheid

Steward beschrijft taken en kwaliteitscontroles over domeinen heen. Onderstaande werkwijze kun je met de betrokken teams afspreken. De oefening veronderstelt geen specifiek goedkeuringsscherm of geautomatiseerd proces.

Een inkoper meldt dat facturen van een leverancier bij een magazijn terechtkomen. Het adres zelf is geldig. Zoek uit wie de factuurbestemming bepaalt voordat je het adressenteam om een wijziging vraagt.

- De **gegevenseigenaar** bepaalt de betekenis van de factuurrelatie en welk bewijs nodig is voor een wijziging.
- De **steward** onderzoekt het voorbeeld, controleert de bron en legt het besluit vast.
- De **beheerder** voert een toegestane correctie uit in het bronsysteem.
- De **afnemer** bevestigt de gevolgen voor openstaande facturen.

## Maak de regel meetbaar

Stel voor deze oefening dat elke actieve leverancier één actueel factuuradres moet hebben. Tel op een afgesproken peiltijd de actieve leveranciers. Splits de uitzonderingen in ontbrekende en meervoudige actuele relaties.

```text
100 actieve leveranciers
  3 zonder actueel factuuradres
  2 met meerdere actuele factuuradressen
 95 die aan de regel voldoen
```

Tel een leverancier met meerdere verkeerde koppelingen maar één keer. Ook de 95 records die voldoen, kunnen naar een verkeerde bestemming verwijzen. Onderzoek de gemelde leverancier afzonderlijk en vergelijk de gekozen relatie met de afgesproken definitie in [Lexicon](../applications/lexicon.md).

## Sluit af of leg voor

Noteer bronverwijzing, besluit, verantwoordelijke, controledatum en resultaat. Controleer met de afnemer zowel de gecorrigeerde relatie als een voorbeeldfactuur. Herhaal de meting voor dezelfde groep.

Verschillen Inkoop en Financiën van mening, behoud dan de huidige records en leg de beleidsvraag voor aan de eigenaren uit [Registry](registry.md). Raadpleeg bij een mogelijke dubbele leverancier [Resolve](resolve.md) voordat je iets samenvoegt. Bewaar de relevante [versieverwijzingen](chronicle.md) voor latere controle.
