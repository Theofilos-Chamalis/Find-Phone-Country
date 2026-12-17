<img src="docs/icon.png" width="96" align="right" alt="">

# Find Phone Country

Who called? Type or paste a phone number and see where it is from, instantly and offline.

<a href="https://play.google.com/store/apps/details?id=com.theofilos.chamalis.findphonecountry"><img alt="Get it on Google Play" src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" height="64"></a>

<p>
  <img src="docs/light.png" width="260" alt="A Greek number split into country, area and line, with its area, type and local time">
  <img src="docs/call.png" width="260" alt="A card under an incoming call that says the number is from France and likely a sales call">
  <img src="docs/dark.png" width="260" alt="An Italian mobile number in dark mode, with its carrier">
</p>

## What it tells you

- **Country and area**, such as Thessaloniki, Greece
- **Type**: mobile, landline, toll-free, premium rate and more
- **VoIP or calling app numbers**, in the US, Canada and the countries that keep them in their own range
- **Virtual numbers**, when the number was given to a company that rents numbers out. Covers mobiles in many countries, and landlines in France, Germany, Greece, the Netherlands, Spain and the United Kingdom
- **India's reserved series**: 140 for promotional calls, 1600 for banks and government services
- **Carrier** the number was first given to, for mobiles and rented numbers
- **Local time** there, so you know before you call back
- **Which digits mean what**: country, area or carrier, and number

Results appear while you type. You can also:

- **Paste** a number, or a whole message with a number in it
- Pick a number from **Contacts**
- Select a number or share a text in any other app and choose **Look up number**
- Hold the app's icon for **Paste and look up** and **Country codes**

From the result you can call, text, copy or search the web. **Chat** opens a conversation without saving the number first. It appears only if a chat app is installed: WhatsApp, Telegram, Viber, Signal, Arattai or Zalo. LINE, WeChat and KakaoTalk can't open a chat from a number, so the app copies it for you to paste there.

## Country and area codes

The country list shows every country code. Tap a country to choose it, or tap the map icon next to it to see its area codes and search them by city or code. The same page opens from the country name in a result. It covers 129 countries. The others have no area codes, or no public list of them.

## While the phone rings

On Android 10 or newer, the app can show a card when a number outside your contacts calls: the country, area, type and local time, before you answer. Drag it to move it, or swipe it away. The caller then stays in **Recent**, with how many times they called.

Saved contacts don't show the card at first, because Android tells a caller ID app about their calls only if the app has access to contacts. To include them, turn on **Include saved contacts** and allow that access. The app uses it only to check whether a caller is saved. Saved contacts are never silenced or added to **Recent**. To turn the setting off, take the permission back.

The card warns about four things:

| Warning                | When                                                                                                                              |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| Probably fake          | No real number has this form                                                                                                      |
| Caller not confirmed   | The network checked the caller's number and the check failed. Few networks do this yet                                            |
| Likely a sales call    | The prefix is reserved for sales or automated calls. Covers Brazil, Chile, France and its overseas regions, Italy, Peru and Spain |
| Expensive to call back | Premium rate and satellite numbers. In the US and Canada, also countries such as Jamaica that look like a local area code         |

These rules can't catch a scammer who uses an ordinary number, and a number without a warning isn't proof of an honest caller.

The app has no list of reported numbers on purpose. In the US complaint records from July to September 2026, 93% of the numbers were reported only once, and fewer than 2% of those from early July were still being reported in late August. Such a list would mostly blame people whose number was faked.

The gear button opens **Settings**. Once the card is on, it has two more choices besides saved contacts. Both start off:

- **Silence calls** stops the ringing for likely fake numbers, likely sales calls or countries you choose. The card still appears and the call stays in the call log. The app never blocks or answers a call.
- **Missed call notifications** show where a missed call came from, on Android 11 or newer. Tap one to open the number in the app.

The card is off until you turn it on. Android allows one caller ID app at a time, so it replaces apps like Truecaller and may turn off the phone's own spam filter.

If you installed the APK from GitHub, Android 13 to 15 may call “Display over other apps” a restricted setting. Open the app's info page in Android's settings, tap **⋮** and choose **Allow restricted settings**, then try again. The Google Play version doesn't need this.

## Look and languages

The map at the top travels to the country behind the number and drops a pin on it. Movement follows the phone's setting for removing animations.

The app starts in light mode, and the moon button switches to dark. Text sizes, colours and the edges everything lines up with come from [`src/theme.ts`](src/theme.ts).

The app speaks English, Arabic, French, German, Hindi, Indonesian, Portuguese, Russian, Spanish and Turkish. It follows the language of the phone, and on Android 13 or newer you can pick another one in the app’s system settings.

## Private by design

The app has no internet permission. Lookups use data that ships inside it, so numbers never leave the phone. Looking up a number needs no permissions at all.

The card needs two things, and only if you turn it on: to be the phone's caller ID app, which tells it the calling number, and to display over other apps. Two settings need one more permission each, and only when you turn them on: saved contacts need access to contacts, and missed calls may need notifications. The app doesn't read your call history.

The [privacy policy](PRIVACY.md) has the details.

## How it works

Version 5 is built with React Native 0.89 and TypeScript.

