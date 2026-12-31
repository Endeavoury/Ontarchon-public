# Node

Lees een adres bij de Node die het beheert. Vergelijk het model, een pagina met records en één afzonderlijk record om te bepalen welke identificatie je bewaart.

## Wat hoort bij een Node?

Een Node voert het model van één domein uit. De objecttypen beschrijven welke records de Node beheert, met hun identificaties, attributen en relaties. Ook validatie, wijzigingen en historie vallen binnen dat domein. Twee Nodes kunnen hetzelfde adres tonen terwijl slechts één ervan de officiële nummeraanduiding beheert.

De [Node-demo](https://ontarchon.com/demo/node/) toont fictieve voorbeelden in een viewer en een gesimuleerde API. Kies de Basisregistratie Adressen en Gebouwen (BAG). Zoek **Nummeraanduiding**. Bekijk de identificatie `nummeraanduidingId`, het `huisnummer` en de `postcode`. Hetzelfde huisnummer kan in veel straten voorkomen.

## Lees een verzameling en één record

1. Open de [API-verkenner](https://ontarchon.com/demo/api-docs/) en controleer of BAG is geselecteerd. Klap `GET /v1/nummeraanduidingen` open.
2. Kies **Try it out** en daarna **Execute**. Kijk in `items`. Noteer van één record de `id` en de waarden in `data`. Vergelijk `totalCount` met het aantal resultaten op deze pagina.
3. Open `GET /v1/nummeraanduidingen/{id}`. Vul de ontvangen record-ID in het pad in. Vergelijk het antwoord met het oorspronkelijke item.
4. Herhaal dit met een andere ID. Je moet kunnen voorspellen welk record je krijgt zonder de actuele postcode te kennen.

De ID voor een API-bewerking en een benoemde identificatie in het bedrijfsmodel hebben ieder een eigen functie. Controleer in het contract of je ze kunt uitwisselen.

## Ontwerp een verwijzing

Stel dat een verzendsysteem alleen `1234AB` opslaat. Bij een tweede huis met die postcode is de bestemming al onduidelijk. Bewaar de bron, het objecttype en de recordverwijzing bij elkaar of gebruik de stabiele URI van de bron. Bewaar apart een momentopname als een historisch document het afgedrukte adres moet kunnen reproduceren.

## Onderzoek een onverwacht antwoord

Ontbreekt de bewerking? Controleer het register en de meervoudsvorm in het pad. Wijkt het record af? Vergelijk de ID met de padparameter en ga na of de demo opnieuw is gestart. Tabbladen werken onafhankelijk en bij herladen vervallen wijzigingen. Een geslaagde simulatie zegt niets over schrijfrechten in een andere installatie.

Lees [Gateway](../capabilities/gateway.md) voor de verwerking in een toepassing of controleer een correctie in [Studio](studio.md).
