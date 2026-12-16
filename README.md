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
- **Virtual or burner numbers**, when the number was given to a company that rents numbers out. Covers mobiles in many countries, and landlines in France, Germany, Greece, the Netherlands, Spain and the United Kingdom
- **India's reserved series**: 140 for promotional calls, 1600 for banks and government services
- **Carrier** the number was first given to, for mobiles and rented numbers
- **Local time** there, so you know before you call back
- **Which digits mean what**: country, area or network, and line

Results appear while you type. You can also paste a number, pick a contact, or select a number in any other app and choose **Find phone country**. From the result you can call, message, copy or search the web.

## While the phone rings

On Android 10 or newer, the app can show a card when a number outside your contacts calls: the country, area, type and local time, before you answer. Drag it to move it, or swipe it away. It never blocks a call.

Saved contacts don't show the card at first, because Android tells a caller ID app about their calls only if the app has access to contacts. To include them, turn on **Show it for saved contacts too** and allow that access. The app never reads your contacts; to turn the setting off, take the permission back.

The card warns about four things:

| Warning                | When                                                                                                                              |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| Probably fake          | No real number has this form                                                                                                      |
| Caller not confirmed   | The network checked the caller's number and the check failed. Few networks do this yet                                            |
| Likely a sales call    | The prefix is reserved for sales or automated calls. Covers Brazil, Chile, France and its overseas regions, Italy, Peru and Spain |
| Expensive to call back | Premium rate and satellite numbers. In the US and Canada, also countries such as Jamaica that look like a local area code         |

These rules can't catch a scammer who uses an ordinary number, and a number without a warning isn't proof of an honest caller.

The app has no list of reported numbers on purpose. In the US complaint records from July to September 2026, 93% of the numbers were reported only once, and fewer than 2% of those from early July were still being reported in late August. Such a list would mostly blame people whose number was faked.

The card is off until you turn it on. Android allows one caller ID app at a time, so it replaces apps like Truecaller and may turn off the phone's own spam filter.

## Look and languages

The map at the top travels to the country behind the number and drops a pin on it. Movement follows the phone's setting for removing animations.

The app starts in light mode, and the moon button switches to dark.

The app speaks English, Arabic, French, German, Hindi, Indonesian, Portuguese, Russian, Spanish and Turkish. It follows the language of the phone, and on Android 13 or newer you can pick another one in the app’s system settings.

## Private by design

The app has no internet permission. Lookups use data that ships inside it, so numbers never leave the phone. Looking up a number needs no permissions at all.

The card needs two things, and only if you turn it on: to be the phone's caller ID app, which tells it the calling number, and to display over other apps. Showing it for saved contacts needs a third, access to contacts, which is off until you ask for it. The app doesn't read your contacts or call history.

The [privacy policy](PRIVACY.md) has the details.

## How it works

Version 5 is built with React Native 0.89 and TypeScript.

| Part                                           | Where                                                                                                                                                                                                      |
| :--------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Number parsing and validation                  | [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js)                                                                                                                                   |
| Areas, carriers and time zones                 | Google's [libphonenumber](https://github.com/google/libphonenumber) data, packed by [`scripts/build-data.mjs`](scripts/build-data.mjs)                                                                     |
| US and Canadian numbers held by VoIP companies | Public [NANPA](https://nanpa.com/reports/thousands-block-reports/region) and [CNAC](https://www.cnac.ca/co_codes/co_code_status.htm) records, packed by [`scripts/build-voip.mjs`](scripts/build-voip.mjs) |
| European numbers held by rental companies      | The public registers of six regulators, packed by [`scripts/build-renters.mjs`](scripts/build-renters.mjs). The companies are in [`numberRenters.json`](src/lib/numberRenters.json)                        |
| The world map                                  | Public domain [Natural Earth](https://www.naturalearthdata.com) shapes, drawn by [`scripts/build-map.mjs`](scripts/build-map.mjs)                                                                          |
| Lookup                                         | [`src/lib`](src/lib): a binary search over packed text. Only the country you look up is loaded                                                                                                             |
| Warnings                                       | [`src/lib/warnings.ts`](src/lib/warnings.ts), with the sales prefixes in [`salesPrefixes.ts`](src/lib/salesPrefixes.ts)                                                                                    |
| The card for incoming calls                    | [`callcard`](android/app/src/main/java/com/theofilos/chamalis/findphonecountry/callcard) in Kotlin shows [`src/CallCard.tsx`](src/CallCard.tsx) in a window over the call                                  |
| Texts                                          | [`src/i18n`](src/i18n): one typed file per language                                                                                                                                                        |
| Contact picker, clipboard and SIM country      | A small Kotlin module, [`PhoneToolsModule.kt`](android/app/src/main/java/com/theofilos/chamalis/findphonecountry/PhoneToolsModule.kt)                                                                      |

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

Phone data © Google, Apache 2.0. US and Canadian records from NANPA and CNAC. European records from Arcep (Licence Ouverte), BNetzA, EETT, ACM, CNMC and Ofcom. Map made with Natural Earth. Icons by [Lucide](https://lucide.dev), ISC. Typeface: IBM Plex Sans Condensed, SIL Open Font License.

## Licence

[MIT](LICENSE)
