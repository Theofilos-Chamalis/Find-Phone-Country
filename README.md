<img src="docs/icon.png" width="96" align="right" alt="">

# Find Phone Country

Who called? Type or paste a phone number and see where it is from, instantly and offline.

<a href="https://play.google.com/store/apps/details?id=com.theofilos.chamalis.findphonecountry"><img alt="Get it on Google Play" src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" height="64"></a>

<p>
  <img src="docs/light.png" width="320" alt="A Greek number split into country, area and line, with its area, type and local time">
  <img src="docs/dark.png" width="320" alt="An Italian mobile number in dark mode, with its carrier">
</p>

## What it tells you

- **Country and area**, such as Thessaloniki, Greece
- **Type**: mobile, landline, toll-free, premium rate and more
- **Carrier** the number was first given to, for mobiles
- **Local time** there, so you know before you call back
- **Which digits mean what**: country, area or network, and line

Results appear while you type. You can also paste a number, pick a contact, or select a number in any other app and choose **Find phone country**. From the result you can call, message, copy or search the web.

The app speaks English, Arabic, French, German, Hindi, Indonesian, Portuguese, Russian, Spanish and Turkish. It follows the language of the phone, and on Android 13 or newer you can pick another one in the app’s system settings.

## Private by design

The app asks for no permissions, not even internet access. Lookups use data that ships inside the app, so numbers never leave the phone.

## How it works

Version 5 is built with React Native 0.89 and TypeScript.

| Part                                      | Where                                                                                                                                  |
| :---------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Number parsing and validation             | [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js)                                                               |
| Areas, carriers and time zones            | Google's [libphonenumber](https://github.com/google/libphonenumber) data, packed by [`scripts/build-data.mjs`](scripts/build-data.mjs) |
| Lookup                                    | [`src/lib`](src/lib): a binary search over packed text. Only the country you look up is loaded                                         |
| Texts                                     | [`src/i18n`](src/i18n): one typed file per language                                                                                    |
| Contact picker, clipboard and SIM country | A small Kotlin module, [`PhoneToolsModule.kt`](android/app/src/main/java/com/theofilos/chamalis/findphonecountry/PhoneToolsModule.kt)  |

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

The current data is from libphonenumber 9.0.45.

## Credits

Phone data © Google, Apache 2.0. Icons by [Lucide](https://lucide.dev), ISC. Typeface: IBM Plex Sans Condensed, SIL Open Font License.

## Licence

[MIT](LICENSE)
