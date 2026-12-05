# Kestviku MVP

## Käivitamine Windowsis

1. Paki ZIP lahti.
2. Paigalda [Node.js](https://nodejs.org/en/download) (22.13 või uuem).
3. Topeltklõpsa failil `Kaivita-Kestvik.cmd` või käivita selles kaustas terminalist `node server.mjs`.
4. Ava brauseris [Kestvik](http://127.0.0.1:3000). Hoia serveri aken avatuna. Serveri peatab **Ctrl+C**.

Server salvestab kuulutused faili `data/kestvik.sqlite`. Kuulutuste andmebaas tekib esimesel käivitusel. Algse MVP brauserisse salvestatud kuulutusi saab vanast versioonist uuesti avaldada. Neid ei kanta automaatselt ühisesse avalikku andmebaasi.

## Kuulutused

- Ava **Vaata kaardil**, vajuta **Lisa kuulutus kaardilt** ja märgi koht. Kuulutuse vorm avaneb valitud punktiga.
- Kui alustad lisamisvormilt, saad koha märkida kaardil või otsida aadressi. Üksnes piirkonna valimisel kuvatakse piirkonna keskpunkt.
- Kaardimarkerist saad avada kuulutuse või küsida omaniku kontaktandmeid. Avalikule kaardile salvestatakse ligikaudsed koordinaadid. Otsingu aadressi kasutatakse ainult sobiva punkti leidmiseks.
- **Muuda** ja **Eemalda** ilmuvad samas brauseriprofiilis, kus kuulutuse avaldasid. Server kontrollib õigust ka otsepäringul. Omanik tuvastatakse brauseri küpsisega. Küpsise kustutamisel või teises seadmes muutmisõigus kaasa ei tule.

## Esmane test kahele kasutajale

Ava kuulutuste juures **Vaatajavaade**, et sirvida muutmisõiguseta. Sama lehe **Tavavaade** taastab omaniku nupud, kui kuulutus on sinu lisatud. Vaatajavaates ei kasuta kuulutuste päringud omaniku küpsist. Server kontrollib muutmisõigust mõlemas vaates. Eraldi brauseri testiks ava sama aadress privaatses aknas.

Kohalik aadress töötab ainult samas arvutis. Kui avaldad rakenduse teistele, käivita server püsiva salvestusruumiga oma hostis. HTTPS-pöördproksi taga kasuta `HTTPS=1`, et omaniku küpsis oleks märgitud turvaliseks, ja vajaduse korral määra `HOST` ning `PORT`. Pöördproksi peaks edastama algse `Host` päise. Võrgusisene või avalik majutus tuleb eraldi seadistada.

Kaardialus on [OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/), kaarditeek Leaflet ning aadressiotsing [Maa- ja Ruumiameti In-ADS](https://geoportaal.maaruum.ee/est/teenused/integreeritav-aadressiotsing-in-ads-p504.html). Kaardialus ja aadressiotsing vajavad internetiühendust.
