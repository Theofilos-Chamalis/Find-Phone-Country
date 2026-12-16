import type {Strings} from './en';

const de: Strings = {
  aboutApp: 'Über diese App',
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
  typeVoip: 'Internettelefonie',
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
  dataTitle: 'Offene Daten von Google',
  dataBody:
    'Länder, Regionen, Anbieter und Zeitzonen stammen aus libphonenumber. Angezeigt wird der Anbieter, der die Nummer zuerst vergeben hat. Beim Wechsel kann man seine Nummer behalten.',
  selectTitle: 'Funktioniert aus anderen Apps',
  selectBody:
    'Markiere eine Nummer in einer anderen App und wähle im Menü „Land der Nummer finden“.',
  sourceCode: 'Quellcode ansehen',
  writeDeveloper: 'Dem Entwickler schreiben',
  version: version => `Version ${version}`,
  madeBy: name => `Entwickelt von ${name}`,
};

export default de;
