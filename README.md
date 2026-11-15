# Marijana AI Video Studio — standalone

Ovaj direktorijum je samostalna Vercel aplikacija. Ne zavisi od glavnog Workspace interfejsa.

## Vercel podešavanje

- Importuj isti GitHub repozitorijum kao **novi Vercel projekat**.
- Izaberi granu `feature/standalone-ai-video-studio`.
- U Project Settings → Build and Deployment podesi **Root Directory** na `video-studio`.
- Za statički prototip nije potreban build command.
- Nakon uspešnog deploy-a aplikacija se otvara na korenu tog Vercel projekta.

## Šta radi sada

- Samostalan interfejs i prilagodljiv prikaz.
- Izbor načina rada, formata, trajanja i vizuelnog stila.
- Lokalni pregled fotografija i referentnog videa.
- Automatska priprema plana scena i kreativnog briefa.
- Kopiranje i preuzimanje briefa.
- Lokalno čuvanje podešavanja projekata.

## AI generisanje

Generisanje je namerno isključeno dok se ne izabere konkretan video provajder/model i ne testira njegov API ugovor. Backend nikada ne čita API ključ iz browser koda. Status ruta proverava server-side promenljive:

- `VIDEO_PROVIDER_API_KEY`
- `VIDEO_PROVIDER_ENDPOINT`
- opciono `VIDEO_PROVIDER_NAME`

**Važno:** samo dodavanje ovih promenljivih ne aktivira generisanje. Potreban je namenski adapter za izabrani provajder, obradu upload-a i asinhrono preuzimanje rezultata. Nemoj uključivati plaćene generacije pre nego što se potvrde model, cena i ograničenja.

## Bezbednosna napomena

Ne stavljati tajne ključeve u HTML, JavaScript koji se šalje browseru, GitHub commit ili javni repo. Unositi ih isključivo u Vercel Environment Variables.
