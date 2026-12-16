import type {Strings} from './en';

const de: Strings = {
  aboutApp: 'Über diese App',
  toDark: 'Zum dunklen Design wechseln',
  toLight: 'Zum hellen Design wechseln',
  close: 'Schließen',
  cancel: 'Abbrechen',
  phoneNumber: 'Telefonnummer',
  clearNumber: 'Nummer löschen',
  countryButton: name => `Land: ${name}. Ändern`,
  notSet: 'nicht festgelegt',
  paste: 'Einfügen',
  contacts: 'Kontakte',
  hint: 'Wer hat angerufen? Gib die Nummer ein oder füge sie ein, um Land, Region, Anbieter und Ortszeit zu sehen. Das klappt auch offline.',

  recent: 'Zuletzt gesucht',
  clear: 'Löschen',
  clearRecent: 'Zuletzt gesuchte Nummern löschen',
  clearTitle: 'Zuletzt gesuchte Nummern löschen?',
  clearBody:
    'Sie werden von diesem Handy entfernt. Das lässt sich nicht rückgängig machen.',
  yesterday: 'Gestern',
  showsDetails: 'Zeigt die Details noch einmal',
  removeRecent: number => `${number} aus der Liste entfernen`,

  nothingToPaste: 'Keine Telefonnummer zum Einfügen gefunden',
  contactsFailed: 'Kontakte konnten nicht geöffnet werden',
  noApp: 'Keine App kann das öffnen',

  partCountry: 'Land',
  partArea: 'Region',
  partCarrier: 'Netz',
  partLine: 'Anschluss',

  incomplete: 'Tipp weiter. Die Nummer ist noch nicht vollständig.',
  tooLong: 'Diese Nummer hat zu viele Ziffern.',
  invalid: 'So sieht keine echte Nummer aus. Prüfe die Ziffern.',
  international: 'International',

  area: 'Region',
  type: 'Art',
  carrier: 'Anbieter',
  mayHaveSwitched: 'Kann inzwischen gewechselt haben',
  localTime: 'Ortszeit',
  nightThere: 'Dort ist es Nacht',
  dialledLocally: 'Im Inland gewählt',

  typeMobile: 'Mobil',
  typeLandline: 'Festnetz',
  typeLandlineOrMobile: 'Festnetz oder mobil',
  typePremium: 'Kostenpflichtige Sondernummer',
  typeTollFree: 'Gebührenfrei',
  typeSharedCost: 'Geteilte Kosten',
  typeVoip: 'VoIP oder Anruf-App',
  typeVirtual: 'Virtuelle oder Wegwerfnummer',
  typePromotional: 'Werbeanrufe',
  typeOfficial: 'Bank oder Behörde',
  voipNote: 'Läuft über das Internet',
  virtualNote: 'Von einer Firma, die Nummern vermietet',
  typePersonal: 'Persönliche Nummer',
  typePager: 'Pager',
  typeCompany: 'Firmennummer',
  typeVoicemail: 'Mailbox',

  call: 'Anrufen',
  callHint: 'Öffnet deine Telefon-App',
  message: 'Nachricht',
  messageHint: 'Öffnet deine Nachrichten-App',
  copy: 'Kopieren',
  copyHint: 'Kopiert die ganze Nummer',
  copied: 'Kopiert',
  search: 'Suchen',
  searchHint: 'Sucht im Web nach dieser Nummer',

  yourCountry: 'Dein Land',
  searchCountries: 'Länder suchen',
  countryOrCode: 'Land oder Vorwahl',
  noCountry: query => `Kein Land passt zu „${query}“.`,

  about: 'Über die App',
  privateTitle: 'Privat und offline',
  privateBody:
    'Jede Suche läuft nur auf diesem Handy. Die App hat keinen Internetzugriff, deine Nummern verlassen es also nie.',
  dataTitle: 'Offene Daten',
  dataBody:
    'Länder, Regionen, Anbieter und Zeitzonen stammen aus Googles libphonenumber, virtuelle und VoIP-Nummern aus öffentlichen Registern der Telekommunikationsbehörden. Angezeigt wird der Anbieter, der die Nummer zuerst vergeben hat. Beim Wechsel kann man seine Nummer behalten.',
  selectTitle: 'Funktioniert aus anderen Apps',
  selectBody:
    'Markiere eine Nummer in einer anderen App und wähle im Menü „Land der Nummer finden“.',
  sourceCode: 'Quellcode ansehen',
  privacyPolicy: 'Datenschutzerklärung',
  writeDeveloper: 'Dem Entwickler schreiben',
  version: version => `Version ${version}`,
  madeBy: name => `Entwickelt von ${name}`,

  callCard: 'Während es klingelt',
  on: 'An',
  off: 'Aus',
  callCardTitle: 'Sieh, wer anruft, bevor du rangehst',
  callCardTip:
    'Land, Region und eine Warnung bei verdächtigen Nummern, während das Telefon klingelt.',
  turnOn: 'Einschalten',
  hideTip: 'Tipp ausblenden',
  cardShowsBody:
    'Land, Region und Ortszeit erscheinen auf dem Anrufbildschirm, auch wenn das Handy gesperrt ist.',
  cardContactsBody:
    'Die Karte erscheint bei Nummern, die du nicht gespeichert hast. Nach dem Einschalten kannst du deine Kontakte dazunehmen.',
  cardWarnsBody:
    'Warnt vor gefälschten und teuren Nummern sowie Werbeanrufen. Nicht jeder Betrug wird erkannt, also bleib vorsichtig.',
  cardPrivateBody:
    'Funktioniert offline. Die App nimmt keine Anrufe an, blockiert keine und zeichnet nichts auf.',
  oneCallerApp:
    'Android erlaubt nur eine Anrufer-ID-App gleichzeitig. Diese ersetzt Apps wie Truecaller und schaltet eventuell den Spamfilter deines Telefons aus.',
  callCardReady: 'Eingeschaltet',
  callCardReadyBody:
    'Die Karte erscheint, während das Handy klingelt. Zieh sie, um sie zu verschieben, oder wisch sie weg.',
  contactCalls: 'Auch bei gespeicherten Kontakten zeigen',
  contactCallsOff:
    'Jetzt erscheint sie nur bei Nummern, die du nicht gespeichert hast. Android fragt dich nach dem Zugriff auf Kontakte. Die App liest sie nie.',
  contactCallsBlocked:
    'Android fragt nicht mehr. Tippe, um die Einstellungen zu öffnen, und erlaube dort unter Berechtigungen die Kontakte.',
  contactCallsOn:
    'Android meldet der App jetzt auch Anrufe von Kontakten. Die App liest deine Kontakte nie. Zum Ausschalten tippen und die Berechtigung für Kontakte entfernen.',
  showExample: 'Beispiel anzeigen',
  turnOff: 'In den Einstellungen ausschalten',
  callCardBlocked: 'Noch ein Schritt',
  callCardBlockedBody:
    'Erlaube der App, über anderen Apps eingeblendet zu werden, damit die Karte auf dem Anrufbildschirm erscheint.',
  allow: 'Erlauben',
  stillOff:
    'Noch ausgeschaltet. Wähle Find Phone Country, um es einzuschalten.',
  shortNumber: 'Kurznummer',
  fakeTitle: 'Wahrscheinlich gefälscht',
  fakeBody:
    'Keine echte Nummer sieht so aus. Gib keine Codes oder Passwörter weiter.',
  unverifiedTitle: 'Anrufer nicht bestätigt',
  unverifiedBody:
    'Das Netz konnte diese Nummer nicht bestätigen. Sie könnte gefälscht sein.',
  expensiveTitle: 'Rückruf ist teuer',
  expensiveBody: 'Das kann viel mehr kosten als ein normaler Anruf.',
  salesTitle: 'Wahrscheinlich ein Werbeanruf',
  salesBody: 'Diese Vorwahl ist für Werbung und automatische Anrufe gedacht.',
};

export default de;
