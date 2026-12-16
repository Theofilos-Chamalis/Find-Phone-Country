const en = {
  aboutApp: 'About this app',
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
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
  typeVoip: 'VoIP or calling app',
  typeVirtual: 'Virtual or burner number',
  typePromotional: 'Promotional calls',
  typeOfficial: 'Bank or government service',
  voipNote: 'Runs over the internet',
  virtualNote: 'From a company that rents out numbers',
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
  dataTitle: 'Open data',
  dataBody:
    'Countries, areas, carriers and time zones come from Google’s libphonenumber, and virtual and VoIP numbers from public telecom registers. The carrier is the one the number was first given to; people can keep their number when they switch.',
  selectTitle: 'Works from other apps',
  selectBody:
    'Select a number in any other app and choose “Find phone country” from the menu.',
  sourceCode: 'View the source code',
  privacyPolicy: 'Privacy policy',
  writeDeveloper: 'Write to the developer',
  version: (version: string) => `Version ${version}`,
  madeBy: (name: string) => `Made by ${name}`,

  callCard: 'While the phone rings',
  on: 'On',
  off: 'Off',
  callCardTitle: 'See who’s calling before you answer',
  callCardTip:
    'Get the country, area and a warning for suspicious numbers while the phone rings.',
  turnOn: 'Turn on',
  hideTip: 'Hide this tip',
  cardShowsBody:
    'The country, area and local time appear on the call screen, even when the phone is locked.',
  cardContactsBody:
    'The card appears for numbers you haven’t saved. Once it’s on, you can add your saved contacts too.',
  cardWarnsBody:
    'Warns about fake, expensive and sales numbers. It can’t catch every scam, so stay careful.',
  cardPrivateBody:
    'It works offline. The app never answers, blocks or records your calls.',
  oneCallerApp:
    'Android allows one caller ID app at a time. This replaces apps like Truecaller and may turn off your phone’s own spam filter.',
  callCardReady: 'It’s on',
  callCardReadyBody:
    'The card appears while the phone rings. Drag it to move it, or swipe it away.',
  contactCalls: 'Show it for saved contacts too',
  contactCallsOff:
    'Now it appears only for numbers you haven’t saved. Android will ask you to allow access to contacts. The app never reads them.',
  contactCallsBlocked:
    'Android no longer asks. Tap to open the phone settings, then allow Contacts under Permissions.',
  contactCallsOn:
    'Android now tells the app when a contact calls. The app never reads your contacts. To turn this off, tap and remove the Contacts permission.',
  showExample: 'Show an example',
  turnOff: 'Turn off in phone settings',
  callCardBlocked: 'One more step',
  callCardBlockedBody:
    'Allow the app to display over other apps, so the card can appear on the call screen.',
  allow: 'Allow',
  stillOff: 'It’s still off. Choose Find Phone Country to turn it on.',
  shortNumber: 'Short number',
  fakeTitle: 'Probably a fake number',
  fakeBody: 'No real number looks like this. Don’t share codes or passwords.',
  unverifiedTitle: 'Caller not confirmed',
  unverifiedBody:
    'The network couldn’t confirm this number. Someone may be faking it.',
  expensiveTitle: 'Expensive to call back',
  expensiveBody: 'This can cost far more than a normal call.',
  salesTitle: 'Likely a sales call',
  salesBody: 'This prefix is meant for sales and automated calls.',
};

export type Strings = typeof en;

export default en;