| Part                                                          | Where                                                                                                                                                                                                      |
| :------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Number parsing and validation                                 | [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js)                                                                                                                                   |
| Areas, area codes, carriers and time zones                    | Google's [libphonenumber](https://github.com/google/libphonenumber) data, packed by [`scripts/build-data.mjs`](scripts/build-data.mjs)                                                                     |
| Area names in other languages                                 | [Wikidata](https://www.wikidata.org) labels, matched through [GeoNames](https://www.geonames.org) by [`scripts/build-places.mjs`](scripts/build-places.mjs). Names it can't match stay in English          |
| US and Canadian numbers held by VoIP companies                | Public [NANPA](https://nanpa.com/reports/thousands-block-reports/region) and [CNAC](https://www.cnac.ca/co_codes/co_code_status.htm) records, packed by [`scripts/build-voip.mjs`](scripts/build-voip.mjs) |
| European numbers held by rental companies                     | The public registers of six regulators, packed by [`scripts/build-renters.mjs`](scripts/build-renters.mjs). The companies are in [`numberRenters.json`](src/lib/numberRenters.json)                        |
| The world map                                                 | Public domain [Natural Earth](https://www.naturalearthdata.com) shapes, drawn by [`scripts/build-map.mjs`](scripts/build-map.mjs)                                                                          |
| Lookup                                                        | [`src/lib`](src/lib): a binary search over packed text. Only the country you look up is loaded                                                                                                             |
| Numbers inside a text                                         | [`src/lib/findNumber.ts`](src/lib/findNumber.ts)                                                                                                                                                           |
| Chat apps and their links                                     | [`src/lib/chatApps.ts`](src/lib/chatApps.ts)                                                                                                                                                               |
| Warnings                                                      | [`src/lib/warnings.ts`](src/lib/warnings.ts), with the sales prefixes in [`salesPrefixes.ts`](src/lib/salesPrefixes.ts)                                                                                    |
| The card for incoming calls                                   | [`callcard`](android/app/src/main/java/com/theofilos/chamalis/findphonecountry/callcard) in Kotlin shows [`src/CallCard.tsx`](src/CallCard.tsx) in a window over the call                                  |
| Silencing and missed calls                                    | [`src/lib/screenCall.ts`](src/lib/screenCall.ts) decides, and `callcard` tells Android                                                                                                                     |
| Texts                                                         | [`src/i18n`](src/i18n): one typed file per language                                                                                                                                                        |
| Contact picker, clipboard, SIM country and opening other apps | A small Kotlin module, [`PhoneToolsModule.kt`](android/app/src/main/java/com/theofilos/chamalis/findphonecountry/PhoneToolsModule.kt)                                                                      |

## Run it

You need Node.js 22.13 or newer and the [React Native Android setup](https://reactnative.dev/docs/set-up-your-environment).

```bash
git clone https://github.com/Theofilos-Chamalis/Find-Phone-Country.git
cd Find-Phone-Country
npm install
npm start          # in one terminal
npm run android    # in another
```

```bash
npm test           # unit tests
npm run typecheck
npm run lint
npm run build:apk  # release APK
```

## Update the phone data

```bash
git clone --depth 1 https://github.com/google/libphonenumber.git ../libphonenumber
npm run data -- ../libphonenumber
```

For area names in other languages, put `admin1CodesASCII.txt` and the unzipped `cities500.txt` and `alternateNamesV2.txt` from [GeoNames](https://download.geonames.org/export/dump/) in one folder and run this. It asks Wikidata for the names, which takes about 15 minutes:

```bash
npm run data:places -- <folder>
```

For US and Canadian numbers, download the augmented file with all thousands-blocks from [NANPA](https://nanpa.com/reports/thousands-block-reports/region) and the file with all area codes from [CNAC](https://www.cnac.ca/co_codes/co_code_status.htm), unzip them and run:

```bash
npm run data:voip -- ThousandsBlockAssignment_All_Augmented.txt COCodeStatus_ALL.csv
```

For rented numbers in Europe, put these files in one folder:

| Country        | Regulator | File                                                                                                                                                                |
| :------------- | :-------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| France         | Arcep     | [`MAJNUM.csv`](https://www.data.gouv.fr/datasets/ressources-en-numerotation-telephonique)                                                                           |
| Germany        | BNetzA    | `NVONB.*.csv` from the [directory of number blocks](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/ONRufnr/Verzeichnisse/start.html) |
| Greece         | EETT      | `greece.json`, see below                                                                                                                                            |
| Netherlands    | ACM       | `nummers.csv` from the [number register](https://www.acm.nl/nl/telefoonnummers-zoeken)                                                                              |
| Spain          | CNMC      | `geograficos.txt` and `moviles.txt` from [`bd-num.zip`](https://numeracionyoperadores.cnmc.es/bd-num.zip)                                                           |
| United Kingdom | Ofcom     | `s1.csv`, the 01 and 02 numbers from the [numbering data](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbering-data)                               |

```bash
curl 'https://eregistry.eett.gr/api/v2/blocks?page=[1-150]' > <folder>/greece.json
npm run data:renters -- <folder>
```

The map rarely needs an update. To redraw it, put `ne_50m_land`, `ne_10m_admin_0_countries` and `ne_50m_admin_0_map_subunits` from [Natural Earth's GeoJSON files](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson) in one folder and run:

```bash
npm run data:map -- <folder>
```

The current data is from libphonenumber 9.0.45 and the registers as of 16 December 2026 (Arcep 11 December, BNetzA 4 December). None of them knows when a number moves to another company, so a VoIP or virtual number is a good guess, not a fact.

## Credits

Phone data © Google, Apache 2.0. Place names from Wikidata (CC0) and GeoNames (CC BY 4.0). US and Canadian records from NANPA and CNAC. European records from Arcep (Licence Ouverte), BNetzA, EETT, ACM, CNMC and Ofcom. Map made with Natural Earth. Icons by [Lucide](https://lucide.dev), ISC. Typeface: IBM Plex Sans Condensed, SIL Open Font License.

## Licence

[MIT](LICENSE)
