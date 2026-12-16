const en = {
  aboutApp: 'About this app',
  close: 'Close',
  cancel: 'Cancel',
  phoneNumber: 'Phone number',
  clearNumber: 'Clear number',
  countryButton: (name: string) => `Country: ${name}. Change`,
  notSet: 'not set',
  paste: 'Paste',
  contacts: 'Contacts',
  hint: 'Who called? Type or paste the number to see its country, area, carrier and local time. It works offline.',

  recent: 'Recent',
  clear: 'Clear',
  clearRecent: 'Clear recent numbers',
  clearTitle: 'Clear recent numbers?',
  clearBody: 'They will be removed from this phone. You can’t undo this.',
  yesterday: 'Yesterday',
  showsDetails: 'Shows the details again',
  removeRecent: (number: string) => `Remove ${number} from recent`,

  nothingToPaste: 'There’s no phone number to paste',
  contactsFailed: 'Couldn’t open your contacts',
  noApp: 'No app can open this',

  partCountry: 'country',
  partArea: 'area',
  partCarrier: 'network',
  partLine: 'line',

  incomplete: 'Keep typing. This number isn’t complete yet.',
  tooLong: 'This number has too many digits.',
  invalid: 'No real number looks like this. Check the digits.',
  international: 'International',

  area: 'Area',
  type: 'Type',
  carrier: 'Carrier',
  mayHaveSwitched: 'May have switched since',
  localTime: 'Local time',
  nightThere: 'It’s night there',
  dialledLocally: 'Dialled locally',

  typeMobile: 'Mobile',
  typeLandline: 'Landline',
  typeLandlineOrMobile: 'Landline or mobile',
  typePremium: 'Premium rate',
  typeTollFree: 'Toll-free',
  typeSharedCost: 'Shared cost',
  typeVoip: 'Internet phone',
  typePersonal: 'Personal number',
  typePager: 'Pager',
  typeCompany: 'Company number',
  typeVoicemail: 'Voicemail',

  call: 'Call',
  callHint: 'Opens your phone app',
  message: 'Message',
  messageHint: 'Opens your messages app',
  copy: 'Copy',
  copyHint: 'Copies the full number',
  copied: 'Copied',
  search: 'Search',
  searchHint: 'Searches the web for this number',

  yourCountry: 'Your country',
  searchCountries: 'Search countries',
  countryOrCode: 'Country or code',
  noCountry: (query: string) => `No country matches “${query}”.`,

  about: 'About',
  privateTitle: 'Private and offline',
  privateBody:
    'Every lookup happens on this phone. The app has no internet permission, so your numbers never leave it.',
  dataTitle: 'Open data from Google',
  dataBody:
    'Countries, areas, carriers and time zones come from libphonenumber. The carrier is the one the number was first given to; people can keep their number when they switch.',
  selectTitle: 'Works from other apps',
  selectBody:
    'Select a number in any other app and choose “Find phone country” from the menu.',
  sourceCode: 'View the source code',
  writeDeveloper: 'Write to the developer',
  version: (version: string) => `Version ${version}`,
  madeBy: (name: string) => `Made by ${name}`,
};

export type Strings = typeof en;

export default en;
