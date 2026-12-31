# Toegang en interoperabiliteit

Spreek af hoe een toepassing gebruikers aanmeldt, toegang vraagt en een weigering afhandelt wanneer één scherm records uit meerdere domeinen combineert.

## Onderscheid de beslissingen

Een medewerker kan een bestelling opzoeken en het afleveradres zien. Mag die medewerker ook de postcode in het bronregister corrigeren? Bekijk eerst drie beslissingen:

1. Met [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html) stelt een toepassing de identiteit van de aangemelde gebruiker vast. Het ID-token is bestemd voor de toepassing.
2. [OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749) biedt een kader voor gedelegeerde toegang. Bij een beveiligde API-aanroep gebruikt de toepassing een toegangstoken dat voor de betreffende dienst bedoeld is.
3. De ontvangende dienst controleert of de aangevraagde handeling op dit object is toegestaan. Ga na welk beleid voor de gekozen Node, het objecttype en de bewerking geldt.

Bij browsertoepassingen die met een autorisatiecode werken, koppelt [PKCE](https://www.rfc-editor.org/rfc/rfc7636) het inwisselen van de code aan de toepassing die het proces startte. Gebruik een onderhouden bibliotheek en volg de configuratie van de identiteitsprovider. PKCE verleent zelf geen rechten op gegevens.

## Toets een overdracht tussen domeinen

Stel dat Inkoop het afleveradres van een leverancier mag kiezen terwijl het adressenteam de postcodes beheert. Spreek met beide eigenaren een kleine reeks controles af. Gebruik fictieve records en goedgekeurde testaccounts in een gecontroleerde omgeving.

- Een lezer opent het toegestane adres. Controleer of de verwachte velden zichtbaar zijn.
- Dezelfde lezer probeert een wijziging uit te voeren. Verwacht een weigering en controleer of de bronversie gelijk blijft.
- Een bevoegde inkoper kiest een ander bestaand adres. Controleer of de verwijzing bij de leverancier wijzigt en de adresrecords intact blijven.

De openbare demo simuleert verzoeken. Gebruik hem om de [grenzen van het eigenaarschap](../authority.md) te begrijpen. Controleer de rechten in de eigen testomgeving.

## Interpreteer een gedeeltelijk resultaat

Valt een deel van een gecombineerd scherm uit, houd dan per bron zichtbaar welke informatie beschikbaar is. Leg uit welk deel ontbreekt. Door ontbrekende rechten kunnen adresgegevens onbekend zijn terwijl de bestelling wel bestaat. Controleer de HTTP-status en het gedocumenteerde fouttype met [Gateway](../capabilities/gateway.md). Geef de ondersteuning een aanvraagreferentie en houd tokens en persoonsgegevens buiten de melding.
